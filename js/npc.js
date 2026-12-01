import * as THREE from '../vendor/three.module.js';
import { createHumanoid, animateHumanoid } from './character.js';
import { clamp, dist, angleLerp, rand } from './utils.js';
import { ITEMS } from './data.js';

function routineFor(def, hours) {
  const h = hours;
  const s = def.schedule;
  if (def.static) return { at: def.work, activity: def.sitting ? 'sit' : (def.role === 'blacksmith' || def.role === 'scribe' ? 'work' : 'idle') };
  if (def.patrol) return { patrol: true };
  if (s === 'smith') {
    if (h >= 22 || h < 6) return { at: def.home, activity: 'sleep' };
    if (h >= 12 && h < 13) return { at: def.evening, activity: 'sit' };
    if (h >= 19 && h < 22) return { at: def.evening, activity: 'sit' };
    return { at: def.work, activity: 'work' };
  }
  if (s === 'tavern') {
    if (h >= 1 && h < 8) return { at: def.home, activity: 'sleep' };
    return { at: def.work, activity: 'work' };
  }
  if (s === 'merchant') {
    if (h >= 22 || h < 7) return { at: def.home, activity: 'sleep' };
    if (h >= 18) return { at: def.evening, activity: 'sit' };
    return { at: def.work, activity: 'work' };
  }
  if (s === 'farmer' || s === 'villager') {
    if (h >= 22 || h < 6) return { at: def.home, activity: 'sleep' };
    if (h >= 18) return { at: def.evening, activity: 'sit' };
    return { at: def.work, activity: 'work' };
  }
  if (s === 'guard') {
    if (h >= 23 || h < 5) return { at: def.home, activity: 'idle' };
    return { patrol: true };
  }
  if (s === 'priest') {
    if (h >= 21 || h < 6) return { at: def.home, activity: 'sleep' };
    return { at: def.work, activity: 'work' };
  }
  return { at: def.work, activity: 'idle' };
}

function segBox(ax, az, bx, bz, c) {
  let tmin = 0, tmax = 1;
  const dx = bx - ax, dz = bz - az;
  for (const [p, d, mn, mx] of [[ax, dx, c.minX, c.maxX], [az, dz, c.minZ, c.maxZ]]) {
    if (Math.abs(d) < 1e-6) { if (p < mn || p > mx) return false; }
    else {
      let t1 = (mn - p) / d, t2 = (mx - p) / d;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
      if (tmin > tmax) return false;
    }
  }
  return true;
}

export class NPC {
  constructor(game, def) {
    this.game = game;
    this.def = def;
    this.id = def.id;
    this.name = def.name;
    this.role = def.role;
    this.faction = def.faction;
    this.group = new THREE.Group();
    this.model = createHumanoid({ ...def.outfit, weapon: def.outfit.weapon || 'none', shield: def.outfit.shield || false, shieldColor: def.outfit.shieldColor });
    this.group.add(this.model);
    const [x, z] = def.home;
    this.pos = new THREE.Vector3(x, game.world.groundHeightAt(x, z), z);
    this.group.position.copy(this.pos);
    this.yaw = rand(0, 6.28);
    this.target = new THREE.Vector3(x, 0, z);
    this.phase = 0; this.speed = 0;
    this.activity = 'idle'; this.sitting = false;
    this.health = this.maxHealth = def.role === 'noble' ? 120 : def.role === 'captain' ? 150 : def.role === 'rebel' ? 140 : def.faction === 'bandit' ? 70 : def.role === 'guard' ? 95 : 55;
    this.dead = false; this.deathT = 0;
    this.aggro = false; this.attackT = -1; this.attackCd = rand(0.2, 1.2);
    this.blocking = false; this.hostile = false;
    this.patrolIdx = 0; this.idleT = 0; this.stuckT = 0;
    this.seeTimer = rand(0, 0.25); this.seeing = false;
    this.dialogue = false;
    this.looted = false;
    this.homePos = new THREE.Vector3(...def.home, 0);
    this.workPos = new THREE.Vector3(...def.work, 0);
    this.eveningPos = new THREE.Vector3(...(def.evening || def.work), 0);
    this.group.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    game.scene.add(this.group);
    if (def.faction === 'bandit') this.hostile = true;
    this.updateModel(0, true);
  }

