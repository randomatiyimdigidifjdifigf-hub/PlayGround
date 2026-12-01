import { ITEMS, QUESTS } from './data.js';
import { clamp, formatClock, dayName, dist } from './utils.js';

const SCREEN_FOR_STATE = {
  menu: 'startScreen', paused: 'pauseMenu', inventory: 'inventoryScreen', map: 'mapScreen',
  journal: 'journalScreen', dialogue: 'dialogueScreen', trade: 'tradeScreen', loot: 'lootScreen',
  dead: 'deathScreen', victory: 'victoryScreen', settings: 'settingsScreen',
  controls: 'controlsScreen', loading: 'loadingScreen'
};
const ALL_SCREENS = ['startScreen', 'pauseMenu', 'inventoryScreen', 'mapScreen', 'journalScreen',
  'dialogueScreen', 'tradeScreen', 'lootScreen', 'deathScreen', 'victoryScreen',
  'settingsScreen', 'controlsScreen', 'loadingScreen'];

const EQUIP_SLOTS = [
  ['weapon', 'SİLAH'], ['shield', 'KALKAN'], ['armor', 'ZIRH'],
  ['helmet', 'BAŞLIK'], ['boots', 'ÇİZME'], ['torch', 'MEŞALE']
];

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

export class UI {
  constructor(game) {
    this.game = game;
    this.$ = id => document.getElementById(id);
    this.selectedIndex = -1;
    this.itemEntries = [];
    this.tradeNpc = null;
    this.lootContainer = null;
    this.lastHud = 0;
    this.lastCompass = 0;
    this.notifId = 0;
    this.dialogueOptions = [];
    this.mapLocations = [];
    this.returnState = 'playing';
    this.bindStatic();
    this.bindSettings();
    this.bindTouch();
    this.bindLists();
  }

