import { ITEMS, QUESTS, NPCS } from './data.js'
import { FAST_TRAVEL_POINTS } from './world/world.js'
import { terrainHeight } from './world/terrain.js'
import { makeSwordProp } from './world/props.js'
import { rand, chance, pick, randInt, clamp, formatCoin } from './util.js'

const LOOT_TABLES = {
  city: { items: [['gumus_yuzuk', 1], ['ekmek', 1], ['maymuncuk', 1]], gold: 14 },
  farm: { items: [['ekmek', 2], ['peynir', 1], ['sargi_bezi', 1]], gold: 6 },
  house: { items: [['altin_kupa', 1], ['gumus_yuzuk', 1], ['corba', 1]], gold: 22 },
  keep: { items: [['demir_kilic', 1], ['zincir_zirh', 1], ['merhem', 1]], gold: 45 },
  bandit: { items: [['savas_baltasi', 1], ['altin_kupa', 1], ['bira', 1]], gold: 30 }
}

const SHOP_STOCK = {
  suleyman: ['corba', 'bira', 'ekmek', 'peynir', 'sargi_bezi', 'mesale'],
  nurbanu: ['merhem', 'sargi_bezi', 'adacayi', 'maymuncuk'],
  tomas: ['demir_kilic', 'avci_bicagi', 'savas_baltasi', 'yolcu_yayi', 'ok', 'deri_zirh', 'zincir_zirh', 'merhem', 'sargi_bezi', 'mesale'],
  kerim: ['demir_kilic', 'ok', 'sargi_bezi']
}