  updateModel(dt = 0, instant = false) {
    this.group.position.set(this.pos.x, this.pos.y - (this.sitting ? 0.42 : 0), this.pos.z);
    this.group.rotation.y = this.yaw;
    animateHumanoid(this.model, { speed: 0, sitting: this.sitting }, performance.now() * 0.001, dt || 0.016);
  }

  get worldPos() { return this.pos; }

  faceTo(x, z, dt, instant = false) {
    const target = Math.atan2(x - this.pos.x, z - this.pos.z);
    this.yaw = instant ? target : angleLerp(this.yaw, target, Math.min(1, dt * 6));
  }

  canSeePlayer() {
    if (this.dead || this.game.player.dead) return false;
    const p = this.game.player;
    const d = dist(this.pos.x, this.pos.z, p.pos.x, p.pos.z);
    const night = this.game.isNight();
    let maxD = night ? 10 : 22;
    if (p.game.input.crouch) maxD *= 0.5;
    if (p.mounted) maxD *= 1.3;
    if (d > maxD) return false;
    if (d < 2.2) return true;
    // görüş konisi
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const tx = (p.pos.x - this.pos.x) / d, tz = (p.pos.z - this.pos.z) / d;
    if (fx * tx + fz * tz < (this.game.dialogueActive ? -2 : 0.15)) return false;
    // görüş hattı
    for (const c of this.game.world.colliders) {
      if (c.type === 'box') {
        if (segBox(this.pos.x, this.pos.z, p.pos.x, p.pos.z, c)) {
          // çok yakınsa duvar arkasında sayma
          return d < 3;
        }
      }
    }
    return true;
  }

  setAggro(v) {
    if (this.dead) return;
    if (v && !this.aggro) {
      this.aggro = true;
      this.sitting = false;
      this.game.onNPCAlert(this);
    }
    this.aggro = v;
  }

  takeDamage(amount, fromPlayer = true) {
    if (this.dead) return;
    let dmg = amount;
    if (this.blocking) dmg *= 0.28;
    this.health -= dmg;
    this.game.spawnBlood(this.pos, dmg > 20 ? 14 : 8);
    this.game.audio.sfx('hitFlesh');
    if (fromPlayer) {
      this.setAggro(true);
      this.game.onNPCHit(this, dmg);
    }
    if (this.health <= 0) this.die();
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.deathT = 0;
    this.aggro = false;
    this.sitting = false;
    this.game.onNPCDeath(this);
    const loot = [];
    const w = this.def.outfit.weapon;
    if (w === 'sword') loot.push({ id: this.role === 'noble' || this.role === 'captain' ? 'sword' : 'rusty_sword', qty: 1 });
    if (w === 'axe') loot.push({ id: 'axe', qty: 1 });
    if (w === 'bow') loot.push({ id: 'bow', qty: 1 });
    if (w === 'mace') loot.push({ id: 'mace', qty: 1 });
    if (w === 'hammer') loot.push({ id: 'hammer', qty: 1 });
    if (this.def.outfit.armor === 'mail') loot.push({ id: 'mail', qty: 1 });
    if (this.def.outfit.armor === 'leather') loot.push({ id: 'leather_armor', qty: 1 });
    if (this.def.outfit.helmet && this.def.outfit.helmet !== 'none') loot.push({ id: 'helmet', qty: 1 });
    loot.push({ id: 'coin', qty: this.role === 'noble' ? 80 : this.role === 'captain' ? 45 : this.faction === 'bandit' ? 14 : 6 });
    if (this.def.outfit.shield) loot.push({ id: 'shield', qty: 1 });
    const container = {
      id: 'corpse_' + this.id, name: `Ceset: ${this.name}`, kind: 'corpse',
      position: new THREE.Vector3(this.pos.x, this.pos.y + 0.4, this.pos.z),
      items: loot, owner: this.name, settlement: this.faction === 'turkbel' ? 'turkbel' : 'akcam',
      locked: false, mesh: this.group, npc: this
    };
    this.game.world.containers.push(container);
    this.corpseContainer = container;
  }