  /* ------------------------------------------------------------ */
  /* Bağlantılar                                                   */
  /* ------------------------------------------------------------ */
  bindStatic() {
    const g = this.game;
    this.$('btnNewGame').addEventListener('click', () => g.startNewGame());
    this.$('btnContinue').addEventListener('click', () => g.loadGame());
    this.$('btnSettings').addEventListener('click', () => this.openSettings());
    this.$('btnControls').addEventListener('click', () => g.setState('controls'));

    document.querySelectorAll('#pauseMenu [data-menu]').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.menu;
        if (action === 'resume') g.setState('playing');
        else if (action === 'inventory') this.openInventory();
        else if (action === 'map') this.openMap();
        else if (action === 'journal') this.openJournal();
        else if (action === 'save') g.saveGame(true);
        else if (action === 'load') g.loadGame();
        else if (action === 'settings') this.openSettings();
        else if (action === 'controls') g.setState('controls');
        else if (action === 'quit') g.quitToMenu();
      });
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const what = btn.dataset.close;
        if (what === 'loot') g.closeLoot();
        else if (what === 'trade') g.closeTrade();
        else g.setState('playing');
      });
    });

    this.$('btnRespawn').addEventListener('click', () => g.respawnPlayer());
    this.$('btnDeathMenu').addEventListener('click', () => g.quitToMenu());
    this.$('btnVictoryContinue').addEventListener('click', () => g.setState('playing'));
    this.$('btnVictoryMenu').addEventListener('click', () => g.quitToMenu());

    this.$('lootAll').addEventListener('click', () => g.takeAllLoot());
  }

  bindLists() {
    this.$('itemGrid').addEventListener('click', e => {
      const card = e.target.closest('.item-card');
      if (!card) return;
      this.selectedIndex = Number(card.dataset.index);
      this.renderInventory();
    });
    this.$('itemActions').addEventListener('click', e => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const entry = this.itemEntries[this.selectedIndex];
      if (!entry) return;
      const act = btn.dataset.act;
      if (act === 'equip') this.game.equipItem(entry.id);
      else if (act === 'use') this.game.useItem(entry);
      else if (act === 'drop') this.game.dropItem(entry);
      else if (act === 'inspect') this.toast(ITEMS[entry.id]?.desc || 'Sıradan bir eşya.', '');
      this.renderInventory();
    });
    this.$('equipSlots').addEventListener('click', e => {
      const slot = e.target.closest('.equip-slot');
      if (!slot) return;
      const key = slot.dataset.slot;
      const id = key === 'weapon' ? this.game.player.weaponId : key === 'shield' ? this.game.player.shieldId :
        key === 'armor' ? this.game.player.armorId : key === 'helmet' ? this.game.player.helmetId :
          key === 'boots' ? this.game.player.bootsId : null;
      if (!id) { this.toast('Bu yuva boş.'); return; }
      const idx = this.itemEntries.findIndex(x => x.id === id);
      if (idx >= 0) { this.selectedIndex = idx; this.renderInventory(); }
      else this.toast(ITEMS[id]?.name || id);
    });

    this.$('merchantItems').addEventListener('click', e => {
      const row = e.target.closest('.trade-row');
      if (!row || row.classList.contains('disabled')) return;
      this.game.buyItem(this.tradeNpc, row.dataset.id);
      this.renderTrade();
    });
    this.$('playerItems').addEventListener('click', e => {
      const row = e.target.closest('.trade-row');
      if (!row || row.classList.contains('disabled')) return;
      this.game.sellItem(this.tradeNpc, Number(row.dataset.index));
      this.renderTrade();
    });
    this.$('lootItems').addEventListener('click', e => {
      const row = e.target.closest('.trade-row');
      if (!row || row.classList.contains('disabled')) return;
      this.game.takeLootItem(this.lootContainer, Number(row.dataset.index));
      this.renderLoot();
    });
    this.$('dlgOptions').addEventListener('click', e => {
      const btn = e.target.closest('.dlg-option');
      if (!btn) return;
      const opt = this.dialogueOptions[Number(btn.dataset.index)];
      if (opt && opt.action) opt.action();
    });
    this.$('locationList').addEventListener('click', e => {
      const btn = e.target.closest('.loc-btn');
      if (!btn || btn.disabled) return;
      const loc = this.mapLocations[Number(btn.dataset.index)];
      if (loc) this.game.fastTravel(loc);
    });
  }

  bindSettings() {
    const g = this.game;
    const pairs = [
      ['setMusic', 'music', 'setMusicVal', v => Math.round(v * 100) + '%'],
      ['setSfx', 'sfx', 'setSfxVal', v => Math.round(v * 100) + '%'],
      ['setAmb', 'amb', 'setAmbVal', v => Math.round(v * 100) + '%'],
      ['setSens', 'sens', 'setSensVal', v => Number(v).toFixed(1)],
      ['setShake', 'shake', 'setShakeVal', v => Math.round(v * 100) + '%']
    ];
    for (const [id, key, labelId, fmt] of pairs) {
      const el = this.$(id);
      el.addEventListener('input', () => {
        const v = Number(el.value);
        g.settings[key] = v;
        this.$(labelId).textContent = fmt(v);
        g.applySettings();
      });
    }
    this.$('setQuality').addEventListener('change', e => { g.settings.quality = e.target.value; g.applySettings(); });
    this.$('setTouch').addEventListener('change', e => { g.settings.touch = e.target.value; g.applyTouchSetting(); });
  }

  bindTouch() {
    const g = this.game;
    const stick = this.$('stick'), joy = this.$('joystick');
    let joyId = null, cx = 0, cy = 0, radius = 46;
    const startJoy = e => {
      if (joyId !== null) return;
      joyId = e.pointerId;
      const r = joy.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      radius = r.width * 0.38;
      joy.setPointerCapture(e.pointerId);
      e.preventDefault(); e.stopPropagation();
    };
    const moveJoy = e => {
      if (e.pointerId !== joyId) return;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > radius) { dx = dx / d * radius; dy = dy / d * radius; }
      stick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      g.player.touchMove.x = dx / radius;
      g.player.touchMove.y = -dy / radius;
      e.preventDefault();
    };
    const endJoy = e => {
      if (e.pointerId !== joyId) return;
      joyId = null;
      stick.style.transform = 'translate(-50%,-50%)';
      g.player.touchMove.x = 0; g.player.touchMove.y = 0;
    };
    joy.addEventListener('pointerdown', startJoy);
    joy.addEventListener('pointermove', moveJoy);
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);

    document.querySelectorAll('#touchControls [data-act]').forEach(btn => {
      const act = btn.dataset.act;
      const down = e => {
        e.preventDefault(); e.stopPropagation();
        g.usingTouch = true;
        if (act === 'attack') {
          if (g.player.aiming && g.player.weaponId === 'bow') g.player.shootBow();
          else g.player.attack('light');
        } else if (act === 'heavy') g.player.attack('heavy');
        else if (act === 'block') { g.input.block = true; btn.classList.add('held'); }
        else if (act === 'dodge') g.player.dodge();
        else if (act === 'interact') g.interact();
        else if (act === 'aim') { g.input.aim = true; btn.classList.add('held'); }
        else if (act === 'torch') g.player.toggleTorch();
        else if (act === 'crouch') { g.crouchToggled = !g.crouchToggled; btn.classList.toggle('held', g.crouchToggled); }
        else if (act === 'sprint') { g.input.sprint = true; btn.classList.add('held'); }
        else if (act === 'inventory') this.openInventory();
        else if (act === 'map') this.openMap();
        else if (act === 'journal') this.openJournal();
        else if (act === 'pause') g.setState('paused');
      };
      const up = e => {
        e.preventDefault(); e.stopPropagation();
        if (act === 'block') { g.input.block = false; btn.classList.remove('held'); }
        if (act === 'aim') { g.input.aim = false; btn.classList.remove('held'); }
        if (act === 'sprint') { g.input.sprint = false; btn.classList.remove('held'); }
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });

    // Mobil bakış: ekranın sağ tarafını sürükle
    const canvas = this.$('scene');
    let lookId = null, lastX = 0, lastY = 0;
    canvas.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') return;
      if (lookId !== null || e.clientX < window.innerWidth * 0.34) return;
      lookId = e.pointerId; lastX = e.clientX; lastY = e.clientY;
      g.usingTouch = true;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (e.pointerId !== lookId) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      if (g.state === 'playing') g.player.look(dx * 1.45, dy * 1.45, 0.0024);
    });
    const endLook = e => { if (e.pointerId === lookId) lookId = null; };
    canvas.addEventListener('pointerup', endLook);
    canvas.addEventListener('pointercancel', endLook);
  }

  /* ------------------------------------------------------------ */
  /* Ekranlar                                                      */
  /* ------------------------------------------------------------ */
  sync(state) {
    for (const id of ALL_SCREENS) {
      const el = this.$(id);
      if (el) el.classList.add('hidden');
    }
    const target = SCREEN_FOR_STATE[state];
    if (target) this.$(target).classList.remove('hidden');
    const hideHud = state === 'menu' || state === 'loading' || state === 'dead' || state === 'victory';
    this.$('hud').classList.toggle('hidden', hideHud);
    const touch = this.game.usingTouch && (state === 'playing');
    this.$('touchControls').classList.toggle('hidden', !touch);
    this.$('crosshair').classList.toggle('hidden', state !== 'playing');
    if (state !== 'playing') this.prompt(null);
    if (state === 'menu') this.refreshStart();
  }

  refreshStart() {
    const has = this.game.hasSave();
    this.$('btnContinue').disabled = !has;
  }

  setLoading(pct, text) {
    this.$('loadFill').style.width = clamp(pct, 0, 100) + '%';
    if (text) this.$('loadText').textContent = text;
  }

  /* ------------------------------------------------------------ */
  /* HUD                                                           */
  /* ------------------------------------------------------------ */
  updateHUD(force = false) {
    const now = performance.now();
    if (!force && now - this.lastHud < 90) return;
    this.lastHud = now;
    const g = this.game, p = g.player;
    if (!p) return;
    const hp = clamp(p.health / p.maxHealth * 100, 0, 100);
    const sp = clamp(p.stamina / p.maxStamina * 100, 0, 100);
    this.$('healthBar').style.width = hp + '%';
    this.$('staminaBar').style.width = sp + '%';
    this.$('healthText').textContent = Math.ceil(p.health);
    this.$('staminaText').textContent = Math.ceil(p.stamina);
    this.$('coinCount').textContent = g.coins;
    this.$('clock').textContent = formatClock(g.hours);
    this.$('dayLine').textContent = dayName(g.day);
    this.$('locationName').textContent = g.currentLocationName || 'Akçam Köyü';
    const w = g.getInventoryWeight();
    this.$('weightText').textContent = w.toFixed(1) + '/' + g.maxCarry();
    this.$('weightText').style.color = w > g.maxCarry() ? '#c96a5a' : '';
    const wd = ITEMS[p.weaponId];
    const stance = p.torchLit ? 'Meşale' : p.aiming ? 'Nişan' : p.blocking ? 'Blok' : (wd ? wd.name : 'Yumruk');
    this.$('stanceIcon').textContent = p.aiming ? '◎' : p.blocking ? '🛡' : p.torchLit ? '🔥' : '⚔';
    this.$('stanceText').textContent = stance;
    this.$('woundText').textContent = p.wounds > 0 ? `Yara: ${p.wounds}` : '';
    const armorId = p.armorId || p.helmetId || p.bootsId;
    this.$('armorLine').textContent = armorId ? `Zırh: ${ITEMS[armorId]?.name || '—'} (${g.getArmorDefense()})` : 'Zırh: yok';
    const rep = g.reputation;
    const bounty = (g.bounty.akcam || 0) + (g.bounty.turkbel || 0);
    this.$('reputationMini').textContent = `Akçam ${Math.round(rep.akcam)} · Türkbel ${Math.round(rep.turkbel)}` + (bounty > 0 ? ` · Ödül ${bounty}` : '');

    const tq = g.getTrackedQuest();
    const tracker = this.$('questTracker');
    if (tq) {
      tracker.classList.remove('hidden');
      this.$('questName').textContent = tq.quest.title;
      this.$('questObjective').textContent = tq.stage?.text || '';
    } else tracker.classList.add('hidden');

    this.$('lowHealth').classList.toggle('show', p.health < 30 && !p.dead);
    this.$('bloodOverlay').classList.toggle('show', p.health < 58 && !p.dead);
    this.$('drunkOverlay').classList.toggle('show', p.drunk > 0.05);

    if (now - this.lastCompass > 100) {
      this.lastCompass = now;
      this.drawCompass();
    }
  }

  setAim(on) { this.$('crosshair').classList.toggle('aim', !!on); }

  hitmarker() {
    const el = this.$('hitmarker');
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
  }

  damageFlash() {
    const el = this.$('damageFlash');
    el.classList.add('hit');
    setTimeout(() => el.classList.remove('hit'), 90);
  }

  updateStealth(seen, crouch) {
    const el = this.$('stealthEye');
    if (!seen && !crouch) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    el.classList.toggle('seen', !!seen);
    this.$('stealthText').textContent = seen ? 'GÖRÜLDÜN' : 'GİZLİ';
  }

  prompt(text, key = 'E') {
    const el = this.$('interactionPrompt');
    if (!text) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    this.$('interactKey').textContent = key;
    this.$('interactText').textContent = text;
  }

  toast(text, kind = '') {
    const box = this.$('notifications');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'notif ' + kind;
    el.textContent = text;
    box.appendChild(el);
    while (box.children.length > 6) box.removeChild(box.firstChild);
    const id = ++this.notifId;
    setTimeout(() => {
      if (!el.isConnected) return;
      el.classList.add('fade');
      setTimeout(() => el.remove(), 420);
    }, 3400 + (id % 3) * 250);
  }

  drawCompass() {
    const canvas = this.$('compassCanvas');
    if (!canvas) return;
    const c = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    c.clearRect(0, 0, W, H);
    const grd = c.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, 'rgba(12,9,6,0.62)');
    grd.addColorStop(1, 'rgba(12,9,6,0.18)');
    c.fillStyle = grd;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(201,162,74,0.28)';
    c.beginPath(); c.moveTo(0, H - 8); c.lineTo(W, H - 8); c.stroke();

    const p = this.game.player;
    if (!p) return;
    const heading = ((-p.yaw * 180 / Math.PI) % 360 + 360) % 360;
    const cardinals = [[0, 'K'], [45, 'KD'], [90, 'D'], [135, 'GD'], [180, 'G'], [225, 'GB'], [270, 'B'], [315, 'KB']];
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const [ang, label] of cardinals) {
      let d = ((ang - heading + 540) % 360) - 180;
      if (Math.abs(d) > 78) continue;
      const x = W / 2 + (d / 78) * (W / 2 - 16);
      const major = label.length === 1;
      c.strokeStyle = major ? 'rgba(231,200,122,0.85)' : 'rgba(201,162,74,0.35)';
      c.lineWidth = major ? 2 : 1;
      c.beginPath(); c.moveTo(x, H - 20); c.lineTo(x, H - 8); c.stroke();
      c.font = major ? '700 19px Cinzel, serif' : '600 12px Cinzel, serif';
      c.fillStyle = major ? '#e7c87a' : '#a8946a';
      c.fillText(label, x, H - 32);
    }
    // derece çizgileri
    c.strokeStyle = 'rgba(201,162,74,0.18)';
    c.lineWidth = 1;
    for (let a = 0; a < 360; a += 5) {
      let d = ((a - heading + 540) % 360) - 180;
      if (Math.abs(d) > 78) continue;
      const x = W / 2 + (d / 78) * (W / 2 - 16);
      c.beginPath(); c.moveTo(x, H - 10); c.lineTo(x, H - 6); c.stroke();
    }
    // görev yönü
    const marker = this.game.questMarker();
    if (marker) {
      const dx = marker.x - p.pos.x, dz = marker.z - p.pos.z;
      const bearing = (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360;
      let d = ((bearing - heading + 540) % 360) - 180;
      if (Math.abs(d) <= 78) {
        const x = W / 2 + (d / 78) * (W / 2 - 16);
        c.fillStyle = '#e7c87a';
        c.beginPath(); c.moveTo(x, 9); c.lineTo(x + 5, 15); c.lineTo(x, 21); c.lineTo(x - 5, 15); c.closePath(); c.fill();
      }
    }
    c.fillStyle = '#e8dcc0';
    c.beginPath(); c.moveTo(W / 2, 4); c.lineTo(W / 2 - 6, 15); c.lineTo(W / 2 + 6, 15); c.closePath(); c.fill();
  }

  updateObservation() {
    const box = this.$('observationLabels');
    const g = this.game;
    if (!g.observing) { if (box.childElementCount) box.innerHTML = ''; return; }
    const p = g.player;
    const W = window.innerWidth, H = window.innerHeight;
    const v = new g.THREE.Vector3();
    const labels = [];
    const add = (obj, name, role, cls = '') => {
      v.copy(obj).project(g.camera);
      if (v.z > 1 || v.z < -1) return;
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      if (x < 20 || x > W - 20 || y < 40 || y > H - 40) return;
      labels.push({ x, y, name, role, cls });
    };
    for (const n of g.npcs) {
      if (n.dead) continue;
      const d = dist(n.pos.x, n.pos.z, p.pos.x, p.pos.z);
      if (d > 34) continue;
      const head = new g.THREE.Vector3(n.pos.x, n.pos.y + 2.05, n.pos.z);
      const hostile = n.aggro || n.faction === 'bandit';
      add(head, n.name, n.def.title, hostile ? 'hostile' : 'friendly');
      if (labels.length >= 12) break;
    }
    for (const c of g.world.containers) {
      if (!c.items || !c.items.length) continue;
      const d = dist(c.position.x, c.position.z, p.pos.x, p.pos.z);
      if (d > 14) continue;
      add(c.position, c.name, c.locked ? 'kilitli' : 'sandık', '');
      if (labels.length >= 14) break;
    }
    box.innerHTML = labels.map(l =>
      `<div class="obs-label ${l.cls}" style="left:${l.x.toFixed(0)}px;top:${l.y.toFixed(0)}px">${esc(l.name)}<span class="role">${esc(l.role)}</span></div>`
    ).join('');
  }

  updateSiege(killed, total, text) {
    const wrap = this.$('siegeWrap');
    if (killed == null) { wrap.classList.add('hidden'); return; }
    wrap.classList.remove('hidden');
    this.$('siegeBar').style.width = clamp(100 - (killed / Math.max(1, total)) * 100, 0, 100) + '%';
    this.$('siegeInfo').textContent = text;
  }

  /* ------------------------------------------------------------ */
  /* Envanter                                                      */
  /* ------------------------------------------------------------ */
  openInventory() {
    this.game.setState('inventory');
    this.selectedIndex = -1;
    this.renderInventory();
  }

  renderInventory() {
    const g = this.game, p = g.player;
    const entries = g.inventory.filter(e => e.qty > 0);
    this.itemEntries = entries;
    if (this.selectedIndex >= entries.length) this.selectedIndex = entries.length - 1;
    const slots = this.$('equipSlots');
    slots.innerHTML = EQUIP_SLOTS.map(([key, label]) => {
      let id = null;
      if (key === 'weapon') id = p.weaponId;
      else if (key === 'shield') id = p.shieldId;
      else if (key === 'armor') id = p.armorId;
      else if (key === 'helmet') id = p.helmetId;
      else if (key === 'boots') id = p.bootsId;
      else if (key === 'torch') id = p.torchLit ? 'torch' : null;
      const def = id ? ITEMS[id] : null;
      return `<div class="equip-slot ${key === 'weapon' ? 'weapon-slot' : ''}" data-slot="${key}">
        <div class="slot-label">${label}</div>
        ${def ? `<div class="slot-item">${def.icon} ${esc(def.name)}</div>` : '<div class="slot-empty">— boş —</div>'}
      </div>`;
    }).join('');

    const atk = ITEMS[p.weaponId]?.atk || 4;
    const def = g.getArmorDefense();
    this.$('charStats').innerHTML = `
      <div class="stat-line"><span>Saldırı</span><b>${atk}</b></div>
      <div class="stat-line"><span>Savunma</span><b>${def}</b></div>
      <div class="stat-line"><span>Can</span><b>${Math.ceil(p.health)} / ${p.maxHealth}</b></div>
      <div class="stat-line"><span>Nefes</span><b>${Math.ceil(p.stamina)} / ${p.maxStamina}</b></div>
      <div class="stat-line"><span>Ağırlık</span><b>${g.getInventoryWeight().toFixed(1)} / ${g.maxCarry()}</b></div>`;
    const wd = ITEMS[p.weaponId];
    this.$('equipSummary').innerHTML = `${wd ? esc(wd.name) : 'Yumruk'}${p.shieldId ? ' · ' + esc(ITEMS[p.shieldId]?.name) : ''}${p.torchLit ? ' · meşale yanıyor' : ''}<br>${g.getInventoryWeight() > g.maxCarry() ? 'Ağırlık sınırını aştın; daha yavaş hareket ediyorsun.' : 'Yükün dengeli.'}`;

    this.$('weightInfo').textContent = `Ağırlık ${g.getInventoryWeight().toFixed(1)} / ${g.maxCarry()}`;
    this.$('coinInfo').textContent = `${g.coins} akçe`;
    this.$('filterInfo').textContent = `${entries.length} çeşit`;

    const grid = this.$('itemGrid');
    if (!entries.length) grid.innerHTML = '<div class="empty-note">Envanterin boş. Dünya ise değil.</div>';
    else grid.innerHTML = entries.map((e, i) => {
      const def = ITEMS[e.id] || { name: e.id, icon: '?', weight: 0, kind: '' };
      const cls = ['item-card'];
      if (i === this.selectedIndex) cls.push('selected');
      if (e.stolen) cls.push('stolen');
      if (def.kind === 'quest') cls.push('quest');
      const equipped = (p.weaponId === e.id || p.shieldId === e.id || p.armorId === e.id || p.helmetId === e.id || p.bootsId === e.id);
      return `<div class="${cls.join(' ')}" data-index="${i}">
        <span class="item-icon">${def.icon || '·'}</span>
        <span class="item-name">${esc(def.name)}${equipped ? ' <small>✓</small>' : ''}<span class="item-meta">${def.weight ? def.weight + ' okka' : 'hafif'}${e.stolen ? ' · çalıntı' : ''}</span></span>
        <span class="item-qty">×${e.qty}</span>
      </div>`;
    }).join('');

    this.renderItemDetail();
  }

  renderItemDetail() {
    const detail = this.$('itemDetail'), actions = this.$('itemActions');
    const e = this.itemEntries[this.selectedIndex];
    if (!e) {
      detail.innerHTML = '<div class="empty-note">Bir eşya seç.</div>';
      actions.innerHTML = '';
      return;
    }
    const def = ITEMS[e.id] || { name: e.id, kind: '', desc: '', weight: 0, value: 0 };
    const p = this.game.player;
    const equipped = (p.weaponId === e.id || p.shieldId === e.id || p.armorId === e.id || p.helmetId === e.id || p.bootsId === e.id);
    const stats = [];
    stats.push(`<div class="stat-line"><span>Ağırlık</span><b>${def.weight || 0}</b></div>`);
    stats.push(`<div class="stat-line"><span>Değer</span><b>${def.value || 0} akçe</b></div>`);
    if (def.atk) stats.push(`<div class="stat-line"><span>Saldırı</span><b>${def.atk}</b></div>`);
    if (def.def) stats.push(`<div class="stat-line"><span>Savunma</span><b>${def.def}</b></div>`);
    if (def.heal) stats.push(`<div class="stat-line"><span>İyileşme</span><b>+${def.heal}</b></div>`);
    if (def.stamina) stats.push(`<div class="stat-line"><span>Nefes</span><b>+${def.stamina}</b></div>`);
    if (def.drunk) stats.push(`<div class="stat-line"><span>Sarhoşluk</span><b>${Math.round(def.drunk * 100)}%</b></div>`);
    if (def.kind) stats.push(`<div class="stat-line"><span>Tür</span><b>${esc(kindName(def.kind))}</b></div>`);
    detail.innerHTML = `<div class="detail-title">${def.icon || ''} ${esc(def.name)}</div>
      <div class="detail-sub">${equipped ? 'KUŞANILMIŞ' : esc(kindName(def.kind))}${e.stolen ? ' · ÇALINTI' : ''}</div>
      <div class="detail-desc">${esc(def.desc || '')}</div>
      <div class="detail-stats">${stats.join('')}</div>`;

    const btns = [];
    if (['weapon', 'shield', 'armor', 'helmet', 'boots'].includes(def.kind)) {
      btns.push(`<button class="btn small" data-act="equip" ${equipped && def.kind !== 'shield' ? 'disabled' : ''}>${equipped ? 'Kuşanılmış' : 'Kuşan'}</button>`);
    }
    if (def.kind === 'food') btns.push('<button class="btn small primary" data-act="use">Ye / İç</button>');
    if (def.kind === 'tool' && e.id === 'torch') btns.push(`<button class="btn small primary" data-act="use">${p.torchLit ? 'Söndür' : 'Yak'}</button>`);
    if (def.kind === 'quest') btns.push('<button class="btn small" data-act="inspect">İncele</button>');
    if (def.kind !== 'quest') btns.push('<button class="btn small danger" data-act="drop">Yere Bırak</button>');
    actions.innerHTML = btns.join('');
  }

  /* ------------------------------------------------------------ */
  /* Kayıt defteri                                                 */
  /* ------------------------------------------------------------ */
  openJournal() {
    this.game.setState('journal');
    this.renderJournal();
  }

  renderJournal() {
    const g = this.game;
    const active = Object.keys(g.quests.active).map(id => ({ id, q: QUESTS[id], stage: g.quests.active[id] })).filter(x => x.q);
    const done = g.quests.done.map(id => QUESTS[id]).filter(Boolean);
    const list = this.$('questList');
    const cards = [];
    for (const a of active) {
      const st = a.q.stages[Math.min(a.stage, a.q.stages.length - 1)];
      cards.push(`<div class="quest-card active">
        <div class="quest-title"><span>${esc(a.q.title)}</span><span class="quest-tag">${a.q.main ? 'ANA GÖREV' : 'GÖREV'}</span></div>
        <div class="quest-summary">${esc(a.q.summary || '')}</div>
        <div class="quest-objective">${esc(st?.text || '')}</div>
      </div>`);
    }
    for (const q of done) {
      cards.push(`<div class="quest-card done">
        <div class="quest-title"><span>${esc(q.title)}</span><span class="quest-tag">TAMAMLANDI</span></div>
        <div class="quest-summary">${esc(q.summary || '')}</div>
      </div>`);
    }
    list.innerHTML = cards.length ? cards.join('') : '<div class="empty-note">Henüz görev yok. Köylülerle konuş; herkesin bir derdi var.</div>';

    const rep = g.reputation;
    const repRows = [['akcam', 'Akçam Köyü'], ['turkbel', 'Türkbel']].map(([id, name]) => {
      const v = clamp(rep[id], 0, 100);
      return `<div class="rep-row">
        <div class="rep-head"><span>${name}</span><span>${Math.round(v)} / 100</span></div>
        <div class="rep-bar"><div class="rep-fill" style="width:${v}%"></div></div>
      </div>`;
    }).join('');
    const bA = g.bounty.akcam || 0, bT = g.bounty.turkbel || 0;
    this.$('reputationPanel').innerHTML = repRows +
      `<div class="rep-row"><div class="rep-head"><span>Ödül (Akçam)</span><span>${bA} akçe</span></div></div>
       <div class="rep-row"><div class="rep-head"><span>Ödül (Türkbel)</span><span>${bT} akçe</span></div></div>`;
    const s = g.stats;
    this.$('recordsPanel').innerHTML = `<h3 style="margin-top:16px">KAYITLAR</h3>
      <div class="records-grid">
        <div>Öldürme <b>${s.kills}</b></div><div>Hırsızlık <b>${s.thefts}</b></div>
        <div>Kilit <b>${s.lockpicks}</b></div><div>Görev <b>${s.quests}</b></div>
        <div>Kazanç <b>${s.coinsEarned}</b></div><div>Ölüm <b>${s.deaths}</b></div>
        <div>Gün <b>${g.day + 1}</b></div><div>Mesafe <b>${Math.round(s.distance)} m</b></div>
      </div>`;
  }

  /* ------------------------------------------------------------ */
  /* Harita                                                        */
  /* ------------------------------------------------------------ */
  openMap() {
    this.game.setState('map');
    this.renderMap();
  }

  renderMap() {
    const g = this.game;
    this.$('mapClock').textContent = `${dayName(g.day)} · ${formatClock(g.hours)} · ${g.day + 1}. gün`;
    this.drawMap();
    const p = g.player;
    this.mapLocations = g.world.locations;
    this.$('locationList').innerHTML = g.world.locations.map((loc, i) => {
      const d = dist(p.pos.x, p.pos.z, loc.x, loc.z);
      const discovered = loc.discovered;
      const cost = Math.max(2, Math.round(d / 22));
      const hrs = Math.max(0.15, d / 90);
      const near = d < 8;
      return `<button class="loc-btn" data-index="${i}" ${!discovered || near ? 'disabled' : ''}>
        <span class="loc-name"><span>${esc(loc.name)}</span><span class="loc-cost">${discovered ? (near ? 'buradasın' : cost + ' akçe · ' + Math.round(hrs * 60) + ' dk') : 'keşfedilmedi'}</span></span>
        <span class="loc-desc">${discovered ? esc(loc.desc) : 'Burayı henüz görmedin.'}</span>
      </button>`;
    }).join('');
  }

  drawMap() {
    const g = this.game;
    const canvas = this.$('mapCanvas');
    const c = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const zMin = -195, zMax = 92, xMin = -135, xMax = 135;
    const mx = x => (x - xMin) / (xMax - xMin) * W;
    const my = z => (z - zMin) / (zMax - zMin) * H;

    const bg = c.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#3a2c1a'); bg.addColorStop(0.5, '#2c2114'); bg.addColorStop(1, '#1c150d');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // parşömen dokusu
    c.globalAlpha = 0.09;
    for (let i = 0; i < 900; i++) {
      const x = (i * 97.13) % W, y = (i * 53.71) % H;
      c.fillStyle = i % 2 ? '#e8dcc0' : '#000';
      c.fillRect(x, y, 2, 2);
    }
    c.globalAlpha = 1;

    // nehir
    const riverX = mx(85), riverW = Math.max(10, mx(100) - mx(85));
    const rg = c.createLinearGradient(riverX - riverW / 2, 0, riverX + riverW / 2, 0);
    rg.addColorStop(0, 'rgba(60,90,95,0.25)'); rg.addColorStop(0.5, 'rgba(70,110,120,0.55)'); rg.addColorStop(1, 'rgba(60,90,95,0.25)');
    c.fillStyle = rg; c.fillRect(riverX - riverW / 2, 0, riverW, H);
    c.strokeStyle = 'rgba(140,180,180,0.18)'; c.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      for (let y = 0; y <= H; y += 12) c.lineTo(riverX + Math.sin(y * 0.06 + i) * riverW * 0.22, y);
      c.stroke();
    }

    // yollar
    for (const road of g.world.roads) {
      if (!road.pts || road.pts.length < 2) continue;
      c.strokeStyle = road.kind === 'cobble' ? 'rgba(180,168,140,0.55)' : 'rgba(150,124,84,0.5)';
      c.lineWidth = road.kind === 'cobble' ? 4 : 2.4;
      c.beginPath();
      road.pts.forEach(([x, z], i) => { const px = mx(x), py = my(z); if (i) c.lineTo(px, py); else c.moveTo(px, py); });
      c.stroke();
    }

    // şehir ve köy
    const C = g.world.CITY;
    c.fillStyle = 'rgba(120,98,62,0.2)';
    c.strokeStyle = 'rgba(201,162,74,0.55)'; c.lineWidth = 2;
    c.fillRect(mx(C.x1), my(C.z1), mx(C.x2) - mx(C.x1), my(C.z2) - my(C.z1));
    c.strokeRect(mx(C.x1), my(C.z1), mx(C.x2) - mx(C.x1), my(C.z2) - my(C.z1));
    c.fillStyle = 'rgba(201,162,74,0.12)';
    c.beginPath(); c.arc(mx(0), my(8), mx(30) - mx(0), 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(201,162,74,0.32)'; c.stroke();

    // yerleşim adları
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '700 20px Cinzel, serif'; c.fillStyle = 'rgba(231,200,122,0.65)';
    c.fillText('TÜRKBEL', mx(0), my(-125));
    c.font = '700 15px Cinzel, serif'; c.fillStyle = 'rgba(231,200,122,0.55)';
    c.fillText('AKÇAM', mx(0), my(8));

    // konumlar
    for (const loc of g.world.locations) {
      if (!loc.discovered) continue;
      const x = mx(loc.x), y = my(loc.z);
      c.fillStyle = '#c9a24a';
      c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 1.5; c.stroke();
      c.font = '600 13px Cinzel, serif'; c.fillStyle = 'rgba(232,220,192,0.85)';
      c.fillText(loc.name, x, y - 14);
    }

    // görev işareti
    const marker = g.questMarker();
    if (marker) {
      const x = mx(marker.x), y = my(marker.z);
      c.save(); c.translate(x, y); c.rotate(Math.PI / 4);
      c.fillStyle = '#e7c87a'; c.fillRect(-5, -5, 10, 10);
      c.strokeStyle = '#2a1f10'; c.lineWidth = 1.5; c.strokeRect(-5, -5, 10, 10);
      c.restore();
    }

    // oyuncu
    const p = g.player;
    const px = mx(p.pos.x), py = my(p.pos.z);
    c.save(); c.translate(px, py);
    c.rotate(Math.atan2(-Math.sin(p.yaw), -Math.cos(p.yaw)) + Math.PI / 2);
    c.fillStyle = '#f0e4c4'; c.strokeStyle = '#1a1208'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -11); c.lineTo(7, 8); c.lineTo(0, 4); c.lineTo(-7, 8); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.font = '700 12px Cinzel, serif'; c.fillStyle = '#f0e4c4';
    c.fillText('SEN', px, py + 20);

    // pusula gülü
    c.strokeStyle = 'rgba(201,162,74,0.4)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(W - 52, 52, 26, 0, Math.PI * 2); c.stroke();
    c.fillStyle = 'rgba(231,200,122,0.8)'; c.font = '700 16px Cinzel, serif';
    c.fillText('K', W - 52, 35); c.fillText('G', W - 52, 69); c.fillText('D', W - 25, 53); c.fillText('B', W - 79, 53);
  }

  /* ------------------------------------------------------------ */
  /* Diyalog                                                       */
  /* ------------------------------------------------------------ */
  showDialogue(npc, text, options) {
    this.dialogueOptions = options || [];
    this.$('dlgInitial').textContent = (npc.name || '?').charAt(0).toUpperCase();
    this.$('dlgName').textContent = npc.name;
    this.$('dlgTitle').textContent = npc.def.title || '';
    this.$('dlgText').textContent = text;
    this.$('dlgOptions').innerHTML = this.dialogueOptions.map((o, i) =>
      `<button class="dlg-option ${o.cls || ''}" data-index="${i}"><span class="num">${i + 1}</span>${esc(o.label)}</button>`
    ).join('');
  }

  /* ------------------------------------------------------------ */
  /* Ticaret / yağma                                               */
  /* ------------------------------------------------------------ */
  openTrade(npc) {
    this.tradeNpc = npc;
    this.game.setState('trade');
    this.renderTrade();
  }

  renderTrade() {
    const g = this.game, npc = this.tradeNpc;
    if (!npc) return;
    this.$('tradeTitle').textContent = 'TİCARET · ' + npc.name.toUpperCase();
    this.$('tradeCoins').textContent = `${g.coins} akçe`;
    this.$('tradeRep').textContent = `İtibar: Akçam ${Math.round(g.reputation.akcam)} · Türkbel ${Math.round(g.reputation.turkbel)}`;
    this.$('merchantName').textContent = `${npc.name} — ${npc.def.title}`;
    const shop = npc.def.shop || [];
    this.$('merchantItems').innerHTML = shop.map(id => {
      const def = ITEMS[id];
      if (!def) return '';
      const stock = npc.stock?.[id] ?? 0;
      const price = g.buyPrice(id, npc);
      const disabled = stock <= 0 || g.coins < price;
      return `<div class="trade-row ${disabled ? 'disabled' : ''}" data-id="${id}">
        <span class="item-icon">${def.icon}</span>
        <span class="trade-name">${esc(def.name)}<span class="trade-sub">${stock > 0 ? 'stok: ' + stock : 'tükendi'} · ${esc(kindName(def.kind))}</span></span>
        <span class="trade-price">${price} akçe</span>
      </div>`;
    }).join('') || '<div class="empty-note">Satıcının tezgâhı boş.</div>';

    const entries = g.inventory.filter(e => e.qty > 0 && ITEMS[e.id]?.kind !== 'quest' && e.id !== 'coin');
    this.$('playerItems').innerHTML = entries.map((e, i) => {
      const def = ITEMS[e.id] || { name: e.id, icon: '?', kind: '' };
      const price = g.sellPrice(e.id, npc);
      return `<div class="trade-row" data-index="${i}">
        <span class="item-icon">${def.icon}</span>
        <span class="trade-name">${esc(def.name)}${e.stolen ? ' <small>çalıntı</small>' : ''}<span class="trade-sub">×${e.qty} · ${esc(kindName(def.kind))}</span></span>
        <span class="trade-price">${price} akçe</span>
      </div>`;
    }).join('') || '<div class="empty-note">Satacak bir şeyin yok.</div>';
    this.tradeEntries = entries;
  }

  openLoot(container) {
    this.lootContainer = container;
    this.game.setState('loot');
    this.renderLoot();
  }

  renderLoot() {
    const c = this.lootContainer;
    if (!c) return;
    this.$('lootTitle').textContent = (c.name || 'SANDIK').toUpperCase();
    this.$('lootMeta').textContent = `${c.kind === 'corpse' ? 'Ceset' : 'Sahip'}: ${c.owner || 'bilinmiyor'} · ${c.items.length} çeşit eşya${c.locked ? ' · KİLİTLİ' : ''}`;
    this.$('lootItems').innerHTML = c.items.length ? c.items.map((it, i) => {
      const def = ITEMS[it.id] || { name: it.id, icon: '?', kind: '' };
      return `<div class="trade-row" data-index="${i}">
        <span class="item-icon">${def.icon}</span>
        <span class="trade-name">${esc(def.name)}<span class="trade-sub">×${it.qty} · ${esc(kindName(def.kind))}</span></span>
        <span class="trade-price">${it.id === 'coin' ? it.qty + ' akçe' : (def.value || 0) + ' akçe'}</span>
      </div>`;
    }).join('') : '<div class="empty-note">İçi boş. Yağma da bir hayal kırıklığıdır.</div>';
  }

  closeLoot() { this.lootContainer = null; this.game.setState('playing'); }
  closeTrade() { this.tradeNpc = null; this.game.setState('playing'); }

  /* ------------------------------------------------------------ */
  /* Ayarlar / ölüm / zafer                                        */
  /* ------------------------------------------------------------ */
  openSettings() {
    this.game.setState('settings');
    this.renderSettings();
  }

  renderSettings() {
    const s = this.game.settings;
    this.$('setMusic').value = s.music; this.$('setMusicVal').textContent = Math.round(s.music * 100) + '%';
    this.$('setSfx').value = s.sfx; this.$('setSfxVal').textContent = Math.round(s.sfx * 100) + '%';
    this.$('setAmb').value = s.amb; this.$('setAmbVal').textContent = Math.round(s.amb * 100) + '%';
    this.$('setSens').value = s.sens; this.$('setSensVal').textContent = Number(s.sens).toFixed(1);
    this.$('setShake').value = s.shake; this.$('setShakeVal').textContent = Math.round(s.shake * 100) + '%';
    this.$('setQuality').value = s.quality;
    this.$('setTouch').value = s.touch;
  }

  showDeath(stats) {
    this.$('deathStats').innerHTML = stats.map(([k, v]) => `<div><b>${esc(v)}</b>${esc(k)}</div>`).join('');
  }

  showVictory(title, text, stats) {
    this.$('victoryTitle').textContent = title;
    this.$('victoryText').textContent = text;
    this.$('victoryStats').innerHTML = stats.map(([k, v]) => `<div><b>${esc(v)}</b>${esc(k)}</div>`).join('');
  }
}

function kindName(kind) {
  return ({
    weapon: 'Silah', shield: 'Kalkan', armor: 'Zırh', helmet: 'Başlık', boots: 'Çizme',
    food: 'Yiyecek', tool: 'Alet', material: 'Malzeme', valuable: 'Değerli', quest: 'Görev eşyası',
    ammo: 'Cephane', currency: 'Para'
  })[kind] || kind || 'Eşya';
}
