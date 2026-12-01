import * as THREE from '../vendor/three.module.js';
import { createWorld } from './world.js';
import { Player } from './player.js';
import { NPC } from './npc.js';
import { AudioEngine } from './audio.js';
import { UI } from './ui.js';
import { ITEMS, QUESTS, NPCS, ANIMALS } from './data.js';
import { createHorse, animateQuadruped } from './character.js';
import { Animal } from './animals.js';
import { clamp, dist, rand, pick, formatClock, dayName } from './utils.js';

const SAVE_KEY = 'bilal_kralligi_save_v2';
const SETTINGS_KEY = 'bilal_kralligi_settings_v2';
const DEFAULT_SETTINGS = { music: 0.34, sfx: 0.6, amb: 0.3, quality: 'high', touch: 'auto', sens: 1, shake: 0.8 };

export class Game {
  constructor() {
    this.THREE = THREE;
    this.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    this.canvas = document.getElementById('scene');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xbfcbd0, 85, 360);
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 700);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    this.settings = this.loadSettings();
    this.world = createWorld(this.scene);
    this.player = new Player(this);
    // Kapalı mekânlarda neredeyse zifiri karanlık kalmasın diye yumuşak dolgu ışığı.
    this.interiorLight = new THREE.PointLight(0xffc48a, 0, 16, 1.2);
    this.scene.add(this.interiorLight);
    this.audio = new AudioEngine();
    this.ui = new UI(this);

    this.state = 'menu';
    this.dialogueActive = false;
    this.dialogueNpc = null;
    this.usingTouch = this.settings.touch === 'on' || (this.settings.touch === 'auto' && this.isMobile);
    this.crouchToggled = false;
    this.observing = false;
    this.keys = new Set();
    this.input = { f: 0, r: 0, crouch: false, sprint: false, jump: false, block: false, aim: false };
    this.interactTarget = null;
    this.lockActive = false;
    this.arrows = [];
    this.bloodParticles = [];
    this.tempNpcs = [];
    this.siegeEnemies = [];
    this.lastStealth = 0;
    this.lastAudio = 0;
    this.lastLocation = 0;
    this.lastHour = 8;
    this.autoSaveT = 0;
    this.ambMode = 'village';
    this.musicMode = 'menu';
    this.cameraShake = 0;
    this.lowHealthWarned = false;
    this.siegeSerial = 0;

    this.spawnNPCs();
    this.spawnAnimals();
    this.spawnHorse();
    this.containerInit = this.world.containers.map(c => ({
      id: c.id, items: c.items.map(i => ({ ...i })), locked: !!c.locked
    }));

    this.bindEvents();
    this.resetGame();
    this.applySettings();
    this.world.updateEnvironment(this.hours, this.player.pos, 0.016);
    this.state = 'menu';
    this.ui.sync('menu');
    this.lastFrame = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  /* ------------------------------------------------------------ */
  /* Kurulum                                                       */
  /* ------------------------------------------------------------ */
  spawnNPCs() {
    this.npcs = [];
    for (const def of NPCS) {
      const npc = new NPC(this, def);
      if (def.shop) {
        npc.stock = {};
        for (const id of def.shop) npc.stock[id] = 5 + Math.floor(Math.random() * 5);
      }
      this.npcs.push(npc);
    }
    this.baseNpcs = [...this.npcs];
  }

  spawnAnimals() {
    this.animals = [];
    for (const raw of ANIMALS) {
      const def = { ...raw };
      if (def.quest === 'lost_sheep') { def.x = 52; def.z = 52; def.name = 'Kayıp Koyun'; def.roam = 4; }
      this.animals.push(new Animal(this, def));
    }
  }

  spawnHorse() {
    const h = createHorse(0x3a2418);
    const x = this.world.horseSpawn.x, z = this.world.horseSpawn.z;
    h.position.set(x, this.world.groundHeightAt(x, z), z);
    h.rotation.y = Math.PI * 0.5;
    this.scene.add(h);
    this.horse = { group: h, speed: 0, phase: 0, home: new THREE.Vector3(x, 0, z) };
  }

  loadSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return { ...DEFAULT_SETTINGS, ...raw };
    } catch { return { ...DEFAULT_SETTINGS }; }
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* yoksay */ }
  }

  applySettings() {
    this.audio.setVolumes(this.settings.music, this.settings.sfx, this.settings.amb);
    this.applyQuality();
    this.applyTouchSetting();
    this.saveSettings();
  }

  applyQuality() {
    const dpr = window.devicePixelRatio || 1;
    const q = this.settings.quality;
    const ratio = q === 'low' ? 1 : q === 'medium' ? Math.min(dpr, 1.35) : Math.min(dpr, 2);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  applyTouchSetting() {
    if (this.settings.touch === 'on') this.usingTouch = true;
    else if (this.settings.touch === 'off') this.usingTouch = false;
    else this.usingTouch = this.isMobile;
    document.body.classList.toggle('touch', this.usingTouch);
    if (this.ui) this.ui.sync(this.state);
  }

  /* ------------------------------------------------------------ */
  /* Yeni oyun / sıfırlama                                         */
  /* ------------------------------------------------------------ */
  resetGame() {
    this.hours = 8;
    this.day = 0;
    this.lastHour = 8;
    this.coins = 42;
    this.inventory = [
      { id: 'rusty_sword', qty: 1, stolen: false },
      { id: 'bread', qty: 2, stolen: false },
      { id: 'bandage', qty: 1, stolen: false },
      { id: 'lockpick', qty: 2, stolen: false },
      { id: 'torch', qty: 1, stolen: false },
      { id: 'apple', qty: 1, stolen: false }
    ];
    this.quests = { active: {}, done: [] };
    this.reputation = { akcam: 50, turkbel: 50 };
    this.bounty = { akcam: 0, turkbel: 0 };
    this.flags = {};
    this.stats = { kills: 0, thefts: 0, lockpicks: 0, quests: 0, coinsEarned: 0, deaths: 0, distance: 0 };
    this.currentLocationName = 'Akçam Köyü';
    this.insideBuilding = false;
    if (this.interiorLight) this.interiorLight.intensity = 0;
    this.observing = false;
    this.crouchToggled = false;
    this.autoSaveT = 0;
    this.siege = { active: false, done: false, total: 0, killed: 0 };
    this.siegeEnemies = [];
    this.interactTarget = null;
    this.input = { f: 0, r: 0, crouch: false, sprint: false, jump: false, block: false, aim: false };
    this.cameraShake = 0;
    this.lowHealthWarned = false;

    // geçici NPC'leri temizle
    for (const n of this.tempNpcs) {
      if (n.group && n.group.parent) n.group.parent.remove(n.group);
    }
    this.tempNpcs = [];
    if (this.baseNpcs) this.npcs = [...this.baseNpcs];

    // ceset sandıklarını temizle
    this.world.containers = this.world.containers.filter(c => c.kind !== 'corpse');
    for (const init of this.containerInit) {
      const c = this.world.containers.find(x => x.id === init.id);
      if (!c) continue;
      c.items = init.items.map(i => ({ ...i }));
      c.locked = init.locked;
      if (c.mesh) c.mesh.visible = true;
    }
    for (const p of this.world.pickups) { p.picked = false; if (p.mesh) p.mesh.visible = true; }

    for (const loc of this.world.locations) loc.discovered = loc.id === 'akcam';

    for (const n of this.npcs) {
      n.dead = false; n.deathT = 0; n.health = n.maxHealth;
      n.aggro = false; n.hostile = n.def.faction === 'bandit'; n.dialogue = false;
      n.sitting = false; n.attackT = -1; n.didHit = false;
      n.pos.set(n.def.home[0], this.world.groundHeightAt(n.def.home[0], n.def.home[1]), n.def.home[1]);
      n.group.position.copy(n.pos);
      n.group.visible = true;
      n.model.rotation.z = 0;
      if (n.stock) for (const id of Object.keys(n.stock)) n.stock[id] = 5 + Math.floor(Math.random() * 5);
    }

    for (const a of this.animals) a.reset();
    this.horse.group.position.set(this.horse.home.x, this.world.groundHeightAt(this.horse.home.x, this.horse.home.z), this.horse.home.z);
    this.horse.speed = 0; this.horse.phase = 0;

    for (const arrow of this.arrows) if (arrow.mesh.parent) arrow.mesh.parent.remove(arrow.mesh);
    this.arrows = [];
    for (const b of this.bloodParticles) if (b.mesh.parent) b.mesh.parent.remove(b.mesh);
    this.bloodParticles = [];

    const s = this.world.start;
    const p = this.player;
    p.dead = false;
    p.health = p.maxHealth = 100;
    p.stamina = p.maxStamina = 100;
    p.wounds = 0; p.lastDamage = 99; p.drunk = 0;
    p.weaponId = 'rusty_sword'; p.shieldId = null; p.armorId = null; p.helmetId = null; p.bootsId = null;
    p.torchLit = false; p.mounted = false; p.horse = null;
    p.pos.set(s.x, this.world.groundHeightAt(s.x, s.z), s.z);
    p.yaw = 0; p.pitch = -0.03; p.vy = 0; p.onGround = true;
    p.attackT = -1; p.attackCd = 0; p.dodgeT = -1; p.invuln = 0;
    p.swimming = false; p.blocking = false; p.aiming = false; p.observe = false;
    p.touchMove = { x: 0, y: 0 };
    p.refreshEquipment();
    p.syncCamera();

    if (this.ui) { this.ui.updateHUD(true); this.ui.updateSiege(null); }
  }

  startNewGame() {
    this.audio.init();
    this.audio.setMusic('menu');
    this.resetGame();
    this.setState('loading');
    this.ui.setLoading(8, 'Akçam’a giden yol açılıyor...');
    setTimeout(() => this.ui.setLoading(45, 'Ocaklar yakılıyor, defterler açılıyor...'), 180);
    setTimeout(() => this.ui.setLoading(82, 'Surlar ve gölgeler yerine oturuyor...'), 380);
    setTimeout(() => {
      this.ui.setLoading(100, 'Hazır.');
      this.setState('playing');
      this.audio.setMusic('village');
      this.ui.toast('Akçam Köyü’ne hoş geldin. Köylülerle konuş, defteri bul.', 'quest');
      setTimeout(() => this.ui.toast('Bakmak için ekrana tıkla. E ile konuş, sol tık ile vur.', ''), 1400);
      this.saveGame(false);
    }, 720);
  }

  hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
  }

  saveGame(showToast = false) {
    if (!this.player || this.state === 'menu' || this.state === 'loading') return;
    const data = {
      v: 2,
      player: this.player.serialize(),
      coins: this.coins,
      inventory: this.inventory.map(e => ({ ...e })),
      quests: { active: { ...this.quests.active }, done: [...this.quests.done] },
      reputation: { ...this.reputation },
      bounty: { ...this.bounty },
      flags: { ...this.flags },
      stats: { ...this.stats },
      hours: this.hours, day: this.day,
      currentLocationName: this.currentLocationName,
      locations: this.world.locations.map(l => ({ id: l.id, discovered: !!l.discovered })),
      npcs: this.baseNpcs.map(n => n.serialize()),
      containers: this.containerInit.map(init => {
        const c = this.world.containers.find(x => x.id === init.id);
        return { id: init.id, items: c ? c.items.map(i => ({ ...i })) : [], locked: c ? !!c.locked : init.locked };
      }),
      pickups: this.world.pickups.filter(p => p.picked).map(p => p.id),
      animals: this.animals.map(a => a.serialize())
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      if (this.ui) this.ui.refreshStart();
      if (showToast) this.ui.toast('Oyun kaydedildi.', 'good');
    } catch { if (showToast) this.ui.toast('Kayıt yapılamadı; tarayıcı depolaması dolu olabilir.', 'warn'); }
  }

  loadGame() {
    let data;
    try { data = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { data = null; }
    if (!data) { this.ui.toast('Yüklenecek kayıt yok.', 'warn'); return; }
    this.audio.init();
    this.resetGame();
    this.setState('loading');
    this.ui.setLoading(20, 'Kayıt açılıyor...');
    setTimeout(() => {
      try {
        this.coins = data.coins ?? 42;
        this.inventory = (data.inventory || []).map(e => ({ id: e.id, qty: e.qty, stolen: !!e.stolen }));
        this.quests = { active: { ...(data.quests?.active || {}) }, done: [...(data.quests?.done || [])] };
        this.reputation = { akcam: 50, turkbel: 50, ...(data.reputation || {}) };
        this.bounty = { akcam: 0, turkbel: 0, ...(data.bounty || {}) };
        this.flags = { ...(data.flags || {}) };
        this.stats = { ...this.stats, ...(data.stats || {}) };
        this.hours = data.hours ?? 8; this.day = data.day ?? 0; this.lastHour = Math.floor(this.hours);
        this.currentLocationName = data.currentLocationName || 'Akçam Köyü';
        for (const loc of this.world.locations) {
          const s = (data.locations || []).find(x => x.id === loc.id);
          loc.discovered = s ? !!s.discovered : loc.id === 'akcam';
        }
        for (const s of data.npcs || []) {
          const n = this.baseNpcs.find(x => x.id === s.id);
          if (!n) continue;
          n.health = s.health;
          n.dead = !!s.dead;
          if (s.pos) {
            n.pos.set(s.pos[0], this.world.groundHeightAt(s.pos[0], s.pos[1]), s.pos[1]);
            n.group.position.copy(n.pos);
          }
          n.group.visible = true;
          if (n.dead) { n.deathT = 5; n.model.rotation.z = Math.PI / 2; }
          else { n.model.rotation.z = 0; n.aggro = false; }
        }
        for (const s of data.containers || []) {
          const c = this.world.containers.find(x => x.id === s.id);
          if (!c) continue;
          c.items = (s.items || []).map(i => ({ ...i }));
          c.locked = !!s.locked;
          if (c.mesh) c.mesh.visible = true;
        }
        for (const id of data.pickups || []) {
          const p = this.world.pickups.find(x => x.id === id);
          if (p) { p.picked = true; if (p.mesh) p.mesh.visible = false; }
        }
        for (let i = 0; i < this.animals.length; i++) this.animals[i].deserialize((data.animals || [])[i]);
        if (data.player) this.player.deserialize(data.player);
        this.player.refreshEquipment();
        this.ui.setLoading(100, 'Hazır.');
        this.setState('playing');
        this.audio.setMusic('village');
        this.ui.updateHUD(true);
        this.ui.toast('Kayıt yüklendi. Dünya seni bekliyordu.', 'good');
      } catch (err) {
        console.error(err);
        this.setState('playing');
        this.ui.toast('Kayıt yüklenirken bir sorun oldu; yeni oyun başlatıldı.', 'warn');
      }
    }, 520);
  }

  quitToMenu() {
    if (this.player && this.state !== 'menu' && this.state !== 'loading') this.saveGame(false);
    if (this.interiorLight) this.interiorLight.intensity = 0;
    this.setState('menu');
    this.audio.setMusic('menu');
    this.audio.setAmbience('village');
  }

  /* ------------------------------------------------------------ */
  /* Girdi ve durum                                                */
  /* ------------------------------------------------------------ */
  bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    });
    this.canvas.addEventListener('contextmenu', e => e.preventDefault());
    this.canvas.addEventListener('mousedown', e => {
      if (this.state !== 'playing' || this.usingTouch) return;
      if (e.button === 0) {
        if (document.pointerLockElement !== this.canvas) { this.requestLock(); return; }
        if (this.player.aiming && this.player.weaponId === 'bow') this.player.shootBow();
        else this.player.attack('light');
      } else if (e.button === 2) {
        e.preventDefault();
        if (document.pointerLockElement !== this.canvas) { this.requestLock(); return; }
        if (this.player.weaponId === 'bow') this.input.aim = true;
        else this.input.block = true;
      }
    });
    window.addEventListener('mouseup', e => {
      if (e.button === 0) this.input.block = false;
      if (e.button === 2) { this.input.block = false; this.input.aim = false; }
    });
    document.addEventListener('mousemove', e => {
      if (document.pointerLockElement !== this.canvas || this.state !== 'playing') return;
      this.player.look(e.movementX, e.movementY, 0.0022 * this.settings.sens);
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === this.canvas) this.lockActive = true;
      else {
        const was = this.lockActive;
        this.lockActive = false;
        if (was && this.state === 'playing' && !this.isMobile && !this.usingTouch) this.setState('paused');
      }
    });
    window.addEventListener('keydown', e => this.onKeyDown(e));
    window.addEventListener('keyup', e => this.keys.delete(e.code));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.input.block = false; this.input.aim = false;
      this.input.f = 0; this.input.r = 0;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'playing') this.setState('paused');
    });
    window.addEventListener('touchstart', () => {
      if (!this.usingTouch && this.settings.touch === 'auto') {
        this.usingTouch = true;
        document.body.classList.add('touch');
        this.ui.sync(this.state);
      }
    }, { passive: true });
  }

  onKeyDown(e) {
    this.keys.add(e.code);
    if (e.code === 'Escape') {
      e.preventDefault();
      if (this.state === 'playing') this.setState('paused');
      else if (this.state === 'dialogue') this.closeDialogue();
      else if (this.state === 'trade') this.closeTrade();
      else if (this.state === 'loot') this.closeLoot();
      else if (['inventory', 'map', 'journal', 'settings', 'controls', 'paused'].includes(this.state)) this.setState('playing');
      return;
    }
    if (this.state === 'dialogue') {
      if (/^Digit[1-9]$/.test(e.code)) {
        const idx = Number(e.code.slice(5)) - 1;
        const opt = this.ui.dialogueOptions[idx];
        if (opt && opt.action) opt.action();
        e.preventDefault();
      }
      return;
    }
    if (this.state !== 'playing') return;
    switch (e.code) {
      case 'Tab': case 'KeyI': e.preventDefault(); this.ui.openInventory(); break;
      case 'KeyM': e.preventDefault(); this.ui.openMap(); break;
      case 'KeyJ': e.preventDefault(); this.ui.openJournal(); break;
      case 'KeyE': this.interact(); break;
      case 'KeyF': this.player.toggleTorch(); break;
      case 'KeyQ':
        this.observing = !this.observing;
        this.player.observe = this.observing;
        this.ui.toast(this.observing ? 'Gözlem modu açık.' : 'Gözlem modu kapalı.', '');
        break;
      case 'KeyC': this.crouchToggled = !this.crouchToggled; break;
      case 'KeyP': this.setState('paused'); break;
      case 'Space': e.preventDefault(); this.input.jump = true; break;
      case 'AltLeft': case 'AltRight': e.preventDefault(); this.player.dodge(); break;
    }
  }

  requestLock() {
    if (this.isMobile || this.usingTouch || !this.canvas.requestPointerLock) return;
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch { /* tarayıcı izin vermediyse yoksay */ }
  }

  setState(state) {
    if (this.state === state) { this.ui.sync(state); return; }
    this.state = state;
    this.dialogueActive = state === 'dialogue';
    if (state !== 'playing') {
      this.input.f = 0; this.input.r = 0;
      this.input.block = false; this.input.aim = false;
      if (document.pointerLockElement) document.exitPointerLock();
    }
    this.ui.sync(state);
    if (state === 'playing') {
      this.audio.init();
      this.audio.resume();
      if (!this.isMobile && !this.usingTouch) this.requestLock();
    }
    if (state === 'menu') this.audio.setMusic('menu');
  }

  /* ------------------------------------------------------------ */
  /* Ana döngü                                                     */
  /* ------------------------------------------------------------ */
  loop() {
    const now = performance.now();
    let dt = (now - this.lastFrame) / 1000;
    this.lastFrame = now;
    if (!Number.isFinite(dt)) dt = 0.016;
    dt = Math.min(dt, 0.05);
    this.update(dt);
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.loop);
  }

  update(dt) {
    if (this.state === 'playing') {
      this.updateTime(dt);
      this.computeInput();
      const oldX = this.player.pos.x, oldZ = this.player.pos.z;
      this.player.update(dt);
      this.updateCameraShake(dt);
      this.stats.distance += Math.hypot(this.player.pos.x - oldX, this.player.pos.z - oldZ);
      for (const n of this.npcs) n.update(dt, this.hours);
      for (const a of this.animals) a.update(dt);
      this.updateHorseIdle(dt);
      this.env = this.world.updateEnvironment(this.hours, this.player.pos, dt);
      this.scene.fog.color.copy(this.world.sky.uniforms.bottom.value).multiplyScalar(0.88);
      this.updateArrows(dt);
      this.updateBlood(dt);
      this.updateInteractions();
      this.updateStealth();
      this.updateDiscovery();
      this.updateLocationAndAudio(dt);
      this.updateInteriorLight();
      this.updateSiege(dt);
      this.maybeStartSiege();
      this.ui.updateObservation();
      this.ui.updateHUD();
      this.autoSaveT += dt;
      if (this.autoSaveT > 45) { this.autoSaveT = 0; this.saveGame(false); }
    } else if (this.state === 'dialogue') {
      for (const n of this.npcs) n.update(dt, this.hours);
      this.world.updateEnvironment(this.hours, this.player.pos, dt);
      this.ui.updateHUD();
    }
  }

  updateTime(dt) {
    const beforeHour = Math.floor(this.hours);
    this.hours += dt / 60;
    if (this.hours >= 24) {
      this.hours -= 24;
      this.day++;
      this.lastHour = Math.floor(this.hours);
      this.ui.toast(`${dayName(this.day)}. Gün doğdu. Akçam’da yeni bir hesap açıldı.`, 'quest');
    }
    const h = Math.floor(this.hours);
    if (h !== this.lastHour) {
      this.lastHour = h;
      this.bounty.akcam = Math.max(0, this.bounty.akcam - 1);
      this.bounty.turkbel = Math.max(0, this.bounty.turkbel - 1);
      this.reputation.akcam = clamp(this.reputation.akcam + (50 - this.reputation.akcam) * 0.006, 0, 100);
      this.reputation.turkbel = clamp(this.reputation.turkbel + (50 - this.reputation.turkbel) * 0.006, 0, 100);
    }
    if (beforeHour !== h) this.lastHour = h;
  }

  computeInput() {
    const k = this.keys;
    this.input.f = ((k.has('KeyW') || k.has('ArrowUp')) ? 1 : 0) - ((k.has('KeyS') || k.has('ArrowDown')) ? 1 : 0);
    this.input.r = ((k.has('KeyD') || k.has('ArrowRight')) ? 1 : 0) - ((k.has('KeyA') || k.has('ArrowLeft')) ? 1 : 0);
    this.input.sprint = k.has('ShiftLeft') || k.has('ShiftRight');
    this.input.crouch = this.crouchToggled || k.has('ControlLeft') || k.has('ControlRight');
  }

  /* ------------------------------------------------------------ */
  /* Etkileşim                                                     */
  /* ------------------------------------------------------------ */
  updateInteractions() {
    const p = this.player;
    if (p.dead) { this.interactTarget = null; this.ui.prompt(null); return; }
    if (p.mounted) {
      this.interactTarget = { type: 'horse', label: 'Attan in — E' };
      this.ui.prompt(this.interactTarget.label);
      return;
    }
    let best = null, bestD = Infinity;
    const consider = (obj, d) => { if (d < bestD) { best = obj; bestD = d; } };
    for (const n of this.npcs) {
      if (n.dead) continue;
      const d = dist(n.pos.x, n.pos.z, p.pos.x, p.pos.z);
      if (d < 2.9) consider({ type: 'npc', npc: n, label: `${n.aggro ? 'Konuş (dikkatli)' : 'Konuş'} — ${n.name}` }, d);
    }
    for (const c of this.world.containers) {
      if (!c.items || !c.items.length) continue;
      const d = dist(c.position.x, c.position.z, p.pos.x, p.pos.z);
      if (d < 2.5) consider({ type: 'container', container: c, label: c.locked ? `${c.name} (kilitli)` : `Aç — ${c.name}` }, d + 0.05);
    }
    for (const pk of this.world.pickups) {
      if (pk.picked) continue;
      const d = dist(pk.position.x, pk.position.z, p.pos.x, p.pos.z);
      if (d < 2.2) consider({ type: 'pickup', pickup: pk, label: `Al — ${pk.name}` }, d - 0.1);
    }
    for (const a of this.animals) {
      if (!a.quest || a.dead) continue;
      const d = dist(a.pos.x, a.pos.z, p.pos.x, p.pos.z);
      if (d < 3.0) consider({ type: 'animal', animal: a, label: 'Kayıp koyunu yakala' }, d);
    }
    const hd = dist(this.horse.group.position.x, this.horse.group.position.z, p.pos.x, p.pos.z);
    if (hd < 3.4) consider({ type: 'horse', label: 'Atına bin' }, hd);
    this.interactTarget = best;
    this.ui.prompt(best ? best.label : null);
  }

  interact() {
    if (this.state !== 'playing') return;
    const t = this.interactTarget;
    if (!t) return;
    if (t.type === 'npc') this.openDialogue(t.npc);
    else if (t.type === 'container') this.openContainer(t.container);
    else if (t.type === 'pickup') this.collectPickup(t.pickup);
    else if (t.type === 'horse') this.toggleMount();
    else if (t.type === 'animal') {
      if (this.quests.active.kayip_koyun != null && !this.flags.sheepFound) {
        this.flags.sheepFound = true;
        this.advanceQuest('kayip_koyun', 2, true);
        this.audio.sfx('quest');
        this.ui.toast('Kayıp koyunu buldun. Yunus’a götür.', 'quest');
      } else this.ui.toast('Koyun meliyor ve seni umursamıyor.');
    }
  }

  collectPickup(pk) {
    if (!pk || pk.picked) return;
    pk.picked = true;
    if (pk.mesh) pk.mesh.visible = false;
    this.addItem(pk.itemId, 1, false);
    this.audio.sfx('pickup');
    this.ui.toast(`+ ${pk.name}`, 'good');
  }

  openContainer(c) {
    if (!c) return;
    if (c.locked) {
      if (this.countItem('lockpick') <= 0) {
        this.ui.toast('Kilitli. Maymuncuk olmadan açılmaz.', 'warn');
        return;
      }
      this.removeItem('lockpick', 1);
      this.stats.lockpicks++;
      this.audio.sfx('lockpick');
      if (Math.random() < 0.68) {
        c.locked = false;
        this.ui.toast('Kilit açıldı. Maymuncuk işini gördü.', 'good');
      } else {
        this.ui.toast('Maymuncuk kırıldı. Kilit hâlâ yerinde.', 'crime');
        return;
      }
    }
    if (!c.items || !c.items.length) { this.ui.toast('İçi boş.', ''); return; }
    this.audio.sfx('open');
    this.ui.openLoot(c);
  }

  takeLootItem(c, index, quiet = false) {
    if (!c || c.locked) return;
    const item = c.items[index];
    if (!item) return;
    c.items.splice(index, 1);
    const stolen = !this.safeOwner(c);
    if (item.id === 'coin') {
      this.coins += item.qty;
      this.stats.coinsEarned += item.qty;
      this.audio.sfx('coin');
      if (!quiet) this.ui.toast(`+ ${item.qty} akçe`, 'good');
    } else {
      this.addItem(item.id, item.qty, stolen);
      this.audio.sfx('pickup');
      if (!quiet) this.ui.toast(`+ ${ITEMS[item.id]?.name || item.id} ×${item.qty}`, stolen ? 'crime' : 'good');
    }
    if (stolen) this.commitTheft(c, item, quiet);
    if (this.ui.lootContainer === c) this.ui.renderLoot();
    this.ui.updateHUD(true);
  }

  takeAllLoot() {
    const c = this.ui.lootContainer;
    if (!c || c.locked) return;
    let guard = 0;
    while (c.items.length && guard++ < 60) this.takeLootItem(c, 0, true);
    this.ui.toast('Hepsini aldın.', 'good');
    this.ui.renderLoot();
  }

  closeLoot() { this.ui.lootContainer = null; this.setState('playing'); }
  closeTrade() { this.ui.tradeNpc = null; this.setState('playing'); }

  safeOwner(c) {
    if (!c) return true;
    if (c.owner === 'doğa' || c.owner === 'Haydutlar' || c.owner === 'Kuzgun') return true;
    if (c.animal) return true;
    if (c.npc && (c.npc.faction === 'bandit' || c.npc.faction === 'rebel')) return true;
    return false;
  }

  commitTheft(c, item, quiet = false) {
    this.stats.thefts++;
    const settlement = c.settlement === 'turkbel' ? 'turkbel' : 'akcam';
    const witnesses = this.npcs.filter(n => !n.dead && n.faction === settlement && n.canSeePlayer() && dist(n.pos.x, n.pos.z, this.player.pos.x, this.player.pos.z) < 26);
    if (witnesses.length) {
      const value = (ITEMS[item.id]?.value || 1) * Math.max(1, item.qty || 1);
      this.bounty[settlement] += Math.max(5, Math.round(value * 0.55));
      this.reputation[settlement] = clamp(this.reputation[settlement] - 3, 0, 100);
      for (const w of witnesses) if (w.role === 'guard' || w.role === 'captain') w.setAggro(true);
      const now = performance.now();
      if (!quiet || now - (this.lastCrimeToast || 0) > 1800) {
        this.lastCrimeToast = now;
        this.ui.toast(`Hırsızlık görüldü! ${settlement === 'turkbel' ? 'Türkbel' : 'Akçam'} ödülü arttı.`, 'crime');
        this.audio.sfx('crime');
      }
    } else if (!quiet) {
      this.reputation[settlement] = clamp(this.reputation[settlement] - 1, 0, 100);
      this.ui.toast('Kimse görmedi. Mal yine de çalıntı sayılır.', 'warn');
    }
    this.ui.updateHUD(true);
  }

  /* ------------------------------------------------------------ */
  /* Envanter ve ekonomi                                           */
  /* ------------------------------------------------------------ */
  addItem(id, qty = 1, stolen = false) {
    if (!id || qty <= 0) return;
    const found = this.inventory.find(e => e.id === id && !!e.stolen === !!stolen);
    if (found) found.qty += qty;
    else this.inventory.push({ id, qty, stolen: !!stolen });
    this.onItemAcquired(id);
  }

  removeItem(id, qty = 1) {
    let left = qty;
    for (let i = this.inventory.length - 1; i >= 0 && left > 0; i--) {
      const e = this.inventory[i];
      if (e.id !== id) continue;
      const take = Math.min(e.qty, left);
      e.qty -= take; left -= take;
      if (e.qty <= 0) this.inventory.splice(i, 1);
    }
  }

  countItem(id) {
    return this.inventory.filter(e => e.id === id).reduce((s, e) => s + e.qty, 0);
  }

  getInventoryWeight() {
    return this.inventory.reduce((s, e) => s + (ITEMS[e.id]?.weight || 0) * e.qty, 0);
  }

  maxCarry() { return 28 + (this.player?.mounted ? 8 : 0); }
  isOverweight() { return this.getInventoryWeight() > this.maxCarry(); }

  getArmorDefense() {
    const p = this.player;
    return [p.armorId, p.helmetId, p.bootsId, p.shieldId].reduce((s, id) => s + (ITEMS[id]?.def || 0), 0);
  }

  buyPrice(id, npc) {
    const base = ITEMS[id]?.value || 1;
    const rep = npc?.faction === 'turkbel' ? this.reputation.turkbel : this.reputation.akcam;
    return Math.max(1, Math.round(base * (1.32 - rep / 520)));
  }

  sellPrice(id, npc) {
    const base = ITEMS[id]?.value || 1;
    const rep = npc?.faction === 'turkbel' ? this.reputation.turkbel : this.reputation.akcam;
    const stolenPenalty = this.inventory.some(e => e.id === id && e.stolen) ? 0.7 : 1;
    return Math.max(1, Math.round(base * (0.5 + rep / 620) * stolenPenalty));
  }

  buyItem(npc, id) {
    if (!npc || !npc.stock) return;
    const price = this.buyPrice(id, npc);
    if ((npc.stock[id] || 0) <= 0) { this.ui.toast('Satıcıda bu mal kalmadı.', 'warn'); return; }
    if (this.coins < price) { this.ui.toast('Akçen yetmiyor.', 'warn'); return; }
    this.coins -= price;
    npc.stock[id]--;
    this.addItem(id, 1, false);
    this.audio.sfx('coin');
    this.ui.toast(`Satın aldın: ${ITEMS[id]?.name || id} (−${price} akçe)`, 'good');
    this.ui.updateHUD(true);
  }

  sellItem(npc, index) {
    const entries = this.inventory.filter(e => e.qty > 0 && ITEMS[e.id]?.kind !== 'quest' && e.id !== 'coin');
    const entry = entries[index];
    if (!entry) return;
    const price = this.sellPrice(entry.id, npc);
    this.removeItem(entry.id, 1);
    this.coins += price;
    this.stats.coinsEarned += price;
    if (npc?.stock) npc.stock[entry.id] = (npc.stock[entry.id] || 0) + 1;
    this.audio.sfx('coin');
    this.ui.toast(`Sattın: ${ITEMS[entry.id]?.name || entry.id} (+${price} akçe)`, 'good');
    this.ui.updateHUD(true);
  }

  equipItem(id) {
    const def = ITEMS[id];
    if (!def) return;
    const p = this.player;
    if (def.kind === 'weapon') {
      p.setWeapon(id);
      this.ui.toast(`${def.name} kuşandın.`, 'good');
    } else if (def.kind === 'shield') {
      p.shieldId = p.shieldId === id ? null : id;
      p.refreshEquipment();
      this.ui.toast(p.shieldId ? 'Kalkanı kuşandın.' : 'Kalkanı çıkardın.', '');
    } else if (def.kind === 'armor') {
      p.armorId = p.armorId === id ? null : id;
      p.refreshEquipment();
      this.ui.toast(p.armorId ? `${def.name} giydin.` : 'Zırhı çıkardın.', '');
    } else if (def.kind === 'helmet') {
      p.helmetId = p.helmetId === id ? null : id;
      p.refreshEquipment();
      this.ui.toast(p.helmetId ? `${def.name} taktın.` : 'Başlığı çıkardın.', '');
    } else if (def.kind === 'boots') {
      p.bootsId = p.bootsId === id ? null : id;
      p.refreshEquipment();
      this.ui.toast(p.bootsId ? `${def.name} giydin.` : 'Çizmeleri çıkardın.', '');
    }
    this.audio.sfx('click');
    this.ui.updateHUD(true);
  }

  useItem(entry) {
    if (!entry) return;
    const def = ITEMS[entry.id];
    if (!def) return;
    if (entry.id === 'torch') { this.player.toggleTorch(); return; }
    if (def.kind === 'food') {
      this.player.health = Math.min(this.player.maxHealth, this.player.health + (def.heal || 0));
      this.player.stamina = Math.min(this.player.maxStamina, this.player.stamina + (def.stamina || 0));
      if (def.drunk) this.player.drunk = Math.min(1, this.player.drunk + def.drunk);
      this.removeItem(entry.id, 1);
      this.audio.sfx(def.drunk ? 'drink' : 'eat');
      this.ui.toast(`${def.name} tükettin.`, 'good');
      this.ui.updateHUD(true);
    } else if (def.kind === 'quest') {
      this.ui.toast(def.desc || 'Görev eşyası.', '');
    } else {
      this.ui.toast(def.desc || 'Kullanılabilir bir şey değil.', '');
    }
  }

  dropItem(entry) {
    if (!entry) return;
    this.removeItem(entry.id, 1);
    this.ui.toast(`${ITEMS[entry.id]?.name || entry.id} yere bıraktın.`, '');
    this.ui.updateHUD(true);
  }

  /* ------------------------------------------------------------ */
  /* At, dünya ve çevre                                            */
  /* ------------------------------------------------------------ */
  updateHorseIdle(dt) {
    if (this.player.mounted) return;
    const h = this.horse;
    h.group.position.y = this.world.groundHeightAt(h.group.position.x, h.group.position.z);
    animateQuadruped(h.group, { speed: 0, phase: 0 }, performance.now() * 0.001);
  }

  toggleMount() {
    const p = this.player, h = this.horse;
    if (p.mounted) {
      p.mounted = false;
      p.horse = null;
      const side = p.yaw + Math.PI / 2;
      const x = p.pos.x + Math.cos(side) * 1.5;
      const z = p.pos.z - Math.sin(side) * 1.5;
      h.group.position.set(x, this.world.groundHeightAt(x, z), z);
      h.group.rotation.y = p.yaw + Math.PI;
      this.audio.sfx('horse');
      this.ui.toast('Attan indin.', '');
      this.ui.updateHUD(true);
      return;
    }
    const d = dist(h.group.position.x, h.group.position.z, p.pos.x, p.pos.z);
    if (d > 4.2) { this.ui.toast('At çok uzakta.', 'warn'); return; }
    p.mounted = true;
    p.horse = h;
    p.pos.set(h.group.position.x, this.world.groundHeightAt(h.group.position.x, h.group.position.z), h.group.position.z);
    p.syncCamera();
    this.audio.sfx('horse');
    this.ui.toast('Atına bindin. Koşmak için Shift; inmek için E.', 'good');
    this.ui.updateHUD(true);
  }

  isNight() { return this.hours < 6 || this.hours >= 20; }

  updateDiscovery() {
    const p = this.player;
    const C = this.world.CITY;
    const inCity = p.pos.x > C.x1 && p.pos.x < C.x2 && p.pos.z > C.z1 && p.pos.z < C.z2;
    this.insideBuilding = false;
    for (const b of this.world.buildings) {
      if (!b.enterable) continue;
      const dx = p.pos.x - b.x, dz = p.pos.z - b.z;
      const c = Math.cos(b.rot), s = Math.sin(b.rot);
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (Math.abs(lx) < b.w / 2 - 0.25 && Math.abs(lz) < b.d / 2 - 0.25) { this.insideBuilding = true; break; }
    }
    let name = 'Vahşi Doğa';
    if (inCity) name = 'Türkbel';
    else if (dist(p.pos.x, p.pos.z, this.world.VILLAGE.x, this.world.VILLAGE.z) < 44) name = 'Akçam Köyü';
    else {
      let best = null, bestD = 58;
      for (const loc of this.world.locations) {
        const d = dist(p.pos.x, p.pos.z, loc.x, loc.z);
        if (d < bestD) { bestD = d; best = loc; }
      }
      if (best) name = best.name;
      else if (Math.abs(p.pos.x - 85) < 18) name = 'Nehir Kıyısı';
    }
    this.currentLocationName = name;

    for (const loc of this.world.locations) {
      if (loc.discovered) continue;
      if (dist(p.pos.x, p.pos.z, loc.x, loc.z) < 30) {
        loc.discovered = true;
        this.audio.sfx('quest');
        this.ui.toast(`Keşfedildi: ${loc.name}`, 'quest');
        this.ui.updateHUD(true);
      }
    }
    if (inCity && !this.flags.visitedCity) {
      this.flags.visitedCity = true;
      this.ui.toast('Türkbel kapıları ardında açıldı. Vergi kokusu ve taş.', 'quest');
    }
  }

  updateLocationAndAudio(dt) {
    const now = performance.now();
    if (now - this.lastAudio < 650) return;
    this.lastAudio = now;
    const C = this.world.CITY;
    const p = this.player;
    const inCity = p.pos.x > C.x1 && p.pos.x < C.x2 && p.pos.z > C.z1 && p.pos.z < C.z2;
    const anyAggro = this.npcs.some(n => !n.dead && n.aggro && dist(n.pos.x, n.pos.z, p.pos.x, p.pos.z) < 46);
    let mode = 'village';
    if (this.siege.active) mode = 'siege';
    else if (anyAggro) mode = 'combat';
    else if (this.isNight()) mode = 'night';
    else if (inCity) mode = 'city';
    if (mode !== this.musicMode) {
      this.musicMode = mode;
      this.audio.setMusic(mode);
    }
    const amb = this.insideBuilding ? 'interior' : inCity ? 'city' : 'village';
    if (amb !== this.ambMode) {
      this.ambMode = amb;
      this.audio.setAmbience(amb);
    }
  }

  updateInteriorLight() {
    if (!this.interiorLight) return;
    const p = this.player;
    this.interiorLight.position.set(p.pos.x, p.pos.y + 1.55, p.pos.z);
    const target = this.insideBuilding ? 5.5 : 0;
    this.interiorLight.intensity += (target - this.interiorLight.intensity) * 0.12;
  }

  updateStealth() {
    const now = performance.now();
    if (now - this.lastStealth < 260) return;
    this.lastStealth = now;
    let seen = false;
    const p = this.player;
    for (const n of this.npcs) {
      if (n.dead) continue;
      if (dist(n.pos.x, n.pos.z, p.pos.x, p.pos.z) > 27) continue;
      if (n.canSeePlayer()) { seen = true; break; }
    }
    this.ui.updateStealth(seen, this.input.crouch);
  }

  /* ------------------------------------------------------------ */
  /* Oklar ve kan                                                  */
  /* ------------------------------------------------------------ */
  hasArrows() { return this.countItem('arrow') > 0; }

  shootArrow() {
    if (this.countItem('arrow') <= 0) return;
    this.removeItem('arrow', 1);
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    const geo = new THREE.CylinderGeometry(0.012, 0.014, 0.78, 4);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a6a3a, roughness: 0.9 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(this.camera.position).addScaledVector(dir, 0.65);
    mesh.position.y -= 0.08;
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    this.scene.add(mesh);
    const dmg = (ITEMS.bow?.atk || 13) + rand(-1, 4);
    this.arrows.push({ mesh, vel: dir.clone().multiplyScalar(40), life: 4, dmg });
    this.ui.updateHUD(true);
  }

  updateArrows(dt) {
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.life -= dt;
      if (a.life <= 0) { this.removeArrow(i); continue; }
      a.vel.y -= 3.2 * dt;
      a.mesh.position.addScaledVector(a.vel, dt);
      a.mesh.quaternion.setFromUnitVectors(up, a.vel.clone().normalize());
      const pos = a.mesh.position;
      let hit = false;
      for (const n of this.npcs) {
        if (n.dead) continue;
        if (dist(pos.x, pos.z, n.pos.x, n.pos.z) < 0.72 && Math.abs(pos.y - (n.pos.y + 1.1)) < 1.15) {
          n.takeDamage(a.dmg, true);
          this.ui.hitmarker();
          this.audio.sfx('arrowHit');
          hit = true; break;
        }
      }
      if (!hit) {
        for (const an of this.animals) {
          if (an.dead) continue;
          if (dist(pos.x, pos.z, an.pos.x, an.pos.z) < 0.8 && Math.abs(pos.y - (an.pos.y + 0.7)) < 1.0) {
            an.hit(a.dmg);
            this.ui.hitmarker();
            this.audio.sfx('arrowHit');
            hit = true; break;
          }
        }
      }
      if (!hit && pos.y <= this.world.groundHeightAt(pos.x, pos.z) + 0.06) {
        this.audio.sfx('arrowHit');
        hit = true;
      }
      if (hit) this.removeArrow(i);
    }
  }

  removeArrow(i) {
    const a = this.arrows[i];
    if (!a) return;
    if (a.mesh.parent) a.mesh.parent.remove(a.mesh);
    a.mesh.geometry?.dispose?.();
    a.mesh.material?.dispose?.();
    this.arrows.splice(i, 1);
  }

  spawnBlood(pos, count = 8) {
    if (!this.bloodGeo) {
      this.bloodGeo = new THREE.SphereGeometry(0.035, 4, 3);
      this.bloodMat = new THREE.MeshBasicMaterial({ color: 0x6d1010, transparent: true, opacity: 0.9 });
    }
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.bloodGeo, this.bloodMat);
      mesh.position.set(pos.x + rand(-0.2, 0.2), pos.y + rand(0.7, 1.5), pos.z + rand(-0.2, 0.2));
      this.scene.add(mesh);
      this.bloodParticles.push({
        mesh,
        vel: new THREE.Vector3(rand(-1.4, 1.4), rand(0.4, 2.4), rand(-1.4, 1.4)),
        life: rand(0.35, 0.8)
      });
    }
  }

  updateBlood(dt) {
    for (let i = this.bloodParticles.length - 1; i >= 0; i--) {
      const b = this.bloodParticles[i];
      b.life -= dt;
      if (b.life <= 0) {
        if (b.mesh.parent) b.mesh.parent.remove(b.mesh);
        this.bloodParticles.splice(i, 1);
        continue;
      }
      b.vel.y -= 9 * dt;
      b.mesh.position.addScaledVector(b.vel, dt);
      b.mesh.scale.multiplyScalar(0.965);
    }
  }

  emitFootstep(pos, surface) {
    if (this.input.sprint) this.makeNoise(pos, 8);
  }

  makeNoise(pos, radius) {
    for (const n of this.npcs) {
      if (n.dead) continue;
      const d = dist(n.pos.x, n.pos.z, pos.x, pos.z);
      if (d > radius) continue;
      if (n.faction === 'bandit') n.setAggro(true);
      else if (n.role === 'guard' || n.role === 'captain') {
        if (this.isWanted(n)) n.setAggro(true);
      }
    }
  }

  /* ------------------------------------------------------------ */
  /* Diyalog, görevler ve hikâye                                   */
  /* ------------------------------------------------------------ */
  option(label, action, cls = '') {
    return { label, cls, action };
  }

  openDialogue(npc) {
    if (!npc || npc.dead || this.state !== 'playing') return;
    if (npc.aggro && npc.faction !== 'bandit') {
      this.ui.toast(`${npc.name} seninle konuşacak kadar sakin değil.`, 'warn');
      return;
    }
    this.dialogueNpc = npc;
    npc.dialogue = true;
    npc.faceTo(this.player.pos.x, this.player.pos.z, 0.1, true);
    this.setState('dialogue');
    this.showDialogue(npc);
  }

  closeDialogue() {
    if (this.dialogueNpc) this.dialogueNpc.dialogue = false;
    this.dialogueNpc = null;
    this.setState('playing');
  }

  showDialogue(npc) {
    if (!npc) return;
    const node = this.dialogueNode(npc);
    this.ui.showDialogue(npc, node.text, node.options);
  }

  showLine(npc, text, options) {
    this.ui.showDialogue(npc, text, options || [
      this.option('Geri', () => this.showDialogue(npc)),
      this.option('Hoşça kal.', () => this.closeDialogue())
    ]);
  }

  showRumor(npc) {
    const rumors = npc.def.rumor || ['Bu köyde herkesin bir sırrı var. Benimki de sende kalsın.'];
    this.showLine(npc, pick(rumors));
  }

  dialogueNode(npc) {
    const greet = pick(npc.def.greet || ['Selam, yabancı.']);
    const options = [];
    const add = (label, action, cls = '') => options.push(this.option(label, action, cls));
    const back = () => this.showDialogue(npc);
    const close = () => this.closeDialogue();
    const main = this.quests.active['kul_ve_demir'];
    const mainDone = this.quests.done.includes('kul_ve_demir');
    const ledger = this.countItem('ledger');
    let text = greet;

    // Muhafızlar: ödül varsa önce onu sorar.
    if ((npc.role === 'guard' || npc.role === 'captain') && !npc.aggro) {
      const settlement = npc.faction === 'turkbel' ? 'turkbel' : 'akcam';
      const bounty = Math.ceil(this.bounty[settlement] || 0);
      if (bounty >= 15) {
        text = `${npc.name}: "Defterimde adın var. ${bounty} akçe ödül. Şimdi öde, yoksa kılıç konuşur."`;
        add(`Ödülü öde (${bounty} akçe)`, () => this.payBounty(settlement, npc), 'primary');
        add('Kaçmaya çalış.', () => { this.closeDialogue(); npc.setAggro(true); }, 'danger');
        add('Git.', close);
        return { text, options };
      }
    }

    if (npc.id === 'bahri') {
      if (main == null && !mainDone) {
        if (ledger > 0) {
          text = `${greet}\n\n"Demek defteri çoktan buldun. Elinde tutmak tehlikeli. Onu Kuzgun’a götür; o, kimin kimi soyduğunu herkese anlatır."`;
          add('Görevi kabul et.', () => {
            this.startQuest('kul_ve_demir', 2);
            this.startQuest('yazicinin_defteri', 2);
            back();
          }, 'primary');
        } else {
          text = `${greet}\n\n"Türkbel’in vergi defteri, bu köyün sırtındaki kambur. Katip Selim’in sandığında duruyor. Getirirsen hem ocağa hem köye nefes olur. Ama dikkat: o evde göz çok."`;
          add('Görevi kabul et.', () => {
            this.startQuest('kul_ve_demir', 1);
            this.startQuest('yazicinin_defteri', 0);
            back();
          }, 'primary');
        }
      } else if (main === 1) {
        text = `${greet}\n\n"Katip Selim’in evi Türkbel’de, kalenin doğusunda. Sandık kilitli. Maymuncuğun varsa şansını dene; yoksa bir tane bul."`;
      } else if (main === 2) {
        text = `${greet}\n\n"Defter sende. Kuzgun batı ormanındaki kampta. Ona götür; bu köyün tek şansı onun kararı."`;
      } else if (main === 3) {
        text = `${greet}\n\n"Kuzgun’la konuş. Sonra kapıya git. Ben ocağı söndürmem; ama bu gece kılıçlar konuşacaksa demiri hazır tutarım."`;
      } else if (main >= 4) {
        text = `${greet}\n\n"Kuşatma kapıda. Buradan sonrası kılıç, kan ve hesap. Dikkatli ol; Akçam’ın sana ihtiyacı var."`;
      }
      if (this.quests.active.cevher == null && !this.quests.done.includes('cevher')) {
        add('Ocağın ateşi için bir iş var mı?', () => {
          this.startQuest('cevher', 0);
          this.showLine(npc, 'İki parça demir cevheri getir. Ocak aç kalırsa köy de aç kalır.');
        });
      } else if (this.quests.active.cevher != null) {
        if (this.countItem('iron_ore') >= 2) {
          add('Cevheri ver.', () => {
            this.removeItem('iron_ore', 2);
            this.completeQuest('cevher');
            back();
          }, 'primary');
        } else {
          add('Cevher arıyorum.', () => this.showLine(npc, `İki parça lazım. Elinde ${this.countItem('iron_ore')} var. Demirci sandığına ya da şehirdeki ocaklara bak.`));
        }
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'yunus') {
      const q = this.quests.active['kayip_koyun'];
      if (q == null && !this.quests.done.includes('kayip_koyun')) {
        text = `${greet}\n\n"En iyi koyunum dün gece kaçtı. Kuzeydoğu tepesinde eski ağıl var. Bu bacaklar koşamıyor; sen koşar mısın?"`;
        add('Koyunu ararım.', () => {
          this.startQuest('kayip_koyun', 1);
          back();
        }, 'primary');
      } else if (q != null) {
        if (this.flags.sheepDead) {
          text = `${greet}\n\n"Yüzüne bakıyorum... koyun ölmüş, değil mi? Toprak onu alsın. En azından kurtlar değil, sen buldun."`;
          add('Koyun öldü. Üzgünüm.', () => {
            this.completeQuest('kayip_koyun', false);
            back();
          }, 'danger');
        } else if (this.flags.sheepFound) {
          text = `${greet}\n\n"Melemesini duydum! Demek buldun. Al şu peyniri; akçe de var. Yunus sözünü tutar."`;
          add('Koyunu buldum.', () => {
            this.flags.sheepFound = false;
            this.completeQuest('kayip_koyun');
            back();
          }, 'primary');
        } else {
          text = `${greet}\n\n"Kuzeydoğu tepesinde, eski ağılın oralarda. Melerse sesi gelir. Koyunlar aptal değil, sadece inatçı."`;
        }
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'ferhat') {
      const q = this.quests.active['avcinin_borcu'];
      if (q == null && !this.quests.done.includes('avcinin_borcu')) {
        text = `${greet}\n\n"Han sahibine borcum var. İki geyik eti getirirsen borç kapanır, sen de yay sahibi olursun. Geyikler ormanda; okun varsa işin kolay."`;
        add('Avcının borcunu kabul et.', () => {
          this.startQuest('avcinin_borcu', 1);
          back();
        }, 'primary');
      } else if (q != null) {
        const meat = this.countItem('deer_meat');
        if (meat >= 2) {
          text = `${greet}\n\n"Et kokusu geldi burnuma. İki parça tamam mı? Ver bakalım; borç kapanınca yay senin."`;
          add('İki geyik eti ver.', () => {
            this.removeItem('deer_meat', 2);
            this.completeQuest('avcinin_borcu');
            back();
          }, 'primary');
        } else {
          text = `${greet}\n\n"İki geyik eti lazım. Elinde ${meat} var. Geyikler batı ormanında; ok atmayı bilmiyorsan kılıçla da olur, ama gürültü yaparsın."`;
        }
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'gulbahar') {
      const q = this.quests.active['meyhanede_hesap'];
      if (q == null && !this.quests.done.includes('meyhanede_hesap')) {
        text = `${greet}\n\n"Şu köşedeki şövalye üç gecedir içiyor, ödemiyor. Otuz akçe borcu var. Alabilirsen sana da bir şey düşer."`;
        add('Hesabı tahsil ederim.', () => {
          this.startQuest('meyhanede_hesap', 1);
          back();
        }, 'primary');
      } else if (q != null) {
        if (this.flags.draganPaid) {
          text = `${greet}\n\n"Demek Dragan sonunda ödedi. Şaşırdım; adamın kılıcı kadar gururu da ağırmış. Al şu akçeyi, helal olsun."`;
          add('Otuz akçeyi getirdim.', () => {
            this.flags.draganPaid = false;
            this.completeQuest('meyhanede_hesap');
            back();
          }, 'primary');
        } else {
          text = `${greet}\n\n"Dragan hâlâ köşede. Konuş, gerekirse kılıcının kabzasına dokun. Ama hanı yakma."`;
        }
      }
      add('Ticaret yap.', () => this.openTrade(npc), 'primary');
      add('Biraz dinlen. (4 akçe)', () => this.restAtInn(npc));
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'yorgos') {
      const q = this.quests.active['kutsal_emanet'];
      if (q == null && !this.quests.done.includes('kutsal_emanet')) {
        text = `${greet}\n\n"Şapelin altın ikonası çalındı. Haydutlar nehir kıyısında kamp kurmuş. Emaneti geri getirirsen kilise sana minnettar kalır."`;
        add('Emaneti ararım.', () => {
          this.startQuest('kutsal_emanet', 1);
          back();
        }, 'primary');
      } else if (q != null) {
        if (this.countItem('relic') >= 1) {
          text = `${greet}\n\n"Aziz Yorgi! Onu geri getirdin. Taşlar bile sevinçten titriyor. Al şu sadakayı; umarım yaralarına merhem olur."`;
          add('Emaneti geri ver.', () => {
            this.removeItem('relic', 1);
            this.completeQuest('kutsal_emanet');
            back();
          }, 'primary');
        } else {
          text = `${greet}\n\n"Nehir kıyısındaki haydut kampında, kilitli sandıkta. Dikkatli ol; onların tanrısı kesedir."`;
        }
      }
      add('Yaralarımı sar. (3 akçe)', () => this.healAtShrine(npc));
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'kuzgun') {
      if (this.flags.siegeSide) {
        text = `${greet}\n\n"Karar verildi. Şimdi kapıya git. Bu gece ya Türkbel düşer ya da biz. Defterden başka tanık yok."`;
        add('Kapıya gidiyorum.', close, 'primary');
      } else if (main != null && main >= 2) {
        if (main === 2) {
          if (ledger > 0) {
            this.advanceQuest('kul_ve_demir', 3, true);
            text = `${greet}\n\n"Demek defteri getirdin. Şimdi karar ver: bu şehri kanla mı alacağız, yoksa kanunla mı savunacağız? Defteri yok edersen ikisi de olmaz; sadece kül kalır."`;
            add('Asilere katıl. Türkbel kanla alınsın.', () => this.chooseSide('rebel'), 'danger');
            add('Şehri savun. Kanun tarafında savaş.', () => this.chooseSide('city'), 'primary');
            add('Defteri ateşe at. Kimse kullanmasın.', () => this.chooseSide('city', true), 'danger');
          } else {
            text = `${greet}\n\n"Defteri getirmeden mi geldin? Katip Selim’in sandığında. Onu getir; gerisi kılıç işi."`;
          }
        } else if (main === 3) {
          text = `${greet}\n\n"Kararını bekliyorum. Şehirde açlık var, surda korku. Hangisi bizim tarafımızda?"`;
          add('Asilere katıl.', () => this.chooseSide('rebel'), 'danger');
          add('Şehri savun.', () => this.chooseSide('city'), 'primary');
        } else {
          text = `${greet}\n\n"Kapıda buluş. Askerlerini topladım; sen yanımda olursan bu şehir bir gecede el değiştirir."`;
          add('Kapıya gidiyorum.', close, 'primary');
        }
      } else {
        text = `${greet}\n\n"Defteri bulmadan da savaşabilirsin. Ama o defter olmadan bu savaş sadece bir katliam olur. Yine de karar senin."`;
        add('Seninle savaşmak istiyorum.', () => {
          this.startQuest('kuzgunun_teklifi', 1);
          this.chooseSide('rebel');
        }, 'danger');
        add('Sadece geçiyordum.', close);
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'arslan') {
      if (this.flags.siegeSide) {
        text = `${greet}\n\n"Kapıda buluş. Surlar bizim, ama içeride de düşman olabilir. Gözünü açık tut."`;
        add('Kapıya gidiyorum.', close, 'primary');
      } else if (main != null && main >= 3) {
        text = `${greet}\n\n"Kuzgun’un kampı batıda. Defter onun elindeyse şehirde bir şeyler değişecek. Ben surları savunurum; sen hangi taraftasın?"`;
        add('Şehri savunacağım.', () => this.chooseSide('city'), 'primary');
        add('Henüz karar vermedim.', close);
      } else if (main === 2) {
        text = `${greet}\n\n"Defteri gördün mü? Kuzgun’la konuşmadan önce iki kere düşün. Bu şehirde herkesin bir hesabı var."`;
      } else {
        text = `${greet}\n\n"Şehirde kılıç taşıyacaksan ya iznin olacak ya da işin. Surların üstünde nöbetçi var, altında fare var. İkisi de haber getirir."`;
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'dragan') {
      const q = this.quests.active['meyhanede_hesap'];
      if (q != null && !this.flags.draganPaid) {
        text = `${greet}\n\n"Otuz akçe mi? Ha... evet. Belki. Şu kesede biraz var. Al, al. Gülbahar’a söyle, şövalye borcunu ödedi. Gururum hariç."`;
        add('Otuz akçeyi öde.', () => {
          this.flags.draganPaid = true;
          this.coins += 30;
          this.stats.coinsEarned += 30;
          this.audio.sfx('coin');
          this.ui.toast('Dragan 30 akçe ödedi. Gülbahar’a götür.', 'good');
          back();
        }, 'primary');
        add('Ödemezsen kılıcını alırım.', () => this.showLine(npc, 'Kılıcımı mı? Onu bir piçe sattım. Şimdi sadece bu şarap var. İstersen onu al.'));
      } else if (this.flags.draganPaid) {
        text = `${greet}\n\n"Borcumu ödedim. Gülbahar’a söyle. Bir daha bu hana gelmem... belki yarın."`;
      } else {
        text = `${greet}\n\n"Bu hanın şarabı... Tanrı’nın kanı gibi. Ya da benim kanım. Karıştırdım."`;
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'selim') {
      if (main != null && main <= 1) {
        text = `${greet}\n\n"Mühürsüz kimse içeri girmez. Defterler kilitli. Anahtar bende. Kilit maymuncukla açılırsa bu benim suçum olmaz."`;
        add('Defteri bana ver.', () => this.showLine(npc, 'Defteri vermem. Ama sandığım kilitsiz kalsa... bu benim ayıbım olurdu, değil mi?'));
        add('Sandığı zorlayacağım.', () => {
          this.closeDialogue();
          this.ui.toast('Katip Selim’in sandığı evin içinde. Kilitli; maymuncuk işini görür.', 'warn');
        }, 'danger');
      } else {
        text = `${greet}\n\n"Rakamlar yalan söylemez. İnsanlar söyler. Ben sadece yazarım."`;
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    if (npc.id === 'vuk') {
      if (this.flags.siegeSide === 'rebel') {
        text = `${greet}\n\n"Kuzgun’un köpeği benim soframa kadar geldi. Surlar düştüğünde hesap sorulacak. Şimdilik git; kan lekesi halıya çıkmasın."`;
      } else if (this.flags.siegeSide === 'city') {
        text = `${greet}\n\n"Şehri savunuyorsun. İyi. Vergi defteri meselesi kapanırsa adını unutmam. Kapanmazsa... adını zaten yazarım."`;
      } else {
        text = `${greet}\n\n"Vergi, medeniyetin bedelidir. Ödemeyen, medeniyetin dışında kalır."`;
      }
      add('Dedikodu nedir?', () => this.showRumor(npc));
      add('Hoşça kal.', close);
      return { text, options };
    }

    // Genel NPC seçenekleri
    add('Dedikodu nedir?', () => this.showRumor(npc));
    if (npc.def.shop) add('Ticaret yap.', () => this.openTrade(npc), 'primary');
    if (npc.role === 'innkeeper') add('Biraz dinlen. (4 akçe)', () => this.restAtInn(npc));
    if (npc.role === 'priest') add('Yaralarımı sar. (3 akçe)', () => this.healAtShrine(npc));
    add('Hoşça kal.', close);
    return { text, options };
  }

  openTrade(npc) {
    if (!npc) return;
    if (this.dialogueNpc) this.dialogueNpc.dialogue = false;
    this.dialogueNpc = null;
    this.ui.openTrade(npc);
  }

  payBounty(settlement, npc) {
    const b = Math.ceil(this.bounty[settlement] || 0);
    if (this.coins < b) {
      this.ui.toast('Akçen yetmiyor. Ödül de sabır gibi bekler.', 'warn');
      return;
    }
    this.coins -= b;
    this.bounty[settlement] = 0;
    this.reputation[settlement] = clamp(this.reputation[settlement] + 4, 0, 100);
    this.audio.sfx('coin');
    this.ui.toast(`Ödül ödendi: ${b} akçe. ${settlement === 'turkbel' ? 'Türkbel' : 'Akçam'} seni yeniden defterine yazdı.`, 'good');
    if (npc) this.closeDialogue();
    this.ui.updateHUD(true);
  }

  restAtInn(npc) {
    if (this.coins < 4) { this.ui.toast('Dört akçen yok. Han sahibi uykuyu bedava vermiyor.', 'warn'); return; }
    this.coins -= 4;
    this.player.health = this.player.maxHealth;
    this.player.stamina = this.player.maxStamina;
    this.player.wounds = 0;
    this.player.maxStamina = 100;
    this.advanceHours(7);
    this.audio.sfx('door');
    this.ui.toast('Yedi saat uyudun. Yeni bir gün, eski borçlar.', 'good');
    this.closeDialogue();
    this.ui.updateHUD(true);
  }

  healAtShrine(npc) {
    if (this.coins < 3) { this.ui.toast('Üç akçen yok. Rahip bile mum parası istiyor.', 'warn'); return; }
    this.coins -= 3;
    this.player.health = this.player.maxHealth;
    this.player.stamina = this.player.maxStamina;
    this.player.wounds = 0;
    this.player.maxStamina = 100;
    this.audio.sfx('levelup');
    this.ui.toast('Yaraların sarıldı. Ruhun değil, bedenin şimdilik iyi.', 'good');
    if (npc) this.closeDialogue();
    this.ui.updateHUD(true);
  }

  chooseSide(side, destroyLedger = false) {
    this.flags.siegeSide = side;
    if (destroyLedger) {
      this.removeItem('ledger', 1);
      this.flags.ledgerDestroyed = true;
    }
    if (this.quests.active['kul_ve_demir'] != null) this.advanceQuest('kul_ve_demir', 4, true);
    else if (!this.quests.done.includes('kul_ve_demir')) this.startQuest('kul_ve_demir', 4);
    if (this.quests.active['yazicinin_defteri'] != null) this.completeQuest('yazicinin_defteri', false);
    if (this.quests.active['kuzgunun_teklifi'] != null) this.advanceQuest('kuzgunun_teklifi', 2, true);
    this.startQuest('turkbel_kusatmasi', 0);
    this.ui.toast(side === 'rebel'
      ? 'Kuzgun’un safındasın. Türkbel kapısına git; kuşatma seni bekliyor.'
      : 'Şehrin safındasın. Türkbel kapısına git; surları savunacaksın.', 'quest');
    this.closeDialogue();
    this.ui.updateHUD(true);
  }

  /* ------------------------------------------------------------ */
  /* Görev yardımcıları                                           */
  /* ------------------------------------------------------------ */
  startQuest(id, stage = 0) {
    if (!QUESTS[id] || this.quests.active[id] != null || this.quests.done.includes(id)) return;
    this.quests.active[id] = stage;
    this.audio.sfx('quest');
    this.ui.toast(`Görev başladı: ${QUESTS[id].title}`, 'quest');
    this.ui.updateHUD(true);
  }

  advanceQuest(id, stage, silent = false) {
    if (!QUESTS[id] || this.quests.active[id] == null) return;
    const max = QUESTS[id].stages.length - 1;
    const next = clamp(stage, 0, max);
    if (next <= this.quests.active[id]) return;
    this.quests.active[id] = next;
    if (!silent) {
      const st = QUESTS[id].stages[next];
      if (st) this.ui.toast(st.text, 'quest');
    }
    this.ui.updateHUD(true);
  }

  completeQuest(id, reward = true) {
    const def = QUESTS[id];
    if (!def) return;
    if (this.quests.active[id] == null && this.quests.done.includes(id)) return;
    delete this.quests.active[id];
    if (!this.quests.done.includes(id)) this.quests.done.push(id);
    this.stats.quests++;
    if (reward && def.reward) {
      if (def.reward.coins) {
        this.coins += def.reward.coins;
        this.stats.coinsEarned += def.reward.coins;
      }
      if (def.reward.rep) {
        for (const [k, v] of Object.entries(def.reward.rep)) {
          this.reputation[k] = clamp((this.reputation[k] || 50) + v, 0, 100);
        }
      }
      for (const it of def.reward.items || []) this.addItem(it.id, it.qty || 1, false);
    }
    this.audio.sfx('levelup');
    this.ui.toast(`Görev tamamlandı: ${def.title}`, 'good');
    this.ui.updateHUD(true);
  }

  getTrackedQuest() {
    const ids = Object.keys(this.quests.active);
    if (!ids.length) return null;
    ids.sort((a, b) => (QUESTS[b]?.main ? 1 : 0) - (QUESTS[a]?.main ? 1 : 0));
    for (const id of ids) {
      const q = QUESTS[id];
      if (!q) continue;
      const idx = clamp(this.quests.active[id], 0, q.stages.length - 1);
      return { id, quest: q, stage: q.stages[idx], stageIndex: idx };
    }
    return null;
  }

  questMarker() {
    const tq = this.getTrackedQuest();
    if (!tq || !tq.stage || !tq.stage.marker) return null;
    const marker = tq.stage.marker;
    if (marker === 'sheep') {
      const sheep = this.animals.find(a => a.quest && !a.dead);
      if (sheep) return { x: sheep.pos.x, z: sheep.pos.z };
    }
    const map = {
      smithy: this.world.POI.smithy,
      scribe: this.world.POI.scribe,
      rebel: this.world.POI.rebel,
      siege: this.world.siege.field,
      field: this.world.POI.field,
      hunter: this.world.POI.hunter,
      tavern: this.world.POI.tavernV,
      church: this.world.POI.church,
      bandit: this.world.POI.bandit,
      keep: this.world.POI.keep
    };
    const p = map[marker] || this.world.locations.find(l => l.id === marker);
    return p ? { x: p.x, z: p.z } : null;
  }

  onItemAcquired(id) {
    if (id === 'ledger') {
      this.flags.ledgerTaken = true;
      if (this.quests.active['yazicinin_defteri'] != null && this.quests.active['yazicinin_defteri'] < 2) {
        this.advanceQuest('yazicinin_defteri', 2, true);
      }
      if (this.quests.active['kul_ve_demir'] != null && this.quests.active['kul_ve_demir'] < 2) {
        this.advanceQuest('kul_ve_demir', 2, true);
      }
      this.ui.toast('Vergi defteri elinde. Kuzgun’a götür.', 'quest');
    } else if (id === 'relic') {
      this.flags.relicTaken = true;
      this.ui.toast('Aziz Yorgi Emaneti elinde. Rahip Yorgos’a götür.', 'quest');
    }
  }

  /* ------------------------------------------------------------ */
  /* Dövüş geri çağrıları                                          */
  /* ------------------------------------------------------------ */
  onPlayerAttack(kind) {
    this.makeNoise(this.player.pos, kind === 'heavy' ? 10 : 6.5);
  }

  meleeHit(player, kind) {
    if (player.dead) return;
    const def = ITEMS[player.weaponId];
    const base = def?.atk || 4;
    const range = kind === 'heavy' ? 2.9 : 2.35;
    const minDot = kind === 'heavy' ? 0.12 : 0.32;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    let best = null, bestD = Infinity, bestType = null;
    const consider = (obj, type, x, z, radius) => {
      const dx = x - player.pos.x, dz = z - player.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > range + radius || d < 0.001) return;
      const dot = (dx / d) * fx + (dz / d) * fz;
      if (dot < minDot) return;
      if (d < bestD) { best = obj; bestD = d; bestType = type; }
    };
    for (const n of this.npcs) {
      if (n.dead) continue;
      consider(n, 'npc', n.pos.x, n.pos.z, 0.38);
    }
    for (const a of this.animals) {
      if (a.dead) continue;
      consider(a, 'animal', a.pos.x, a.pos.z, 0.35);
    }
    if (!best) return;
    let dmg = base * (kind === 'heavy' ? 1.6 : 1) + rand(-1, 4);
    if (player.stamina < 10) dmg *= 0.7;
    if (kind === 'heavy' && bestType === 'npc') best.blocking = false;
    if (bestType === 'npc') {
      best.takeDamage(dmg, true);
      if (best.def.outfit.armor === 'mail' || best.def.outfit.armor === 'plate') this.audio.sfx('hitMetal');
    } else {
      best.hit(dmg);
    }
    this.ui.hitmarker();
    this.cameraShake = Math.max(this.cameraShake, kind === 'heavy' ? 0.5 : 0.22);
  }

  npcMelee(npc) {
    if (!npc || npc.dead || this.player.dead) return;
    const d = dist(npc.pos.x, npc.pos.z, this.player.pos.x, this.player.pos.z);
    if (d > 2.9) return;
    let dmg = rand(5, 11);
    if (npc.role === 'captain') dmg += 4;
    else if (npc.role === 'rebel') dmg += 3;
    else if (npc.role === 'guard') dmg += 1;
    this.player.takeDamage(dmg, { source: npc });
  }

  onNPCAlert(npc) {
    if (!npc || npc.dead) return;
    const d = dist(npc.pos.x, npc.pos.z, this.player.pos.x, this.player.pos.z);
    if (d < 30) this.ui.toast(`${npc.name} silahını çekti.`, 'crime');
    this.audio.sfx('ambush');
  }

  onNPCHit(npc, dmg) {
    this.ui.hitmarker();
    if (dmg > 18) this.cameraShake = Math.max(this.cameraShake, 0.18);
  }

  onNPCDeath(npc) {
    if (!npc) return;
    this.stats.kills++;
    if (npc.siegeEnemy) {
      this.siege.killed = Math.min(this.siege.total, this.siege.killed + 1);
      this.ui.updateSiege(this.siege.killed, this.siege.total, `${this.siege.killed} / ${this.siege.total} düşman düştü`);
    }
    if (npc.faction === 'bandit') {
      this.reputation.akcam = clamp(this.reputation.akcam + 2, 0, 100);
      this.ui.toast(`${npc.name} düştü. Akçam bunu duyacak.`, 'good');
    } else if (npc.faction === 'turkbel' && this.flags.siegeSide === 'rebel') {
      this.ui.toast(`${npc.name} düştü. Surlar bir adım daha yakın.`, 'crime');
    } else if (npc.faction === 'rebel' && this.flags.siegeSide === 'city') {
      this.ui.toast(`${npc.name} düştü. Şehir bir nefes daha aldı.`, 'good');
    } else {
      this.reputation[npc.faction === 'turkbel' ? 'turkbel' : 'akcam'] = clamp(
        this.reputation[npc.faction === 'turkbel' ? 'turkbel' : 'akcam'] - 8, 0, 100);
      this.bounty[npc.faction === 'turkbel' ? 'turkbel' : 'akcam'] += 25;
      this.ui.toast(`${npc.name} öldü. Bunun bir bedeli olacak.`, 'crime');
    }
    this.ui.updateHUD(true);
  }

  isWanted(npc) {
    if (!npc) return false;
    const settlement = npc.faction === 'turkbel' ? 'turkbel' : 'akcam';
    return (this.bounty[settlement] || 0) >= 15;
  }

  onPlayerHurt(dmg, opts = {}) {
    this.ui.damageFlash();
    this.audio.sfx('pain');
    this.cameraShake = Math.max(this.cameraShake, Math.min(1, 0.3 + dmg / 40));
    if (this.player.health > 50) this.lowHealthWarned = false;
    if (this.player.health < 30 && !this.lowHealthWarned) {
      this.lowHealthWarned = true;
      this.ui.toast('Kan kaybediyorsun. Bir sığınak, sargı ya da dua bul.', 'warn');
    }
    this.ui.updateHUD(true);
  }

  onPlayerDeath() {
    this.stats.deaths++;
    this.cleanupSiege();
    this.audio.sfx('death');
    const p = this.player;
    this.ui.showDeath([
      ['Can', `${Math.ceil(p.health)} / ${p.maxHealth}`],
      ['Gün', this.day + 1],
      ['Öldürme', this.stats.kills],
      ['Görev', this.stats.quests],
      ['Akçe', this.coins]
    ]);
    this.setState('dead');
    this.ui.updateHUD(true);
  }

  respawnPlayer() {
    if (this.hasSave()) {
      this.loadGame();
      return;
    }
    this.player.respawn();
    this.setState('playing');
    this.ui.toast('Akçam’ın çamurunda uyandın. Ölüm bir son değil, bir borç.', 'warn');
    this.ui.updateHUD(true);
  }

  updateCameraShake(dt) {
    if (this.cameraShake <= 0) return;
    const power = this.cameraShake * (this.settings.shake ?? 0.8);
    if (power > 0.001) {
      this.camera.position.x += rand(-1, 1) * 0.045 * power;
      this.camera.position.y += rand(-1, 1) * 0.035 * power;
      this.camera.rotation.z += rand(-1, 1) * 0.018 * power;
    }
    this.cameraShake = Math.max(0, this.cameraShake - dt * 2.6);
  }

  /* ------------------------------------------------------------ */
  /* Zaman, seyahat ve kuşatma                                     */
  /* ------------------------------------------------------------ */
  advanceHours(h) {
    this.hours += h;
    while (this.hours >= 24) {
      this.hours -= 24;
      this.day++;
      this.ui.toast(`${dayName(this.day)}. Gün doğdu. Akçam’da yeni bir hesap açıldı.`, 'quest');
    }
    this.lastHour = Math.floor(this.hours);
    this.world.updateEnvironment(this.hours, this.player.pos, 0.016);
  }

  fastTravel(loc) {
    if (!loc) return;
    if (this.player.mounted) { this.ui.toast('At üstünde hızlı seyahat edemezsin. Önce in.', 'warn'); return; }
    if (this.siege.active) { this.ui.toast('Kuşatma sürerken kaçmak olmaz.', 'warn'); return; }
    const p = this.player;
    const d = dist(p.pos.x, p.pos.z, loc.x, loc.z);
    if (d < 8) { this.ui.toast('Zaten buradasın.', ''); return; }
    const cost = Math.max(2, Math.round(d / 22));
    if (this.coins < cost) { this.ui.toast(`Yol parası ${cost} akçe. Kesende yok.`, 'warn'); return; }
    this.coins -= cost;
    const hrs = Math.max(0.15, d / 90);
    this.advanceHours(hrs);
    const angle = rand(0, Math.PI * 2);
    const r = rand(2.5, 5.5);
    const x = loc.x + Math.cos(angle) * r;
    const z = loc.z + Math.sin(angle) * r;
    p.pos.set(x, this.world.groundHeightAt(x, z), z);
    p.syncCamera();
    this.setState('playing');
    this.audio.sfx('horse');
    this.ui.toast(`${loc.name} yolculuğu tamamlandı. −${cost} akçe, ${Math.round(hrs * 60)} dk.`, 'good');
    if (!['gate', 'square', 'keep', 'akcam'].includes(loc.id) && Math.random() < 0.16) {
      this.spawnAmbush(loc);
    }
    this.ui.updateHUD(true);
  }

  spawnAmbush(loc) {
    const count = 2 + (Math.random() < 0.35 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const x = loc.x + Math.cos(a) * rand(7, 12);
      const z = loc.z + Math.sin(a) * rand(7, 12);
      this.spawnTemporaryNpc({
        id: `ambush_${this.siegeSerial++}`,
        name: 'Yol Haydudu',
        title: 'Pusucu',
        role: 'bandit',
        faction: 'bandit',
        sex: 'm',
        home: [x, z], work: [x, z], evening: [x, z], sleepAt: [x, z],
        schedule: 'bandit', static: true,
        outfit: { skin: 0xa87a58, hair: 0x2a1c12, beard: true, tunic: 0x4a3a2a, trousers: 0x3a3024, armor: 'leather', hood: true, hoodColor: 0x3a2a24, boots: 0x2a2018, weapon: 'axe', scale: 1 }
      }, true);
    }
    this.audio.sfx('ambush');
    this.ui.toast('Pusu! Yol haydutları etrafını sardı.', 'crime');
  }

  spawnTemporaryNpc(def, hostile = false) {
    const npc = new NPC(this, def);
    npc.temp = true;
    npc.siegeEnemy = !!hostile && def.siegeEnemy;
    if (hostile) {
      npc.hostile = true;
      npc.aggro = true;
      npc.target.set(this.player.pos.x, 0, this.player.pos.z);
    }
    this.tempNpcs.push(npc);
    this.npcs.push(npc);
    return npc;
  }

  maybeStartSiege() {
    if (this.siege.active || this.siege.done) return;
    if (!this.flags.siegeSide) return;
    if (this.quests.active['turkbel_kusatmasi'] == null) return;
    const s = this.world.siege.field;
    if (dist(this.player.pos.x, this.player.pos.z, s.x, s.z) < 26) this.startSiege();
  }

  startSiege() {
    if (this.siege.active || this.siege.done) return;
    this.siege.active = true;
    this.siege.done = false;
    this.siege.killed = 0;
    this.advanceQuest('turkbel_kusatmasi', 1, true);
    this.spawnSiegeEnemies();
    this.audio.setMusic('siege');
    this.audio.sfx('catapult');
    this.ui.toast('Kuşatma başladı! Surlar ve kılıçlar arasında bir gece.', 'crime');
    this.ui.updateSiege(0, this.siege.total, `0 / ${this.siege.total} düşman düştü`);
  }

  spawnSiegeEnemies() {
    const side = this.flags.siegeSide || 'rebel';
    const base = this.world.siege.field;
    const total = 8;
    this.siege.total = total;
    this.siege.killed = 0;
    for (let i = 0; i < total; i++) {
      const a = (i / total) * Math.PI * 2 + rand(-0.25, 0.25);
      const x = base.x + Math.cos(a) * rand(4, 13);
      const z = base.z + Math.sin(a) * rand(4, 13);
      const guard = side === 'rebel';
      const def = {
        id: `siege_${this.siegeSerial++}`,
        name: guard ? 'Şehir Muhafızı' : 'Asi Savaşçı',
        title: guard ? 'Türkbel Askeri' : 'Kuzgun’un Adamı',
        role: guard ? 'guard' : 'rebel',
        faction: guard ? 'turkbel' : 'rebel',
        sex: 'm',
        home: [x, z], work: [x, z], evening: [x, z], sleepAt: [x, z],
        schedule: 'guard', static: true, siegeEnemy: true,
        outfit: guard
          ? { skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x3a3a42, trousers: 0x2e2a24, armor: 'mail', helmet: 'nasal', boots: 0x2a2018, weapon: i % 3 === 0 ? 'sword' : 'spear', shield: true, shieldColor: 0x2e3f5a, scale: 1.02 }
          : { skin: 0xa87a58, hair: 0x2a1c12, beard: true, tunic: 0x3a2a24, trousers: 0x2a2620, armor: 'leather', hood: true, hoodColor: 0x2e2a24, boots: 0x241c14, weapon: i % 3 === 0 ? 'axe' : 'sword', shield: i % 2 === 0, scale: 1 }
      };
      const npc = this.spawnTemporaryNpc(def, true);
      npc.siegeEnemy = true;
      npc.maxHealth = npc.health = 85;
    }
  }

  updateSiege(dt) {
    if (!this.siege.active) return;
    this.ui.updateSiege(this.siege.killed, this.siege.total, `${this.siege.killed} / ${this.siege.total} düşman düştü`);
    if (this.siege.killed >= this.siege.total) this.finishSiege(true);
  }

  cleanupSiege() {
    for (const n of this.tempNpcs) {
      if (n.group && n.group.parent) n.group.parent.remove(n.group);
      const idx = this.npcs.indexOf(n);
      if (idx >= 0) this.npcs.splice(idx, 1);
      this.world.containers = this.world.containers.filter(c => c.npc !== n);
    }
    this.tempNpcs = [];
    this.siege.active = false;
    this.ui.updateSiege(null);
  }

  finishSiege(won) {
    const side = this.flags.siegeSide || 'rebel';
    this.siege.active = false;
    this.siege.done = true;
    this.flags.siegeWon = !!won;
    this.flags.cityFate = side === 'rebel' ? 'sacked' : 'saved';
    this.cleanupSiege();
    this.audio.setMusic('menu');
    if (this.quests.active['turkbel_kusatmasi'] != null) this.completeQuest('turkbel_kusatmasi', false);
    if (this.quests.active['kuzgunun_teklifi'] != null) this.completeQuest('kuzgunun_teklifi', false);
    if (this.quests.active['kul_ve_demir'] != null) this.completeQuest('kul_ve_demir', false);
    const title = side === 'rebel' ? 'TÜRKBEL DÜŞTÜ' : 'TÜRKBEL KURTULDU';
    const text = side === 'rebel'
      ? 'Surlar aşıldı. Kuzgun’un adamları meydanda; Lord Vuk’un kalesi duman altında. Defter artık herkesin bildiği bir sır.'
      : 'Asiler geri çekildi. Surlar ayakta, meydan kan içinde ama şehir nefes alıyor. Yüzbaşı Arslan seni selamlıyor.';
    this.ui.showVictory(title, text, [
      ['Öldürme', this.stats.kills],
      ['Görev', this.stats.quests],
      ['Gün', this.day + 1],
      ['Akçe', this.coins],
      ['İtibar', `${Math.round(this.reputation.akcam)} / ${Math.round(this.reputation.turkbel)}`]
    ]);
    this.setState('victory');
  }

  /* ------------------------------------------------------------ */
  /* Son                                                           */
  /* ------------------------------------------------------------ */

}