  update(dt, hours) {
    const p = this.game.player;
    const dToPlayer = dist(this.pos.x, this.pos.z, p.pos.x, p.pos.z);
    // Uzaktaki karakterleri çizme; kalabalık şehirde çizim çağrılarını azaltır.
    this.group.visible = dToPlayer < 95 || this.dialogue || this.aggro;
    if (this.dead) {
      this.deathT += dt;
      this.group.position.y = this.pos.y;
      animateHumanoid(this.model, { dead: true, deathT: this.deathT }, 0, dt);
      return;
    }
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.seeTimer -= dt;
    if (this.seeTimer <= 0) {
      this.seeTimer = 0.25;
      this.seeing = this.canSeePlayer();
      if (this.seeing && this.faction === 'bandit' && dToPlayer < 15) this.setAggro(true);
      if (this.seeing && this.game.isWanted(this) && dToPlayer < 20) this.setAggro(true);
    }

    // konuşma sırasında yüzünü dön
    if (this.dialogue) {
      this.faceTo(p.pos.x, p.pos.z, dt);
      this.speed = 0;
      animateHumanoid(this.model, { speed: 0, sitting: this.sitting, lookYaw: 0 }, performance.now() * 0.001, dt);
      this.group.position.set(this.pos.x, this.pos.y - (this.sitting ? 0.42 : 0), this.pos.z);
      this.group.rotation.y = this.yaw;
      return;
    }

    if (this.aggro && !p.dead) {
      // savaş
      this.sitting = false;
      const d = dToPlayer;
      if (d > 2.1) {
        const sp = this.role === 'captain' ? 3.5 : 3.1;
        this.moveToward(p.pos.x, p.pos.z, sp, dt);
        this.speed = sp;
        this.faceTo(p.pos.x, p.pos.z, dt);
      } else {
        this.speed = 0;
        this.faceTo(p.pos.x, p.pos.z, dt);
        if (this.attackCd <= 0 && this.attackT < 0) {
          this.attackT = 0;
          this.attackCd = this.role === 'captain' ? 1.1 : rand(1.3, 2.0);
          this.game.audio.sfx('swing');
        }
      }
      // blok
      this.blocking = this.attackT < 0 && d < 2.6 && Math.random() < dt * 0.7;
      if (this.attackT >= 0) {
        this.attackT += dt / 0.7;
        if (this.attackT >= 0.4 && !this.didHit) {
          this.didHit = true;
          this.game.npcMelee(this);
        }
        if (this.attackT >= 1) { this.attackT = -1; this.didHit = false; }
      }
      this.group.position.set(this.pos.x, this.pos.y, this.pos.z);
      this.group.rotation.y = this.yaw;
      animateHumanoid(this.model, { speed: this.speed, phase: this.phase, attackT: this.attackT >= 0 ? this.attackT : undefined, blocking: this.blocking }, performance.now() * 0.001, dt);
      if (this.speed > 0) this.phase += dt * this.speed * 3.4;
      return;
    }

    // normal rutin
    let target = null, activity = 'idle';
    const r = routineFor(this.def, hours);
    if (r.patrol && this.def.patrol) {
      const wp = this.def.patrol[this.patrolIdx % this.def.patrol.length];
      target = new THREE.Vector3(wp[0], 0, wp[1]);
      activity = 'patrol';
      if (dist(this.pos.x, this.pos.z, wp[0], wp[1]) < 1.1) {
        this.idleT += dt;
        if (this.idleT > 2.5) { this.patrolIdx++; this.idleT = 0; }
      }
    } else if (r.at) {
      target = new THREE.Vector3(r.at[0], 0, r.at[1]);
      activity = r.activity;
    }

    this.sitting = activity === 'sit' && target && dist(this.pos.x, this.pos.z, target.x, target.z) < 1.4;
    if (target && dist(this.pos.x, this.pos.z, target.x, target.z) > (this.sitting ? 0.7 : 0.9)) {
      const sp = this.role === 'guard' ? 2.1 : 1.55;
      this.moveToward(target.x, target.z, sp, dt);
      this.speed = sp;
      this.faceTo(target.x, target.z, dt);
      this.sitting = false;
      this.stuckT += dt;
      if (this.stuckT > 4 && dToPlayer > 18) {
        // takıldıysa ışınlan (oyuncu uzaktayken)
        this.pos.set(target.x, this.game.world.groundHeightAt(target.x, target.z), target.z);
        this.stuckT = 0;
      }
    } else {
      this.speed = 0;
      this.stuckT = 0;
      if (this.sitting) this.faceTo(this.pos.x + Math.sin(this.yaw + 0.4), this.pos.z + Math.cos(this.yaw + 0.4), dt);
      else if (dToPlayer < 4) this.faceTo(p.pos.x, p.pos.z, dt);
      else this.yaw += Math.sin(performance.now() * 0.0004 + this.id * 1.7) * dt * 0.2;
      this.phase += dt * 0.8;
    }
    this.group.position.set(this.pos.x, this.pos.y - (this.sitting ? 0.42 : 0), this.pos.z);
    this.group.rotation.y = this.yaw;
    animateHumanoid(this.model, {
      speed: this.speed, phase: this.phase, sitting: this.sitting,
      working: activity === 'work' && this.speed === 0,
      blocking: false,
      attackT: undefined
    }, performance.now() * 0.001, dt);
  }

