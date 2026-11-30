import * as THREE from '../vendor/three.module.js';
import { textureSet, initMaterials, MAT, rand, rr, pick } from './textures.js';
import { buildWorld, terrainHeight } from './world.js';
import { createHuman, createHorse, createDog, createCat, createChicken, createSheep, createCow, makeWeaponMesh } from './characters.js';
import { NPC_DEFS, GOSSIP, NPC_REACTIONS, CUTSCENES, DIALOGUES, PROFANITY, ITEM_LORE } from './data.js';
import { ITEMS, itemDef, itemName, itemValue, addItem, removeItem, hasItem, countItem, totalWeight, makeItem, SHOP_DATA, LOOT_TABLES } from './items.js';
import { UI } from './ui.js';
import { AudioEngine } from './audio.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const angleLerp = (a, b, t) => a + ((((b - a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - Math.PI) * t;
const SAVE_KEY = 'bilal_kralligi_save_v3';
const PHASES = [[5, 'GECE'], [8, 'ŞAFAK'], [12, 'SABAH'], [18, 'GÜNDÜZ'], [21, 'AKŞAM'], [24, 'ALACAKARANLIK']];
const phaseOf = h => { for (const [t, p] of PHASES) if (h < t) return p; return 'GECE'; };
const WEATHER_LABEL = { clear: 'AÇIK', fog: 'SİS', overcast: 'KAPALI', rain: 'YAĞMUR', storm: 'FIRTINA' };
const FACTION_LABEL = { village: 'Köylü', city: 'Şehirli', guild: 'Lonca', watch: 'Muhafız', shadow: 'Gölge' };

const INTRO = [
  { who: 'Anlatıcı', text: 'Karaağaç Köyü’nde sabah, örsün demir çığlığıyla başlar. Bilal on üç yaşından beri bu sesle uyanır.' },
  { who: 'Veysel Kalfa', text: 'Çekici kaldır evlat. Demir sabır ister, sen ise hâlâ çocuk sabrıyla vuruyorsun.' },
  { who: 'Bilal', text: 'Bu sefer çatlamadı kalfa. İki gün dövdüm, bir gece bekledim.' },
  { who: 'Anlatıcı', text: 'Ufukta üç atlı belirir. Atların nalları ıslak toprağa vururken köyde kimse başını kaldırmaz.' },
  { who: 'Veysel Kalfa', text: 'Borç geldi. Kaya’nın gölgesi köye düştü. Gözünü onlardan ayırma, ama elini belli etme.' }
];

function makeInitialState() {
  const inventory = [];
  addItem(inventory, 'bread', 3);
  addItem(inventory, 'bandage', 2);
  addItem(inventory, 'apple', 2);
  addItem(inventory, 'torch', 1);
  addItem(inventory, 'lockpick', 2);
  addItem(inventory, 'stone', 2);
  addItem(inventory, 'arrow', 6);
  const bandage = inventory.find(i => i.id === 'bandage');
  const bread = inventory.find(i => i.id === 'bread');
  const torch = inventory.find(i => i.id === 'torch');
  return {
    act: 1, day: 1, time: 6.1, phase: 'ŞAFAK', weather: 'fog', weatherLabel: 'SİS',
    questTitle: 'Köyün Kıyısı ve Çekiç Sesi', objective: 'Veysel Kalfa ile konuş.', objectiveProgress: 0,
    coins: 12, standing: 'Yabancı',
    equipment: { weapon: makeItem('hammer'), secondary: null, armor: makeItem('tunic'), hands: null, horse: null },
    inventory, quick: [bandage, bread, torch, null],
    mounted: false, horseName: null,
    reputation: { village: 8, city: 0, watch: 0, shadow: 0 },
    crimes: [], records: { quests: [], world: [] }, dossiers: [],
    stats: { kills: 0, steals: 0, pickpockets: 0, loots: 0, bribes: 0, deaths: 0, arrows: 0 },
    flags: {},
    player: { health: 100, stamina: 100, bleed: 0, wounds: { leg: false, arm: false }, weight: 0 }
  };
}

class Game {
  constructor() {
    this.canvas = $('#game');
    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.mode = 'title';
    this.keys = {};
    this.joy = { x: 0, y: 0 };
    this.coarse = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
    this.observing = false;
    this.paused = false;
    this.mounted = false;
    this.state = makeInitialState();
    this.player = {
      pos: new THREE.Vector3(2, 0, 8), yaw: .58, pitch: -.04,
      health: 100, stamina: 100, bleed: 0, wounds: { leg: false, arm: false }, weight: 0,
      blocking: false, sneak: false, invuln: 0, attackCD: 0, lastDamage: -99, bob: 0, step: 0,
      lastBlock: -99, aiming: false
    };
    this.enemies = [];
    this.act2Enemies = [];
    this.siegeEnemies = [];
    this.containers = [];
    this.projectiles = [];
    this.bloodBursts = [];
    this.npcs = [];
    this.animals = [];
    this.npcById = new Map();
    this.lootTimers = [];
    this.chatterTimer = 4;
    this.autosaveTimer = 0;
    this.hudTimer = 0;
    this.observeTimer = 0;
    this.audioSceneTimer = 0;
    this.lastCrime = 0;
    this.shake = 0;
    this.questMarker = null;
    this.currentInteraction = null;
    this.currentTarget = null;
    this.activeShop = null;
    this.dialogue = null;
    this.cutscene = null;
    this.mountedHorse = null;
    this.init();
  }