export const worldMixin = {
  get weightLimit() {
    return 34
  },

  closeDialogue() {
    this.ui.closeDialogue()
  },

  hasItem(id) {
    return (this.inventory[id]?.qty || 0) > 0
  },

  addItem(id, qty = 1, opts = {}) {
    const item = ITEMS[id]
    if (!item) return null
    if (!this.inventory[id]) this.inventory[id] = { qty: 0, durability: item.durability ?? 100, stolen: false }
    this.inventory[id].qty += qty
    if (opts.stolen) this.inventory[id].stolen = true
    return this.inventory[id]
  },

  removeItem(id, qty = 1, silent = false) {
    const inv = this.inventory[id]
    if (!inv || inv.qty <= 0) return false
    inv.qty -= qty
    if (inv.qty <= 0) delete this.inventory[id]
    if (!silent) this.ui.refreshPause()
    return true
  },

  inventoryWeight() {
    let total = 0
    for (const [id, inv] of Object.entries(this.inventory)) {
      const item = ITEMS[id]
      if (item && inv?.qty) total += item.weight * inv.qty
    }
    return total
  },

  damageWeapon(amount) {
    const id = this.player.equipped.weapon
    const inv = this.inventory[id]
    if (!inv || inv.durability === undefined) return
    inv.durability = Math.max(0, inv.durability - amount)
    if (inv.durability <= 0 && !this.flags.brokenWeaponWarned) {
      this.flags.brokenWeaponWarned = true
      this.ui.toast('Silahının ağzı köreldi. Demirci Kerim biley taşıyla onarabilir.', 'warn', 4600)
    }
  },

  equipItem(id) {
    const item = ITEMS[id]
    if (!item || !this.hasItem(id)) return
    if (item.type === 'weapon') this.player.equipped.weapon = id
    else if (item.type === 'bow') this.player.equipped.bow = id
    else if (item.type === 'armor') this.player.equipped.armor = id
    else return
    this.audio.uiClick()
    this.ui.toast(item.name + ' kuşandın.', 'good')
  },

  useItem(id) {
    const item = ITEMS[id]
    if (!item || !this.hasItem(id)) return
    if (!['food', 'potion'].includes(item.type)) {
      this.ui.toast('Bu eşya doğrudan kullanılamaz.', 'warn')
      return
    }
    this.removeItem(id, 1, true)
    const heal = item.heal || 0
    this.player.heal(heal)
    if (item.type === 'food') this.audio.eat()
    else this.audio.drink()
    this.ui.toast(item.name + ' kullandın. +' + heal + ' can.', 'good')
    this.ui.refreshPause()
  },

  dropItem(id) {
    if (!this.hasItem(id)) return
    this.removeItem(id, 1, true)
    this.ui.toast(ITEMS[id]?.name + ' bıraktın.', 'info')
    if (this.selectedItem === id && !this.hasItem(id)) this.selectedItem = null
    this.ui.refreshPause()
  },

  startQuest(id, stage = 0) {
    const q = QUESTS[id]
    const st = this.questState[id]
    if (!q || !st || st.done) return
    st.active = true
    st.stage = Math.max(st.stage, stage)
    const s = q.stages[Math.min(st.stage, q.stages.length - 1)]
    this.ui.questBanner('Yeni Görev', q.title, s.obj)
    this.audio.quest()
  },

  advanceQuest(id, stage) {
    const q = QUESTS[id]
    const st = this.questState[id]
    if (!q || !st || st.done) return
    st.active = true
    st.stage = Math.max(st.stage, stage)
    if (st.stage >= q.stages.length) {
      this.completeQuest(id)
      return
    }
    const s = q.stages[st.stage]
    this.ui.questBanner('Görev Güncellendi', q.title, s.obj)
    this.audio.quest()
  },

  completeQuest(id) {
    const q = QUESTS[id]
    const st = this.questState[id]
    if (!q || !st || st.done) return
    st.done = true
    st.active = false
    const rewards = {
      kuller: { gold: 150, rep: { village: 15, city: 10, guard: 8, clergy: 6 } },
      elif: { gold: 50, rep: { village: 12, clergy: 3 } },
      otlar: { gold: 25, rep: { village: 3, clergy: 7 } },
      balaban: { gold: 40, rep: { village: 6, guard: 2 } },
      av: { gold: 30, rep: { village: 5 } }
    }
    const r = rewards[id] || { gold: 0, rep: {} }
    this.gold += r.gold
    this.stats.earned = (this.stats.earned || 0) + r.gold
    for (const [k, v] of Object.entries(r.rep)) this.reputation[k] = clamp((this.reputation[k] || 0) + v, -100, 100)
    this.ui.questBanner('Görev Tamamlandı', q.title, '+' + r.gold + ' akçe · İtibar kazandın')
    this.ui.toast('Görev tamamlandı: ' + q.title, 'quest', 5200)
    this.audio.levelUp()
    if (id === 'kuller') setTimeout(() => this.showEnding(), 1600)
  },

  activeQuestInfo() {
    for (const id of Object.keys(QUESTS)) {
      const st = this.questState[id]
      if (!st || !st.active || st.done) continue
      const q = QUESTS[id]
      const s = q.stages[Math.min(st.stage, q.stages.length - 1)]
      return { id, title: q.title, obj: s.obj, hint: s.hint }
    }
    return null
  },

  activeQuestCount() {
    return Object.values(this.questState).filter((s) => s.active && !s.done).length
  },

  commitCrime(severity, text) {
    this.crime.wanted = Math.min(8, (this.crime.wanted || 0) + severity)
    this.crime.bounty += severity * 14
    this.crime.decay = 55
    this.reputation.guard = clamp((this.reputation.guard || 0) - severity * 3, -100, 100)
    this.reputation.village = clamp((this.reputation.village || 0) - severity * 1.2, -100, 100)
    this.reputation.city = clamp((this.reputation.city || 0) - severity * 1.6, -100, 100)
    this.crime.log.push({ text, sev: severity >= 3 ? 'AĞIR' : 'HAFİF', time: this.world.time })
    if (this.crime.log.length > 40) this.crime.log.shift()
    this.ui.toast(text + ' Muhafızlar haberdar oldu.', 'warn', 4200)
  },

  updateCrime(dt) {
    if (this.crime.bounty <= 0.01 && this.crime.wanted <= 0) return
    this.crime.decay -= dt
    if (this.crime.decay > 0) return
    this.crime.decay = 50
    this.crime.wanted = Math.max(0, (this.crime.wanted || 0) - 1)
    this.crime.bounty = Math.max(0, (this.crime.bounty || 0) - 6)
    if (this.crime.wanted <= 0) {
      this.crime.bounty = 0
      this.ui.toast('Muhafızlar izini kaybetti. Artık aranmıyorsun.', 'good', 4200)
    }
  },

  payFine() {
    const fine = Math.ceil(this.crime.bounty || 0)
    if (fine <= 0) return
    if (this.gold < fine) {
      this.ui.toast('Kefaleti ödeyecek kadar akçen yok. (' + formatCoin(fine) + ' akçe gerekli)', 'warn')
      return
    }
    this.gold -= fine
    this.stats.fines = (this.stats.fines || 0) + fine
    this.crime.wanted = 0
    this.crime.bounty = 0
    this.reputation.guard = clamp((this.reputation.guard || 0) + 2, -100, 100)
    for (const n of this.npcs) {
      if (n.isGuard) { n.hostile = false; n.aggroed = false; n.health = n.maxHealth }
    }
    this.audio.coin()
    this.ui.toast('Kefaleti ödedin. Muhafızlar artık peşinde değil.', 'good', 4200)
    this.closeDialogue()
  },

  updateDiscovery(dt) {
    this.discoveryTimer = (this.discoveryTimer || 0) - dt
    if (this.discoveryTimer > 0) return
    this.discoveryTimer = 0.7
    const p = this.player.position
    const loc = this.world.getLocation(p.x, p.z)
    if (loc && loc.key !== 'wild' && !this.seenPlaces.has(loc.key)) {
      this.seenPlaces.add(loc.key)
      this.ui.toast('Yeni bölge keşfedildi: ' + loc.name, 'quest', 4200)
    }
    for (const pt of FAST_TRAVEL_POINTS) {
      if (this.discovered.has(pt.id)) continue
      if (Math.hypot(p.x - pt.x, p.z - pt.z) < 17) {
        this.discovered.add(pt.id)
        this.ui.toast('Hızlı seyahat noktası: ' + pt.name, 'good', 3600)
      }
    }
  },

  fastTravel(id) {
    const pt = FAST_TRAVEL_POINTS.find((p) => p.id === id)
    if (!pt) return
    if (!this.discovered.has(id)) {
      this.ui.toast('Bu yeri henüz keşfetmedin.', 'warn')
      return
    }
    if (this.inCombat) {
      this.ui.toast('Çatışma sırasında seyahat edemezsin. Önce kurtul.', 'warn')
      return
    }
    if (this.player.health < 25) {
      this.ui.toast('Bu kadar yaralıyken yola çıkmak intihardır. Önce iyileş.', 'warn')
      return
    }
    const dist = Math.hypot(this.player.position.x - pt.x, this.player.position.z - pt.z)
    let hours = clamp(dist / 75, 0.3, 3)
    this.world.time += hours
    while (this.world.time >= 24) { this.world.time -= 24; this.stats.days++ }
    this.player.position.set(pt.x, terrainHeight(pt.x, pt.z), pt.z)
    this.player.velocity.set(0, 0, 0)
    this.player.yaw = Math.atan2(-(pt.x - 95), -(pt.z + 70))
    this.player.mounted = false
    if (this.horse) {
      this.horse.mounted = false
      this.horse.root.visible = true
      this.horse.pos.set(pt.x + 2.2, terrainHeight(pt.x + 2.2, pt.z + 1.2), pt.z + 1.2)
      this.horse.root.position.copy(this.horse.pos)
    }
    this.audio.horse()
    this.ui.closePause()
    this.ui.toast('Yol ' + hours.toFixed(1).replace('.', ',') + ' saat sürdü. ' + pt.name + '\'a vardın.', 'good', 4200)
  },

  setupTouchControls() {
    const controls = this.ui.el['mobile-controls']
    if (!controls) return
    const joystick = this.ui.el.joystick
    const knob = this.ui.el['joystick-knob']
    const lookZone = this.ui.el['look-zone']
    const joystickRadius = 46
    let joystickPointer = null

    const releaseJoystick = () => {
      joystickPointer = null
      this.touchInput.x = 0
      this.touchInput.y = 0
      this.touchInput.mag = 0
      if (knob) knob.style.transform = ''
    }

    if (joystick) {
      joystick.addEventListener('pointerdown', (e) => {
        if (!this.started || this.isPaused || this.dialogueOpen) return
        e.preventDefault()
        joystickPointer = e.pointerId
        try { joystick.setPointerCapture(e.pointerId) } catch (err) { /* yoksay */ }
        this.updateJoystick(e, joystick, knob, joystickRadius)
      })
      joystick.addEventListener('pointermove', (e) => {
        if (e.pointerId !== joystickPointer) return
        e.preventDefault()
        this.updateJoystick(e, joystick, knob, joystickRadius)
      })
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
        joystick.addEventListener(ev, (e) => {
          if (e.pointerId !== joystickPointer) return
          releaseJoystick()
        })
      }
    }

    if (lookZone) {
      let lookPointer = null
      let lastX = 0
      let lastY = 0
      lookZone.addEventListener('pointerdown', (e) => {
        if (!this.started || this.isPaused || this.dialogueOpen || this.dead) return
        e.preventDefault()
        lookPointer = e.pointerId
        lastX = e.clientX
        lastY = e.clientY
        try { lookZone.setPointerCapture(e.pointerId) } catch (err) { /* yoksay */ }
      })
      lookZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== lookPointer) return
        e.preventDefault()
        const dx = e.clientX - lastX
        const dy = e.clientY - lastY
        lastX = e.clientX
        lastY = e.clientY
        this.input.lookDX += clamp(dx * 1.5, -160, 160)
        this.input.lookDY += clamp(dy * 1.5, -160, 160) * (this.settings.invertY ? -1 : 1)
      })
      for (const ev of ['pointerup', 'pointercancel']) {
        lookZone.addEventListener(ev, (e) => {
          if (e.pointerId === lookPointer) lookPointer = null
        })
      }
    }

    const press = (btn, down, up) => {
      btn.addEventListener('pointerdown', (e) => {
        if (!this.started || this.isPaused || this.dialogueOpen || this.dead || this.endingShown) return
        e.preventDefault()
        e.stopPropagation()
        btn.classList.add('pressed')
        down?.()
      })
      const release = (e) => {
        btn.classList.remove('pressed')
        up?.()
      }
      btn.addEventListener('pointerup', release)
      btn.addEventListener('pointercancel', release)
      btn.addEventListener('pointerleave', (e) => {
        if (e.buttons === 0) release(e)
      })
    }

    for (const btn of controls.querySelectorAll('[data-act]')) {
      const act = btn.dataset.act
      if (act === 'attack') {
        press(btn, () => { if (this.player.bowMode) this.player.startDraw(); else this.player.lightAttack() }, () => { if (this.player.bowMode) this.player.releaseDraw() })
      } else if (act === 'heavy') {
        press(btn, () => this.player.heavyAttack())
      } else if (act === 'block') {
        press(btn, () => this.player.startBlock(), () => this.player.stopBlock())
      } else if (act === 'dodge') {
        press(btn, () => this.player.dodge())
      } else if (act === 'interact') {
        press(btn, () => this.performInteract())
      } else if (act === 'crouch') {
        press(btn, () => this.player.toggleCrouch())
      } else if (act === 'bow') {
        press(btn, () => this.player.toggleBow())
      } else if (act === 'bag') {
        press(btn, () => this.openPause('inventory'))
      } else if (act === 'map') {
        press(btn, () => this.openPause('map'))
      } else if (act === 'menu') {
        press(btn, () => this.openPause('inventory'))
      }
    }

    this.isTouch = this.isTouch || window.matchMedia('(pointer: coarse)').matches
    if (this.isTouch) this.ui.el['mobile-controls'].classList.add('show')
  },

  updateJoystick(e, joystick, knob, radius) {
    const rect = joystick.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    let dx = e.clientX - cx
    let dy = e.clientY - cy
    const len = Math.hypot(dx, dy)
    if (len > radius) {
      dx = (dx / len) * radius
      dy = (dy / len) * radius
    }
    this.touchInput.x = dx / radius
    this.touchInput.y = dy / radius
    this.touchInput.mag = Math.min(1, len / radius)
    if (knob) knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'
  },

  setupCustomInteractables() {
    const sword = makeSwordProp()
    const x = -56.6
    const z = 55.4
    sword.position.set(x, terrainHeight(x, z) + 0.08, z)
    sword.rotation.set(0.08, 0.5, 0.16)
    sword.scale.setScalar(1.15)
    this.world.group.add(sword)
    this.world.registerInteract(sword, { type: 'pickup', item: 'balaban_kilici', label: 'Balaban\'ın kılıcını al', id: 'balaban_sword' })
    this.customSword = sword
  },

  handleInteractable(ref, data) {
    if (!data) return
    switch (data.type) {
      case 'herb':
        if (data.taken) return
        data.taken = true
        ref.object.visible = false
        this.addItem('adacayi', 1)
        this.audio.pickup()
        {
          const q = this.questState.otlar
          const count = this.inventory.adacayi?.qty || 0
          if (q.active && !q.done && q.stage === 0) {
            if (count >= 3) this.advanceQuest('otlar', 1)
            else this.ui.toast('Adaçayı topladın. (' + count + '/3)', 'good')
          } else {
            this.ui.toast('Adaçayı topladın. Şifacı Nurbanu bunu iyi parayla alır.', 'good')
          }
        }
        break
      case 'chest':
        this.openChest(data, ref)
        break
      case 'bed':
        this.restMenu()
        break
      case 'well':
        this.player.heal(5)
        this.player.stamina = Math.min(this.player.maxStamina, this.player.stamina + 6)
        this.audio.drink()
        this.ui.toast('Buz gibi kuyu suyu içtin. Biraz can ve nefes kazandın.', 'good')
        break
      case 'notice':
        this.readNotice(data.id)
        break
      case 'signpost':
        this.readSign(data.id)
        break
      case 'dummy':
        this.trainDummy()
        break
      case 'target':
        this.useTarget()
        break
      case 'clue':
        this.handleClue()
        break
      case 'cage':
        this.handleCage()
        break
      case 'pickup':
        if (data.taken) return
        data.taken = true
        ref.object.visible = false
        this.addItem(data.item, 1)
        this.audio.pickup()
        if (data.item === 'balaban_kilici') {
          this.ui.toast('Balaban\'ın kılıcını buldun. Hanın önündeki şövalyeye götür.', 'quest', 4600)
          const q = this.questState.balaban
          if (q.active && !q.done && q.stage === 1) this.advanceQuest('balaban', 2)
        }
        break
      default:
        this.ui.toast('Bunu şimdi kullanamazsın.', 'info')
    }
  },

  openChest(data, ref) {
    if (data.opened) {
      this.ui.toast('Sandık boş.', 'info')
      return
    }
    if (data.locked && !data.unlocked) {
      if (!this.hasItem('maymuncuk')) {
        this.ui.toast('Sandık kilitli. Maymuncuk gerekiyor.', 'warn')
        return
      }
      if (!chance(0.62 + (this.player.crouched ? 0.1 : 0))) {
        this.ui.toast('Kilit açılmadı. Maymuncuk eğildi, sabrın tükendi.', 'warn')
        if (chance(0.35)) this.removeItem('maymuncuk', 1, true)
        this.commitCrime(1, 'Bir kilidi zorladın')
        this.audio.block()
        return
      }
      data.unlocked = true
      this.commitCrime(1, 'Bir sandığın kilidini açtın')
      this.audio.door()
    }
    if (!data.lootItems) {
      const table = LOOT_TABLES[data.loot] || LOOT_TABLES.house
      data.lootItems = table.items.map(([id, qty]) => ({ id, qty }))
      data.lootGold = table.gold
    }
    this.openLoot({
      title: 'Sandık',
      sub: data.locked ? 'Kilitli sandık · ' + (data.loot || 'eşya') : 'Ahşap sandık · ' + (data.loot || 'eşya'),
      items: data.lootItems,
      gold: data.lootGold,
      chest: data
    })
  },

  openLootEntity(entity) {
    if (!entity || entity.looted) {
      this.ui.toast('Bu ceset zaten yağmalandı.', 'info')
      return
    }
    if (!entity.lootData) {
      const loot = entity.loot || []
      entity.lootData = { items: loot.map((l) => ({ id: l.id, qty: l.qty || 1 })), gold: 0 }
    }
    if (!entity.lootData.items.length && !entity.lootData.gold) {
      this.ui.toast('Cesette değerli bir şey yok.', 'info')
      entity.looted = true
      return
    }
    this.openLoot({
      title: entity.name + ' · Ceset',
      sub: entity.title || 'Soğumuş bir beden',
      items: entity.lootData.items,
      gold: entity.lootData.gold,
      entity
    })
  },

  openLoot({ title, sub, items, gold, entity, chest }) {
    this.currentLoot = { title, sub, items, gold, entity, chest }
    this.ui.openModal(title, sub, '')
    this.renderLootModal()
  },

  renderLootModal() {
    const l = this.currentLoot
    if (!l) return
    this.ui.el['modal-title'].textContent = l.title
    this.ui.el['modal-sub'].textContent = l.sub || ''
    let rows = ''
    l.items.forEach((it, i) => {
      const item = ITEMS[it.id]
      if (!item) return
      rows += '<div class="loot-row"><span class="inv-ico">' + this.itemIcon(item.icon) + '</span>' +
        '<span class="loot-name">' + item.name + '<span class="loot-sub"> · ' + (item.weight * it.qty).toFixed(1).replace('.', ',') + ' okka</span></span>' +
        '<span class="loot-qty">×' + it.qty + '</span>' +
        '<button class="btn" data-action="takeLoot" data-id="' + i + '">Al</button></div>'
    })
    if (!rows && !l.gold) rows = '<div class="settings-note">İçinde değerli bir şey kalmadı.</div>'
    this.ui.el['modal-content'].innerHTML = '<div class="loot-list">' + rows + '</div>' +
      '<div class="loot-foot"><span class="shop-coin">' + this.itemIcon('coin') + ' ' + formatCoin(l.gold || 0) + ' akçe</span>' +
      '<span style="display:flex;gap:8px"><button class="btn primary" data-action="takeAllLoot"' + (!l.items.length && !l.gold ? ' disabled' : '') + '>Hepsini Al</button>' +
      '<button class="btn" data-action="closeModal">Kapat</button></span></div>' +
      '<div class="settings-note" style="margin-top:10px">Çalıntı eşya satılırken daha az eder ve dikkat çeker. Ceset yağmalamak kanun önünde her zaman temiz değildir.</div>'
  },

  markLootSource() {
    const l = this.currentLoot
    if (!l) return
    if (!l.items.length && !l.gold) {
      if (l.entity) { l.entity.looted = true; l.entity.lootData = null }
      if (l.chest) l.chest.opened = true
    }
  },

  takeLoot(index) {
    const l = this.currentLoot
    if (!l) return
    const it = l.items[index]
    if (!it) return
    this.addItem(it.id, it.qty, { stolen: !!l.chest })
    this.stats.stolen = (this.stats.stolen || 0) + it.qty
    l.items.splice(index, 1)
    this.audio.pickup()
    this.markLootSource()
    this.renderLootModal()
  },

  takeAllLoot() {
    const l = this.currentLoot
    if (!l) return
    for (const it of l.items) this.addItem(it.id, it.qty, { stolen: !!l.chest })
    this.stats.stolen = (this.stats.stolen || 0) + l.items.reduce((s, i) => s + i.qty, 0)
    if (l.gold) {
      this.gold += l.gold
      this.stats.earned = (this.stats.earned || 0) + l.gold
      this.audio.coin()
    }
    l.items.length = 0
    l.gold = 0
    this.markLootSource()
    this.renderLootModal()
    this.ui.toast('Sandıktaki her şeyi aldın.', 'good')
  },

  itemIcon(name) {
    const paths = {
      sword: '<path d="M14.5 3.5h6v6L10 20l-6-6L14.5 3.5Z"/>',
      coin: '<circle cx="12" cy="12" r="8"/><path d="M9 9h6M9 15h6M12 7v10"/>',
      bread: '<path d="M4 12c0-4 3.5-7 8-7s8 3 8 7c0 3-2 4-2 6 0 2-2 3-6 3s-6-1-6-3c0-2-2-3-2-6Z"/>',
      armor: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>'
    }
    const body = paths[name] || '<circle cx="12" cy="12" r="7"/>'
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>'
  },

  restMenu() {
    this.ui.openModal('Dinlen', 'Yaralarını sar, zaman geçir ve kaydet', `
      <div style="max-width:560px">
        <p style="font-style:italic;color:#b7a57f;line-height:1.5">Sıcak bir yatak, kapalı bir kapı ve birkaç saatlik unutuluş. Kefaret Vadisi uyurken bile nefes alır.</p>
        <div class="settings-actions" style="margin-top:18px">
          <button class="btn primary" data-action="rest" data-id="8">Sabaha kadar uyu</button>
          <button class="btn" data-action="rest" data-id="4">Dört saat dinlen</button>
          <button class="btn" data-action="rest" data-id="1">Bir saat dinlen</button>
          <button class="btn" data-action="closeModal">Vazgeç</button>
        </div>
        <div class="settings-note" style="margin-top:12px">Uyumak canını ve nefesini yeniler. Otomatik kayıt açıksa oyun burada kaydedilir.</div>
      </div>`)
  },

  rest(hours) {
    const h = Number(hours) || 1
    if (h >= 8) {
      this.world.time = 7
      this.stats.days++
    } else {
      this.world.time += h
      while (this.world.time >= 24) { this.world.time -= 24; this.stats.days++ }
    }
    this.player.health = Math.min(this.player.maxHealth, this.player.health + 25 + h * 8)
    this.player.stamina = this.player.maxStamina
    this.player.bleed = 0
    if (this.settings.autoSave) this.saveGame(false)
    this.ui.closeModal()
    this.ui.toast('Dinlendin. Canın yenilendi, nefesin tazelendi.', 'good', 3800)
  },

  readNotice(id) {
    const city = id === 'ilan_city'
    const text = city
      ? '<p>Demirhisar Meclisi’nin fermanı: Pazar yerinde silah taşımak yasaktır. Hasan Ağa’nın tahıl vergisi bu ay iki katına çıkarılmıştır. Kara Pençe’ye yardım edenler, Lord Orhan’ın adaletiyle yüzleşecektir.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Altında silinmiş bir not: “Kervan yolu üç gün kapalı. Keresteler kuzeye, vergisiz gidecek.”</p>'
      : '<p>Karaağaç İlanları: Demirci Yusuf’un dükkânı yangında kül oldu. Muhtar Bekir, olayla ilgili bilgi verene 20 akçe vaat ediyor. Kara Pençe haydutları orman yolunda görüldü; yolcuların kalabalık gitmesi rica olunur.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Köşeye çiviyle tutturulmuş başka bir kâğıt: “Elif’i gören var mı? İsmail — Hayat Çiftliği.”</p>'
    this.ui.openModal(city ? 'Şehir İlanları' : 'Köy İlanları', 'Mumla kararmış, yağmurla yıkanmış kâğıtlar', text + '<div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')
  },

  readSign(id) {
    const texts = {
      sign_village: 'Kuzeybatı: Karaçam Ormanı ve Sazlı Göl. Doğu: Demirhisar. Güney: Hayat Çiftliği. Yolcular, karanlık bastırmadan hanı bulsun.',
      sign_city: 'Demirhisar Kapısı. Pazar yeri doğuda, kale kuzeyde. Silahlarınızı muhafızlara bildirin.',
      sign_farm: 'Hayat Çiftliği — İsmail’in toprağı. Buğday ambarlarına izinsiz girmek hırsızlıktır.'
    }
    this.ui.openModal('Yol İşareti', 'Yıpranmış ahşap, solmuş boya', '<p style="line-height:1.6">' + (texts[id] || texts.sign_village) + '</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')
  },

  trainDummy() {
    this.audio.whoosh(0.35, 0.7)
    this.player.stamina = Math.min(this.player.maxStamina, this.player.stamina + 8)
    const lines = [
      'Talim kuklasını dövdün. Kılıç kolun biraz daha alıştı.',
      'Nefesini tutup savurdun. Kukla sallandı, sen durmadın.',
      'Birkaç vuruş daha. Ter, çelikten daha iyi öğretir.'
    ]
    this.ui.toast(pick(lines), 'good')
  },

  useTarget() {
    if (!this.hasItem('yolcu_yayi') && !this.hasItem('demir_kilic')) {
      this.ui.toast('Nişan tahtasına bakıyorsun. Elinde bir şey yok.', 'info')
      return
    }
    this.audio.arrow()
    if (chance(0.55)) {
      this.addItem('ok', 1)
      this.ui.toast('Tahtadaki oklardan birini geri aldın. (+1 ok)', 'good')
    } else {
      this.ui.toast('Ok tahtaya saplandı, ucu kırıldı. İyi atış, kötü şans.', 'info')
    }
  },

  handleClue() {
    const q = this.questState.kuller
    if (q.active && !q.done && q.stage === 1) {
      this.advanceQuest('kuller', 2)
      this.ui.openModal('Kül Yığını', 'Demirci Yusuf’un yıkılmış ocağı', '<p>Külün arasında yanmamış bir bez parçası var. Üzerinde koyu lekeler ve taze kan kokusu. Bez, Kara Pençe’nin kamp ateşlerinde kullanılan katranlı çuval bezine benziyor.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Bu bir kaza değil. Biri ocağı kasten yakmış, biri de burada yaralanmış.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Bezi al ve Nurbanu’ya götür</button></div>')
      this.audio.quest()
    } else if (!q.active || q.stage === 0) {
      this.ui.openModal('Kül Yığını', 'Demirci Yusuf’un yıkılmış ocağı', '<p>Kül hâlâ ılık. Ama buraya bakmadan önce annenle konuşmalısın; o, bu yangının ardındaki hikâyeyi biliyor gibi.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Geri çekil</button></div>')
    } else {
      this.ui.openModal('Kül Yığını', 'Demirci Yusuf’un yıkılmış ocağı', '<p>Kül, kömür ve erimiş demir. Burada artık öğrenecek yeni bir şey yok. Nurbanu bezi incelemeyi bekliyor.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')
    }
  },

  handleCage() {
    const q = this.questState.elif
    if (q.active && !q.done && q.stage === 1) {
      const elif = this.npcs.find((n) => n.id === 'elif')
      if (elif && !elif.freed) {
        this.freeElif(elif)
        return
      }
    }
    this.ui.openModal('Kafes', 'Kara Pençe Kampı', '<p>Ahşap kafesin kilidi paslı ama sağlam. İçeride biri varmış gibi saman ezilmiş, küçük bir mendil parçası kalmış. Kafesi zorlamak gürültü çıkarır; kampın ortasında bu iyi bir fikir değil.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Uzaklaş</button></div>')
  },

  tryPickpocket(npc) {
    if (!npc || npc.dead) return
    if (!this.player.crouched) {
      this.ui.toast('Yankesicilik için çömelmelisin. (C)', 'warn')
      return
    }
    const skill = 0.48 + (this.player.crouched ? 0.16 : 0) + (this.reputation.bandit || 0) / 700
    if (chance(clamp(skill, 0.25, 0.86))) {
      const amount = randInt(4, 18)
      this.gold += amount
      this.stats.stolen = (this.stats.stolen || 0) + 1
      this.reputation.bandit = clamp((this.reputation.bandit || 0) + 1, -100, 100)
      this.audio.coin()
      this.ui.toast('Kesesinden ' + amount + ' akçe yürüttün. Kimse fark etmedi.', 'good', 4000)
      this.closeDialogue()
    } else {
      this.commitCrime(2, 'Yankesicilik yaparken yakalandın')
      npc.hostile = true
      npc.aggroed = true
      this.closeDialogue()
      this.ui.toast(npc.name + ' seni yakaladı! Bağırıyor.', 'warn', 4200)
    }
  },

  openShop(npc) {
    this.shopNpc = npc
    if (this.dialogueOpen) {
      this.dialogueOpen = false
      this.ui.el.dialogue.classList.add('hidden')
    }
    this.ui.openModal(npc.name + ' · Ticaret', npc.title || 'Alışveriş', '')
    this.renderShopModal()
  },

  shopRep(npc) {
    if (npc.faction === 'city') return this.reputation.city || 0
    if (npc.faction === 'clergy') return this.reputation.clergy || 0
    return this.reputation.village || 0
  },

  renderShopModal() {
    const npc = this.shopNpc
    if (!npc) return
    const stock = SHOP_STOCK[npc.id] || SHOP_STOCK.suleyman
    const rep = this.shopRep(npc)
    const buyMult = 1.45 - rep / 320
    const sellMult = 0.42 + rep / 650
    let buyRows = ''
    for (const id of stock) {
      const item = ITEMS[id]
      if (!item) continue
      const price = Math.max(1, Math.round(item.value * buyMult))
      buyRows += '<div class="shop-row"><span class="inv-ico">' + this.itemIcon(item.icon) + '</span><span class="shop-name">' + item.name + '</span>' +
        '<span class="shop-price">' + formatCoin(price) + ' akçe</span><button class="btn" data-action="buy" data-id="' + id + '"' + (this.gold < price ? ' disabled' : '') + '>Al</button></div>'
    }
    let sellRows = ''
    const ids = Object.keys(this.inventory).filter((id) => this.hasItem(id) && ITEMS[id])
    ids.sort((a, b) => (ITEMS[a]?.name || '').localeCompare(ITEMS[b]?.name || '', 'tr'))
    for (const id of ids) {
      const item = ITEMS[id]
      const inv = this.inventory[id]
      const price = Math.max(1, Math.round(item.value * sellMult * (inv.stolen ? 0.6 : 1)))
      const equipped = this.player.equipped.weapon === id || this.player.equipped.armor === id || this.player.equipped.bow === id
      sellRows += '<div class="shop-row"><span class="inv-ico">' + this.itemIcon(item.icon) + '</span><span class="shop-name">' + item.name + (inv.stolen ? ' <span class="stolen-tag">Çalıntı</span>' : '') + '</span>' +
        '<span class="shop-price">' + formatCoin(price) + ' akçe</span><button class="btn" data-action="sell" data-id="' + id + '"' + (equipped ? ' disabled title="Kuşanılmış eşya satılamaz"' : '') + '>Sat</button></div>'
    }
    if (!sellRows) sellRows = '<div class="settings-note">Satacak bir şeyin yok.</div>'
    this.ui.el['modal-title'].textContent = npc.name + ' · Ticaret'
    this.ui.el['modal-sub'].textContent = npc.title || 'Alışveriş'
    this.ui.el['modal-content'].innerHTML = '<div class="shop-coin" style="margin-bottom:12px">' + this.itemIcon('coin') + ' Kesende ' + formatCoin(this.gold) + ' akçe</div>' +
      '<div class="shop-columns"><div><div class="shop-col-title">SATIN AL</div>' + buyRows + '</div>' +
      '<div><div class="shop-col-title">SAT</div>' + sellRows + '</div></div>' +
      '<div class="settings-note" style="margin-top:12px">İtibarın fiyatları etkiler. Çalıntı eşya daha az eder; kuşanılmış eşya satılamaz.</div>' +
      '<div class="settings-actions" style="margin-top:12px"><button class="btn" data-action="closeModal">Kapat</button></div>'
  },

  buyItem(id) {
    const item = ITEMS[id]
    if (!item || !this.shopNpc) return
    const price = Math.max(1, Math.round(item.value * (1.45 - this.shopRep(this.shopNpc) / 320)))
    if (this.gold < price) {
      this.ui.toast('Yeterli akçen yok.', 'warn')
      return
    }
    this.gold -= price
    this.addItem(id, 1)
    this.audio.coin()
    this.ui.toast(item.name + ' satın aldın. (−' + price + ' akçe)', 'good')
    this.renderShopModal()
  },

  sellItem(id) {
    const item = ITEMS[id]
    if (!item || !this.shopNpc || !this.hasItem(id)) return
    if (this.player.equipped.weapon === id || this.player.equipped.armor === id || this.player.equipped.bow === id) {
      this.ui.toast('Kuşandığın eşyayı satamazsın.', 'warn')
      return
    }
    const inv = this.inventory[id]
    const price = Math.max(1, Math.round(item.value * (0.42 + this.shopRep(this.shopNpc) / 650) * (inv.stolen ? 0.6 : 1)))
    this.removeItem(id, 1, true)
    this.gold += price
    this.stats.earned = (this.stats.earned || 0) + price
    this.audio.coin()
    this.ui.toast(item.name + ' sattın. (+' + price + ' akçe)', 'good')
    this.renderShopModal()
  },

  changeSetting(key, value) {
    this.settings[key] = value
    if (key === 'music' || key === 'sfx') this.audio.setVolumes(this.settings.music, this.settings.sfx)
    if (key === 'godMode') this.godMode = !!value
    if (key === 'quality') this.applyQuality(value)
    if (key === 'hints') this.ui.el['controls-hint'].style.display = value ? '' : 'none'
    this.saveSettings()
  },

  toggleSetting(key) {
    this.changeSetting(key, !this.settings[key])
    this.ui.refreshPause()
  },

  setQuality(q) {
    this.changeSetting('quality', q)
    this.ui.refreshPause()
  },

  resetSettings() {
    this.settings = { sensitivity: 1, music: 0.55, sfx: 0.8, invertY: false, hints: true, autoSave: true, quality: 'high', godMode: false }
    this.godMode = false
    this.saveSettings()
    this.applySettings()
    this.ui.refreshPause()
    this.ui.toast('Ayarlar varsayılana döndü.', 'good')
  },

  uiAction(action, id, arg) {
    switch (action) {
      case 'select':
        this.selectedItem = id
        this.ui.refreshPause()
        break
      case 'equip':
        this.equipItem(id)
        this.selectedItem = id
        this.ui.refreshPause()
        break
      case 'use':
        this.useItem(id)
        this.ui.refreshPause()
        break
      case 'drop':
        this.dropItem(id)
        break
      case 'travel':
        this.fastTravel(id)
        break
      case 'toggle':
        this.toggleSetting(id)
        break
      case 'quality':
        this.setQuality(id)
        break
      case 'save':
        this.saveSettings()
        this.ui.toast('Ayarlar kaydedildi.', 'good')
        break
      case 'resetSettings':
        this.resetSettings()
        break
      case 'closeModal':
        this.ui.closeModal()
        break
      case 'buy':
        this.buyItem(id)
        break
      case 'sell':
        this.sellItem(id)
        break
      case 'takeLoot':
        this.takeLoot(parseInt(id, 10))
        break
      case 'takeAllLoot':
        this.takeAllLoot()
        break
      case 'rest':
        this.rest(parseFloat(id))
        break
      case 'payFine':
        this.payFine()
        break
      default:
        break
    }
  },

  onEntityDeath(entity) {
    if (!entity) return
    if (entity.def) {
      const npc = entity
      if (npc.id === 'dogan') {
        this.stats.kills = (this.stats.kills || 0) + 1
        if (this.questState.kuller.active && !this.questState.kuller.done) this.advanceQuest('kuller', 5)
        this.addItem('babasinin_cekici', 1)
        this.addItem('hasan_mektubu', 1)
        this.gold += 40
        this.stats.earned = (this.stats.earned || 0) + 40
        npc.lootData = { items: [{ id: 'savas_baltasi', qty: 1 }, { id: 'altin_kupa', qty: 1 }], gold: 35 }
        npc.looted = false
        this.ui.questBanner('Görev Güncellendi', QUESTS.kuller.title, 'Yusuf’un çekicini ve mektubu Muhtar Bekir’e götür.')
        this.ui.toast('Doğan düştü. Yusuf’un çekici ve mühürlü mektup artık sende.', 'quest', 5000)
        this.audio.quest()
      } else if (npc.isEnemy) {
        this.stats.kills = (this.stats.kills || 0) + 1
        this.reputation.village = clamp((this.reputation.village || 0) + 1, -100, 100)
        npc.lootData = {
          items: [{ id: pick(['savas_baltasi', 'avci_bicagi', 'demir_kilic']), qty: 1 }, { id: pick(['bira', 'ekmek', 'sargi_bezi']), qty: 1 }],
          gold: randInt(3, 16)
        }
        npc.looted = false
        this.ui.toast('Kara Pençe üyesi öldü. Cesedi yağmalayabilirsin.', 'good')
      } else {
        this.stats.kills = (this.stats.kills || 0) + 1
        this.commitCrime(5, 'Masum birini öldürdün')
        this.reputation.village = clamp((this.reputation.village || 0) - 20, -100, 100)
        this.reputation.clergy = clamp((this.reputation.clergy || 0) - 10, -100, 100)
        npc.lootData = {
          items: [{ id: pick(['ekmek', 'peynir', 'corba', 'sargi_bezi']), qty: 1 }, { id: 'gumus_yuzuk', qty: chance(0.3) ? 1 : 0 }].filter((i) => i.qty > 0),
          gold: randInt(2, 12)
        }
        npc.looted = false
        this.ui.toast('Bir can aldın. Bu vadide unutulmaz.', 'warn', 4600)
      }
      if (npc.faction === 'guard') this.commitCrime(6, 'Bir muhafızı öldürdün')
      this.audio.death()
      return
    }
    if (entity.loot) {
      entity.lootData = { items: entity.loot.map((l) => ({ id: l.id, qty: l.qty || 1 })), gold: 0 }
      entity.looted = false
    }
    this.audio.death()
  }
}