  moveToward(tx, tz, speed, dt) {
    const dx = tx - this.pos.x, dz = tz - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.001) return;
    const nx = this.pos.x + dx / d * speed * dt;
    const nz = this.pos.z + dz / d * speed * dt;
    this.pos.x = nx; this.pos.z = nz;
    // basit çarpışma
    for (const c of this.game.world.colliders) {
      if (c.type === 'circle') {
        const ddx = this.pos.x - c.x, ddz = this.pos.z - c.z;
        const dd = Math.hypot(ddx, ddz), min = 0.32 + c.r;
        if (dd < min && dd > 0.001) { this.pos.x += ddx / dd * (min - dd); this.pos.z += ddz / dd * (min - dd); }
      } else {
        const cx = clamp(this.pos.x, c.minX, c.maxX), cz = clamp(this.pos.z, c.minZ, c.maxZ);
        const ddx = this.pos.x - cx, ddz = this.pos.z - cz;
        const dd = Math.hypot(ddx, ddz);
        if (dd < 0.32) {
          if (dd < 0.001) { this.pos.x += 0.2; }
          else { this.pos.x += ddx / dd * (0.32 - dd); this.pos.z += ddz / dd * (0.32 - dd); }
        }
      }
    }
    this.pos.y = this.game.world.groundHeightAt(this.pos.x, this.pos.z);
    this.phase += dt * speed * 3.4;
  }

  serialize() {
    return { id: this.id, dead: this.dead, health: this.health, pos: [this.pos.x, this.pos.z] };
  }

  deserialize(d) {
    if (!d) return;
    this.health = d.health;
    if (d.dead && !this.dead) {
      this.dead = true; this.deathT = 5;
      this.pos.set(d.pos[0], this.game.world.groundHeightAt(d.pos[0], d.pos[1]), d.pos[1]);
    }
  }
}