  init() {
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
      this.renderer.setSize(innerWidth, innerHeight);
      this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.08;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x9aa4a4);
      this.scene.fog = new THREE.FogExp2(0x9b9a8c, .0065);
      this.camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, .04, 500);
      this.camera.rotation.order = 'YXZ';
      this.scene.add(this.camera);

      this.T = textureSet();
      initMaterials(this.T);
      this.world = buildWorld(this.T);
      this.scene.add(this.world.root);
      this.scene.add(this.world.sun.target);
      this.world.sun.target.position.set(0, 0, 0);

      this.audio = new AudioEngine();
      this.glowMats = [];
      this.world.root.traverse(o => { if (o.isMesh && o.userData.glow && o.material && !this.glowMats.includes(o.material)) this.glowMats.push(o.material); });

      this.makeRain();
      this.makeQuestBeacon();
      this.makeViewmodel();
      this.makeTorch();
      this.spawnNPCs();
      this.spawnAnimals();
      this.makeSiegeProps();
      this.ui = new UI(this);
      this.bindInput();
      this.bindResize();
      this.updateContinueButton();
      this.applyStateDerived();
      this.setTitleCamera();
      this.setWeather('fog', true);
      this.updateEnvironment(0);
      this.ui.title(true);
      this.ui.hud(false);
      $('#loading').classList.add('hidden');
      this.renderer.render(this.scene, this.camera);
      this.loop();
    } catch (err) {
      console.error(err);
      const l = $('#loading');
      if (l) l.innerHTML = '<span></span>DÜNYA YÜKLENEMEDİ — ' + String(err.message || err).slice(0, 120);
    }
  }

  /* ---------------- setup helpers ---------------- */

  makeRain() {
    const n = 1500, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = rr(-28, 28); pos[i * 3 + 1] = rr(0, 30); pos[i * 3 + 2] = rr(-28, 28);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rain = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xb6c6cc, size: .055, transparent: true, opacity: 0, depthWrite: false }));
    this.rain.frustumCulled = false; this.scene.add(this.rain);
  }

  makeQuestBeacon() {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(.17, 0), new THREE.MeshBasicMaterial({ color: 0xe8c66d }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.35, .018, 6, 24), new THREE.MeshBasicMaterial({ color: 0xe8c66d, transparent: true, opacity: .55 }));
    ring.rotation.x = Math.PI / 2;
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.T.smoke, color: 0xe8c66d, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(1.8, 1.8, 1);
    g.add(core, ring, glow); g.visible = false; this.scene.add(g);
    this.beacon = { g, core, ring };
  }

  makeTorch() {
    const g = new THREE.Group();
    const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.T.fire, color: 0xffb35c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    flame.scale.set(.18, .34, 1); flame.position.set(.12, -.12, -.35);
    const light = new THREE.PointLight(0xff9b45, 2.2, 14, 2); light.position.set(.1, .1, -.3);
    g.add(flame, light); g.visible = false; this.camera.add(g);
    this.torch = { g, flame, light };
  }

  makeViewmodel() {
    this.viewRoot = new THREE.Group();
    this.viewRoot.position.set(.43, -.44, -.68);
    this.camera.add(this.viewRoot);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(.05, .075, .45, 7), MAT.leather);
    arm.rotation.set(-1.1, .15, -.18); arm.position.set(-.06, -.2, .1);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), MAT.skin); hand.scale.set(.8, 1.1, .8); hand.position.set(0, -.02, 0);
    this.viewArm = new THREE.Group(); this.viewArm.add(arm, hand); this.viewRoot.add(this.viewArm);
    this.weaponHolder = new THREE.Group();
    this.weaponHolder.rotation.set(-1.16, .18, -.3);
    this.viewRoot.add(this.weaponHolder);
    this.shieldView = new THREE.Group();
    const board = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .055, 14), MAT.wood); board.rotation.z = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.32, .016, 5, 20), MAT.iron); rim.rotation.y = Math.PI / 2;
    this.shieldView.add(board, rim); this.shieldView.position.set(-.5, -.15, -.4); this.shieldView.rotation.set(0, .25, -.2);
    this.shieldView.visible = false; this.camera.add(this.shieldView);
    this.rebuildViewmodel();
  }

  rebuildViewmodel() {
    if (!this.weaponHolder) return;
    this.weaponHolder.clear();
    const w = this.state.equipment.weapon;
    const d = itemDef(w);
    if (!d) { this.viewArm.visible = false; return; }
    this.viewArm.visible = true;
    const mesh = makeWeaponMesh(d.kind || 'sword');
    mesh.scale.setScalar(d.kind === 'polearm' ? .42 : .72);
    mesh.position.set(0, -.22, 0);
    this.weaponHolder.add(mesh);
    this.shieldView.visible = !!this.state.equipment.secondary && !this.mounted;
  }

  spawnNPCs() {
    for (const def of NPC_DEFS) {
      const spot = this.world.npcSpots[def.id] || def.work || def.home || [0, 0];
      const api = createHuman({ ...def, scale: 1 });
      const y = this.groundY(spot[0], spot[1]);
      api.group.position.set(spot[0], y, spot[1]);
      api.group.rotation.y = rr(-Math.PI, Math.PI);
      this.world.root.add(api.group);
      const npc = {
        id: def.id, name: def.name, role: def.role, faction: def.faction, guard: !!def.guard, def, api,
        hp: def.boss ? 240 : def.guard ? 95 : 65, maxHp: def.boss ? 240 : def.guard ? 95 : 65,
        dead: false, bubble: '', bubbleT: 0, talkCD: 0, chatterCD: rr(3, 12), reactionCD: rr(5, 15),
        home: def.home || spot, work: def.work || spot, tavern: def.tavern || spot, sleeping: false, fleeT: 0
      };
      api.group.userData.npc = npc;
      this.npcs.push(npc); this.npcById.set(npc.id, npc);
    }
  }

  spawnAnimals() {
    for (const a of this.world.animalSpawns) {
      let api;
      if (a.kind === 'horse') api = createHorse(a);
      else if (a.kind === 'dog') api = createDog(a);
      else if (a.kind === 'cat') api = createCat(a);
      else if (a.kind === 'chicken') api = createChicken(a);
      else if (a.kind === 'sheep') api = createSheep(a);
      else if (a.kind === 'cow') api = createCow(a);
      if (!api) continue;
      const y = this.groundY(a.x, a.z);
      api.group.position.set(a.x, y, a.z);
      api.group.rotation.y = rr(-Math.PI, Math.PI);
      this.world.root.add(api.group);
      this.animals.push({ kind: a.kind, name: a.name || 'Hayvan', api, home: new THREE.Vector2(a.x, a.z), target: new THREE.Vector2(a.x, a.z), timer: rr(1, 5), speed: 0 });
    }
  }

  makeSiegeProps() {
    const g = new THREE.Group(); g.visible = false; this.world.root.add(g);
    const wood = MAT.darkWood;
    // trebuchet
    const tre = new THREE.Group(); tre.position.set(87, this.groundY(87, -48), -48); tre.rotation.y = .5; g.add(tre);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.4, .3, 1.2), wood); frame.position.y = 2.5; tre.add(frame);
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(.35, 5.2, .35), wood); leg.position.set(s * 1.8, 2.4, 0); leg.rotation.z = s * -.22; tre.add(leg);
      const leg2 = new THREE.Mesh(new THREE.BoxGeometry(.35, 5.2, .35), wood); leg2.position.set(s * 1.8, 2.4, .9); leg2.rotation.z = s * -.22; tre.add(leg2);
    }
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.25, 6.4, .25), wood); arm.position.set(0, 3.5, .5); arm.rotation.z = .45; tre.add(arm);
    const cw = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.3), MAT.stoneDark); cw.position.set(-1.3, 4.2, .5); tre.add(cw);
    const sling = new THREE.Mesh(new THREE.SphereGeometry(.35, 7, 5), MAT.leather); sling.position.set(2.1, 6.1, .5); tre.add(sling);
    // tents
    for (const [x, z, c] of [[96, -56, 0x4c4635], [103, -43, 0x54402f], [91, -23, 0x424a3c]]) {
      const tent = new THREE.Group(); tent.position.set(x, this.groundY(x, z), z); g.add(tent);
      const cloth = new THREE.MeshStandardMaterial({ color: c, roughness: .98, side: THREE.DoubleSide });
      const a = new THREE.Mesh(new THREE.ConeGeometry(2.5, 2.4, 4), cloth); a.position.y = 1.1; a.rotation.y = .78; tent.add(a);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.045, .055, 2.9, 6), wood); pole.position.y = 1.4; tent.add(pole);
    }
    // siege fire and smoke
    const fire = new THREE.Group(); fire.position.set(92, this.groundY(92, -33), -33); g.add(fire);
    const logs = new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, 1.8, 6), MAT.darkWood); logs.rotation.z = Math.PI / 2; logs.position.y = .2; fire.add(logs);
    const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.T.fire, color: 0xff8f3d, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); flame.position.y = .8; flame.scale.set(1.4, 2.1, 1); fire.add(flame);
    const smoke = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.T.smoke, color: 0x555049, transparent: true, opacity: .35, depthWrite: false })); smoke.position.y = 3.1; smoke.scale.set(5, 8, 1); fire.add(smoke);
    const light = new THREE.PointLight(0xff8d3a, 3, 18, 2); light.position.y = 1.3; fire.add(light);
    // barricade
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(.2, 2.2, .2), wood); b.position.set(108 + (i % 2) * .6, this.groundY(108, -36) + 1, -36 + i * .7); b.rotation.z = rr(-.5, .5); g.add(b);
    }
    this.siegeProps = { g, fire, flame, smoke, tre };
  }

  bindResize() {
    addEventListener('resize', () => {
      this.renderer.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight;
      this.camera.updateProjectionMatrix();
      this.coarse = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
    });
  }

  updateContinueButton() {
    try { $('#btn-continue').classList.toggle('hidden', !localStorage.getItem(SAVE_KEY)); } catch { }
  }

  bindInput() {
    addEventListener('keydown', e => this.onKeyDown(e));
    addEventListener('keyup', e => { this.keys[e.code] = false; if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.player.sprint = false; });
    addEventListener('blur', () => { this.keys = {}; this.player.blocking = false; });

    this.canvas.addEventListener('mousedown', e => {
      if (this.mode !== 'playing') return;
      if (e.button === 0) {
        if (!this.coarse && document.pointerLockElement !== this.canvas) { this.lockPointer(); return; }
        this.attack(false);
      } else if (e.button === 2) {
        e.preventDefault(); this.setBlocking(true);
      }
    });
    addEventListener('mouseup', e => { if (e.button === 2) this.setBlocking(false); });
    this.canvas.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('mousemove', e => {
      if (this.mode !== 'playing' || document.pointerLockElement !== this.canvas) return;
      this.player.yaw -= e.movementX * .00215;
      this.player.pitch = clamp(this.player.pitch - e.movementY * .00195, -1.35, 1.3);
    });
    document.addEventListener('pointerlockchange', () => {
      if (this.mode === 'playing' && document.pointerLockElement !== this.canvas && !this.coarse) {
        this.ui.prompt('Fareyi kilitlemek için tıkla', '🖱');
      }
    });

    // touch look / swipe
    let look = null;
    this.canvas.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || this.mode !== 'playing') return;
      look = { id: e.pointerId, x: e.clientX, y: e.clientY };
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener('pointermove', e => {
      if (!look || look.id !== e.pointerId || this.mode !== 'playing') return;
      const dx = e.clientX - look.x, dy = e.clientY - look.y;
      look.x = e.clientX; look.y = e.clientY;
      this.player.yaw -= dx * .006;
      this.player.pitch = clamp(this.player.pitch - dy * .0055, -1.3, 1.25);
    });
    const endLook = e => { if (look && look.id === e.pointerId) look = null; };
    this.canvas.addEventListener('pointerup', endLook);
    this.canvas.addEventListener('pointercancel', endLook);

    addEventListener('wheel', e => {
      if (this.mode !== 'playing') return;
      this.quickIndex = ((this.quickIndex ?? 0) + (e.deltaY > 0 ? 1 : -1) + 4) % 4;
      this.ui.toast('HIZLI KUŞAK', itemName(this.state.quick[this.quickIndex]) || 'Boş');
    }, { passive: true });
  }

  lockPointer() {
    if (this.coarse) return;
    try { this.canvas.requestPointerLock?.(); } catch { }
  }

  onKeyDown(e) {
    const code = e.code;
    if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code) && this.mode === 'playing') e.preventDefault();
    if (code === 'Escape') { e.preventDefault(); this.escape(); return; }
    if (this.mode === 'title') {
      if (code === 'Enter') this.startNew();
      return;
    }
    if (this.mode === 'cutscene') {
      if (code === 'Space' || code === 'Enter' || code === 'KeyE') { e.preventDefault(); this.cineNext(); }
      return;
    }
    if (this.mode === 'dialogue') {
      if (code.startsWith('Digit')) {
        const i = +code.slice(5) - 1;
        const b = $$('#dlg-choices .dlg-choice')[i]; if (b) { e.preventDefault(); b.click(); }
      }
      return;
    }
    if (this.mode === 'pickpocket') return;
    if (this.mode === 'paused') {
      if (code === 'KeyM') this.ui.openTab('map');
      if (code === 'KeyI') this.ui.openTab('inventory');
      if (code === 'KeyJ') this.ui.openTab('records');
      return;
    }
    if (this.mode !== 'playing') return;
    this.keys[code] = true;
    if (code === 'KeyE') this.interact();
    else if (code === 'KeyF') this.attack(true);
    else if (code === 'Space') this.dodge();
    else if (code === 'KeyQ') this.toggleObserve();
    else if (code === 'KeyM') this.openMenu('map');
    else if (code === 'KeyI') this.openMenu('inventory');
    else if (code === 'KeyJ') this.openMenu('records');
    else if (code === 'KeyR') this.toggleTorch();
    else if (code.startsWith('Digit')) this.useQuick(+code.slice(5) - 1);
    else if (code === 'ShiftLeft' || code === 'ShiftRight') this.player.sprint = true;
  }

  escape() {
    if (this.mode === 'playing') this.pause();
    else if (this.mode === 'paused') this.resume();
    else if (this.mode === 'dialogue') this.endDialogue();
    else if (this.mode === 'shop') this.closeShop();
    else if (this.mode === 'loot') this.closeLoot();
    else if (this.mode === 'pickpocket') this.cancelPick();
    else if (this.mode === 'cutscene') this.cineSkip();
    else if (this.mode === 'ending') this.toTitle();
    else if (this.mode === 'dead') { }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    const raw = Math.min(.05, this.clock.getDelta());
    this.elapsed += raw;
    if (this.mode === 'title') {
      this.updateTitleCamera(raw);
      this.updateEnvironment(raw);
      this.world.update(raw, this.elapsed, this.state.weather);
      this.updateBubbles();
    } else {
      const scale = this.observing ? .35 : 1;
      const dt = raw * scale;
      if (this.mode === 'playing' || this.mode === 'dead') {
        this.updateGame(dt);
      } else if (this.mode === 'cutscene') {
        this.updateCutsceneCamera(raw);
        this.updateWorldAmbient(dt);
      } else {
        this.updateWorldAmbient(raw * .2);
      }
      this.updateEnvironment(raw);
      this.world.update(raw, this.elapsed, this.state.weather);
      this.updateBubbles();
    }
    this.renderer.render(this.scene, this.camera);
  }

  updateTitleCamera(dt) {
    const a = this.elapsed * .035;
    const r = 30;
    const x = Math.sin(a) * r + 2, z = Math.cos(a) * r + 6;
    const y = this.groundY(x, z) + 7.5;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(-8, 3.2, -3);
    this.camera.fov = 62; this.camera.updateProjectionMatrix();
  }

  setTitleCamera() {
    this.camera.position.set(20, 8, 26);
    this.camera.lookAt(0, 2.5, 0);
  }

  updateGame(dt) {
    this.advanceTime(dt * .022);
    this.updatePlayer(dt);
    this.updateNPCs(dt);
    this.updateAnimals(dt);
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateBlood(dt);
    this.updateCrime(dt);
    this.updateChatter(dt);
    this.updateInteraction();
    this.updateTargetHud();
    this.updateQuestTriggers();
    this.updateCamera(dt);
    this.updateHud(dt);
    this.updateAudioScene(dt);
    this.autosaveTimer += dt;
    if (this.autosaveTimer > 90) { this.autosaveTimer = 0; this.saveGame(false); }
  }

  updateWorldAmbient(dt) {
    for (const n of this.npcs) if (!n.dead) n.api.update(dt, 0);
    for (const a of this.animals) a.api.update(dt, 0);
    for (const e of this.enemies) if (!e.dead) e.api.update(dt, 0);
  }

  /* ---------------- world geometry helpers ---------------- */

  groundY(x, z) {
    if (x > 306 && x < 334 && z > -11 && z < 11) return 0;
    if (x > 119.5 && x < 122.6 && z > -67.5 && z < -51.5) {
      const t = clamp((-52 - z) / 14, 0, 1); return .9 + t * 8.43;
    }
    if (x > 114.4 && x < 122.8 && z > -68 && z < -51.4) return 9.33;
    if (x > 114.5 && x < 119.2 && z > -74 && z < 14) return 9.33;
    if (x > 114 && x < 205 && z > -75 && z < 15) return .83;
    return terrainHeight(x, z);
  }

  collides(x, z, y) {
    const r = .34;
    if (this.state.act < 3 && x > 113.8 && x < 120.2 && z > -34.5 && z < -25.5) return true;
    if (x < -125 || x > 260 || z < -130 || z > 135) return true;
    for (const c of this.world.colliders) {
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ && y + 1.35 > c.minY && y + .22 < c.maxY) return true;
    }
    return false;
  }

  moveEntity(pos, dx, dz, radius = 0) {
    const y = this.groundY(pos.x, pos.z);
    const nx = pos.x + dx;
    if (!this.collides(nx, pos.z, y)) pos.x = nx;
    const nz = pos.z + dz;
    if (!this.collides(pos.x, nz, y)) pos.z = nz;
  }

  /* ---------------- environment ---------------- */

  setWeather(kind, silent = false) {
    this.state.weather = kind;
    this.state.weatherLabel = WEATHER_LABEL[kind] || 'AÇIK';
    if (!silent && this.mode === 'playing') this.ui.toast('HAVA', this.state.weatherLabel, kind === 'storm' ? 'bad' : '');
    this.audio?.setRain(kind === 'rain' ? .8 : kind === 'storm' ? 1.4 : 0);
    this.weatherTimer = rr(80, 150);
  }

  cycleWeather() {
    const h = this.state.time;
    const choices = h < 7 ? ['fog', 'fog', 'overcast'] : h < 17 ? ['clear', 'clear', 'overcast', 'rain'] : h < 21 ? ['rain', 'overcast', 'storm'] : ['storm', 'rain', 'fog'];
    this.setWeather(pick(choices));
  }

  updateEnvironment(dt) {
    const h = this.state.time;
    const daylight = clamp(Math.sin((h - 4.5) / 15 * Math.PI), 0, 1);
    const night = 1 - daylight;
    this.world.nightFactor = night;
    const dawn = Math.exp(-Math.pow((h - 6.2) / 1.5, 2));
    const dusk = Math.exp(-Math.pow((h - 18.4) / 1.6, 2));
    const warm = Math.max(dawn, dusk);
    const dayMix = clamp(.18 + daylight * 1.08, 0, 1);
    const top = new THREE.Color(0x0a1020).lerp(new THREE.Color(0x4d7392), dayMix);
    const horizon = new THREE.Color(0x17202b).lerp(new THREE.Color(0xd8b48c), dayMix);
    horizon.lerp(new THREE.Color(0xe39c68), warm * .55);
    const bottom = new THREE.Color(0x080706).lerp(new THREE.Color(0x4e4b3b), dayMix);
    const u = this.world.sky.material.uniforms;
    u.topColor.value.copy(top); u.horizonColor.value.copy(horizon); u.bottomColor.value.copy(bottom);
    u.night.value = night; u.haze.value = this.state.weather === 'fog' ? 1 : .55;
    u.sunColor.value.set(warm > .35 ? 0xffb176 : 0xffe4b5);
    const sunAngle = ((h - 6) / 24) * Math.PI * 2;
    const sunDir = new THREE.Vector3(Math.cos(sunAngle), Math.max(-.2, Math.sin((h - 6) / 12 * Math.PI)), .25).normalize();
    u.sunDir.value.copy(sunDir);
    this.world.sun.position.set(this.player.pos.x + sunDir.x * 90, Math.max(8, sunDir.y * 100), this.player.pos.z + sunDir.z * 90);
    this.world.sun.target.position.set(this.player.pos.x, 0, this.player.pos.z);
    this.world.sun.intensity = .38 + daylight * 2.1;
    this.world.sun.color.set(warm > .4 ? 0xffc18b : 0xfff0d2);
    this.world.moon.intensity = night * .34;
    this.world.moon.position.set(-60, 80, -40);
    this.world.hemi.intensity = .45 + daylight * .5;
    this.world.hemi.color.set(daylight > .25 ? 0x9bb4c9 : 0x51627b);
    const fogCol = new THREE.Color(0x26313a).lerp(new THREE.Color(0xc1b9a1), dayMix);
    fogCol.lerp(new THREE.Color(0x8e9a9c), this.state.weather === 'rain' || this.state.weather === 'storm' ? .55 : 0);
    this.scene.fog.color.copy(fogCol);
    const baseDensity = { clear: .0042, fog: .014, overcast: .008, rain: .011, storm: .015 }[this.state.weather] || .006;
    this.scene.fog.density = lerp(this.scene.fog.density, baseDensity, .035);
    this.scene.background.copy(fogCol);
    this.renderer.toneMappingExposure = .98 + daylight * .22;
    for (const m of this.glowMats) m.opacity = clamp(night * .92, 0, .92);

    // rain follows the camera
    if (this.rain) {
      const targetOpacity = this.state.weather === 'rain' ? .52 : this.state.weather === 'storm' ? .8 : 0;
      this.rain.material.opacity = lerp(this.rain.material.opacity, targetOpacity, .04);
      const p = this.rain.geometry.attributes.position.array;
      const cx = this.player.pos.x, cz = this.player.pos.z, cy = this.camera.position.y;
      const speed = this.state.weather === 'storm' ? 34 : 24;
      for (let i = 0; i < p.length; i += 3) {
        p[i + 1] -= speed * dt;
        p[i] += dt * 3.2;
        if (p[i + 1] < cy - 9 || Math.abs(p[i] - cx) > 30 || Math.abs(p[i + 2] - cz) > 30) {
          p[i] = cx + rr(-28, 28); p[i + 1] = cy + rr(8, 28); p[i + 2] = cz + rr(-28, 28);
        }
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    this.weatherTimer = (this.weatherTimer ?? 60) - dt;
    if (this.mode !== 'title' && this.weatherTimer <= 0) this.cycleWeather();
    if (this.state.weather === 'storm' && Math.random() < dt * .13) {
      this.lightning = .35; this.audio?.play('thunder', { volume: .5 });
    }
    if (this.lightning > 0) {
      this.lightning -= dt;
      this.renderer.toneMappingExposure += this.lightning * 1.8;
    }
    this.state.phase = phaseOf(h);
  }

  updateBubbles() {
    if (!this.ui) return;
    const list = [];
    for (const n of this.npcs) {
      if (!n.dead && n.bubbleT > 0) { n.bubbleT -= .016; list.push({ npc: n, text: n.bubble }); }
    }
    for (const e of this.enemies) if (!e.dead && e.bubbleT > 0) { e.bubbleT -= .016; list.push({ npc: e, text: e.bubble }); }
    this.ui.bubbles(list, this.camera, this.renderer);
  }

  /* ---------------- player ---------------- */

  setBlocking(on) {
    if (this.mode !== 'playing') { this.player.blocking = false; return; }
    this.player.blocking = on;
    if (on) this.player.lastBlock = this.elapsed;
  }

  toggleTorch() {
    this.state.torchOn = !this.state.torchOn;
    if (this.state.torchOn && !hasItem(this.state.inventory, 'torch')) {
      this.state.torchOn = false; this.ui.toast('MEŞALE', 'Elinde meşale yok.', 'bad'); return;
    }
    this.ui.toast('IŞIK', this.state.torchOn ? 'Meşale yakıldı.' : 'Meşale söndürüldü.');
    this.audio.play('fire');
  }

  updatePlayer(dt) {
    const p = this.player;
    if (p.health <= 0) return;
    p.attackCD = Math.max(0, p.attackCD - dt);
    p.invuln = Math.max(0, p.invuln - dt);
    p.lastDamage += dt;

    if (p.bleed > 0) {
      p.health -= p.bleed * .22 * dt;
      if (Math.random() < dt * .12) this.audio.play('heart', { volume: .25 });
    }
    if (p.health < 100 && p.lastDamage > 8 && p.bleed <= 0) p.health = Math.min(100, p.health + dt * .38);

    let ix = 0, iz = 0;
    if (this.mode === 'playing') {
      if (this.keys['KeyW'] || this.keys['ArrowUp']) iz -= 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) iz += 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) ix -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) ix += 1;
      ix += this.joy.x; iz += this.joy.y;
    }
    const len = Math.hypot(ix, iz);
    if (len > 1) { ix /= len; iz /= len; }
    const moving = len > .06;
    p.sneak = !this.mounted && (!!this.keys['ControlLeft'] || !!this.keys['ControlRight'] || !!this.keys['KeyC']);
    p.sprint = (!!this.keys['ShiftLeft'] || !!this.keys['ShiftRight']) && !p.sneak && p.stamina > 8;
    let speed = this.mounted ? 7.2 : p.sneak ? 1.65 : p.sprint ? 5.9 : 3.35;
    if (p.weight > 24) speed *= .76;
    if (p.wounds.leg) speed *= .84;
    if (p.blocking) speed *= .56;
    if (this.observing) speed *= .55;

    if (this.dodgeVel) {
      this.moveEntity(p.pos, this.dodgeVel.x * dt, this.dodgeVel.z * dt);
      this.dodgeVel.multiplyScalar(Math.pow(.02, dt));
      if (this.dodgeVel.lengthSq() < .02) this.dodgeVel = null;
    }
    if (moving) {
      const forward = new THREE.Vector2(-Math.sin(p.yaw), -Math.cos(p.yaw));
      const right = new THREE.Vector2(Math.cos(p.yaw), -Math.sin(p.yaw));
      const dx = (forward.x * -iz + right.x * ix) * speed * dt;
      const dz = (forward.y * -iz + right.y * ix) * speed * dt;
      this.moveEntity(p.pos, dx, dz);
      p.bob += dt * (p.sprint ? 12 : 7.5);
      p.step += dt * (p.sprint ? 9 : 6);
      if (p.step > 2.3) {
        p.step = 0;
        const surf = p.pos.x > 118 && p.pos.x < 204 ? 'stone' : 'mud';
        this.audio.play('foot', { volume: p.sneak ? .35 : .7, surface: surf });
      }
      if (p.sprint) p.stamina = Math.max(0, p.stamina - dt * 14);
      else if (!this.mounted) p.stamina = Math.max(0, p.stamina - dt * 1.2);
    }
    if (!p.sprint && p.attackCD <= 0) p.stamina = Math.min(100, p.stamina + dt * (p.blocking ? 6 : 12));
    if (p.blocking) p.stamina = Math.max(0, p.stamina - dt * 2.4);
    if (p.stamina <= 0 && p.blocking) { this.setBlocking(false); this.ui.toast('NEFES', 'Nefesin tükendi. Blok düştü.', 'bad'); }

    const gy = this.groundY(p.pos.x, p.pos.z);
    p.pos.y = gy;
    this.state.player.health = p.health; this.state.player.stamina = p.stamina;
    this.state.player.bleed = Math.round(p.bleed);
    this.state.player.wounds = p.wounds;
    this.state.mounted = this.mounted;
    this.state.torchOn = !!this.state.torchOn;
    this.torch.g.visible = !!this.state.torchOn && !this.mounted;
    if (this.torch.g.visible) {
      const f = .9 + Math.sin(this.elapsed * 14) * .1;
      this.torch.light.intensity = 2.2 * f;
      this.torch.flame.scale.set(.18 * f, .34 * f, 1);
    }

    if (this.mounted && this.mountedHorse) {
      const h = this.mountedHorse;
      h.api.group.position.set(p.pos.x, gy, p.pos.z);
      h.api.group.rotation.y = p.yaw;
      h.api.update(dt, speed);
    }

    // first-person weapon sway / attack
    if (this.viewRoot) {
      const bob = Math.sin(p.bob) * .012, side = Math.cos(p.bob * .5) * .01;
      this.viewRoot.position.set(.43 + side, -.44 + bob + (p.sneak ? .05 : 0), -.68);
      this.viewRoot.rotation.z = Math.sin(p.bob * .5) * .018;
      this.viewRoot.visible = this.mode !== 'cutscene' && !this.mounted;
      if (this.attackAnim > 0) {
        this.attackAnim -= dt;
        const t = 1 - Math.max(0, this.attackAnim) / .38;
        this.weaponHolder.rotation.set(-1.16 + Math.sin(t * Math.PI) * 1.25, .18 - Math.sin(t * Math.PI) * .55, -.3 + Math.sin(t * Math.PI) * .5);
        this.weaponHolder.position.set(0, -.12 + Math.sin(t * Math.PI) * .22, 0);
      } else {
        this.weaponHolder.rotation.set(-1.16, .18 + (p.blocking ? .35 : 0), -.3);
        this.weaponHolder.position.set(0, 0, 0);
      }
      this.shieldView.visible = !!this.state.equipment.secondary && !this.mounted;
      if (this.shieldView.visible) {
        this.shieldView.position.set(p.blocking ? -.25 : -.5, p.blocking ? -.02 : -.15, p.blocking ? -.32 : -.4);
        this.shieldView.rotation.set(0, .25, p.blocking ? .1 : -.2);
      }
    }
    this.ui.blood(p.health < 34 || p.bleed > 0);
  }

  updateCamera(dt) {
    const p = this.player;
    const eye = this.mounted ? 2.75 : p.sneak ? 1.18 : 1.66;
    const bob = Math.sin(p.bob) * (p.sneak ? .012 : .022);
    let sx = 0, sy = 0;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.2);
      sx = rr(-1, 1) * this.shake * .09; sy = rr(-1, 1) * this.shake * .07;
    }
    this.camera.position.set(p.pos.x + sx, p.pos.y + eye + bob + sy, p.pos.z);
    this.camera.rotation.set(p.pitch + (this.shake ? rr(-1, 1) * this.shake * .015 : 0), p.yaw, this.shake ? rr(-1, 1) * this.shake * .01 : 0);
    const targetFov = this.observing ? 48 : p.sprint ? 73 : 68;
    this.camera.fov = lerp(this.camera.fov, targetFov, .08);
    this.camera.updateProjectionMatrix();
    this.viewRoot.visible = this.mode === 'playing' && !this.mounted && !this.observing;
  }

  updateHud(dt) {
    this.hudTimer -= dt;
    if (this.hudTimer > 0) return;
    this.hudTimer = .08;
    const p = this.player;
    const marks = [];
    if (this.questMarker) {
      const dx = this.questMarker.x - p.pos.x, dz = this.questMarker.z - p.pos.z;
      const angle = Math.atan2(dx, -dz) * 180 / Math.PI;
      marks.push({ angle, quest: true });
    }
    for (const f of this.world.fastTravel) {
      if (!f.discovered || (this.questMarker && Math.hypot(f.x - this.questMarker.x, f.z - this.questMarker.z) < 2)) continue;
      if (Math.hypot(f.x - p.pos.x, f.z - p.pos.z) > 160) continue;
      const dx = f.x - p.pos.x, dz = f.z - p.pos.z;
      marks.push({ angle: Math.atan2(dx, -dz) * 180 / Math.PI });
    }
    const nearest = this.nearestNPC(8);
    let stealth = 0;
    if (p.sneak) stealth = clamp(100 - (nearest ? Math.hypot(nearest.api.group.position.x - p.pos.x, nearest.api.group.position.z - p.pos.z) * 7 : 100), 4, 94);
    this.state.player.weight = this.carryWeight();
    this.ui.setHud({
      player: p, sneak: p.sneak, mounted: this.mounted, torchOn: this.state.torchOn,
      time: this.state.time, day: this.state.day, weatherLabel: this.state.weatherLabel,
      coins: this.state.coins, standing: this.state.standing, act: this.state.act,
      questTitle: this.state.questTitle, objective: this.state.objective, objectiveProgress: this.state.objectiveProgress,
      yaw: p.yaw, compass: marks, stealth, quick: this.state.quick
    });
    if (this.observing) this.updateObservePanel();
  }

  carryWeight() {
    let w = totalWeight(this.state.inventory);
    for (const it of Object.values(this.state.equipment)) if (it) w += itemDef(it)?.weight || 0;
    return w;
  }

  useQuick(i) {
    const it = this.state.quick[i];
    if (!it) { this.ui.toast('HIZLI KUŞAK', 'Bu kuşak boş.'); return; }
    if (itemDef(it)?.type === 'weapon') { this.itemAction(it, 'equip'); return; }
    this.itemAction(it, 'use');
  }

  itemAction(it, act) {
    if (!it) return;
    const d = itemDef(it); if (!d) return;
    if (act === 'equip') {
      const slot = d.type === 'weapon' ? 'weapon' : d.type === 'secondary' ? 'secondary' : d.type === 'armor' ? 'armor' : d.type === 'hands' ? 'hands' : null;
      if (!slot) return;
      const old = this.state.equipment[slot];
      removeItem(this.state.inventory, it.uid);
      if (old) addItem(this.state.inventory, old.id, 1, { condition: old.condition, stolen: old.stolen });
      this.state.equipment[slot] = it;
      if (slot === 'weapon') { this.rebuildViewmodel(); this.ui.toast('KUŞANILDI', d.name); this.audio.play('metal', { volume: .45 }); }
      else { this.shieldView.visible = !!this.state.equipment.secondary; this.ui.toast('KUŞANILDI', d.name); }
      this.refreshInventoryIfOpen();
      return;
    }
    if (act === 'use') {
      if (d.light) { this.toggleTorch(); return; }
      if (d.type === 'use' || d.type === 'ammo') {
        if (d.heal) this.player.health = Math.min(100, this.player.health + d.heal);
        if (d.stamina) this.player.stamina = Math.min(100, this.player.stamina + d.stamina);
        if (d.bleed) { this.player.bleed = 0; this.player.wounds.leg = false; this.player.wounds.arm = false; }
        if (d.type === 'use') removeItem(this.state.inventory, it.uid);
        this.audio.play(d.bleed ? 'heal' : 'drink');
        this.ui.toast('KULLANILDI', d.name, 'good');
        this.player.lastDamage = -99;
        this.refreshInventoryIfOpen();
      }
      return;
    }
    if (act === 'quick') {
      const idx = this.state.quick.findIndex(q => q && q.uid === it.uid);
      if (idx >= 0) { this.state.quick[idx] = null; this.ui.toast('HIZLI KUŞAK', d.name + ' çıkarıldı.'); }
      else {
        const slot = this.state.quick.findIndex(q => !q);
        const target = slot >= 0 ? slot : 0;
        this.state.quick[target] = it;
        this.ui.toast('HIZLI KUŞAK', `${d.name} → ${target + 1}`);
      }
      this.refreshInventoryIfOpen();
      return;
    }
    if (act === 'drop') {
      removeItem(this.state.inventory, it.uid);
      const qi = this.state.quick.findIndex(q => q && q.uid === it.uid);
      if (qi >= 0) this.state.quick[qi] = null;
      this.ui.toast('BIRAKILDI', d.name);
      this.refreshInventoryIfOpen();
    }
  }

  refreshInventoryIfOpen() {
    if (this.mode === 'paused' && this.ui.activeTab === 'inventory') this.ui.renderInventory();
    if (this.mode === 'shop') this.refreshShop();
  }

  toggleObserve() {
    this.observing = !this.observing;
    this.ui.toggle('#observe-panel', this.observing);
    if (this.observing) {
      this.updateObservePanel();
      this.audio.play('ui');
      this.ui.toast('GÖZLEM', 'Dünya yavaşlar. İnsanları ve izleri incele.');
    }
  }

  updateObservePanel() {
    const now = performance.now();
    if (now - this.observeTimer < 220) return;
    this.observeTimer = now;
    const p = this.player;
    const near = this.nearestNPC(18);
    const lines = [];
    if (near) {
      const d = Math.hypot(near.api.group.position.x - p.pos.x, near.api.group.position.z - p.pos.z);
      lines.push(`<b>${near.name}</b>${near.role} • ${FACTION_LABEL[near.faction] || near.faction}<div class="obs-line"><span>Mesafe</span><b>${d.toFixed(0)} adım</b></div>`);
      lines.push(`<div class="obs-line"><span>Durum</span><b>${near.dead ? 'Ölü' : near.sleeping ? 'Uyuyor' : near.faction === 'watch' ? 'Nöbette' : 'Meşgul'}</b></div>`);
      lines.push(`<div class="obs-line"><span>Sağlık</span><b>${Math.round(near.hp)} / ${near.maxHp}</b></div>`);
      if (near.def.lines) lines.push(`<div class="obs-line"><span>Fısıltı</span><b>${near.def.lines[0].slice(0, 34)}…</b></div>`);
    } else if (this.currentInteraction) {
      lines.push(`<b>${this.currentInteraction.label || 'İz'}</b>${this.currentInteraction.prompt || 'İncelenebilir.'}`);
    } else {
      lines.push('<b>Karaağaç ve Demirhan</b>Toprak, demir ve borç kokusu. Uzakta bir çan, daha yakında bir örs sesi.');
    }
    $('#observe-body').innerHTML = lines.join('');
  }

  nearestNPC(max = 999, exclude = null) {
    let best = null, bd = max;
    for (const n of this.npcs) {
      if (n.dead || n === exclude) continue;
      const d = Math.hypot(n.api.group.position.x - this.player.pos.x, n.api.group.position.z - this.player.pos.z);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  /* ---------------- NPC routines, chatter, reactions ---------------- */

  updateNPCs(dt) {
    const h = this.state.time;
    for (const n of this.npcs) {
      if (n.dead) continue;
      n.talkCD = Math.max(0, n.talkCD - dt);
      n.reactionCD = Math.max(0, n.reactionCD - dt);
      n.chatterCD = Math.max(0, n.chatterCD - dt);
      if (n.fleeT > 0) n.fleeT -= dt;
      let target;
      n.sleeping = h >= 22.5 || h < 5.6;
      if (n.sleeping) target = n.home;
      else if (h >= 18.2) target = n.tavern;
      else target = n.work;
      if (n.id === 'kaya' || n.id === 'guard1' || n.id === 'guard2' || n.id === 'guard3') target = n.work;
      const pos = n.api.group.position;
      let speed = 0;
      const dx = target[0] - pos.x, dz = target[1] - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.1) {
        speed = n.sleeping ? .9 : 1.25;
        const step = speed * dt;
        pos.x += dx / dist * step; pos.z += dz / dist * step;
        n.api.group.rotation.y = angleLerp(n.api.group.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 5));
      } else {
        const nearP = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
        if (nearP < 5.5) n.api.group.rotation.y = angleLerp(n.api.group.rotation.y, Math.atan2(this.player.pos.x - pos.x, this.player.pos.z - pos.z), Math.min(1, dt * 4));
      }
      if (n.fleeT > 0) {
        const away = Math.atan2(pos.x - this.player.pos.x, pos.z - this.player.pos.z);
        pos.x += Math.sin(away) * dt * 2.6; pos.z += Math.cos(away) * dt * 2.6; speed = 2.6;
      }
      const gy = this.groundY(pos.x, pos.z);
      pos.y = gy;
      n.api.update(dt, speed);

      const pd = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
      if (this.mode === 'playing' && pd < 5.4 && n.reactionCD <= 0 && !this.dialogue) {
        n.reactionCD = rr(24, 46);
        this.npcReaction(n);
      } else if (this.mode === 'playing' && pd < 3.2 && n.talkCD <= 0 && Math.random() < dt * .1) {
        n.talkCD = rr(12, 22);
        n.bubble = pick(n.def.lines || ['Günler zor.']); n.bubbleT = 3.8;
      }
    }
  }

  npcReaction(n) {
    let key = 'clean';
    if (this.player.bleed > 0 || this.player.health < 55) key = 'blood';
    else if (this.activeCrimeCount() > 0 && (n.guard || n.faction === 'watch')) key = 'crime';
    else if (this.state.equipment.weapon && (n.guard || n.faction === 'watch')) key = 'weapon';
    else if (this.state.time > 21.5 || this.state.time < 5.5) key = 'night';
    else if (this.state.crimes.some(c => !c.expired) && Math.random() < .45) key = 'crime';
    const lines = NPC_REACTIONS[key] || NPC_REACTIONS.clean;
    n.bubble = pick(lines); n.bubbleT = 4.3;
    if (n.guard) this.audio.play('alert', { volume: .3 });
  }

  updateChatter(dt) {
    this.chatterTimer -= dt;
    if (this.chatterTimer > 0) return;
    this.chatterTimer = rr(8, 15);
    const alive = this.npcs.filter(n => !n.dead);
    for (let i = 0; i < alive.length; i++) {
      const a = alive[i];
      for (let j = i + 1; j < alive.length; j++) {
        const b = alive[j];
        if (a.faction !== b.faction && Math.random() > .25) continue;
        const d = Math.hypot(a.api.group.position.x - b.api.group.position.x, a.api.group.position.z - b.api.group.position.z);
        if (d > 10 || d < .5) continue;
        const poolName = a.faction === 'city' || a.faction === 'guild' ? 'city' : a.faction === 'watch' ? 'city' : 'village';
        const lines = GOSSIP[poolName] || GOSSIP.village;
        const pair = pick(lines);
        a.bubble = pair[0]; a.bubbleT = 4.8;
        b.bubble = pair[1]; b.bubbleT = 5.4;
        if (Math.hypot(this.player.pos.x - a.api.group.position.x, this.player.pos.z - a.api.group.position.z) < 18) this.audio.play('ui', { volume: .12 });
        return;
      }
    }
  }

  /* ---------------- enemies and combat ---------------- */

  spawnEnemy(name, pos, opts = {}) {
    const def = {
      skin: opts.skin ?? 0xb18461, hair: 0x2a1e15, tunic: opts.tunic ?? 0x4e4133, trouser: 0x3e352b,
      beard: opts.beard ?? true, beardColor: 0x35271c, bulk: opts.bulk ?? 1.04, weapon: opts.weapon ?? 'dagger',
      bracer: true, armor: !!opts.armor, helmet: !!opts.helmet, shield: !!opts.shield
    };
    const api = createHuman(def);
    const y = this.groundY(pos[0], pos[1]);
    api.group.position.set(pos[0], y, pos[1]);
    api.group.rotation.y = rr(-Math.PI, Math.PI);
    this.world.root.add(api.group);
    const e = {
      id: 'e' + Math.random().toString(36).slice(2, 8), name, role: opts.role || 'Haydut', faction: 'hostile',
      api, hp: opts.hp ?? 62, maxHp: opts.hp ?? 62, armor: opts.armor ? 12 : 2, damage: opts.damage ?? 11,
      speed: opts.speed ?? 2.2, attackCD: rr(.4, 1.5), dead: false, aggro: !!opts.aggro, boss: !!opts.boss,
      leader: !!opts.leader, lootTable: opts.lootTable || 'thug', gold: opts.gold ?? Math.floor(rr(2, 11)),
      bubble: '', bubbleT: 0, kind: opts.kind || 'thug', home: new THREE.Vector2(pos[0], pos[1])
    };
    api.group.userData.enemy = e;
    this.enemies.push(e);
    return e;
  }

  spawnThugs() {
    const spots = [[23, 19], [27, 14], [20, 11]];
    spots.forEach((s, i) => {
      const e = this.spawnEnemy(i === 0 ? 'Kaya’nın Haydudu' : 'Haydut', s, { hp: i === 0 ? 78 : 56, damage: 10, weapon: i === 0 ? 'mace' : 'dagger', leader: i === 0, lootTable: 'thug', aggro: true, role: 'Kaya’nın Adamı' });
      this.act2Enemies.push(e);
    });
    this.ui.toast('PUSU', 'Gölgeden üç haydut çıktı. Sırtını duvara ver.', 'bad');
    this.audio.play('alert');
  }

  spawnSiege() {
    this.siegeProps.g.visible = true;
    const spots = [[98, -30], [104, -38], [101, -21], [91, -26], [87, -37], [108, -31]];
    spots.forEach((s, i) => {
      const e = this.spawnEnemy(i === 0 ? 'Paralı Yüzbaşı' : 'Paralı Asker', s, {
        hp: i === 0 ? 110 : 74, damage: i === 0 ? 15 : 11, weapon: i === 0 ? 'sword' : pick(['spear', 'sword', 'mace']),
        armor: i === 0, helmet: true, shield: i === 0, aggro: true, lootTable: 'soldier', role: 'Kaya’nın Paralı Askeri', speed: 2.35
      });
      this.siegeEnemies.push(e);
    });
    this.audio.play('thunder', { volume: .8 });
    this.ui.toast('KUŞATMA', 'Mancınık taşları surlara çarpıyor. Kapıyı savun!', 'bad');
  }

  updateEnemies(dt) {
    const p = this.player;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const pos = e.api.group.position;
      const dx = p.pos.x - pos.x, dz = p.pos.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (!e.aggro && dist < 19) e.aggro = true;
      e.bubbleT = Math.max(0, e.bubbleT - dt);
      e.attackCD -= dt;
      let speed = 0;
      if (e.aggro && this.mode !== 'dead') {
        e.api.group.rotation.y = angleLerp(e.api.group.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 6));
        if (dist > (e.boss ? 2.15 : 1.85)) {
          speed = e.speed;
          const step = speed * dt;
          const nx = pos.x + dx / dist * step, nz = pos.z + dz / dist * step;
          const gy = this.groundY(pos.x, pos.z);
          if (!this.collides(nx, pos.z, gy)) pos.x = nx;
          if (!this.collides(pos.x, nz, gy)) pos.z = nz;
        } else if (e.attackCD <= 0) {
          e.attackCD = e.boss ? rr(1.05, 1.6) : rr(1.45, 2.4);
          e.api.attack(); this.enemyStrike(e);
        }
      } else {
        if (dist < 26) speed = .7;
        if (speed) {
          const a = Math.atan2(pos.x - e.home.x, pos.z - e.home.y);
          pos.x += Math.sin(a) * dt * .4; pos.z += Math.cos(a) * dt * .4;
        }
      }
      pos.y = this.groundY(pos.x, pos.z);
      e.api.update(dt, speed);
    }
  }

  enemyStrike(e) {
    const p = this.player;
    if (p.invuln > 0) return;
    const d = Math.hypot(e.api.group.position.x - p.pos.x, e.api.group.position.z - p.pos.z);
    if (d > 2.65) return;
    const shield = this.state.equipment.secondary;
    let blocked = p.blocking && p.stamina > 3;
    if (blocked) {
      const staminaCost = shield ? 9 : 15;
      p.stamina = Math.max(0, p.stamina - staminaCost);
      if (p.stamina <= 0) { p.blocking = false; this.ui.toast('BLOK KIRILDI', 'Nefesin yetmedi.', 'bad'); blocked = false; }
      else {
        this.audio.play(shield ? 'block' : 'parry');
        this.ui.setCrosshair(false);
        if (Math.random() < .24 && shield) {
          this.ui.toast('SAVUŞTURMA', 'Darbe kalkana çarptı.');
          e.api.hurt(); e.attackCD = 1.6;
        }
        return;
      }
    }
    let dmg = e.damage * rr(.85, 1.18);
    const armor = itemDef(this.state.equipment.armor)?.armor || 0;
    dmg *= 1 - clamp(armor / 62, 0, .46);
    p.health = Math.max(0, p.health - dmg);
    p.lastDamage = 0; this.shake = .6; this.player.invuln = .25;
    this.audio.play('flesh'); this.audio.play('hurt', { volume: .6 });
    this.ui.flash();
    if (Math.random() < .25) p.bleed = Math.max(p.bleed, rr(1, 3));
    if (Math.random() < .18) { if (Math.random() < .5) p.wounds.arm = true; else p.wounds.leg = true; }
    if (p.health <= 0) this.die(e.name);
    else if (Math.random() < .35) this.ui.toast('YARALANDIN', e.name + ': ' + pick(PROFANITY.hit), 'bad');
  }

  attack(heavy) {
    if (this.mode !== 'playing') return;
    const p = this.player;
    if (p.attackCD > 0 || p.blocking) return;
    const w = this.state.equipment.weapon;
    const d = itemDef(w);
    const isRanged = !!d?.ranged;
    const staminaCost = heavy ? 26 : (d?.stamina || 10);
    if (p.stamina < staminaCost * .7) { this.ui.toast('NEFES', 'Nefesin yetmiyor. Geri çekil.', 'bad'); this.audio.play('fail', { volume: .35 }); return; }
    p.stamina = Math.max(0, p.stamina - staminaCost);
    p.attackCD = heavy ? 1.15 : (d?.speed || .7);
    this.attackAnim = .38;
    this.shake = heavy ? .45 : .18;
    if (isRanged) { this.rangedAttack(heavy); return; }
    this.audio.play(heavy ? 'heavy' : 'swing', { volume: heavy ? 1 : .8 });
    this.hitMelee(heavy ? 1.62 : 1);
  }

  hitMelee(mult) {
    const p = this.player;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const w = this.state.equipment.weapon;
    const d = itemDef(w);
    const reach = (d?.reach || 1.4) + .55;
    let best = null, bestScore = -1;
    const targets = [
      ...this.enemies.filter(e => !e.dead),
      ...this.npcs.filter(n => !n.dead && n.api.group.visible !== false)
    ];
    for (const e of targets) {
      const pos = e.api.group.position;
      const to = new THREE.Vector3(pos.x - p.pos.x, 0, pos.z - p.pos.z);
      const dist = to.length();
      if (dist > reach + (e.boss ? .7 : .3)) continue;
      to.normalize();
      const flatDir = new THREE.Vector3(dir.x, 0, dir.z).normalize();
      const dot = flatDir.dot(to);
      if (dot < .35) continue;
      if (dot > bestScore) { bestScore = dot; best = e; }
    }
    if (!best) { if (Math.random() < .2) this.ui.setCrosshair(false); return; }
    const npcRef = best.api?.group?.userData?.npc;
    const armor = best.armor || 0;
    let dmg = (d?.damage || 8) * mult * rr(.88, 1.12);
    dmg *= 1 - clamp(armor / 80, 0, .36);
    if (p.wounds.arm) dmg *= .84;
    if (best.boss) dmg *= .88;
    if (npcRef) this.damageNPC(npcRef, dmg);
    else this.damageEnemy(best, dmg, mult > 1.2);
  }

  rangedAttack(heavy) {
    const p = this.player, w = this.state.equipment.weapon, d = itemDef(w);
    const ammoId = d.kind === 'crossbow' ? 'bolt' : 'arrow';
    if (countItem(this.state.inventory, ammoId) <= 0) {
      this.ui.toast('CEPHANE', ammoId === 'arrow' ? 'Okun bitti.' : 'Arbelet okun bitti.', 'bad');
      this.audio.play('fail', { volume: .3 }); return;
    }
    removeItem(this.state.inventory, ammoId);
    this.state.stats.arrows++;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const geo = new THREE.CylinderGeometry(.012, .012, .72, 5);
    const mesh = new THREE.Mesh(geo, MAT.darkWood);
    mesh.position.copy(this.camera.position).add(dir.clone().multiplyScalar(.55));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    this.world.root.add(mesh);
    this.projectiles.push({ mesh, vel: dir.clone().multiplyScalar(d.kind === 'crossbow' ? 62 : 46), life: 3, dmg: d.damage * (heavy ? 1.15 : 1) });
    this.audio.play(d.kind === 'crossbow' ? 'crossbow' : 'bow');
    this.audio.play('reload', { volume: .3 });
    if (this.mode === 'playing') this.ui.toast('ATIŞ', ammoId === 'arrow' ? 'Ok uçtu.' : 'Arbelet boşaldı.', '');
  }

  damageEnemy(e, dmg, heavy) {
    if (e.dead) return;
    if (e.boss && e.npcRef) { /* converted boss keeps npc hidden */ }
    e.hp -= dmg;
    e.api.hurt();
    e.bubble = pick(heavy ? PROFANITY.hurt : PROFANITY.hit); e.bubbleT = 1.8;
    this.spawnBlood(e.api.group.position.clone().add(new THREE.Vector3(0, 1.25, 0)), heavy ? 12 : 7);
    this.audio.play(e.armor ? 'metal' : 'flesh', { volume: .85 });
    this.ui.setCrosshair(true); setTimeout(() => this.ui.setCrosshair(false), 110);
    if (e.hp <= 0) this.killEnemy(e);
  }

  killEnemy(e) {
    e.dead = true; e.aggro = false; e.api.die();
    this.state.stats.kills++;
    this.audio.play('death', { volume: .55 });
    const loot = [];
    const table = LOOT_TABLES[e.lootTable] || LOOT_TABLES.thug;
    const n = Math.floor(rr(1, 3));
    for (let i = 0; i < n; i++) { const id = pick(table); if (!loot.some(x => x.id === id)) loot.push(makeItem(id)); }
    if (e.leader) loot.push(makeItem('pouch'));
    if (e.boss) loot.push(makeItem('seal'));
    this.addContainer({
      title: e.name + ' — Ceset', loot, gold: e.gold,
      x: e.api.group.position.x, z: e.api.group.position.z, corpse: true,
      questPouch: e.leader && this.state.act === 2, boss: !!e.boss
    });
    this.ui.toast('DÜŞMAN DÜŞTÜ', e.name + ' yere serildi.', 'good');
    if (e.boss) setTimeout(() => this.onBossDown(), 900);
    if (Math.random() < .5) this.commitCrime('Kavga', 'minor', 'Sokakta bir adam öldü.', e.api.group.position, { exclude: e });
  }

  spawnBlood(pos, count) {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3), vel = [];
    for (let i = 0; i < count; i++) { arr[i * 3] = pos.x; arr[i * 3 + 1] = pos.y; arr[i * 3 + 2] = pos.z; vel.push(new THREE.Vector3(rr(-1.4, 1.4), rr(.4, 2.4), rr(-1.4, 1.4))); }
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8f1d17, size: .075, transparent: true, opacity: .9, depthWrite: false }));
    this.world.root.add(pts); this.bloodBursts.push({ pts, vel, life: .8 });
  }

  updateBlood(dt) {
    for (let i = this.bloodBursts.length - 1; i >= 0; i--) {
      const b = this.bloodBursts[i]; b.life -= dt;
      const a = b.pts.geometry.attributes.position.array;
      for (let j = 0; j < b.vel.length; j++) {
        b.vel[j].y -= 7 * dt;
        a[j * 3] += b.vel[j].x * dt; a[j * 3 + 1] += b.vel[j].y * dt; a[j * 3 + 2] += b.vel[j].z * dt;
      }
      b.pts.geometry.attributes.position.needsUpdate = true;
      b.pts.material.opacity = clamp(b.life, 0, .9);
      if (b.life <= 0) { this.world.root.remove(b.pts); b.pts.geometry.dispose(); b.pts.material.dispose(); this.bloodBursts.splice(i, 1); }
    }
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i]; pr.life -= dt;
      pr.vel.y -= 2.8 * dt;
      pr.mesh.position.addScaledVector(pr.vel, dt);
      pr.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pr.vel.clone().normalize());
      let hit = false;
      for (const e of this.enemies) {
        if (e.dead) continue;
        const pos = e.api.group.position.clone(); pos.y += 1.1;
        if (pr.mesh.position.distanceTo(pos) < .85) {
          this.damageEnemy(e, pr.dmg, false); hit = true; break;
        }
      }
      if (hit || pr.life <= 0 || pr.mesh.position.y < this.groundY(pr.mesh.position.x, pr.mesh.position.z) - .5) {
        this.world.root.remove(pr.mesh); pr.mesh.geometry.dispose(); this.projectiles.splice(i, 1);
      }
    }
  }

  dodge() {
    if (this.mode !== 'playing' || this.player.stamina < 12 || this.mounted) return;
    const p = this.player;
    p.stamina -= 12; p.invuln = .42;
    const f = new THREE.Vector2(-Math.sin(p.yaw), -Math.cos(p.yaw));
    const r = new THREE.Vector2(Math.cos(p.yaw), -Math.sin(p.yaw));
    const ix = this.joy.x, iz = this.joy.y;
    const dir = new THREE.Vector2(f.x * -iz + r.x * ix, f.y * -iz + r.y * ix);
    if (dir.lengthSq() < .05) dir.copy(f);
    dir.normalize();
    this.dodgeVel = dir.multiplyScalar(9.5);
    this.audio.play('swing', { volume: .3 });
    this.shake = .2;
  }

  die(killer) {
    if (this.mode === 'dead') return;
    this.mode = 'dead';
    this.player.health = 0;
    this.state.stats.deaths++;
    this.audio.play('death');
    this.ui.blood(true);
    this.ui.hud(false);
    this.ui.showDeath(killer ? `${killer} seni yere serdi. Köydeki ocak hâlâ yanıyor. Ama sen değilsin.` : 'Karanlık seni aldı. Ama bu hikâye henüz bitmedi.');
    document.exitPointerLock?.();
  }

  /* ---------------- interaction, loot, shops ---------------- */

  addContainer(c) {
    const container = { id: 'c' + Math.random().toString(36).slice(2, 8), title: c.title || 'Ceset', loot: c.loot || [], gold: c.gold || 0, x: c.x, z: c.z, corpse: !!c.corpse, questPouch: !!c.questPouch, boss: !!c.boss, opened: false };
    this.containers.push(container);
    return container;
  }

  openLoot(container) {
    if (!container) return;
    this.mode = 'loot'; container.opened = true;
    this.activeLoot = container;
    document.exitPointerLock?.();
    this.ui.openLoot(container);
    this.audio.play('loot');
  }

  closeLoot() {
    this.ui.closeLoot(); this.activeLoot = null;
    if (this.mode === 'loot') this.mode = 'playing';
  }

  takeLoot(container, index) {
    const it = container.loot[index]; if (!it) return;
    const def = itemDef(it);
    addItem(this.state.inventory, it.id, it.count || 1, { condition: it.condition, stolen: it.stolen });
    container.loot.splice(index, 1);
    if (container.corpse) this.state.stats.loots++;
    this.audio.play('pickup');
    this.ui.toast('ALINDI', def ? def.name : 'Eşya', 'good');
    if (it.id === 'pouch') {
      this.state.flags.hasPouch = true;
      this.addQuestRecord('Mühürlü Kese', 'Kaya’nın mührünü taşıyan kese ele geçti. İçindeki borç senedi Muhtar Salih’in adını taşıyor.');
      if (this.state.act === 2) this.completeAct2();
    }
    if (it.id === 'vaultkey') this.onKeyObtained();
    if (container.corpse) this.commitCrime('Ceset yağmalama', 'minor', 'Bir cesedin üzerindeki eşyalar alındı.', new THREE.Vector3(container.x, 0, container.z));
    this.ui.openLoot(container);
    this.applyStateDerived();
  }

  takeGold(container) {
    if (!container.gold) return;
    const amount = container.gold; container.gold = 0;
    this.state.coins += amount;
    this.audio.play('coin');
    this.ui.toast('AKÇE', amount + ' akçe aldın.', 'good');
    this.ui.openLoot(container);
  }

  interact() {
    if (this.mode !== 'playing') return;
    const it = this.currentInteraction;
    if (!it) {
      if (this.mounted) this.dismount();
      return;
    }
    if (it.type === 'npc') { this.openDialogueWith(it.npc); return; }
    if (it.type === 'horse') { this.mount(it.animal); return; }
    if (it.type === 'loot') { this.openLoot(it.container); return; }
    if (it.type === 'world') { this.handleWorldInteractable(it.item); return; }
    if (it.type === 'hotspot') { this.handleHotspot(it.item); return; }
  }

  updateInteraction() {
    if (this.mode !== 'playing') { this.ui.prompt(null); this.currentInteraction = null; return; }
    const p = this.player;
    let best = null, bestD = 99;
    for (const c of this.containers) {
      const d = Math.hypot(c.x - p.pos.x, c.z - p.pos.z);
      if (d < 2.4 && d < bestD) { bestD = d; best = { type: 'loot', container: c, label: c.title, prompt: 'Yağmala' }; }
    }
    for (const n of this.npcs) {
      if (n.dead || n.id === 'kaya' && this.state.act < 5) continue;
      const d = Math.hypot(n.api.group.position.x - p.pos.x, n.api.group.position.z - p.pos.z);
      if (d < 2.7 && d < bestD) { bestD = d; best = { type: 'npc', npc: n, label: n.name, prompt: n.guard ? 'Konuş / Muhafız' : n.def.shop ? 'Konuş / Ticaret' : 'Konuş' }; }
    }
    for (const a of this.animals) {
      if (a.kind !== 'horse') continue;
      const d = Math.hypot(a.api.group.position.x - p.pos.x, a.api.group.position.z - p.pos.z);
      if (d < 3.1 && d < bestD) { bestD = d; best = { type: 'horse', animal: a, label: a.name, prompt: this.mounted ? 'Attan in' : 'Atına bin' }; }
    }
    for (const it of this.world.interactables) {
      if (!this.interactableActive(it)) continue;
      const d = Math.hypot(it.pos.x - p.pos.x, it.pos.z - p.pos.z);
      const dy = Math.abs(it.pos.y - (p.pos.y + 1.1));
      if (d < it.radius + .7 && dy < 3.6 && d < bestD) { bestD = d; best = { type: 'world', item: it, label: it.label, prompt: it.prompt }; }
    }
    for (const hs of this.hotspots()) {
      const d = Math.hypot(hs.x - p.pos.x, hs.z - p.pos.z);
      if (d < hs.radius && d < bestD) { bestD = d; best = { type: 'hotspot', item: hs, label: hs.label, prompt: hs.prompt }; }
    }
    this.currentInteraction = best;
    if (this.mounted && !best) this.ui.prompt('Attan in', 'E');
    else this.ui.prompt(best ? best.prompt : null, 'E');
  }

  interactableActive(it) {
    if (it.type === 'anvil') return true;
    if (it.type === 'shop') return true;
    if (it.id === 'citygate') return true;
    if (it.id === 'guilddoor' || it.id === 'ledgerchest') return this.state.act >= 3;
    if (it.id === 'oilcauldron' || it.id === 'lantern') return this.state.act === 4;
    if (it.id === 'keepdoor') return this.state.act >= 5;
    if (it.id === 'vaulttable' || it.id === 'vaultexit') return this.state.act >= 5;
    return true;
  }

  hotspots() {
    const p = this.player;
    const list = [];
    if (this.state.act === 2 && !this.state.flags.eavesdropped) list.push({ id: 'alley_wait', x: 21, z: 14, radius: 3.4, label: 'Meyhane Arka Sokağı', prompt: 'Gölgede bekle ve dinle' });
    if (this.state.act >= 3 && p.pos.x > 118 && p.pos.x < 204) {
      list.push({ id: 'steal_market1', x: 145, z: -22.5, radius: 2.4, label: 'Pazar Tezgâhı', prompt: p.sneak ? 'Elma aşır' : 'Çömel ve elma aşır' });
      list.push({ id: 'steal_market2', x: 152, z: -22.5, radius: 2.4, label: 'Pazar Tezgâhı', prompt: p.sneak ? 'Ekmek aşır' : 'Çömel ve ekmek aşır' });
    }
    if (this.state.act === 4 && this.siegeEnemies.every(e => e.dead) && !this.state.flags.lanternLit) list.push({ id: 'lantern_quest', x: 117.6, z: -60, radius: 4.2, label: 'Kuzey Burcu Feneri', prompt: 'Feneri yak' });
    return list;
  }

  handleWorldInteractable(it) {
    switch (it.id) {
      case 'anvil': this.performAnvil(); break;
      case 'citygate': this.handleCityGate(); break;
      case 'oilcauldron': this.pourOil(); break;
      case 'lantern': this.lightLantern(); break;
      case 'guilddoor': this.handleGuildDoor(); break;
      case 'keepdoor': this.handleKeepDoor(); break;
      case 'ledgerchest': this.openLedgerChest(); break;
      case 'vaulttable': this.openVaultTable(); break;
      case 'vaultexit': this.handleVaultExit(); break;
      default:
        if (it.type === 'shop') { this.openShop(it.data, null); break; }
        if (it.type === 'chest') { this.openChest(it); break; }
        if (it.type === 'gate') { this.handleCityGate(); break; }
        if (it.type === 'door') { this.handleGuildDoor(); break; }
        if (it.type === 'stairs') { this.handleVaultExit(); break; }
        this.ui.toast(it.label || 'NESNE', it.prompt || 'Şimdi sırası değil.');
    }
  }

  handleHotspot(hs) {
    if (hs.id === 'alley_wait') this.eavesdrop();
    else if (hs.id === 'lantern_quest') this.lightLantern();
    else if (hs.id.startsWith('steal_market')) this.stealMarket(hs);
  }

  stealMarket(hs) {
    if (!this.player.sneak) { this.ui.toast('HIRSIZLIK', 'Önce çömel. Ayakta duran hırsız, hedef tahtasıdır.', 'bad'); return; }
    const id = hs.id === 'steal_market1' ? 'apple' : 'bread';
    addItem(this.state.inventory, id, 1, { stolen: true });
    this.state.stats.steals++;
    this.audio.play('pickup');
    this.ui.toast('ÇALINDI', (itemDef(makeItem(id))?.name || 'Eşya') + ' çantana girdi.', 'good');
    this.commitCrime('Tezgâhtan hırsızlık', 'minor', 'Pazar tezgâhından yiyecek çalındı.', new THREE.Vector3(hs.x, 0, hs.z));
    this.addQuestRecord('Pazar Hırsızlığı', 'Demirhan pazarında bir tezgâhtan yiyecek çaldın. Ellerin hâlâ titriyor.');
    this.applyStateDerived();
  }

  openChest(it) {
    if (it.data?.flag && this.state.flags[it.data.flag]) { this.ui.toast('SANDIK', 'İçi boş. İşini görmüşsün.'); return; }
    if (it.data?.flag) this.state.flags[it.data.flag] = true;
    const loot = (it.data?.loot || []).map(id => makeItem(id));
    this.openLoot(this.addContainer({ title: it.label, loot, gold: it.data?.gold || 0 }));
    this.audio.play('lock');
  }

  openLedgerChest() {
    if (this.state.flags.ledgerChest) { this.ui.toast('SANDIK', 'Defteri zaten aldın.'); return; }
    this.state.flags.ledgerChest = true;
    this.openLoot(this.addContainer({ title: 'Lonca Sandığı', loot: [makeItem('ledger')], gold: 24 }));
    this.addQuestRecord('Lonca Defteri', 'Lonca sandığında Kaya’nın borç defteri ve 24 akçe bulundu. Defter, fener işaretini doğruluyor.');
    this.audio.play('lock');
  }

  openVaultTable() {
    if (this.state.flags.plans) { this.ui.toast('MASA', 'Planları zaten inceledin.'); return; }
    this.state.flags.plans = true;
    this.openLoot(this.addContainer({ title: 'Kaya’nın Masası', loot: [makeItem('plans')], gold: 0 }));
    this.addQuestRecord('İhanet Planları', ITEM_LORE.plans);
  }

  handleCityGate() {
    if (this.state.act < 3) {
      this.ui.toast('DEMİRHAN KAPISI', 'Muhafız mızrağını kaldırıyor: “Köy çırağı, bu kapı senin borcunu silmez.”', 'bad');
      return;
    }
    if (this.state.act === 4 && this.siegeEnemies.some(e => !e.dead)) {
      this.ui.toast('KUŞATMA', 'Kapıda savaş var. Surlara çık, kazanı kullan!', 'bad');
      return;
    }
    this.enterCity();
    this.ui.toast('DEMİRHAN', 'Şehir kapısı açık. Taş, duman ve kalabalık seni içine alıyor.', 'good');
  }

  enterCity() {
    if (!this.state.flags.enteredCity) {
      this.state.flags.enteredCity = true;
      this.discover('citygate'); this.discover('market'); this.discover('guild'); this.discover('keep');
      this.addWorldRecord('Demirhan', 'Surlu şehir Demirhan’a girdin. Pazar, lonca ve iç kale aynı taş duvarın içinde.');
      if (this.state.act === 3) this.setObjective('Demirhan’ın Kalbi', 'Kâtip Servet’i bul ve mahzen anahtarını al.', 'courier', 45);
      this.audio.setScene('city');
    }
  }

  handleGuildDoor() {
    if (this.state.act >= 5) { this.enterVault(); return; }
    if (this.state.act !== 3) { this.ui.toast('MAHZEN', 'Kapı mühürlü. Şimdilik.'); return; }
    if (!hasItem(this.state.inventory, 'vaultkey')) { this.ui.toast('KİLİTLİ', 'Ağır demir kapı. Anahtar olmadan açılmaz.', 'bad'); this.audio.play('fail'); return; }
    this.state.flags.guildOpened = true;
    this.addQuestRecord('Mahzen Kapısı', 'Servet’in anahtarı ağır kapıyı açtı. İçeride fener işareti ve Kaya’nın planı var.');
    this.showCutscene(CUTSCENES.act3Meeting, () => this.beginAct4());
  }

  handleKeepDoor() {
    if (this.state.act < 5) { this.ui.toast('İÇ KALE', 'Muhafız Hamza kapıyı kapatıyor: “Lonca mührü olmadan kimse geçmez.”', 'bad'); return; }
    this.enterVault();
  }

  handleVaultExit() {
    if (this.state.flags.bossDown) { this.finishGame(); return; }
    if (this.state.act >= 5) { this.ui.toast('MAHZEN', 'Kaya hâlâ aşağıda. Bu merdiven seni şafağa çıkarmaz.', 'bad'); return; }
    this.ui.toast('MERDİVEN', 'Karanlıkta bir çıkış var, ama önce işini bitir.');
  }

  performAnvil() {
    if (this.state.act === 1 && this.state.flags.metVeysel && !this.state.flags.forged) {
      this.state.flags.forged = true;
      this.state.equipment.weapon.condition = 100;
      this.state.objectiveProgress = 35;
      this.setObjective('Köyün Kıyısı ve Çekiç Sesi', 'Muhtar Salih ile konuş. Borç ve gece atlıları hakkında bir şeyler biliyor.', 'muhtar', 35);
      this.audio.play('metal'); this.audio.play('success', { volume: .4 });
      this.ui.toast('ÖRS', 'Çekici indirdin. Demir çan gibi çaldı; köyde bir kapı kapandı.', 'good');
      this.addQuestRecord('İlk Dövme', 'Veysel’in örsünde çalıştın. Çekiç artık daha dengeli, ellerin daha kanlı.');
    } else if (this.state.act === 1 && !this.state.flags.metVeysel) {
      this.ui.toast('ÖRS', 'Önce Veysel Kalfa ile konuş. Bu ocakta ustasız çekiç sallanmaz.', 'bad');
    } else {
      this.ui.toast('ÖRS', 'Demir soğuk. Bugün dövülecek başka şeyler var.');
    }
  }

  pourOil() {
    if (this.state.act !== 4) { this.ui.toast('KAZAN', 'Kazan boş, surlar sakin.'); return; }
    if (this.state.flags.oilPoured) { this.ui.toast('KAZAN', 'Kazan devrildi. Artık sadece duman var.'); return; }
    this.state.flags.oilPoured = true;
    this.audio.play('pour');
    for (const e of this.siegeEnemies) {
      if (e.dead) continue;
      if (Math.hypot(e.api.group.position.x - 117, e.api.group.position.z + 30) < 24) this.damageEnemy(e, 58, true);
    }
    this.shake = .7;
    this.ui.toast('KIZGIN YAĞ', 'Kazan devrildi. Kapı önü çığlık ve dumanla doldu.', 'good');
    this.addQuestRecord('Kızgın Yağ', 'Kuzey burcundaki kazanı kapı önündeki paralı askerlerin üzerine döktün.');
  }

  lightLantern() {
    if (this.state.act !== 4) { this.ui.toast('FENER', 'Fener yanıyor. Şehir uyanık.'); return; }
    if (this.siegeEnemies.some(e => !e.dead)) { this.ui.toast('FENER', 'Önce kapı önündeki paralı askerleri temizle.', 'bad'); return; }
    if (this.state.flags.lanternLit) return;
    this.state.flags.lanternLit = true;
    this.audio.play('fire'); this.audio.play('success');
    this.showCutscene(CUTSCENES.act4Lantern, () => this.beginAct5());
  }

  /* ---------------- shops ---------------- */

  buildPrices(shopId) {
    const d = SHOP_DATA[shopId]; if (!d) return { buy: {}, sell: {} };
    const rep = this.state.reputation.city + this.state.reputation.village;
    const discount = clamp(rep / 300, -.12, .12);
    const buy = {}, sell = {};
    for (const id of d.goods) buy[id] = Math.max(1, Math.round((ITEMS[id]?.value || 1) * d.buyMul * (1 - discount)));
    return { buy, sell };
  }

  openShop(shopId, npc) {
    const d = SHOP_DATA[shopId]; if (!d) return;
    this.mode = 'shop'; this.activeShop = { id: shopId, npc };
    document.exitPointerLock?.();
    this.ui.openShop(shopId, npc, this.buildPrices(shopId));
  }

  closeShop() {
    this.ui.closeShop(); this.activeShop = null;
    if (this.mode === 'shop') this.mode = 'playing';
  }

  refreshShop() {
    if (!this.activeShop) return;
    this.ui.openShop(this.activeShop.id, this.activeShop.npc, this.buildPrices(this.activeShop.id));
  }

  shopMood(shopId) {
    const rep = this.state.reputation.city + this.state.reputation.village;
    if (this.state.crimes.some(c => !c.expired && c.severityKey === 'severe')) return 'Gözleri üstünde. Fiyatlar yükseldi, kelimeler kısaldı.';
    if (rep > 24) return 'Seni tanıyor. Fiyat biraz yumuşak, bakışı hâlâ temkinli.';
    if (rep < -10) return 'Kesene bakıyor, sonra yüzüne. Güvenmiyor.';
    return 'Ne alacağını biliyor. Ne kadar ödeyeceğini de.';
  }

  buyItem(id, price) {
    const d = ITEMS[id]; if (!d) return;
    if (this.state.coins < price) { this.ui.toast('AKÇE', 'Kesen yetmiyor.', 'bad'); this.audio.play('fail'); return; }
    if (this.carryWeight() + d.weight > 30) { this.ui.toast('YÜK', 'Daha fazla taşıyamazsın.', 'bad'); return; }
    this.state.coins -= price;
    addItem(this.state.inventory, id, 1);
    this.audio.play('coin');
    this.ui.toast('SATIN ALINDI', d.name, 'good');
    this.refreshShop(); this.applyStateDerived();
  }

  sellItem(it, price) {
    const d = itemDef(it); if (!d) return;
    removeItem(this.state.inventory, it.uid, 1);
    this.state.coins += price;
    this.audio.play('coin');
    this.ui.toast('SATILDI', d.name + ' — ' + price + ' akçe', 'good');
    const qi = this.state.quick.findIndex(q => q && q.uid === it.uid);
    if (qi >= 0) this.state.quick[qi] = null;
    this.refreshShop(); this.applyStateDerived();
  }

  /* ---------------- dialogue ---------------- */

  openDialogueWith(npc) {
    if (!npc || npc.dead) return;
    const treeName = npc.def.dialogue || 'villager';
    const tree = DIALOGUES[treeName] || DIALOGUES.villager;
    const node = tree.start;
    this.dialogue = { npc, tree, node };
    this.mode = 'dialogue';
    this.pendingAfterDialogue = null;
    document.exitPointerLock?.();
    npc.talkCD = 10;
    this.discoverDossier(npc);
    if (npc.id === 'veysel' && !this.state.flags.metVeysel) {
      this.state.flags.metVeysel = true;
      this.setObjective('Köyün Kıyısı ve Çekiç Sesi', 'Veysel’in örsünde çalış. Çekiç, demirden önce nefes ister.', 'anvil', 18);
      this.addQuestRecord('Ustanın Sesi', 'Veysel Kalfa ile konuştun. Köyde borç, korku ve gece atlıları var.');
    }
    if (npc.id === 'muhtar' && this.state.flags.forged && !this.state.flags.metMuhtar) {
      this.pendingAfterDialogue = () => this.finishAct1();
    }
    if (npc.id === 'servet' && hasItem(this.state.inventory, 'vaultkey')) {
      this.ui.toast('ANAHTAR', 'Mahzen anahtarı zaten sende. Lonca kapısı seni bekliyor.');
    }
    this.ui.openDialogue(npc, node, tree);
    this.audio.play('ui');
  }

  dialogueChoice(npc, choice, node, tree) {
    if (!this.dialogue) return;
    if (choice.next && tree[choice.next]) {
      this.dialogue.node = tree[choice.next];
      this.ui.openDialogue(npc, this.dialogue.node, tree);
      return;
    }
    const action = choice.action;
    if (!action || action === 'close') { this.endDialogue(); return; }
    if (action === 'shop') { this.closeDialogue(); this.openShop(npc.def.shop, npc); return; }
    if (action === 'pickpocket') { this.startPickpocket(npc); return; }
    if (action === 'anvil') { this.closeDialogue(); this.performAnvil(); return; }
    if (action === 'wine') {
      if (this.state.coins < 2) { this.ui.toast('AKÇE', 'İki akçen bile yok. Marta gülümsüyor.', 'bad'); return; }
      this.state.coins -= 2; this.player.stamina = Math.min(100, this.player.stamina + 18); this.player.health = Math.min(100, this.player.health + 5);
      this.audio.play('drink'); this.ui.toast('ŞARAP', 'Ekşi ama sıcak. Nefesin açıldı.'); this.endDialogue(); return;
    }
    if (action === 'bribe') {
      if (this.state.coins < 10) { this.ui.toast('RÜŞVET', 'Muhafız kesene bakıp gülüyor. “Bu kadarı hakaret.”', 'bad'); return; }
      this.state.coins -= 10; this.state.stats.bribes++; this.state.reputation.watch += 6;
      this.audio.play('coin'); this.ui.toast('RÜŞVET', 'Muhafız akçeyi yuttu. Gözü hâlâ üstünde.', 'bad');
      this.addCrimeRecord('Rüşvet', 'minor', 'Bir muhafıza rüşvet verildi.', 'Demirhan Kapısı', 'Görgü tanığı: muhafız', true);
      this.endDialogue(); return;
    }
    if (action === 'buykey') {
      if (hasItem(this.state.inventory, 'vaultkey')) { this.ui.toast('ANAHTAR', 'Anahtar zaten sende.'); this.endDialogue(); return; }
      if (this.state.coins < 40) { this.ui.toast('AKÇE', 'Servet başını sallıyor: “Kırk akçe. Pazarlık yok.”', 'bad'); return; }
      this.state.coins -= 40; addItem(this.state.inventory, 'vaultkey', 1);
      this.audio.play('coin'); this.ui.toast('ANAHTAR', 'Servet anahtarı masaya bıraktı. Gözleri kapıda.', 'good');
      this.onKeyObtained(); this.endDialogue(); return;
    }
    if (action === 'bossfight') { this.closeDialogue(); this.startBossFight(); return; }
    this.endDialogue();
  }

  endDialogue() {
    const pending = this.pendingAfterDialogue;
    this.pendingAfterDialogue = null;
    this.closeDialogue();
    if (pending) setTimeout(() => pending(), 120);
  }

  closeDialogue() {
    this.ui.closeDialogue(); this.dialogue = null;
    if (this.mode === 'dialogue') this.mode = 'playing';
  }

  discoverDossier(npc) {
    if (this.state.dossiers.some(d => d.name === npc.name)) return;
    const text = npc.def.lines?.[0] || 'Sessiz, temkinli, kendi işinde.';
    this.state.dossiers.push({ name: npc.name, role: npc.role, status: npc.dead ? 'Ölü' : 'Yaşıyor', text });
    this.ui.toast('KİŞİ KAYDI', npc.name + ' deftere eklendi.', 'good');
  }

  startPickpocket(npc) {
    this.closeDialogue();
    const zone = { center: rr(.38, .68), width: rr(.15, .22), speed: .009 + Math.random() * .006 };
    this.mode = 'pickpocket';
    document.exitPointerLock?.();
    this.ui.showPickpocket(npc, zone, pos => this.resolvePickpocket(npc, zone, pos));
  }

  resolvePickpocket(npc, zone, pos) {
    const success = Math.abs(pos - zone.center) <= zone.width / 2;
    if (success) {
      this.state.stats.pickpockets++;
      if (npc.id === 'servet' && !hasItem(this.state.inventory, 'vaultkey')) {
        addItem(this.state.inventory, 'vaultkey', 1);
        this.ui.pickResult('Anahtar avucunda. Servet hâlâ defterine bakıyor.', true);
        this.onKeyObtained();
      } else {
        const amount = Math.floor(rr(4, 13));
        this.state.coins += amount;
        this.ui.pickResult(`${amount} akçe aldın. Kimse görmedi... belki.`, true);
        this.audio.play('coin');
      }
      this.audio.play('success', { volume: .45 });
      this.state.reputation.shadow += 2;
      const witnesses = this.npcs.filter(n => !n.dead && n !== npc && Math.hypot(n.api.group.position.x - this.player.pos.x, n.api.group.position.z - this.player.pos.z) < 18);
      if (witnesses.length) this.addCrimeRecord('Yankesicilik', 'moderate', 'Bir keseye el uzatıldı.', 'Demirhan', witnesses.map(w => w.name).join(', '), true);
      this.addQuestRecord('Yankesicilik', `${npc.name} fark etmeden kesesine el attın. Ellerin hâlâ soğuk.`);
    } else {
      this.ui.pickResult('Elini çektin ama Servet başını kaldırdı. “Hırsız!”', false);
      this.audio.play('alert');
      this.addCrimeRecord('Başarısız yankesicilik', 'severe', 'Yankesicilik girişimi fark edildi.', 'Demirhan', npc.name, true);
      this.state.reputation.watch -= 8;
      npc.bubble = pick(PROFANITY.hurt); npc.bubbleT = 3;
      this.player.invuln = 0;
    }
    this.applyStateDerived();
    setTimeout(() => { if (this.mode === 'pickpocket') { this.ui.closePick(); this.mode = 'playing'; this.lockPointer(); } }, 1200);
  }

  cancelPick() {
    this.ui.closePick(); this.mode = 'playing';
  }

  /* ---------------- objectives, records, crime ---------------- */

  markerPositions() {
    return {
      veysel: [-12, -5], anvil: [-18.2, -2.4], muhtar: [-21, 16], alley: [21, 14],
      citygate: [112, -30], courier: [150, -28], guilddoor: [170, -25.6], ledgerchest: [170, -31],
      keepdoor: [192, -18.2], oilcauldron: [117.4, -40], lantern: [117.6, -60],
      vaulttable: [322, 0], vaultexit: [330, 7], kaya: [320, -5]
    };
  }

  setObjective(title, text, markerId = null, progress = 0) {
    this.state.questTitle = title;
    this.state.objective = text;
    this.state.objectiveProgress = clamp(progress, 0, 100);
    if (markerId) {
      const m = this.markerPositions()[markerId];
      if (m) {
        this.questMarker = { x: m[0], z: m[1], id: markerId };
        const y = this.groundY(m[0], m[1]) + 2.2;
        this.beacon.g.position.set(m[0], y, m[1]);
        this.beacon.baseY = y;
        this.beacon.g.visible = true;
      }
    } else { this.questMarker = null; this.beacon.g.visible = false; }
    this.hudTimer = 0;
  }

  addQuestRecord(title, text) {
    this.state.records.quests.unshift({ title, text, time: `GÜN ${this.state.day} • ${phaseOf(this.state.time)}` });
    this.state.records.quests = this.state.records.quests.slice(0, 30);
  }

  addWorldRecord(title, text) {
    this.state.records.world.unshift({ title, text, time: `GÜN ${this.state.day} • ${phaseOf(this.state.time)}` });
    this.state.records.world = this.state.records.world.slice(0, 20);
  }

  addCrimeRecord(title, severityKey, note, place, witnessText, force = false) {
    const witnesses = force ? witnessText : this.witnessesFor();
    if (!witnesses) {
      this.ui.toast('SUÇ', 'Kimse görmedi. Şimdilik.', 'good');
      return false;
    }
    const severity = severityKey === 'severe' ? 'AĞIR' : severityKey === 'moderate' ? 'ORTA' : 'HAFİF';
    const crime = {
      id: 'c' + Date.now() + Math.random().toString(36).slice(2, 5), title, note, place,
      severity, severityKey, witnesses: witnessText || witnesses, status: 'Taze', decay: 0,
      duration: severityKey === 'severe' ? 300 : severityKey === 'moderate' ? 170 : 95,
      expired: false, time: `GÜN ${this.state.day} • ${phaseOf(this.state.time)}`
    };
    this.state.crimes.push(crime);
    if (severityKey === 'severe') this.state.reputation.watch -= 16;
    else if (severityKey === 'moderate') this.state.reputation.watch -= 8;
    else this.state.reputation.watch -= 3;
    this.state.reputation.city -= severityKey === 'severe' ? 6 : 2;
    this.ui.toast('SUÇ KAYDI', title + ' — ' + severity, 'bad');
    this.audio.play('alert', { volume: .35 });
    this.applyStateDerived();
    return true;
  }

  commitCrime(title, severityKey, note, pos, opts = {}) {
    const now = performance.now();
    if (now - this.lastCrime < 900) return false;
    this.lastCrime = now;
    const witnesses = this.witnessesFor(pos, opts.exclude);
    if (!witnesses.length && !opts.force) {
      this.ui.toast('SUÇ', 'Kimse görmedi. Ama taşların da gözü var.', 'good');
      return false;
    }
    return this.addCrimeRecord(title, severityKey, note, this.cityName(pos), witnesses.join(', '), true);
  }

  witnessesFor(pos = null, exclude = null) {
    const p = pos || this.player.pos;
    const night = this.state.time > 21 || this.state.time < 6;
    const stealth = this.player.sneak ? .55 : 1;
    let radius = 22 * stealth * (night ? .7 : 1);
    const out = [];
    for (const n of this.npcs) {
      if (n.dead || n === exclude) continue;
      const d = Math.hypot(n.api.group.position.x - p.x, n.api.group.position.z - p.z);
      if (d < radius) out.push(n.guard ? n.name + ' (muhafız)' : n.name);
    }
    return out;
  }

  cityName(pos) {
    return pos && pos.x > 114 ? 'Demirhan' : 'Karaağaç Köyü';
  }

  activeCrimeCount() {
    return this.state.crimes.filter(c => !c.expired).length;
  }

  updateCrime(dt) {
    let changed = false;
    for (const c of this.state.crimes) {
      if (c.expired) continue;
      c.decay += dt * (100 / c.duration);
      if (c.decay > 45 && c.status === 'Taze') { c.status = 'Soğuyor'; changed = true; }
      if (c.decay >= 100) {
        c.expired = true; c.decay = 100; c.status = 'Unutuldu';
        changed = true;
        if (this.mode === 'playing') this.ui.toast('UNUTULDU', c.title + ' kaydı soğudu.', 'good');
      }
    }
    for (const k of Object.keys(this.state.reputation)) {
      if (this.state.reputation[k] < 0) this.state.reputation[k] = Math.min(0, this.state.reputation[k] + dt * .055);
      else if (this.state.reputation[k] > 8) this.state.reputation[k] = Math.max(8, this.state.reputation[k] - dt * .015);
    }
    if (changed) this.applyStateDerived();
    this.standingTimer = (this.standingTimer || 0) - dt;
    if (this.standingTimer <= 0) { this.standingTimer = 1.2; this.applyStateDerived(); }
  }

  applyStateDerived() {
    const r = this.state.reputation;
    const avg = (r.village + r.city + r.watch + r.shadow) / 4;
    const severe = this.state.crimes.some(c => !c.expired && c.severityKey === 'severe');
    if (r.watch < -38 || (severe && r.watch < -8)) this.state.standing = 'Aranıyor';
    else if (avg > 26) this.state.standing = 'Saygın';
    else if (avg < -6 || this.activeCrimeCount() > 0) this.state.standing = 'Şüpheli';
    else if (avg > 7) this.state.standing = 'Tanınan';
    else this.state.standing = 'Yabancı';
    this.state.player.weight = this.carryWeight();
    if (this.state.player.health !== this.player.health) this.state.player.health = this.player.health;
    this.hudTimer = 0;
  }

  /* ---------------- acts ---------------- */

  finishAct1() {
    if (this.state.flags.metMuhtar) return;
    this.state.flags.metMuhtar = true;
    this.addQuestRecord('Muhtarın Korkusu', 'Muhtar Salih, Kaya’nın adamlarıyla gece meyhanede buluşacağını itiraf etti.');
    this.showCutscene(CUTSCENES.act1End, () => {
      this.showCutscene(CUTSCENES.act2Start, () => this.beginAct2());
    });
  }

  beginAct2() {
    this.state.act = 2;
    this.state.flags.act2Started = true;
    this.state.time = 21.4; this.state.phase = 'ALACAKARANLIK';
    this.setWeather('rain');
    this.setObjective('Gece Yarısı Konuşması', 'Meyhanenin arka sokağına git ve gölgede bekle.', 'alley', 12);
    this.audio.setScene('stealth');
    this.ui.toast('BÖLÜM II', 'Gece Yarısı Konuşması', 'good');
    this.saveGame(false);
  }

  eavesdrop() {
    if (this.state.act !== 2 || this.state.flags.eavesdropped) return;
    this.state.flags.eavesdropped = true;
    this.setObjective('Gece Yarısı Konuşması', 'Kaya’nın konuşmasını dinle.', 'alley', 22);
    this.showCutscene(CUTSCENES.act2Eavesdrop, () => {
      this.spawnThugs();
      this.setObjective('Karanlıkta Kan', 'Haydutları alt et. Kayanın mührünü taşıyan keseyi al.', null, 32);
      this.audio.setScene('stealth');
    });
  }

  completeAct2() {
    if (this.state.flags.act2Complete) return;
    this.state.flags.act2Complete = true;
    this.setObjective('Karanlıkta Kan', 'Kese elinde. Köyden ayrıl ve Demirhan’a git.', 'citygate', 50);
    this.addQuestRecord('Mühürlü Kese', 'Kaya’nın kesesini aldın. Artık köyde kalmak intihar.');
    this.showCutscene(CUTSCENES.act2End, () => this.beginAct3());
  }

  beginAct3() {
    this.state.act = 3;
    this.state.flags.act3Started = true;
    this.state.time = 7.2; this.setWeather('overcast');
    this.setObjective('Demirhan’a Yolculuk', 'Demirhan Kapısı’ndan şehre gir. Kâtip Servet’i bul.', 'citygate', 52);
    this.audio.setScene('village');
    this.ui.toast('BÖLÜM III', 'Demirhan’ın Kalbi', 'good');
    this.saveGame(false);
  }

  onKeyObtained() {
    this.state.flags.hasVaultKey = true;
    if (this.state.act === 3) {
      this.setObjective('Loncanın Mahzeni', 'Lonca Salonu’nun mahzen kapısını aç.', 'guilddoor', 72);
      this.ui.toast('ANAHTAR', 'Mahzen anahtarı elinde. Lonca kapısı artık açılabilir.', 'good');
      this.addQuestRecord('Mahzen Anahtarı', 'Servet’in anahtarını aldın. Dişleri kan lekeli, ağırlığı bir borç kadar.');
      this.discover('guild');
    }
  }

  beginAct4() {
    if (this.state.act >= 4) return;
    this.state.act = 4;
    this.state.flags.act4Started = true;
    this.state.time = 22.4; this.setWeather('storm');
    this.setObjective('Kuşatma Gecesi', 'Surları savun. Kapı önündeki paralı askerleri püskürt.', 'citygate', 78);
    this.spawnSiege();
    this.audio.setScene('siege');
    this.ui.toast('BÖLÜM IV', 'Kuşatma Gecesi', 'bad');
    this.addQuestRecord('Fener İşareti', 'Lonca mahzeninde Kaya’nın planını buldun. Fener iki kez sönecek, kapı içerden açılacak.');
    this.showCutscene(CUTSCENES.act4Start, () => { this.mode = 'playing'; });
    this.saveGame(false);
  }

  beginAct5() {
    this.state.act = 5;
    this.state.flags.act5Started = true;
    this.state.time = .6; this.setWeather('fog');
    this.setObjective('Mahzen', 'İç Kale kapısından mahzene in ve Kaya’yı durdur.', 'keepdoor', 90);
    this.audio.setScene('vault');
    this.ui.toast('BÖLÜM V', 'Şafak', 'good');
    this.addQuestRecord('Şafağa Doğru', 'Fener yandı, kuşatma kırıldı. Kaya mahzende ve borç defteri hâlâ açık.');
    this.saveGame(false);
  }

  enterVault() {
    if (this.state.act < 5) { this.ui.toast('İÇ KALE', 'Kapı mühürlü. Önce şehri ve loncayı çöz.', 'bad'); return; }
    if (this.mode === 'travel') return;
    this.mode = 'travel';
    this.ui.fade(true);
    setTimeout(() => {
      this.player.pos.set(320, 0, 8);
      this.player.yaw = Math.PI;
      this.player.pitch = -.02;
      this.discover('vault');
      this.state.flags.enteredVault = true;
      this.ui.fade(false);
      this.audio.setScene('vault');
      this.setObjective('Mahzen', 'Kaya ile yüzleş. Borç defteri burada kapanacak.', 'kaya', 94);
      if (!this.state.flags.vaultCutscene) {
        this.state.flags.vaultCutscene = true;
        this.showCutscene(CUTSCENES.act5Start, () => { this.mode = 'playing'; });
      } else this.mode = 'playing';
    }, 650);
  }

  startBossFight() {
    if (this.bossEnemy && !this.bossEnemy.dead) return;
    const kaya = this.npcById.get('kaya');
    if (kaya) { kaya.dead = true; kaya.api.group.visible = false; }
    this.bossEnemy = this.spawnEnemy('Kaya', [320, -5], {
      hp: 250, damage: 19, weapon: 'sword', armor: true, shield: true, helmet: false,
      boss: true, aggro: true, lootTable: 'noble', gold: 120, role: 'Tüccar ve Tefeci', speed: 2.45, bulk: 1.06
    });
    this.setObjective('Mahzen', 'Kaya’yı öldür. Şafak, dumanın arasından sızacak.', 'kaya', 96);
    this.audio.setScene('siege');
    this.ui.toast('KAYA', 'Kaya kılıcını çekti: “Köy çırağı, borcunu öde!”', 'bad');
  }

  damageNPC(npc, dmg) {
    if (!npc || npc.dead) return;
    if (npc.id === 'kaya') { this.startBossFight(); if (this.bossEnemy) this.damageEnemy(this.bossEnemy, dmg, true); return; }
    npc.hp -= dmg;
    npc.api.hurt();
    npc.bubble = pick(PROFANITY.hurt); npc.bubbleT = 2.2;
    npc.fleeT = 8;
    this.spawnBlood(npc.api.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 8);
    this.audio.play('flesh');
    this.commitCrime('Saldırı', 'severe', `${npc.name} yaralandı.`, npc.api.group.position, { exclude: npc });
    if (npc.hp <= 0) {
      npc.dead = true; npc.api.die(); this.state.stats.kills++;
      this.addContainer({ title: npc.name + ' — Ceset', loot: [makeItem('bread'), makeItem('bandage')], gold: Math.floor(rr(1, 8)), x: npc.api.group.position.x, z: npc.api.group.position.z, corpse: true });
      this.state.dossiers.forEach(d => { if (d.name === npc.name) d.status = 'Ölü'; });
      this.addCrimeRecord('Cinayet', 'severe', `${npc.name} öldürüldü.`, this.cityName(npc.api.group.position), 'Görgü tanıkları', true);
      this.ui.toast('ÖLÜM', npc.name + ' öldü. Bu iz silinmez.', 'bad');
    }
  }

  onBossDown() {
    if (this.state.flags.bossDown) return;
    this.state.flags.bossDown = true;
    if (!hasItem(this.state.inventory, 'seal')) addItem(this.state.inventory, 'seal', 1);
    this.setObjective('Mahzen', 'Kaya düştü. Defter kapandı.', null, 100);
    this.addQuestRecord('Kaya’nın Mührü', ITEM_LORE.seal);
    this.showCutscene(CUTSCENES.act5End, () => this.finishGame());
  }

  finishGame() {
    if (this.mode === 'ending') return;
    this.mode = 'ending';
    this.audio.setScene('aftermath');
    document.exitPointerLock?.();
    this.ui.hideCutscene();
    this.ui.hud(false);
    const stats = [
      ['GÜN', this.state.day], ['AKÇE', this.state.coins], ['ÖLDÜRME', this.state.stats.kills],
      ['İTİBAR', this.state.standing], ['ÇALINTI', this.state.stats.steals + this.state.stats.pickpockets], ['YARALANMA', this.state.stats.deaths]
    ];
    this.ui.showEnding('Surların üstünde ilk ışık belirir. Duman dağılır, çekiç sesi yeniden duyulur. Bilal artık köyün çırağı değildir. Kaya’nın defteri kapandı; yeni sayfa onun eliyle açılacak.', stats);
    this.saveGame(false);
  }

  /* ---------------- cutscenes ---------------- */

  showCutscene(lines, cb) {
    if (!lines || !lines.length) { cb?.(); return; }
    this.cutscene = { lines, index: 0, cb };
    this.mode = 'cutscene';
    this.cineAngle = 0;
    const focus = this.state.act === 1 ? new THREE.Vector3(-8, 2, -2) : this.state.act >= 5 ? new THREE.Vector3(320, 1.5, -2) : new THREE.Vector3(this.player.pos.x, 1.6, this.player.pos.z);
    this.cineFocus = focus;
    document.exitPointerLock?.();
    this.ui.hud(false);
    this.ui.prompt(null);
    this.ui.showCutscene(lines[0], 0, lines.length);
    this.audio.play('ui', { volume: .3 });
  }

  cineNext() {
    if (!this.cutscene) return;
    this.cutscene.index++;
    if (this.cutscene.index >= this.cutscene.lines.length) { this.finishCutscene(); return; }
    this.ui.showCutscene(this.cutscene.lines[this.cutscene.index], this.cutscene.index, this.cutscene.lines.length);
    this.audio.play('ui', { volume: .25 });
  }

  cineSkip() {
    if (!this.cutscene) return;
    this.finishCutscene();
  }

  finishCutscene() {
    const cb = this.cutscene?.cb;
    this.cutscene = null;
    this.ui.hideCutscene();
    if (this.mode === 'cutscene') this.mode = 'playing';
    cb?.();
    this.ui.hud(this.mode === 'playing');
    if (this.mode === 'playing') setTimeout(() => this.lockPointer(), 80);
  }

  updateCutsceneCamera(dt) {
    this.cineAngle += dt * .13;
    const f = this.cineFocus || this.player.pos;
    const r = 8.5;
    this.camera.position.set(f.x + Math.sin(this.cineAngle) * r, f.y + 3.4, f.z + Math.cos(this.cineAngle) * r);
    this.camera.lookAt(f.x, f.y + 1.1, f.z);
    this.camera.fov = 58; this.camera.updateProjectionMatrix();
  }

  /* ---------------- session, save and menu flow ---------------- */

  closeAllScreens() {
    if (!this.ui) return;
    this.ui.closePause();
    this.ui.closeDialogue();
    this.ui.closeShop();
    this.ui.closeLoot();
    this.ui.closePick();
    this.ui.hideCutscene();
    this.ui.hideDeath();
    this.ui.hideEnding();
    this.ui.hideHelp();
    this.ui.fade(false);
    this.ui.blood(false);
    this.ui.toggle('#observe-panel', false);
    this.ui.prompt(null);
  }

  resetActors() {
    for (const n of this.npcs) this.world.root.remove(n.api.group);
    for (const e of this.enemies) this.world.root.remove(e.api.group);
    for (const a of this.animals) this.world.root.remove(a.api.group);
    for (const pr of this.projectiles) this.world.root.remove(pr.mesh);
    for (const b of this.bloodBursts) this.world.root.remove(b.pts);
    this.npcs = []; this.npcById.clear(); this.animals = []; this.enemies = [];
    this.act2Enemies = []; this.siegeEnemies = []; this.projectiles = []; this.bloodBursts = [];
    this.containers = []; this.activeLoot = null; this.bossEnemy = null;
    this.currentInteraction = null; this.currentTarget = null;
    this.mounted = false; this.mountedHorse = null;
    if (this.siegeProps) this.siegeProps.g.visible = false;
    if (this.beacon) this.beacon.g.visible = false;
    if (this.ui) { this.ui.bubbleEls.clear(); const b = $('#bubbles'); if (b) b.innerHTML = ''; }
    this.spawnNPCs();
    this.spawnAnimals();
  }

  startNew() {
    try { this.audio.init(); } catch { }
    this.closeAllScreens();
    this.resetActors();
    this.state = makeInitialState();
    this.state.torchOn = false;
    this.player = {
      pos: new THREE.Vector3(2, 0, 8), yaw: .58, pitch: -.04,
      health: 100, stamina: 100, bleed: 0, wounds: { leg: false, arm: false }, weight: 0,
      blocking: false, sneak: false, invuln: 0, attackCD: 0, lastDamage: -99, bob: 0, step: 0,
      lastBlock: -99, aiming: false, sprint: false
    };
    this.dodgeVel = null; this.attackAnim = 0; this.shake = 0;
    this.observing = false; this.mounted = false; this.mountedHorse = null;
    this.quickIndex = 0; this.keys = {}; this.joy = { x: 0, y: 0 };
    this.autosaveTimer = 0; this.chatterTimer = 4; this.questTriggerTimer = 0;
    this.questMarker = null;
    this.rebuildViewmodel();
    this.ui.title(false); this.ui.hud(true);
    this.ui.prompt(null); this.ui.blood(false); this.ui.toggle('#observe-panel', false);
    this.setWeather('fog', true);
    this.setObjective(this.state.questTitle, this.state.objective, 'veysel', 0);
    this.applyStateDerived();
    this.audio.setScene('village');
    this.audio.play('ui', { volume: .4 });
    this.ui.toast('BÖLÜM I', 'Köyün Kıyısı ve Çekiç Sesi', 'good');
    this.updateContinueButton();
    this.clock.getDelta();
    this.showCutscene(INTRO, () => { this.mode = 'playing'; this.lockPointer(); });
  }

  saveGame(showToast = false) {
    try {
      const savedState = {
        ...this.state,
        quick: (this.state.quick || []).map(it => it?.uid || null)
      };
      const data = {
        v: 3, savedAt: Date.now(),
        state: JSON.parse(JSON.stringify(savedState)),
        player: {
          pos: [this.player.pos.x, this.player.pos.y, this.player.pos.z],
          yaw: this.player.yaw, pitch: this.player.pitch,
          health: this.player.health, stamina: this.player.stamina,
          bleed: this.player.bleed, wounds: { ...this.player.wounds }
        },
        discovered: this.world.fastTravel.filter(f => f.discovered).map(f => f.id),
        questMarker: this.questMarker,
        containers: this.containers.map(c => ({ ...c, loot: c.loot.map(it => ({ ...it })) }))
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      this.updateContinueButton();
      if (showToast) this.ui.toast('KAYIT', 'Bilal’in defteri kapandı. Yolculuk kaydedildi.', 'good');
      return true;
    } catch (err) {
      console.warn('save failed', err);
      if (showToast) this.ui.toast('KAYIT', 'Kayıt yazılamadı. Tarayıcı depolaması dolu olabilir.', 'bad');
      return false;
    }
  }

  loadGame() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { data = null; }
    if (!data || !data.state) { this.ui.toast('KAYIT', 'Kayıtlı bir yolculuk yok.', 'bad'); return; }
    try {
      this.audio.init();
      this.closeAllScreens();
      this.resetActors();
      this.state = data.state;
      this.state.flags = this.state.flags || {};
      this.state.records = this.state.records || { quests: [], world: [] };
      this.state.records.quests = this.state.records.quests || [];
      this.state.records.world = this.state.records.world || [];
      this.state.inventory = Array.isArray(this.state.inventory) ? this.state.inventory : [];
      this.state.equipment = this.state.equipment || { weapon: null, secondary: null, armor: null, hands: null, horse: null };
      this.state.reputation = this.state.reputation || { village: 0, city: 0, watch: 0, shadow: 0 };
      this.state.stats = this.state.stats || { kills: 0, steals: 0, pickpockets: 0, loots: 0, bribes: 0, deaths: 0, arrows: 0 };
      this.state.quick = (data.state.quick || []).map(uid =>
        this.state.inventory.find(it => it.uid === uid) ||
        Object.values(this.state.equipment).find(it => it && it.uid === uid) || null
      );
      const pl = data.player || {};
      this.player = {
        pos: new THREE.Vector3(...(pl.pos || [2, 0, 8])), yaw: pl.yaw ?? .58, pitch: pl.pitch ?? -.04,
        health: pl.health ?? 100, stamina: pl.stamina ?? 100, bleed: pl.bleed ?? 0,
        wounds: pl.wounds || { leg: false, arm: false }, weight: 0,
        blocking: false, sneak: false, invuln: 0, attackCD: 0, lastDamage: -99, bob: 0, step: 0,
        lastBlock: -99, aiming: false, sprint: false
      };
      this.containers = (data.containers || []).map(c => ({ ...c, loot: (c.loot || []).map(it => ({ ...it })) }));
      const discovered = data.discovered || [];
      for (const f of this.world.fastTravel) f.discovered = discovered.includes(f.id);
      this.questMarker = data.questMarker || null;
      if (this.questMarker) {
        const y = this.groundY(this.questMarker.x, this.questMarker.z) + 2.2;
        this.beacon.g.position.set(this.questMarker.x, y, this.questMarker.z);
        this.beacon.baseY = y; this.beacon.g.visible = true;
      }
      this.dodgeVel = null; this.attackAnim = 0; this.shake = 0;
      this.observing = false; this.mounted = false; this.mountedHorse = null;
      this.quickIndex = 0; this.keys = {}; this.joy = { x: 0, y: 0 };
      this.autosaveTimer = 0; this.chatterTimer = 4; this.questTriggerTimer = 0;
      this.rebuildViewmodel();
      this.ui.title(false); this.ui.hud(true);
      this.setWeather(this.state.weather || 'fog', true);
      this.applyStateDerived();
      this.mode = 'playing';
      this.audio.setScene(this.player.pos.x > 114 ? 'city' : 'village');
      if (this.state.act === 2 && this.state.flags.eavesdropped && !this.state.flags.act2Complete) this.spawnThugs();
      if (this.state.act === 4 && !this.state.flags.lanternLit) this.spawnSiege();
      if (this.state.act === 5 && this.state.flags.enteredVault && !this.state.flags.bossDown) {
        this.startBossFight();
        this.mode = 'playing';
      }
      if (this.state.act === 5 && this.state.flags.bossDown) { this.finishGame(); return; }
      this.updateContinueButton();
      this.ui.toast('KAYIT', 'Yolculuk geri yüklendi. Demir hâlâ sıcak.', 'good');
      this.clock.getDelta();
      if (!this.coarse) this.lockPointer();
    } catch (err) {
      console.error(err);
      this.ui.toast('KAYIT', 'Kayıt okunamadı. Yeni bir yolculuk başlat.', 'bad');
    }
  }

  toTitle() {
    if (this.mode === 'playing' || this.mode === 'paused' || this.mode === 'dead') this.saveGame(false);
    this.closeAllScreens();
    this.mode = 'title';
    this.observing = false; this.mounted = false; this.mountedHorse = null;
    this.keys = {}; this.joy = { x: 0, y: 0 };
    this.player.blocking = false;
    document.exitPointerLock?.();
    this.ui.title(true); this.ui.hud(false);
    this.ui.toggle('#observe-panel', false);
    this.audio.setScene('title');
    this.setTitleCamera();
    this.updateContinueButton();
  }

  pause() {
    if (this.mode !== 'playing') return;
    this.mode = 'paused';
    this.keys = {}; this.joy = { x: 0, y: 0 };
    this.player.blocking = false;
    this.setBlocking(false);
    document.exitPointerLock?.();
    this.ui.prompt(null);
    this.ui.openPause(this.ui.activeTab || 'map');
    this.audio.play('ui', { volume: .3 });
  }

  resume() {
    if (this.mode !== 'paused') return;
    this.ui.closePause();
    this.mode = 'playing';
    this.clock.getDelta();
    if (!this.coarse) this.lockPointer();
    this.audio.play('ui', { volume: .25 });
  }

  openMenu(tab = 'map') {
    if (this.mode === 'playing') this.pause();
    if (this.mode === 'paused') this.ui.openTab(tab);
  }

  respawn() {
    this.ui.hideDeath();
    if (localStorage.getItem(SAVE_KEY)) { this.loadGame(); return; }
    this.mode = 'playing';
    this.player.health = 65; this.player.stamina = 100; this.player.bleed = 0;
    this.player.wounds = { leg: false, arm: false };
    this.player.pos.set(2, this.groundY(2, 8), 8);
    this.player.yaw = .58; this.player.pitch = -.04;
    this.ui.hud(true); this.ui.blood(false);
    this.applyStateDerived();
    this.ui.toast('DÖNÜŞ', 'Karanlık seni bıraktı. Yaralar hâlâ sızlıyor.', 'good');
    if (!this.coarse) this.lockPointer();
  }

  restart() {
    this.ui.hideEnding();
    this.startNew();
  }

  advanceTime(hours) {
    this.state.time += hours;
    while (this.state.time >= 24) {
      this.state.time -= 24;
      this.state.day++;
      if (this.ui) this.ui.toast('YENİ GÜN', 'Gün ' + this.state.day + ' başlıyor.', 'good');
    }
    this.state.phase = phaseOf(this.state.time);
  }

  fastTravel(id) {
    if (this.mode !== 'paused' && this.mode !== 'playing') return;
    const ft = this.world.fastTravel.find(f => f.id === id);
    if (!ft) return;
    if (!ft.discovered) { this.ui.toast('HARİTA', 'Bu nokta henüz keşfedilmedi.', 'bad'); return; }
    this.ui.closePause();
    this.mode = 'travel';
    this.ui.fade(true);
    this.audio.play('door', { volume: .5 });
    const distance = Math.hypot(ft.x - this.player.pos.x, ft.z - this.player.pos.z);
    this.advanceTime(1.2 + distance / 130);
    const yawMap = { village: .58, forge: .7, tavern: -.5, muhtar: -.8, citygate: -Math.PI / 2, market: -Math.PI / 2, guild: -Math.PI / 2, keep: -Math.PI / 2, vault: 0 };
    setTimeout(() => {
      this.mounted = false; this.mountedHorse = null; this.state.mounted = false;
      this.player.pos.set(ft.x, this.groundY(ft.x, ft.z), ft.z);
      this.player.yaw = yawMap[ft.id] ?? .58;
      this.player.pitch = -.04;
      this.player.blocking = false;
      this.rebuildViewmodel();
      this.ui.fade(false);
      this.mode = 'playing';
      this.hudTimer = 0;
      this.updateHud(1);
      this.audio.setScene(ft.x > 114 ? 'city' : 'village');
      this.ui.toast('SEYAHAT', ft.name + ' — yol boyunca gözünü açık tuttun.', 'good');
      if (!this.coarse) this.lockPointer();
      this.saveGame(false);
    }, 650);
  }

  discover(id) {
    const ft = this.world.fastTravel.find(f => f.id === id);
    if (!ft || ft.discovered) return;
    ft.discovered = true;
    this.ui.toast('KEŞİF', ft.name + ' haritaya eklendi.', 'good');
    this.addWorldRecord(ft.name, 'Bu nokta artık haritada. Hızlı seyahat için duraklatma menüsünü aç.');
  }

  /* ---------------- mounts and ambient animals ---------------- */

  mount(animal) {
    if (this.mounted || !animal || animal.kind !== 'horse' || this.mode !== 'playing') return;
    this.mounted = true;
    this.mountedHorse = animal;
    this.state.mounted = true;
    this.state.horseName = animal.name;
    const pos = animal.api.group.position;
    this.player.pos.set(pos.x, this.groundY(pos.x, pos.z), pos.z);
    animal.api.group.rotation.y = this.player.yaw;
    this.audio.play('horse', { volume: .65 });
    this.ui.toast('AT', animal.name + ' üstündesin. Shift ile dörtnala sür.', 'good');
    this.rebuildViewmodel();
  }

  dismount() {
    if (!this.mounted) return;
    const horse = this.mountedHorse;
    const p = this.player.pos;
    this.mounted = false; this.mountedHorse = null; this.state.mounted = false;
    if (horse) {
      const hx = p.x + Math.cos(this.player.yaw) * 1.35;
      const hz = p.z - Math.sin(this.player.yaw) * 1.35;
      horse.api.group.position.set(hx, this.groundY(hx, hz), hz);
    }
    this.audio.play('horse', { volume: .35 });
    this.ui.toast('AT', 'Attan indin.', '');
    this.rebuildViewmodel();
  }

  updateAnimals(dt) {
    for (const a of this.animals) {
      if (this.mounted && a === this.mountedHorse) continue;
      a.timer -= dt;
      if (a.timer <= 0) {
        a.timer = rr(3.5, 10);
        a.target.set(a.home.x + rr(-3.5, 3.5), a.home.y + rr(-3.5, 3.5));
      }
      const pos = a.api.group.position;
      const dx = a.target.x - pos.x, dz = a.target.y - pos.z;
      const dist = Math.hypot(dx, dz);
      let speed = 0;
      if (dist > .45 && a.kind !== 'horse') {
        speed = a.kind === 'dog' ? 1.15 : a.kind === 'cat' ? .8 : .45;
        const step = Math.min(dist, speed * dt);
        const nx = pos.x + dx / dist * step, nz = pos.z + dz / dist * step;
        if (!this.collides(nx, nz, this.groundY(pos.x, pos.z))) { pos.x = nx; pos.z = nz; }
        a.api.group.rotation.y = angleLerp(a.api.group.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 3));
      }
      pos.y = this.groundY(pos.x, pos.z);
      a.api.update(dt, speed);
    }
  }

  /* ---------------- combat / HUD helpers ---------------- */

  updateTargetHud() {
    if (!this.ui) return;
    if (this.mode !== 'playing') { this.ui.hide('#target-hud'); return; }
    const p = this.player;
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    let best = null, bestD = 24;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const pos = e.api.group.position;
      const to = new THREE.Vector3(pos.x - p.pos.x, 0, pos.z - p.pos.z);
      const dist = to.length();
      if (dist > bestD || dist < .2) continue;
      to.normalize();
      if (forward.dot(to) < .55) continue;
      best = e; bestD = dist;
    }
    if (!best) { this.ui.hide('#target-hud'); this.currentTarget = null; return; }
    this.currentTarget = best;
    this.ui.show('#target-hud');
    $('#target-name').textContent = best.name;
    $('#target-role').textContent = best.boss ? 'BAŞ DÜŞMAN' : (best.role || 'DÜŞMAN').toUpperCase();
    $('#target-fill').style.width = clamp(best.hp / best.maxHp * 100, 0, 100) + '%';
  }

  updateQuestTriggers(dt) {
    this.questTriggerTimer = (this.questTriggerTimer || 0) - dt;
    if (this.questTriggerTimer > 0) return;
    this.questTriggerTimer = .6;
    const st = this.state, p = this.player;
    if (st.act === 3 && !st.flags.enteredCity && p.pos.x > 119 && p.pos.z > -74 && p.pos.z < 14) this.enterCity();
    if (st.act === 4 && this.siegeEnemies.length && this.siegeEnemies.every(e => e.dead) && !st.flags.lanternLit && !st.flags.lanternObjective) {
      st.flags.lanternObjective = true;
      this.setObjective('Kuşatma Gecesi', 'Kapı önü temiz. Kuzey burcundaki feneri yak; işaret bu gece sönecek.', 'lantern', 86);
      this.ui.toast('KUŞATMA', 'Paralı askerler kırıldı. Şimdi feneri yak.', 'good');
    }
    if (st.act === 5 && !st.flags.bossDown && !this.bossEnemy && st.flags.enteredVault) {
      const kaya = this.npcById.get('kaya');
      if (kaya && !kaya.dead && Math.hypot(kaya.api.group.position.x - p.pos.x, kaya.api.group.position.z - p.pos.z) < 4.5) this.startBossFight();
    }
  }

  updateAudioScene(dt) {
    this.audioSceneTimer = (this.audioSceneTimer || 0) - dt;
    if (this.audioSceneTimer > 0) return;
    this.audioSceneTimer = 1.4;
    let scene = 'village';
    if (this.mode === 'title') scene = 'title';
    else if (this.state.act >= 5 && (this.player.pos.x > 300 || this.state.flags.bossDown)) scene = this.state.flags.bossDown ? 'aftermath' : 'vault';
    else if (this.state.act === 4 && this.siegeEnemies.some(e => !e.dead)) scene = 'siege';
    else if (this.state.act === 2 && !this.state.flags.act2Complete) scene = 'stealth';
    else if (this.player.pos.x > 114) scene = 'city';
    this.audio.setScene(scene);
  }

  /* ---------------- input adapters ---------------- */

  touchAction(action, down) {
    if (this.mode !== 'playing') return;
    if (action === 'attack' && down) this.attack(false);
    else if (action === 'heavy' && down) this.attack(true);
    else if (action === 'block') this.setBlocking(down);
    else if (action === 'dodge' && down) this.dodge();
    else if (action === 'interact' && down) this.interact();
    else if (action === 'observe' && down) this.toggleObserve();
  }

  setJoystick(x, y) { this.joy.x = x; this.joy.y = y; }

  setQuality(q) {
    if (!this.renderer) return;
    this.quality = q;
    const ratio = q === 'high' ? 1.65 : q === 'low' ? .8 : 1.15;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, ratio));
    this.renderer.shadowMap.enabled = q !== 'low';
    if (this.world?.sun) this.world.sun.castShadow = q !== 'low';
    this.renderer.setSize(innerWidth, innerHeight);
    this.scene.traverse(o => { if (o.material) { const mats = Array.isArray(o.material) ? o.material : [o.material]; for (const m of mats) m.needsUpdate = true; } });
    this.ui?.toast('GRAFİK', q === 'high' ? 'Yüksek kalite.' : q === 'low' ? 'Düşük kalite. Daha akıcı.' : 'Dengeli kalite.', '');
  }
}

const game = new Game();
window.__bilal = game;
