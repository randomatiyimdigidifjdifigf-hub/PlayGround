import * as THREE from '../vendor/three.module.js';
import { createDeer, createSheep, createChicken, createDog, animateQuadruped } from './character.js';
import { rand, dist, clamp } from './utils.js';

export function createAnimalModel(type) {
  switch (type) {
    case 'deer': return createDeer(rand(0.9, 1.12));
    case 'sheep': return createSheep(rand(0.92, 1.05));
    case 'chicken': return createChicken();
    case 'rabbit': { const g = createDog(0xb8a890); g.scale.setScalar(0.46); return g; }
    case 'dog': return createDog(0x6b5038);
    default: return createSheep(1);
  }
}

const LOOT = {
  deer: [{ id: 'deer_meat', qty: 2 }, { id: 'pelt', qty: 1 }],
  sheep: [{ id: 'deer_meat', qty: 1 }, { id: 'leather', qty: 1 }],
  rabbit: [{ id: 'deer_meat', qty: 1 }],
  chicken: [{ id: 'deer_meat', qty: 1 }],
  dog: []
};

export class Animal {
  constructor(game, def) {
    this.game = game;
    this.def = def;
    this.type = def.type;
    this.name = def.name;
    this.quest = def.quest || null;
    this.model = createAnimalModel(def.type);
    this.group = new THREE.Group();
    this.group.add(this.model);
    this.home = new THREE.Vector3(def.x, 0, def.z);
    this.pos = new THREE.Vector3(def.x, game.world.groundHeightAt(def.x, def.z), def.z);
    this.group.position.copy(this.pos);
    this.target = this.home.clone();
    this.roam = def.roam || 5;
    this.phase = rand(0, 6.28);
    this.speed = 0;
    this.wait = rand(1, 5);
    this.health = this.maxHealth = def.type === 'deer' ? 34 : def.type === 'sheep' ? 22 : def.type === 'dog' ? 18 : 7;
    this.dead = false; this.deathT = 0;
    this.yaw = rand(0, 6.28);
    this.model.rotation.y = this.yaw;
    game.scene.add(this.group);
  }

  get alive() { return !this.dead; }

  update(dt) {
    const p = this.game.player;
    const pd = dist(this.pos.x, this.pos.z, p.pos.x, p.pos.z);
    this.group.visible = pd < 85;
    if (this.dead) {
      this.deathT += dt;
      this.model.rotation.z = Math.min(Math.PI / 2, this.deathT * 3.4);
      this.group.position.y = this.game.world.groundHeightAt(this.pos.x, this.pos.z);
      return;
    }
    const skittish = this.type === 'deer' || this.type === 'rabbit' || this.type === 'chicken';
    let speed = 0;
    let tx = this.target.x, tz = this.target.z;

    if (skittish && pd < 13 && !p.dead) {
      const dx = this.pos.x - p.pos.x, dz = this.pos.z - p.pos.z;
      const d = Math.hypot(dx, dz) || 1;
      tx = this.pos.x + dx / d * 7;
      tz = this.pos.z + dz / d * 7;
      speed = this.type === 'deer' ? 4.4 : this.type === 'rabbit' ? 3.6 : 2.2;
    } else {
      this.wait -= dt;
      const dd = dist(this.pos.x, this.pos.z, this.target.x, this.target.z);
      if (this.wait <= 0 || dd < 0.5) {
        const a = rand(0, Math.PI * 2), r = rand(0.4, this.roam);
        this.target.set(this.home.x + Math.cos(a) * r, 0, this.home.z + Math.sin(a) * r);
        this.wait = rand(2.5, 7);
      }
      tx = this.target.x; tz = this.target.z;
      speed = this.type === 'chicken' ? 0.5 : 0.85;
    }

    const dx = tx - this.pos.x, dz = tz - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.35) {
      const step = Math.min(d, speed * dt);
      this.pos.x += dx / d * step;
      this.pos.z += dz / d * step;
      this.yaw = Math.atan2(dx, dz);
      this.phase += dt * speed * 3.6;
      this.speed = speed;
    } else {
      this.speed = 0;
    }
    // doğa sınırları
    if (!skittish || pd >= 13) {
      const hx = this.pos.x - this.home.x, hz = this.pos.z - this.home.z;
      const hd = Math.hypot(hx, hz);
      const max = this.roam + 2.5;
      if (hd > max) {
        this.pos.x = this.home.x + hx / hd * max;
        this.pos.z = this.home.z + hz / hd * max;
      }
    }
    this.pos.y = this.game.world.groundHeightAt(this.pos.x, this.pos.z);
    this.group.position.set(this.pos.x, this.pos.y, this.pos.z);
    this.model.rotation.y = this.yaw;
    animateQuadruped(this.model, { speed: this.speed, phase: this.phase }, performance.now() * 0.001);
  }

  hit(dmg) {
    if (this.dead) return;
    this.health -= dmg;
    this.game.spawnBlood(this.pos, dmg > 16 ? 8 : 5);
    this.game.audio.sfx('hitFlesh');
    if (this.health <= 0) this.die();
    else {
      const p = this.game.player;
      const dx = this.pos.x - p.pos.x, dz = this.pos.z - p.pos.z;
      const d = Math.hypot(dx, dz) || 1;
      this.target.set(this.pos.x + dx / d * 8, 0, this.pos.z + dz / d * 8);
      this.wait = 3;
    }
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.deathT = 0;
    this.health = 0;
    this.game.audio.sfx('death');
    const items = (LOOT[this.type] || []).map(i => ({ ...i }));
    if (this.quest) items.push({ id: 'coin', qty: 2 });
    if (items.length) {
      const c = {
        id: 'animal_' + this.name + '_' + this.pos.x.toFixed(1) + '_' + this.pos.z.toFixed(1),
        name: this.quest ? 'Kayıp Koyun (ölü)' : this.name + ' leşi',
        kind: 'corpse', position: new THREE.Vector3(this.pos.x, this.pos.y + 0.3, this.pos.z),
        items, owner: 'doğa', settlement: 'akcam', locked: false, mesh: this.group, animal: this
      };
      this.game.world.containers.push(c);
      this.corpseContainer = c;
    }
    if (this.quest) this.game.flags.sheepDead = true;
    this.game.ui.toast(`${this.name} avlandı.`, 'good');
  }

  reset() {
    this.dead = false; this.deathT = 0;
    this.health = this.maxHealth;
    this.pos.set(this.home.x, this.game.world.groundHeightAt(this.home.x, this.home.z), this.home.z);
    this.target.copy(this.home);
    this.group.visible = true;
    this.model.rotation.z = 0;
    this.group.position.copy(this.pos);
  }

  serialize() {
    return { dead: this.dead, health: this.health, x: this.pos.x, z: this.pos.z };
  }

  deserialize(d) {
    if (!d) return;
    this.dead = !!d.dead;
    this.health = d.health;
    if (d.x != null) {
      this.pos.set(d.x, this.game.world.groundHeightAt(d.x, d.z), d.z);
      this.group.position.copy(this.pos);
    }
    if (this.dead) { this.deathT = 5; this.model.rotation.z = Math.PI / 2; }
  }
}

export function createHorseEntity(game, x, z) {
  const group = new THREE.Group();
  const model = new (game.THREE.Group)();
  // gerçek model main tarafından eklenir; burada sadece taşıyıcı oluşturulur
  group.add(model);
  group.position.set(x, game.world.groundHeightAt(x, z), z);
  game.scene.add(group);
  return { group, model, speed: 0, phase: 0, home: new THREE.Vector3(x, 0, z) };
}
