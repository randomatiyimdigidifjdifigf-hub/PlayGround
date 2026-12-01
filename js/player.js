import * as THREE from '../vendor/three.module.js';
import { createWeapon } from './character.js';
import { materials, makeMat } from './textures.js';
import { clamp, damp, lerp, rand } from './utils.js';
import { ITEMS } from './data.js';

export class Player {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.camera = game.camera;
    const s = this.world.start;
    this.pos = new THREE.Vector3(s.x, this.world.groundHeightAt(s.x, s.z), s.z);
    this.yaw = 0; this.pitch = -0.03;
    this.vy = 0; this.onGround = true;
    this.radius = 0.36;
    this.health = 100; this.maxHealth = 100;
    this.stamina = 100; this.maxStamina = 100;
    this.weaponId = 'rusty_sword'; this.shieldId = null;
    this.armorId = null; this.helmetId = null; this.bootsId = null;
    this.torchLit = false;
    this.attackT = -1; this.attackDur = 0.65; this.attackKind = 'light'; this.didHit = false;
    this.attackCd = 0; this.blocking = false; this.aiming = false;
    this.dodgeT = -1; this.dodgeDir = new THREE.Vector3();
    this.invuln = 0;
    this.mounted = false; this.horse = null;
    this.bob = 0; this.stepTimer = 0;
    this.wounds = 0; this.lastDamage = 99; this.drunk = 0;
    this.dead = false;
    this.swimming = false;
    this.observe = false;
    this.touchMove = { x: 0, y: 0 };
    this.baseFov = game.isMobile ? 74 : 70;
    this.surface = 'dirt';
    this.camera.rotation.order = 'YXZ';
    this.torchLight = new THREE.PointLight(0xffa04a, 0, 9, 2);
    this.buildViewmodel();
    this.camera.add(this.torchLight);
    this.torchLight.position.set(0.2, -0.15, -0.35);
    this.syncCamera();
  }

  buildViewmodel() {
    const M = materials();
    if (this.vm) this.camera.remove(this.vm);
    const vm = this.vm = new THREE.Group();
    this.camera.add(vm);
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 1 });
    const skin = makeMat(0xb98a68, { roughness: 0.82 });
    const glove = makeMat(0x4a3322, { roughness: 0.9 });

    // sağ kol
    const right = this.rightArm = new THREE.Group();
    right.position.set(0.36, -0.36, -0.5);
    vm.add(right);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.5, 7), sleeveMat);
    upper.position.set(0.06, -0.2, 0.2); upper.rotation.set(0.9, 0, -0.25); upper.castShadow = false; right.add(upper);
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.34, 7), sleeveMat);
    fore.position.set(0.015, -0.06, 0.03); fore.rotation.set(1.25, 0, -0.1); right.add(fore);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.07, 7), makeMat(0x3a2a1c));
    cuff.position.set(0.005, 0.04, -0.03); cuff.rotation.x = 1.1; right.add(cuff);
    const handR = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.08, 0.075), glove);
    handR.position.set(0, 0.055, -0.07); handR.rotation.x = 0.25; right.add(handR);
    // kan/çamur lekesi
    const stain = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.01), makeMat(0x3a1010));
    stain.position.set(-0.04, 0.02, -0.02); right.add(stain);

    // sol kol
    const left = this.leftArm = new THREE.Group();
    left.position.set(-0.36, -0.38, -0.48);
    vm.add(left);
    const upperL = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.085, 0.48, 7), sleeveMat);
    upperL.position.set(-0.05, -0.2, 0.19); upperL.rotation.set(0.95, 0, 0.25); left.add(upperL);
    const foreL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.3, 7), sleeveMat);
    foreL.position.set(-0.02, -0.06, 0.02); foreL.rotation.set(1.25, 0, 0.1); left.add(foreL);
    const handL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.075, 0.07), glove);
    handL.position.set(0, 0.045, -0.06); left.add(handL);

    // silah yuvası
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(0.005, 0.055, -0.085);
    // Bıçağın geniş yüzü kameraya dönük olsun; hafif öne ve içe eğik tutulur.
    this.weaponMount.rotation.set(-0.62, 1.5, 0.22);
    right.add(this.weaponMount);
    this.weaponModel = null;

    // kalkan
    this.shieldMount = new THREE.Group();
    this.shieldMount.position.set(-0.02, 0.02, -0.08);
    left.add(this.shieldMount);
    this.shieldModel = null;

    // meşale
    this.torchMount = new THREE.Group();
    this.torchMount.position.set(0.02, 0.06, -0.05);
    this.torchMount.rotation.set(-0.2, 0, -0.25);
    left.add(this.torchMount);
    this.torchModel = null;

    // yay
    this.bowMount = new THREE.Group();
    this.bowMount.position.set(-0.04, 0.0, -0.02);
    this.bowMount.rotation.set(0, 0, 0.15);
    left.add(this.bowMount);
    this.bowModel = null;

    this.baseRight = right.position.clone();
    this.baseLeft = left.position.clone();
    this.baseWeaponRot = this.weaponMount.rotation.clone();
    this.refreshEquipment();
  }

  refreshEquipment() {
    const M = materials();
    // sağ elde silah
    if (this.weaponModel) { this.weaponMount.remove(this.weaponModel); this.weaponModel = null; }
    const def = ITEMS[this.weaponId];
    if (def && !def.ranged) {
      const kind = this.weaponId.includes('axe') ? 'axe' : this.weaponId.includes('mace') ? 'mace' : this.weaponId.includes('dagger') ? 'dagger' : 'sword';
      this.weaponModel = createWeapon(kind, def.atk > 14 ? 1.2 : 1);
      this.weaponModel.scale.setScalar(kind === 'dagger' ? 0.6 : 0.42);
      this.weaponModel.position.set(0, -0.02, 0);
      this.weaponMount.add(this.weaponModel);
    }
    // kalkan
    if (this.shieldModel) { this.shieldMount.remove(this.shieldModel); this.shieldModel = null; }
    if (this.shieldId) {
      const geo = new THREE.CylinderGeometry(0.3, 0.3, 0.04, 12);
      this.shieldModel = new THREE.Group();
      const board = new THREE.Mesh(geo, makeMat(0x5a3a2a, { roughness: 0.9 }));
      board.rotation.x = Math.PI / 2; this.shieldModel.add(board);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 5, 16), M.iron);
      rim.rotation.x = Math.PI / 2; rim.position.z = 0.02; this.shieldModel.add(rim);
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), M.iron);
      boss.position.z = 0.04; this.shieldModel.add(boss);
      this.shieldModel.position.set(0, 0.0, -0.02);
      this.shieldModel.rotation.set(0.1, 0, 0.1);
      this.shieldMount.add(this.shieldModel);
    }
    // meşale
    if (this.torchModel) { this.torchMount.remove(this.torchModel); this.torchModel = null; }
    if (this.torchLit) {
      this.torchModel = createWeapon('torch');
      this.torchModel.scale.setScalar(0.85);
      this.torchMount.add(this.torchModel);
      this.torchLight.intensity = 2.4;
    } else {
      this.torchLight.intensity = 0;
    }
    // yay
    if (this.bowModel) { this.bowMount.remove(this.bowModel); this.bowModel = null; }
    if (this.weaponId === 'bow') {
      this.bowModel = createWeapon('bow');
      this.bowModel.scale.setScalar(0.9);
      this.bowModel.rotation.set(0, 0, 0);
      this.bowMount.add(this.bowModel);
    }
  }

  look(dx, dy, sens = 0.0022) {
    if (this.dead) return;
    this.yaw -= dx * sens;
    this.pitch = clamp(this.pitch - dy * sens, -1.35, 1.35);
  }

  toggleTorch() {
    this.torchLit = !this.torchLit;
    this.refreshEquipment();
    this.game.ui.toast(this.torchLit ? 'Meşale yakıldı.' : 'Meşale söndürüldü.');
    this.game.audio.sfx('click');
  }

  setWeapon(id) {
    this.weaponId = id;
    this.refreshEquipment();
  }

  attack(kind = 'light') {
    if (this.dead || this.attackCd > 0 || this.attackT >= 0 || this.swimming) return;
    if (this.mounted) { this.game.ui.toast('At üstünde kılıç sallamak akıllıca değil. Önce in.'); return; }
    if (this.weaponId === 'bow') { this.game.ui.toast('Yay için nişan al (sağ tık / nişan düğmesi).'); return; }
    if (this.stamina < (kind === 'heavy' ? 26 : 12)) { this.game.ui.toast('Nefesin yetmiyor.'); return; }
    this.stamina -= kind === 'heavy' ? 26 : 12;
    this.attackT = 0; this.didHit = false; this.attackKind = kind;
    this.attackDur = kind === 'heavy' ? 1.05 : 0.62;
    this.attackCd = kind === 'heavy' ? 0.4 : 0.16;
    this.game.audio.sfx(kind === 'heavy' ? 'swingHeavy' : 'swing');
    this.game.onPlayerAttack(kind);
  }

  shootBow() {
    if (this.weaponId !== 'bow' || this.attackCd > 0 || this.dead) return;
    if (!this.game.hasArrows()) { this.game.ui.toast('Okların bitti.'); return; }
    if (this.stamina < 8) { this.game.ui.toast('Nefesin yetmiyor.'); return; }
    this.stamina -= 8;
    this.attackCd = 0.9;
    this.game.audio.sfx('bow');
    this.game.shootArrow();
  }

  dodge() {
    if (this.dead || this.dodgeT >= 0 || this.stamina < 20) return;
    this.stamina -= 20;
    this.dodgeT = 0;
    const f = this.game.input;
    const dir = new THREE.Vector3();
    const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    dir.addScaledVector(fwd, f.f || 0).addScaledVector(right, f.r || 0);
    if (dir.lengthSq() < 0.01) dir.copy(fwd).multiplyScalar(-1);
    this.dodgeDir.copy(dir.normalize());
    this.invuln = 0.42;
    this.game.audio.sfx('swing');
  }

  takeDamage(amount, opts = {}) {
    if (this.dead || this.invuln > 0) return;
    let dmg = amount;
    if (this.blocking) {
      dmg *= 0.25;
      this.stamina -= amount * 0.9;
      this.game.audio.sfx('block');
      if (this.stamina < 0) { this.stamina = 0; this.blocking = false; this.game.ui.toast('Kalkanın ağırlaştı, blok düştü!'); }
    }
    const armor = this.game.getArmorDefense();
    dmg = Math.max(1, dmg - armor * 0.55);
    this.health -= dmg;
    this.lastDamage = 0;
    this.invuln = 0.25;
    this.wounds = Math.min(5, this.wounds + (dmg > 18 ? 1 : 0));
    this.maxStamina = Math.max(50, 100 - this.wounds * 8);
    this.stamina = Math.min(this.stamina, this.maxStamina);
    this.game.onPlayerHurt(dmg, opts);
    if (this.health <= 0) { this.health = 0; this.die(); }
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
    this.game.ui.updateHUD();
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.health = 0;
    this.game.audio.sfx('death');
    this.game.onPlayerDeath();
  }

  respawn() {
    this.dead = false;
    this.health = 55;
    this.stamina = 60;
    this.wounds = Math.max(0, this.wounds - 1);
    this.maxStamina = Math.max(50, 100 - this.wounds * 8);
    this.pos.set(this.world.start.x, this.world.groundHeightAt(this.world.start.x, this.world.start.z), this.world.start.z);
    this.yaw = 0; this.pitch = 0; this.vy = 0;
    this.mounted = false; this.horse = null;
    this.invuln = 2;
    this.syncCamera();
  }

  get eyeHeight() {
    if (this.mounted) return 2.15;
    return this.game.input && this.game.input.crouch ? 1.02 : 1.68;
  }

  surfaceAt(x, z) {
    if (this.world.bridges.some(b => Math.abs(x - b.x) < b.len / 2 && Math.abs(z - b.z) < b.w / 2)) return 'wood';
    if (x > this.world.CITY.x1 && x < this.world.CITY.x2 && z > this.world.CITY.z1 && z < this.world.CITY.z2) return 'cobble';
    return 'dirt';
  }

  resolveCollisions() {
    const r = this.mounted ? 0.8 : this.radius;
    for (let pass = 0; pass < 2; pass++) {
      for (const c of this.world.colliders) {
        if (c.type === 'circle') {
          const dx = this.pos.x - c.x, dz = this.pos.z - c.z;
          const d = Math.hypot(dx, dz), min = r + c.r;
          if (d < min && d > 0.0001) {
            const push = (min - d);
            this.pos.x += dx / d * push; this.pos.z += dz / d * push;
          }
        } else {
          const nx = clamp(this.pos.x, c.minX, c.maxX), nz = clamp(this.pos.z, c.minZ, c.maxZ);
          let dx = this.pos.x - nx, dz = this.pos.z - nz;
          let d = Math.hypot(dx, dz);
          if (d < r) {
            if (d < 0.0001) {
              // kutunun içindeyiz: en yakın kenara it
              const left = this.pos.x - c.minX, right = c.maxX - this.pos.x;
              const top = this.pos.z - c.minZ, bottom = c.maxZ - this.pos.z;
              const m = Math.min(left, right, top, bottom);
              if (m === left) this.pos.x = c.minX - r;
              else if (m === right) this.pos.x = c.maxX + r;
              else if (m === top) this.pos.z = c.minZ - r;
              else this.pos.z = c.maxZ + r;
            } else {
              const push = r - d;
              this.pos.x += dx / d * push; this.pos.z += dz / d * push;
            }
          }
        }
      }
    }
  }

  update(dt) {
    if (this.dead) { this.updateViewmodel(dt); return; }
    const inp = this.game.input;
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.lastDamage += dt;
    this.drunk = Math.max(0, this.drunk - dt * 0.015);

    // hareket
    let f = inp.f || 0, r = inp.r || 0;
    if (this.game.usingTouch) { f = this.touchMove.y; r = this.touchMove.x; }
    const mag = Math.min(1, Math.hypot(f, r));
    const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const move = new THREE.Vector3().addScaledVector(fwd, f).addScaledVector(right, r);
    if (move.lengthSq() > 0) move.normalize();
    const crouch = inp.crouch && !this.mounted;
    let speed = this.mounted ? 8.0 : (crouch ? 1.7 : (inp.sprint && this.stamina > 2 ? 5.6 : 3.15));
    if (this.blocking) speed *= 0.5;
    if (this.aiming) speed *= 0.55;
    if (this.attackT >= 0) speed *= 0.35;
    if (this.swimming) speed = 1.5;
    this.surface = this.surfaceAt(this.pos.x, this.pos.z);
    if (this.mounted && this.surface === 'cobble') speed *= 0.85;

    const isMoving = mag > 0.05 && this.dodgeT < 0;
    if (isMoving) {
      this.pos.x += move.x * speed * mag * dt;
      this.pos.z += move.z * speed * mag * dt;
      this.bob += dt * (this.mounted ? 9 : (inp.sprint ? 11 : 7.2)) * (crouch ? 0.7 : 1);
      this.stepTimer -= dt * (this.mounted ? 1.7 : (inp.sprint ? 1.5 : 1));
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.5;
        this.game.audio.sfx(this.mounted ? 'horseStep' : 'step', this.surface);
        this.game.emitFootstep(this.pos, this.surface);
      }
    }
    // at koşarken stamina
    if (this.mounted && isMoving && inp.sprint) {
      this.stamina -= dt * 9;
      if (this.stamina <= 0) this.stamina = 0;
    }

    // kaçınma
    if (this.dodgeT >= 0) {
      this.dodgeT += dt / 0.42;
      const k = 1 - this.dodgeT;
      this.pos.x += this.dodgeDir.x * 7.5 * k * dt;
      this.pos.z += this.dodgeDir.z * 7.5 * k * dt;
      if (this.dodgeT >= 1) this.dodgeT = -1;
    }

    // çarpışma
    this.resolveCollisions();

    // su
    const gh = this.world.groundHeightAt(this.pos.x, this.pos.z);
    const deep = gh < this.world.WATER_LEVEL - 0.35;
    const onBridge = this.surface === 'wood';
    this.swimming = deep && !onBridge && !this.mounted;
    if (this.swimming) {
      this.pos.y = this.world.WATER_LEVEL - 0.55;
      this.stamina -= dt * 3.5;
      if (this.stamina < 0) this.stamina = 0;
    } else if (this.mounted) {
      this.pos.y = gh;
    } else {
      // zıplama / düşme
      if (inp.jump && this.onGround) { this.vy = 5.0; this.onGround = false; }
      if (!this.onGround) {
        this.vy -= 18 * dt;
        this.pos.y += this.vy * dt;
        if (this.pos.y <= gh) { this.pos.y = gh; this.vy = 0; this.onGround = true; this.game.audio.sfx('step', this.surface); }
      } else {
        this.pos.y = gh;
      }
    }
    inp.jump = false;

    // stamina
    const draining = (inp.sprint && isMoving && !this.mounted) || this.attackT >= 0 || this.dodgeT >= 0 || this.blocking || this.aiming;
    if (draining) {
      if (inp.sprint && isMoving && !this.mounted) this.stamina -= dt * 15;
      if (this.blocking) this.stamina -= dt * 2.2;
      if (this.aiming) this.stamina -= dt * 1.2;
    } else {
      this.stamina += dt * (this.lastDamage > 3 ? 16 : 10);
    }
    this.stamina = clamp(this.stamina, 0, this.maxStamina);

    // sağlık yenilenmesi
    if (this.lastDamage > 22 && this.health > 0) this.health = Math.min(this.maxHealth, this.health + dt * 0.45);

    // blok / nişan
    this.blocking = inp.block && !this.aiming && this.stamina > 2 && this.attackT < 0 && !this.swimming && !this.mounted;
    const ranged = this.weaponId === 'bow';
    const wantAim = inp.aim && ranged && !this.blocking && !this.swimming && !this.mounted;
    if (wantAim !== this.aiming) {
      this.aiming = wantAim;
      if (this.aiming) this.game.ui.setAim(true); else this.game.ui.setAim(false);
    }

    // saldırı zamanı
    if (this.attackT >= 0) {
      this.attackT += dt / this.attackDur;
      const hitAt = this.attackKind === 'heavy' ? 0.48 : 0.36;
      if (!this.didHit && this.attackT >= hitAt) {
        this.didHit = true;
        this.game.meleeHit(this, this.attackKind);
      }
      if (this.attackT >= 1) this.attackT = -1;
    }

    // at
    if (this.mounted && this.horse) {
      this.horse.group.position.set(this.pos.x, this.pos.y, this.pos.z);
      this.horse.group.rotation.y = this.yaw + Math.PI;
      this.horse.speed = isMoving ? speed * mag : 0;
      this.horse.phase += dt * (2 + speed * 0.9) * (isMoving ? 1 : 0);
    }

    // kamera
    const bobAmt = (isMoving && !this.mounted) ? Math.sin(this.bob) * 0.032 * (inp.sprint ? 1.5 : 1) : 0;
    const bobSide = (isMoving && !this.mounted) ? Math.cos(this.bob * 0.5) * 0.016 : 0;
    this.game.camera.position.set(
      this.pos.x + bobSide * Math.cos(this.yaw),
      this.pos.y + this.eyeHeight + bobAmt,
      this.pos.z - bobSide * Math.sin(this.yaw)
    );
    const targetFov = this.aiming ? 50 : this.observe ? 45 : this.baseFov + (inp.sprint && isMoving ? 3 : 0);
    this.game.camera.fov = damp(this.game.camera.fov, targetFov, 9, dt);
    this.game.camera.updateProjectionMatrix();
    this.game.camera.rotation.set(this.pitch + (this.drunk > 0 ? Math.sin(performance.now() * 0.0012) * this.drunk * 0.09 : 0), this.yaw, this.drunk > 0 ? Math.sin(performance.now() * 0.0008) * this.drunk * 0.12 : 0);

    // meşale ışığı titremesi
    if (this.torchLit) {
      this.torchLight.intensity = 2.0 + Math.sin(performance.now() * 0.017) * 0.25 + Math.sin(performance.now() * 0.041) * 0.15;
    }

    this.updateViewmodel(dt, isMoving, mag);
    this.game.ui.updateHUD();
  }

  updateViewmodel(dt, isMoving = false, mag = 0) {
    if (!this.vm) return;
    const t = performance.now() * 0.001;
    const inp = this.game.input;
    const vm = this.vm;
    // nefes / sallanma
    const swayX = Math.sin(t * 0.9) * 0.003 + (isMoving ? Math.cos(this.bob) * 0.006 * mag : 0);
    const swayY = Math.sin(t * 1.3) * 0.0025 + (isMoving ? Math.sin(this.bob * 2) * 0.006 * mag : 0);
    vm.position.set(swayX, swayY - (this.game.input.crouch ? 0.02 : 0), 0);
    vm.rotation.z = this.drunk > 0 ? Math.sin(t * 0.7) * this.drunk * 0.05 : 0;

    const showBow = this.aiming && this.weaponId === 'bow';
    this.weaponMount.visible = !showBow;
    this.bowMount.visible = showBow;
    this.shieldMount.visible = !!this.shieldId && !this.aiming && !this.torchLit;
    this.torchMount.visible = this.torchLit;

    const baseR = this.baseRight, baseL = this.baseLeft;
    let rx = baseR.x, ry = baseR.y, rz = baseR.z;
    let lx = baseL.x, ly = baseL.y, lz = baseL.z;

    if (this.blocking) {
      lx = -0.12; ly = -0.16; lz = -0.34;
      this.shieldMount.rotation.set(0.1, 0.35, 0.0);
      this.weaponMount.rotation.set(0.1, 0.4, 0.9);
    } else {
      this.shieldMount.rotation.set(0.1, 0, 0.1);
      this.weaponMount.rotation.copy(this.baseWeaponRot);
    }

    if (showBow) {
      lx = -0.02; ly = -0.12; lz = -0.34;
      rx = 0.06; ry = -0.18; rz = -0.3;
      this.bowMount.rotation.set(0.02, 0.1, 0.1);
    }

    if (this.attackT >= 0) {
      const p = this.attackT;
      const wind = Math.min(1, p / 0.35);
      const strike = p > 0.35 ? Math.min(1, (p - 0.35) / 0.3) : 0;
      const recover = p > 0.68 ? (p - 0.68) / 0.32 : 0;
      const w = wind * (1 - recover);
      const s = strike * (1 - recover);
      rx = baseR.x - 0.16 * w + 0.05 * s;
      ry = baseR.y + 0.2 * w - 0.16 * s;
      rz = baseR.z + 0.22 * w - 0.35 * s;
      this.weaponMount.rotation.set(
        this.baseWeaponRot.x - 1.2 * w + 1.5 * s,
        this.baseWeaponRot.y - 0.5 * w + 0.8 * s,
        this.baseWeaponRot.z - 0.8 * w + 1.9 * s
      );
      vm.rotation.y = 0.12 * w - 0.18 * s;
    } else {
      vm.rotation.y = damp(vm.rotation.y, 0, 12, dt);
    }
    if (this.dodgeT >= 0) {
      vm.position.y -= Math.sin(this.dodgeT * Math.PI) * 0.1;
      vm.rotation.x = Math.sin(this.dodgeT * Math.PI) * 0.25;
    } else {
      vm.rotation.x = damp(vm.rotation.x, 0, 10, dt);
    }
    if (this.swimming) {
      vm.position.y -= 0.06;
    }
    this.rightArm.position.set(rx, ry, rz);
    this.leftArm.position.set(lx, ly, lz);
    this.rightArm.rotation.x = damp(this.rightArm.rotation.x, this.aiming ? -0.2 : 0, 8, dt);
    this.leftArm.rotation.x = damp(this.leftArm.rotation.x, this.blocking ? -0.4 : 0, 8, dt);
    // meşale alevi
    if (this.torchModel?.userData?.flame) {
      this.torchModel.userData.flame.scale.y = 0.9 + Math.sin(t * 12) * 0.2;
    }
  }

  syncCamera() {
    this.camera.position.set(this.pos.x, this.pos.y + this.eyeHeight, this.pos.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0);
  }

  serialize() {
    return {
      pos: [this.pos.x, this.pos.y, this.pos.z], yaw: this.yaw, pitch: this.pitch,
      health: this.health, stamina: this.stamina, maxStamina: this.maxStamina, wounds: this.wounds,
      weaponId: this.weaponId, shieldId: this.shieldId, armorId: this.armorId, helmetId: this.helmetId, bootsId: this.bootsId,
      torchLit: this.torchLit, mounted: this.mounted
    };
  }

  deserialize(d) {
    this.pos.set(d.pos[0], d.pos[1], d.pos[2]);
    this.yaw = d.yaw; this.pitch = d.pitch;
    this.health = d.health; this.stamina = d.stamina; this.maxStamina = d.maxStamina || 100; this.wounds = d.wounds || 0;
    this.weaponId = d.weaponId || 'rusty_sword'; this.shieldId = d.shieldId || null;
    this.armorId = d.armorId || null; this.helmetId = d.helmetId || null; this.bootsId = d.bootsId || null;
    this.torchLit = !!d.torchLit;
    this.refreshEquipment();
    this.syncCamera();
  }
}
