import * as THREE from 'three'
import { UI } from './ui.js'
import { initTextures } from './textures.js'
import { createWorld, FAST_TRAVEL_POINTS } from './world/world.js'
import { terrainHeight } from './world/terrain.js'
import { Player } from './player.js'
import { createEntities } from './entities.js'
import { AudioEngine } from './audio.js'
import { ITEMS, QUESTS, NPCS } from './data.js'
import { clamp, rand, chance } from './util.js'

const SAVE_KEY = 'bilal-kralligi-save-v1'
const SETTINGS_KEY = 'bilal-kralligi-settings-v1'

const DEFAULT_SETTINGS = {
  sensitivity: 1,
  music: 0.55,
  sfx: 0.8,
  invertY: false,
  hints: true,
  autoSave: true,
  quality: 'high',
  godMode: false
}

export class Game {
  constructor() {
    this.scene = null
    this.camera = null
    this.renderer = null
    this.world = null
    this.player = null
    this.ui = null
    this.audio = new AudioEngine()
    this.entities = []
    this.npcs = []
    this.animals = []
    this.horse = null
    this.entityInfo = null
    this.projectiles = []
    this.particles = []
    this.tracers = []
    this.bloodGeo = null
    this.bloodMat = null
    this.arrowGeo = null
    this.arrowMat = null
    this.input = { moveX: 0, moveZ: 0, moveMag: 0, sprint: false, lookDX: 0, lookDY: 0 }
    this.touchInput = { x: 0, y: 0, mag: 0 }
    this.keys = new Set()
    this.settings = this.loadSettings()
    this.godMode = !!this.settings.godMode
    this.isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window
    this.started = false
    this.everStarted = false
    this.isPaused = false
    this.dialogueOpen = false
    this.dead = false
    this.endingShown = false
    this.locked = false
    this.inCombat = false
    this.menuAngle = 0
    this.elapsed = 0
    this.lastFrame = 0
    this.autosaveTimer = 0
    this.discoveryTimer = 0
    this.currentInteract = null
    this.inventory = {}
    this.gold = 0
    this.questState = {}
    this.discovered = new Set()
    this.seenPlaces = new Set()
    this.stats = { kills: 0, stolen: 0, fines: 0, distance: 0, days: 1, earned: 0 }
    this.reputation = {}
    this.crime = { wanted: 0, bounty: 0, decay: 0, log: [] }
    this.flags = {}
    this.currentLoot = null
    this.shopNpc = null
    this.selectedItem = null
    this.resetStateData()
    this.loop = this.loop.bind(this)
    this.onResize = this.onResize.bind(this)
    this.onMouseMove = this.onMouseMove.bind(this)
    window.addEventListener('resize', this.onResize)
    window.addEventListener('orientationchange', this.onResize)
    window.addEventListener('mousemove', this.onMouseMove)
    window.addEventListener('mouseup', (e) => this.onMouseUp(e))
    window.addEventListener('keydown', (e) => this.onKeyDown(e))
    window.addEventListener('keyup', (e) => this.onKeyUp(e))
  }

  loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
    } catch (e) { /* yoksay */ }
    return { ...DEFAULT_SETTINGS }
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)) } catch (e) { /* yoksay */ }
  }

  resetStateData() {
    this.inventory = {}
    this.gold = 0
    this.questState = {}
    for (const id of Object.keys(QUESTS)) this.questState[id] = { stage: 0, active: false, done: false }
    this.reputation = { village: 12, city: 0, clergy: 6, guard: 0, bandit: -45 }
    this.crime = { wanted: 0, bounty: 0, decay: 0, log: [] }
    this.stats = { kills: 0, stolen: 0, fines: 0, distance: 0, days: 1, earned: 0 }
    this.discovered = new Set(['village', 'tavern', 'citygate'])
    this.seenPlaces = new Set(['village'])
    this.flags = {}
    this.currentLoot = null
    this.shopNpc = null
    this.selectedItem = null
  }

  async boot() {
    this.ui = new UI(this)
    window.__bilal = this
    this.ui.setProgress(6, 'Toprak ve taş işleniyor...')
    await this.frame()

    this.setupRenderer()
    this.ui.setProgress(18, 'Kumaş, deri ve demir dokunuyor...')
    await this.frame()

    initTextures(this.renderer)
    this.ui.setProgress(34, 'Vadiye hayat veriliyor...')
    await this.frame()

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x0a0f16)
    this.scene.fog = new THREE.FogExp2(0xb8b4a4, 0.0036)
    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.06, 900)
    this.camera.rotation.order = 'YXZ'

    this.world = createWorld(this.scene, this.renderer)
    this.world.time = 9
    this.ui.setProgress(66, 'Köyler, yollar ve kaleler kuruluyor...')
    await this.frame()

    this.player = new Player(this, this.camera)
    this.entities = []
    this.entityInfo = createEntities(this, NPCS)
    this.npcs = this.entityInfo.npcs
    this.horse = this.entityInfo.horse
    this.animals = this.entityInfo.animals
    this.ui.setProgress(84, 'İnsanlar, hayvanlar ve hikâyeler yerleşiyor...')
    await this.frame()

    this.setupCustomInteractables()
    this.setupParticles()
    this.setupTouchControls()
    this.applySettings()
    this.ui.setProgress(100, 'Kefaret Vadisi hazır.')
    await new Promise((resolve) => setTimeout(resolve, 420))
    this.ui.hideLoading()
    this.ui.showStart(!!localStorage.getItem(SAVE_KEY))
    this.loop()

    if (sessionStorage.getItem('bilal-autostart') === '1') {
      sessionStorage.removeItem('bilal-autostart')
      this.startNewGame()
    }
  }

  frame() {
    return new Promise((resolve) => requestAnimationFrame(() => resolve()))
  }

  setupRenderer() {
    const app = document.getElementById('app')
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false })
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.autoClear = false
    this.renderer.setClearColor(0x0a0f16, 1)
    this.renderer.domElement.setAttribute('aria-label', 'Kefaret Vadisi oyun alanı')
    app.appendChild(this.renderer.domElement)
    this.renderer.domElement.addEventListener('mousedown', (e) => this.onMouseDown(e))
    this.renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault())
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.renderer.domElement
    })
  }

  setupParticles() {
    this.bloodGeo = new THREE.SphereGeometry(0.055, 5, 4)
    this.bloodMat = new THREE.MeshBasicMaterial({ color: 0x64110c, transparent: true, opacity: 0.92 })
    this.arrowGeo = new THREE.CylinderGeometry(0.014, 0.02, 0.72, 4)
    this.arrowMat = new THREE.MeshStandardMaterial({ color: 0x6b4c2c, roughness: 0.9 })
  }

  applySettings() {
    this.settings.sensitivity = clamp(Number(this.settings.sensitivity) || 1, 0.15, 2.5)
    this.settings.music = clamp(Number(this.settings.music) ?? 0.55, 0, 1)
    this.settings.sfx = clamp(Number(this.settings.sfx) ?? 0.8, 0, 1)
    this.godMode = !!this.settings.godMode
    this.audio.setVolumes(this.settings.music, this.settings.sfx)
    this.applyQuality(this.settings.quality)
  }

  applyQuality(q) {
    if (!this.renderer) return
    const ratio = q === 'low' ? 1 : q === 'medium' ? Math.min(window.devicePixelRatio || 1, 1.4) : Math.min(window.devicePixelRatio || 1, 1.9)
    this.renderer.setPixelRatio(ratio)
    this.renderer.shadowMap.enabled = q !== 'low'
    if (this.world?.sky?.sun) this.world.sky.sun.castShadow = q !== 'low'
    this.renderer.setSize(window.innerWidth, window.innerHeight)
  }

  startNewGame() {
    if (this.everStarted) {
      sessionStorage.setItem('bilal-autostart', '1')
      location.reload()
      return
    }
    this.everStarted = true
    this.audio.init()
    this.resetStateData()
    this.questState.kuller.active = true
    this.resetPlayer()
    this.gold = 24
    this.inventory = {
      eski_pala: { qty: 1, durability: 78 },
      yolcu_yelegi: { qty: 1, durability: 68 },
      yolcu_yayi: { qty: 1, durability: 85 },
      ok: { qty: 12, durability: 100 },
      ekmek: { qty: 3, durability: 100 },
      peynir: { qty: 1, durability: 100 },
      sargi_bezi: { qty: 2, durability: 100 },
      mesale: { qty: 2, durability: 100 },
      maymuncuk: { qty: 1, durability: 100 },
      corba: { qty: 1, durability: 100 }
    }
    this.world.time = 9
    this.stats.days = 1
    this.ui.hideStart()
    this.ui.hideDeath()
    this.ui.hideEnding()
    this.ui.showHUD()
    this.ui.toast('Karaağaç Köyü\'nde uyandın. Annen Aysel seni bekliyor.', 'quest', 4800)
    this.ui.questBanner('Ana Görev', QUESTS.kuller.title, QUESTS.kuller.stages[0].obj)
    this.isPaused = false
    this.dialogueOpen = false
    this.dead = false
    this.endingShown = false
    this.started = true
    this.requestLock()
  }

  resetPlayer() {
    const p = this.player
    if (!p) return
    p.position.set(-56.5, terrainHeight(-56.5, 51), 51)
    p.yaw = 2.55
    p.pitch = -0.04
    p.velocity.set(0, 0, 0)
    p.health = p.maxHealth
    p.stamina = p.maxStamina
    p.bleed = 0
    p.crouched = false
    p.mounted = false
    p.blocking = false
    p.torchOn = false
    p.bowMode = false
    p.drawing = false
    p.attackTimer = 0
    p.dodgeTime = 0
    p.equipped = { weapon: 'eski_pala', armor: 'yolcu_yelegi', bow: 'yolcu_yayi' }
    if (this.horse) {
      this.horse.mounted = false
      this.horse.root.visible = true
      this.horse.pos.set(this.horse.home[0], terrainHeight(this.horse.home[0], this.horse.home[1]), this.horse.home[1])
      this.horse.root.position.copy(this.horse.pos)
    }
    this.ui.setCrouch(false)
    this.ui.setWeaponMode('melee')
  }

  continueGame() {
    if (!localStorage.getItem(SAVE_KEY)) {
      this.ui.toast('Kayıt bulunamadı. Yeni bir oyun başlat.', 'warn')
      return
    }
    this.everStarted = true
    this.audio.init()
    this.started = true
    this.loadGame(true)
  }

  quitToMenu() {
    this.started = false
    this.isPaused = true
    this.dialogueOpen = false
    this.exitLock()
    this.ui.hideHUD()
    this.ui.el.pause.classList.add('hidden')
    this.ui.el.modal.classList.add('hidden')
    this.ui.el.dialogue.classList.add('hidden')
    this.ui.hideDeath()
    this.ui.hideEnding()
    this.ui.showStart(!!localStorage.getItem(SAVE_KEY))
    this.menuAngle = 0
  }

  openPause(tab = 'inventory') {
    if (!this.started) return
    this.ui.openPause(tab)
  }

  closePause() {
    this.ui.closePause()
  }

  openStartSettings() {
    this.ui.openModal('Ayarlar', 'Tercihlerin bu tarayıcıda saklanır', this.ui.settingsHTML())
  }

  requestLock() {
    if (!this.started || this.isPaused || this.dialogueOpen || this.dead || this.endingShown || this.isTouch) return
    if (!this.renderer || document.pointerLockElement === this.renderer.domElement) return
    try {
      const p = this.renderer.domElement.requestPointerLock()
      if (p && p.catch) p.catch(() => {})
    } catch (e) { /* tarayıcı izin vermeyebilir */ }
  }

  exitLock() {
    if (document.pointerLockElement) {
      try { document.exitPointerLock() } catch (e) { /* yoksay */ }
    }
  }

  onResize() {
    if (!this.renderer || !this.camera) return
    const w = window.innerWidth
    const h = window.innerHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    if (this.player?.vmCamera) {
      this.player.vmCamera.aspect = w / h
      this.player.vmCamera.updateProjectionMatrix()
    }
    this.renderer.setSize(w, h)
  }

  onMouseDown(e) {
    if (!this.started || this.isPaused || this.dialogueOpen || this.dead || this.endingShown) return
    if (!this.locked && !this.isTouch) {
      this.requestLock()
      return
    }
    if (e.button === 0) {
      if (this.player.bowMode) this.player.startDraw()
      else this.player.lightAttack()
    } else if (e.button === 2) {
      this.player.startBlock()
    }
  }

  onMouseUp(e) {
    if (!this.started || !this.player) return
    if (e.button === 0 && this.player.bowMode) this.player.releaseDraw()
    if (e.button === 2) this.player.stopBlock()
  }

  onMouseMove(e) {
    if (!this.started || this.isPaused || this.dialogueOpen || this.dead || this.endingShown) return
    if (!this.locked) return
    this.input.lookDX += clamp(e.movementX || 0, -160, 160)
    this.input.lookDY += clamp(e.movementY || 0, -160, 160) * (this.settings.invertY ? -1 : 1)
  }

  onKeyDown(e) {
    if (!this.started) return
    const tag = (e.target?.tagName || '').toLowerCase()
    if (['input', 'select', 'textarea'].includes(tag)) return
    if (e.code === 'Escape') {
      if (this.dialogueOpen) { this.closeDialogue(); return }
      if (!this.ui.el.modal.classList.contains('hidden')) { this.ui.closeModal(); return }
      if (this.isPaused) this.closePause()
      else this.openPause('inventory')
      return
    }
    if (this.isPaused || this.dialogueOpen || this.dead || this.endingShown) return
    this.keys.add(e.code)
    if (['Tab', 'Space', 'KeyE', 'KeyC', 'KeyF', 'KeyQ', 'KeyX', 'KeyM', 'KeyJ'].includes(e.code)) e.preventDefault()
    if (e.code === 'Tab') this.openPause('inventory')
    else if (e.code === 'KeyM') this.openPause('map')
    else if (e.code === 'KeyJ') this.openPause('journal')
    else if (e.code === 'KeyE') this.performInteract()
    else if (e.code === 'KeyC') this.player.toggleCrouch()
    else if (e.code === 'KeyF') this.player.toggleTorch()
    else if (e.code === 'KeyQ') this.player.toggleBow()
    else if (e.code === 'KeyX') this.player.heavyAttack()
    else if (e.code === 'Space') this.player.dodge()
  }

  onKeyUp(e) {
    this.keys.delete(e.code)
  }

  updateKeyboardInput() {
    const k = this.keys
    let mx = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0)
    let mz = (k.has('KeyS') ? 1 : 0) - (k.has('KeyW') ? 1 : 0)
    let mag = Math.hypot(mx, mz)
    if (this.touchInput.mag > 0.08) {
      mx = this.touchInput.x
      mz = this.touchInput.y
      mag = Math.min(1, this.touchInput.mag)
    }
    if (mag > 1) { mx /= mag; mz /= mag; mag = 1 }
    this.input.moveX = mx
    this.input.moveZ = mz
    this.input.moveMag = mag
    this.input.sprint = k.has('ShiftLeft') || k.has('ShiftRight') || this.touchInput.mag > 0.93
  }

  loop(now) {
    requestAnimationFrame(this.loop)
    if (!Number.isFinite(now)) now = performance.now()
    if (!Number.isFinite(this.lastFrame)) this.lastFrame = now
    let dt = (now - this.lastFrame) / 1000
    if (!Number.isFinite(dt)) dt = 0
    dt = Math.min(0.05, Math.max(0, dt))
    this.lastFrame = now
    this.elapsed += dt
    this.update(dt, this.elapsed)
  }

  update(dt, elapsed) {
    if (!this.started) {
      this.updateMenu(dt, elapsed)
      return
    }
    if (!this.isPaused && !this.dialogueOpen && !this.dead && !this.endingShown) {
      this.updateTime(dt)
      this.updateKeyboardInput()
      this.player.update(dt, this.input, elapsed)
      this.updateEntities(dt, elapsed)
      this.updateProjectiles(dt)
      this.updateParticles(dt)
      this.updateTracers(dt)
      this.updateInteraction()
      this.updateCrime(dt)
      this.updateDiscovery(dt)
      const spd = Math.hypot(this.player.velocity.x, this.player.velocity.z)
      this.stats.distance += spd * dt
      this.autosaveTimer += dt
      if (this.settings.autoSave && this.autosaveTimer > 200) {
        this.autosaveTimer = 0
        this.saveGame(false)
      }
    } else {
      this.input.moveX = 0
      this.input.moveZ = 0
      this.input.moveMag = 0
      this.player.update(dt, this.input, elapsed)
    }
    this.input.lookDX = 0
    this.input.lookDY = 0
    this.world.update(dt, elapsed, this.world.time, this.player.position, this.camera)
    this.audio.update(dt, { night: this.world.sky.state.night, combat: this.inCombat, paused: this.isPaused })
    this.ui.updateHUD()
    this.render()
  }

  updateMenu(dt, elapsed) {
    this.menuAngle += dt * 0.055
    const cx = -60
    const cz = 45
    const r = 31
    const cy = terrainHeight(cx, cz)
    this.camera.position.set(cx + Math.cos(this.menuAngle) * r, cy + 9.5 + Math.sin(this.menuAngle * 0.7) * 1.2, cz + Math.sin(this.menuAngle) * r)
    this.camera.lookAt(cx + Math.cos(this.menuAngle + 1.7) * 8, cy + 3.2, cz + Math.sin(this.menuAngle + 1.7) * 8)
    if (this.player) {
      this.updateEntities(dt, elapsed)
    }
    this.world.update(dt, elapsed, 9.15, this.player ? this.player.position : this.camera.position, this.camera)
    this.audio.update(dt, { night: 0, combat: false, paused: true })
    this.render()
  }

  render() {
    if (!this.renderer || !this.scene || !this.camera) return
    this.renderer.clear()
    this.renderer.render(this.scene, this.camera)
    if (this.started && this.player) {
      this.renderer.clearDepth()
      this.renderer.render(this.player.vmScene, this.player.vmCamera)
    }
  }

  updateTime(dt) {
    const prev = this.world.time
    this.world.time += dt * 0.02
    if (this.world.time >= 24) {
      this.world.time -= 24
      this.stats.days++
    }
    if (this.world.time < prev && prev > 23.5) this.stats.days++
  }

  updateEntities(dt, elapsed) {
    for (const e of this.entities) {
      if (!e.update) continue
      e.update(dt, elapsed, this.world.time, this.player.position)
    }
    if (this.horse) {
      if (this.player.mounted) {
        this.horse.root.visible = false
        this.horse.pos.copy(this.player.position)
      } else {
        this.horse.root.visible = true
      }
    }
    this.inCombat = this.npcs.some((n) => !n.dead && n.hostile && n.pos.distanceTo(this.player.position) < 24)
  }

  updateInteraction() {
    if (!this.player || this.isPaused || this.dialogueOpen) return
    const p = this.player.position
    let best = null
    let bestD = 3.4
    for (const it of this.world.interactables) {
      if (!it.object.visible) continue
      const d = Math.hypot(it.position.x - p.x, it.position.z - p.z)
      if (d < bestD && Math.abs(it.position.y - p.y) < 4) {
        bestD = d
        best = { kind: 'world', ref: it, data: it.data }
      }
    }
    for (const e of this.entities) {
      if (!e.pos || !e.getInteractData) continue
      if (e.looted) continue
      if (this.player.mounted && e === this.horse) continue
      const d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z)
      if (d < bestD) {
        const data = e.getInteractData()
        if (!data) continue
        bestD = d
        best = { kind: 'entity', ref: e, data }
      }
    }
    this.currentInteract = best
    if (best) this.ui.showInteract(best.data.label)
    else this.ui.hideInteract()
  }

  performInteract() {
    if (!this.currentInteract || this.isPaused || this.dialogueOpen) return
    const { kind, ref, data } = this.currentInteract
    this.ui.hideInteract()
    if (kind === 'entity') {
      const e = ref
      if (data.type === 'npc') this.openNpcDialogue(e)
      else if (data.type === 'horse') this.player.mounted ? this.dismountHorse() : this.mountHorse(e)
      else if (data.type === 'corpse') this.openLootEntity(e)
      else if (data.type === 'captive') this.openElifDialogue(e)
      return
    }
    this.handleInteractable(ref, data)
  }

  playerAttack(type) {
    if (!this.started) return
    const p = this.player
    const weapon = ITEMS[p.equipped.weapon]
    const base = weapon?.damage || 10
    const mult = type === 'heavy' ? 1.65 : 1
    const reach = type === 'heavy' ? 3.15 : 2.55
    const fx = -Math.sin(p.yaw)
    const fz = -Math.cos(p.yaw)
    let best = null
    let bestD = reach
    for (const e of this.entities) {
      if (!e.pos || e.dead || !e.takeDamage) continue
      const dx = e.pos.x - p.position.x
      const dz = e.pos.z - p.position.z
      const d = Math.hypot(dx, dz)
      if (d > reach || d < 0.01) continue
      const dot = (dx / d) * fx + (dz / d) * fz
      if (dot < 0.32) continue
      if (d < bestD) { bestD = d; best = e }
    }
    if (!best) return
    const dmg = base * mult * rand(0.85, 1.18)
    const wasEnemy = !!best.isEnemy
    best.takeDamage(dmg, 'player')
    this.ui.hitMarker()
    this.camShake(type === 'heavy' ? 0.16 : 0.08)
    this.damageWeapon(type === 'heavy' ? 2 : 1)
    if (best.def && !best.isEnemy && !wasEnemy && !best.crimeReported) {
      best.crimeReported = true
      this.commitCrime(3, 'Bir köylüye saldırdın')
      this.reputation.village = Math.max(-100, this.reputation.village - 6)
    }
  }

  playerShoot(power) {
    if (!this.started) return
    if (!this.hasItem('ok')) { this.ui.toast('Okun kalmadı.', 'warn'); return }
    this.removeItem('ok', 1, true)
    const origin = this.camera.position.clone()
    const dir = new THREE.Vector3()
    this.camera.getWorldDirection(dir)
    let best = null
    let bestT = 90
    for (const e of this.entities) {
      if (!e.pos || e.dead || !e.takeDamage) continue
      const center = e.pos.clone()
      center.y += e.isEnemy || e.def ? 1.2 : 0.55
      const to = center.clone().sub(origin)
      const t = to.dot(dir)
      if (t < 0.5 || t > 90) continue
      const closest = origin.clone().addScaledVector(dir, t)
      if (closest.distanceTo(center) < 0.72 && t < bestT) {
        bestT = t
        best = e
      }
    }
    const end = origin.clone().addScaledVector(dir, best ? bestT : 55)
    this.spawnTracer(origin, end, 0xe6d2a8)
    this.audio.bow()
    if (best) {
      const bow = ITEMS[this.player.equipped.bow]
      const dmg = (bow?.damage || 18) * (0.55 + power * 0.85) * rand(0.9, 1.15)
      const wasEnemy = !!best.isEnemy
      best.takeDamage(dmg, 'player')
      this.ui.hitMarker()
      if (best.def && !best.isEnemy && !wasEnemy && !best.crimeReported) {
        best.crimeReported = true
        this.commitCrime(3, 'Bir köylüyü vurdun')
      }
    }
  }

  enemyShoot(npc, playerPos) {
    const start = npc.pos.clone()
    start.y += 1.35
    const target = playerPos.clone()
    target.y += 1.15
    target.x += rand(-0.45, 0.45)
    target.z += rand(-0.45, 0.45)
    const dir = target.sub(start).normalize()
    const mesh = new THREE.Mesh(this.arrowGeo, this.arrowMat)
    mesh.position.copy(start)
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    mesh.castShadow = false
    this.scene.add(mesh)
    this.projectiles.push({ mesh, vel: dir.multiplyScalar(31), life: 1.8, damage: npc.damage * 0.85, origin: start.clone() })
    this.audio.arrow()
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i]
      pr.mesh.position.addScaledVector(pr.vel, dt)
      pr.life -= dt
      const pc = this.player.position.clone()
      pc.y += 1.15
      if (pr.mesh.position.distanceTo(pc) < 0.95) {
        this.player.takeDamage(pr.damage, { pos: pr.origin })
        this.scene.remove(pr.mesh)
        this.projectiles.splice(i, 1)
        continue
      }
      if (pr.life <= 0 || pr.mesh.position.y < terrainHeight(pr.mesh.position.x, pr.mesh.position.z) + 0.05) {
        this.scene.remove(pr.mesh)
        this.projectiles.splice(i, 1)
      }
    }
  }

  spawnBlood(pos, n = 8) {
    if (!this.bloodGeo) return
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(this.bloodGeo, this.bloodMat)
      m.position.copy(pos)
      m.scale.setScalar(rand(0.6, 1.5))
      this.scene.add(m)
      this.particles.push({
        mesh: m,
        vel: new THREE.Vector3(rand(-2.2, 2.2), rand(1.2, 4.2), rand(-2.2, 2.2)),
        life: rand(0.45, 0.9),
        maxLife: 0.9
      })
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.vel.y -= 13 * dt
      p.mesh.position.addScaledVector(p.vel, dt)
      p.life -= dt
      p.mesh.scale.multiplyScalar(1 - dt * 1.2)
      if (p.life <= 0) {
        this.scene.remove(p.mesh)
        this.particles.splice(i, 1)
      }
    }
  }

  spawnTracer(from, to, color = 0xffffff) {
    const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()])
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.8 })
    const line = new THREE.Line(geo, mat)
    this.scene.add(line)
    this.tracers.push({ line, life: 0.16, maxLife: 0.16 })
  }

  updateTracers(dt) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i]
      t.life -= dt
      t.line.material.opacity = Math.max(0, t.life / t.maxLife) * 0.8
      if (t.life <= 0) {
        this.scene.remove(t.line)
        t.line.geometry.dispose()
        t.line.material.dispose()
        this.tracers.splice(i, 1)
      }
    }
  }

  camShake(v) {
    if (this.player) this.player.shake = Math.max(this.player.shake, v)
  }

  mountHorse(horse) {
    if (!horse || this.player.mounted) return
    this.player.mounted = true
    this.player.crouched = false
    horse.mounted = true
    horse.root.visible = false
    this.player.position.copy(horse.pos)
    this.player.position.y = terrainHeight(horse.pos.x, horse.pos.z)
    this.ui.setCrouch(false)
    this.audio.horse()
    this.ui.toast('Karabatak\'a bindin. Açık arazide dörtnala gidebilirsin.', 'good')
    this.ui.hideInteract()
  }

  dismountHorse() {
    if (!this.player.mounted) return
    const horse = this.horse
    this.player.mounted = false
    horse.mounted = false
    horse.root.visible = true
    const side = 1.6
    horse.pos.set(
      this.player.position.x + Math.cos(this.player.yaw) * side,
      terrainHeight(this.player.position.x + Math.cos(this.player.yaw) * side, this.player.position.z - Math.sin(this.player.yaw) * side),
      this.player.position.z - Math.sin(this.player.yaw) * side
    )
    horse.root.position.copy(horse.pos)
    this.audio.horse()
    this.ui.toast('Attan indin. Karabatak seni bekleyecek.', 'info')
  }

  onPlayerDeath() {
    if (this.dead || this.godMode) return
    this.dead = true
    this.isPaused = true
    this.exitLock()
    this.audio.death()
    this.ui.showDeath('Kefaret Vadisi acımasızdır. Toprağa karışan her hikâye, bir başkasının borcudur.')
  }

  respawn() {
    const p = this.player
    this.dead = false
    this.isPaused = false
    this.endingShown = false
    this.ui.hideDeath()
    this.ui.hideEnding()
    const loss = Math.floor(this.gold * 0.12)
    this.gold = Math.max(0, this.gold - loss)
    this.crime.wanted = 0
    this.crime.bounty = 0
    this.crime.decay = 0
    p.position.set(-56.5, terrainHeight(-56.5, 51), 51)
    p.yaw = 2.55
    p.health = 60
    p.stamina = p.maxStamina
    p.bleed = 0
    p.mounted = false
    p.velocity.set(0, 0, 0)
    if (this.horse) {
      this.horse.mounted = false
      this.horse.root.visible = true
    }
    this.ui.toast('Köyde uyandın. ' + (loss > 0 ? loss + ' akçe kaybettin. ' : '') + 'Yaraların sarıldı.', 'warn', 4600)
    this.requestLock()
  }

  showEnding() {
    if (this.endingShown) return
    this.endingShown = true
    this.isPaused = true
    this.exitLock()
    const text = 'Karaağaç\'ın külü savruldu. Hasan Ağa\'nın mührü Lord Orhan\'ın masasında, Yusuf\'un çekici yeniden ocağın yanında. Köylüler artık adını fısıldarken korkuyla değil, umutla anıyor. Ama Kefaret Vadisi\'nde hiçbir zafer masum değildir: verdiğin her karar, birinin ekmeğinden ya da birinin kanından çıktı.'
    this.ui.showEnding(text, [
      ['Düşman', this.stats.kills],
      ['Akçe', this.gold],
      ['İtibar', this.reputation.village],
      ['Gün', this.stats.days],
      ['Suç', this.crime.log.length]
    ])
    this.audio.levelUp()
  }

  saveGame(manual = false) {
    if (!this.started || !this.player) return
    const p = this.player
    const data = {
      version: 1,
      time: this.world.time,
      pos: [p.position.x, p.position.z],
      yaw: p.yaw,
      pitch: p.pitch,
      health: p.health,
      stamina: p.stamina,
      equipped: { ...p.equipped },
      inventory: this.inventory,
      gold: this.gold,
      questState: this.questState,
      discovered: [...this.discovered],
      seenPlaces: [...this.seenPlaces],
      stats: this.stats,
      reputation: this.reputation,
      crime: this.crime,
      flags: this.flags,
      horse: this.horse ? { pos: [this.horse.pos.x, this.horse.pos.z], mounted: this.horse.mounted } : null,
      settings: this.settings
    }
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data))
      if (manual) this.ui.toast('Oyun kaydedildi.', 'good')
      else this.ui.toast('Otomatik kayıt alındı.', 'info', 2200)
    } catch (e) {
      this.ui.toast('Kayıt yazılamadı. Tarayıcı depolaması dolu olabilir.', 'warn')
    }
  }

  loadGame(silent = false) {
    let data = null
    try {
      const raw = localStorage.getItem(SAVE_KEY)
      if (raw) data = JSON.parse(raw)
    } catch (e) { data = null }
    if (!data) {
      this.ui.toast('Kayıt bulunamadı.', 'warn')
      return false
    }
    if (!this.player) return false
    if (!this.started) {
      this.started = true
      this.ui.hideStart()
      this.ui.showHUD()
    }
    this.resetStateData()
    this.questState = data.questState || this.questState
    this.inventory = data.inventory || {}
    this.gold = data.gold || 0
    this.discovered = new Set(data.discovered || ['village', 'tavern', 'citygate'])
    this.seenPlaces = new Set(data.seenPlaces || ['village'])
    this.stats = { ...this.stats, ...(data.stats || {}) }
    this.reputation = { ...this.reputation, ...(data.reputation || {}) }
    this.crime = { wanted: 0, bounty: 0, decay: 0, log: [], ...(data.crime || {}) }
    this.flags = data.flags || {}
    if (data.settings) {
      this.settings = { ...this.settings, ...data.settings }
      this.saveSettings()
      this.applySettings()
    }
    const p = this.player
    p.position.set(data.pos[0], terrainHeight(data.pos[0], data.pos[1]), data.pos[1])
    p.yaw = data.yaw || 0
    p.pitch = data.pitch || 0
    p.health = clamp(data.health ?? 100, 1, p.maxHealth)
    p.stamina = clamp(data.stamina ?? 100, 0, p.maxStamina)
    p.bleed = 0
    p.mounted = false
    p.velocity.set(0, 0, 0)
    p.equipped = data.equipped || { weapon: 'eski_pala', armor: 'yolcu_yelegi', bow: 'yolcu_yayi' }
    this.world.time = data.time ?? 9
    this.stats.days = this.stats.days || 1
    if (this.horse && data.horse) {
      this.horse.mounted = false
      this.horse.root.visible = true
      this.horse.pos.set(data.horse.pos[0], terrainHeight(data.horse.pos[0], data.horse.pos[1]), data.horse.pos[1])
      this.horse.root.position.copy(this.horse.pos)
    }
    this.ui.hideDeath()
    this.ui.hideEnding()
    this.ui.el.modal.classList.add('hidden')
    this.ui.el.pause.classList.add('hidden')
    this.dead = false
    this.endingShown = false
    this.isPaused = false
    this.dialogueOpen = false
    if (!silent) this.ui.toast('Kayıt yüklendi.', 'good')
    this.requestLock()
    return true
  }
}
