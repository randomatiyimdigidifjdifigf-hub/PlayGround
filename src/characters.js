import * as THREE from '../vendor/three.module.js';
import { MAT } from './textures.js';

const matCache = new Map();
function tinted(base, color) {
  const key = base.uuid + '-' + color;
  if (matCache.has(key)) return matCache.get(key);
  const m = base.clone(); m.color = new THREE.Color(color); matCache.set(key, m); return m;
}
function box(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function sph(r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; return m; }
function ring(r, tube, mat, x = 0, y = 0, z = 0, rx = Math.PI / 2) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 20), mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; return m; }

export function makeWeaponMesh(kind = 'sword') {
  const g = new THREE.Group();
  const steel = MAT.metal, wood = MAT.darkWood, leather = MAT.leatherDark;
  if (kind === 'hammer') {
    const handle = cyl(.025, .033, .82, 8, wood, 0, .25, 0); g.add(handle);
    const head = box(.19, .13, .13, MAT.iron, 0, .67, 0); g.add(head);
    g.add(box(.04, .04, .16, MAT.iron, 0, .67, 0));
    g.add(ring(.035, .012, leather, 0, -.05, 0));
  } else if (kind === 'mace' || kind === 'warhammer') {
    g.add(cyl(.024, .033, .76, 8, wood, 0, .22, 0));
    const head = cyl(.09, .06, .26, 8, MAT.iron, 0, .62, 0); g.add(head);
    for (let i = 0; i < 6; i++) { const s = box(.04, .11, .04, MAT.iron); s.position.set(Math.cos(i / 6 * 6.28) * .1, .62, Math.sin(i / 6 * 6.28) * .1); s.rotation.y = -i / 6 * 6.28; g.add(s); }
  } else if (kind === 'poleaxe' || kind === 'spear') {
    g.add(cyl(.027, .035, 2.5, 8, wood, 0, .7, 0));
    if (kind === 'poleaxe') {
      g.add(box(.3, .11, .08, MAT.iron, .1, 1.9, 0));
      g.add(box(.08, .2, .06, MAT.iron, .24, 1.82, 0));
      const spike = cyl(.005, .035, .25, 6, MAT.iron, 0, 2.05, 0); g.add(spike);
    } else {
      g.add(cyl(.008, .035, .42, 7, MAT.metal, 0, 2.05, 0));
      g.add(box(.07, .1, .03, MAT.metal, 0, 1.82, 0));
    }
  } else if (kind === 'dagger') {
    g.add(cyl(.02, .026, .24, 7, leather, 0, .08, 0));
    const blade = box(.045, .38, .012, MAT.metal, 0, .36, 0); g.add(blade);
    g.add(box(.12, .022, .03, MAT.iron, 0, .17, 0));
  } else if (kind === 'prybar') {
    g.add(cyl(.023, .027, .75, 6, MAT.iron, 0, .28, 0));
    const hook = box(.04, .18, .04, MAT.iron, 0, .66, .04); hook.rotation.x = .5; g.add(hook);
  } else if (kind === 'bow') {
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -.6, 0), new THREE.Vector3(0, -.25, .09), new THREE.Vector3(0, 0, .13), new THREE.Vector3(0, .25, .09), new THREE.Vector3(0, .6, 0)]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, .018, 5), wood); tube.castShadow = true; g.add(tube);
    const stringGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -.6, 0), new THREE.Vector3(0, 0, -.01), new THREE.Vector3(0, .6, 0)]);
    g.add(new THREE.Line(stringGeo, new THREE.LineBasicMaterial({ color: 0xd8cfb8, transparent: true, opacity: .8 })));
  } else if (kind === 'crossbow') {
    g.add(box(.1, .1, .78, wood, 0, .18, 0));
    g.add(box(.64, .05, .07, MAT.iron, 0, .18, .3));
    const bow = new THREE.Mesh(new THREE.TorusGeometry(.3, .018, 5, 16, Math.PI), wood); bow.rotation.z = Math.PI / 2; bow.position.set(0, .2, .3); g.add(bow);
    g.add(box(.05, .04, .04, MAT.metal, 0, .28, -.12));
  } else {
    g.add(cyl(.023, .03, .18, 7, leather, 0, -.02, 0));
    g.add(box(.16, .03, .04, MAT.iron, 0, .08, 0));
    const blade = box(.052, .75, .015, MAT.metal, 0, .48, 0); g.add(blade);
    const tip = cyl(0, .037, .12, 4, MAT.metal, 0, .91, 0); tip.rotation.y = Math.PI / 4; g.add(tip);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export function createHuman(o = {}) {
  const skinCol = o.skin ?? 0xd4a482;
  const hairCol = o.hair ?? 0x241a14;
  const tunicCol = o.tunic ?? 0x74674f;
  const trouserCol = o.trouser ?? 0x4a4033;
  const cloakCol = o.cloak ?? null;
  const scale = o.scale ?? 1;
  const female = !!o.female;
  const bulk = o.bulk ?? 1;
  const skin = tinted(MAT.skin, skinCol);
  const hair = tinted(MAT.cloth, hairCol);
  const tunic = tinted(MAT.cloth, tunicCol);
  const tunicDark = tinted(MAT.clothDark, new THREE.Color(tunicCol).multiplyScalar(.7).getHex());
  const trouser = tinted(MAT.cloth, trouserCol);
  const leather = MAT.leatherDark;
  const boot = MAT.leatherDark;
  const root = new THREE.Group();
  root.scale.setScalar(scale);
  const body = new THREE.Group(); root.add(body);

  const hips = new THREE.Group(); hips.position.y = .91; body.add(hips);
  hips.add(cyl(.19 * (female ? .9 : 1), .21, .23, 9, trouser, 0, 0, 0));
  const belt = cyl(.215, .215, .065, 10, leather, 0, .1, 0); hips.add(belt);
  const buckle = box(.06, .05, .02, MAT.gold, 0, .1, .21); hips.add(buckle);
  if (!female) hips.add(box(.12, .14, .05, MAT.leather, .18, -.02, .13));

  const torso = new THREE.Group(); torso.position.y = 1.13; body.add(torso);
  const chest = cyl(.24 * (female ? .9 : 1) * bulk, .2, .55, 10, tunic, 0, .2, 0); torso.add(chest);
  torso.add(box(.46 * bulk, .12, .26, tunic, 0, .43, 0));
  torso.add(ring(.21 * bulk, .012, tunicDark, 0, .06, 0));
  torso.add(ring(.225 * bulk, .011, tunicDark, 0, .22, 0));
  torso.add(ring(.23 * bulk, .01, tunicDark, 0, .38, 0));
  // tunic hem / skirt
  const skirt = cyl(.235, .29, .36, 10, tunic, 0, -.14, 0); torso.add(skirt);
  torso.add(ring(.285, .012, tunicDark, 0, -.32, 0));
  // collar and seams
  torso.add(cyl(.105, .14, .09, 9, tunicDark, 0, .5, 0));
  torso.add(box(.018, .46, .02, tunicDark, 0, .2, .21));
  // shoulder cape / cloak
  if (cloakCol) {
    const cloak = tinted(MAT.cloth, cloakCol);
    const shape = new THREE.Shape();
    shape.moveTo(-.3, .46); shape.lineTo(.3, .46); shape.lineTo(.4, -.45); shape.quadraticCurveTo(0, -.58, -.4, -.45); shape.closePath();
    const geo = new THREE.ShapeGeometry(shape, 8);
    const cm = new THREE.Mesh(geo, cloak); cm.position.set(0, 1.12, -.18); cm.rotation.x = -.08; cm.castShadow = true; torso.add(cm);
    const hood = cyl(.16, .12, .22, 8, cloak, 0, .62, -.06); hood.scale.z = 1.2; torso.add(hood);
  }
  if (o.apron) {
    const ap = tinted(MAT.leather, o.apron);
    torso.add(box(.38, .68, .03, ap, 0, -.05, .23));
    torso.add(box(.28, .03, .02, MAT.leather, 0, .28, .25));
  }
  if (o.armor) {
    const am = MAT.metal;
    const plate = cyl(.245 * bulk, .22, .42, 10, am, 0, .23, 0); plate.scale.z = .85; torso.add(plate);
    torso.add(ring(.25 * bulk, .025, MAT.iron, 0, .05, 0));
    torso.add(ring(.25 * bulk, .02, MAT.iron, 0, .42, 0));
    const p1 = sph(.11, am, .25 * bulk, .43, 0, 1.2, .7, 1); torso.add(p1);
    const p2 = sph(.11, am, -.25 * bulk, .43, 0, 1.2, .7, 1); torso.add(p2);
  }
  if (o.chain) {
    const ch = tinted(MAT.metal, 0x77736a);
    const cm = cyl(.235 * bulk, .21, .5, 12, ch, 0, .2, 0); cm.scale.z = .92; torso.add(cm);
  }

  function arm(side) {
    const s = side === 1 ? 1 : -1;
    const g = new THREE.Group(); g.position.set(s * .27 * bulk, 1.47, 0); body.add(g);
    const shoulder = sph(.105 * bulk, tunic, 0, 0, 0, 1.1, .8, 1); g.add(shoulder);
    const upper = cyl(.072 * bulk, .062 * bulk, .34, 8, tunic, 0, -.2, 0); g.add(upper);
    g.add(ring(.07 * bulk, .008, tunicDark, 0, -.35, 0));
    const fore = new THREE.Group(); fore.position.y = -.37; g.add(fore);
    fore.add(cyl(.06 * bulk, .052 * bulk, .31, 8, o.sleeves === false ? skin : tunicDark, 0, -.16, 0));
    if (o.bracer) fore.add(cyl(.065, .06, .16, 8, MAT.leather, 0, -.22, 0));
    if (o.armor) fore.add(cyl(.068, .058, .17, 8, MAT.iron, 0, -.19, 0));
    const hand = new THREE.Group(); hand.position.y = -.34; fore.add(hand);
    hand.add(sph(.055, skin, 0, -.01, 0, .9, 1.2, .7));
    for (let f = 0; f < 3; f++) hand.add(box(.015, .07, .018, skin, (f - 1) * .025, -.06, .01));
    return { g, fore, hand };
  }
  const la = arm(-1), ra = arm(1);
  const leftArm = la.g, rightArm = ra.g;

  function leg(side) {
    const s = side === 1 ? 1 : -1;
    const g = new THREE.Group(); g.position.set(s * .11, .91, 0); body.add(g);
    g.add(cyl(.085, .075, .42, 8, trouser, 0, -.2, 0));
    g.add(ring(.078, .009, tunicDark, 0, -.4, 0));
    const lower = new THREE.Group(); lower.position.y = -.41; g.add(lower);
    lower.add(cyl(.07, .055, .39, 8, trouser, 0, -.18, 0));
    lower.add(cyl(.075, .085, .16, 8, boot, 0, -.38, 0));
    lower.add(box(.11, .08, .23, boot, 0, -.45, .05));
    return { g, lower };
  }
  const ll = leg(-1), rl = leg(1);

  // head
  const headG = new THREE.Group(); headG.position.y = 1.7; body.add(headG);
  headG.add(cyl(.065, .075, .12, 8, skin, 0, -.08, 0));
  const skull = sph(.125, skin, 0, .06, 0, 1, 1.16, .96); headG.add(skull);
  const jaw = sph(.09, skin, 0, -.02, .035, 1.05, .78, .95); headG.add(jaw);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.028, .1, 5), skin); nose.position.set(0, .04, .13); nose.rotation.x = Math.PI / 2; nose.castShadow = true; headG.add(nose);
  const noseTip = sph(.026, skin, 0, .025, .17, 1.1, .8, .9); headG.add(noseTip);
  // eyes
  for (const s of [-1, 1]) {
    const white = sph(.026, new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: .35 }), s * .048, .075, .104, 1, .8, .5); headG.add(white);
    headG.add(sph(.012, new THREE.MeshStandardMaterial({ color: o.eye ?? 0x2b1d12, roughness: .25 }), s * .05, .074, .124, 1, 1, .5));
    const brow = box(.058, .012, .02, hair, s * .05, .105, .115); brow.rotation.z = s * -.08; headG.add(brow);
    // eye crease
    headG.add(box(.052, .006, .006, tinted(MAT.skin, 0x9f6e50), s * .05, .053, .116));
    const ear = sph(.026, skin, s * .126, .06, .01, .5, 1.2, .8); headG.add(ear);
  }
  const mouth = box(.062, .008, .012, tinted(MAT.skin, 0x7d4437), 0, -.028, .119); headG.add(mouth);
  headG.add(box(.055, .012, .008, tinted(MAT.skin, 0x8e5d45), 0, -.006, .121));
  // nasolabial creases
  for (const s of [-1, 1]) { const cr = box(.006, .045, .006, tinted(MAT.skin, 0x9a654c), s * .042, -.005, .119); cr.rotation.z = s * .35; headG.add(cr); }
  // hair
  if (o.hairStyle !== 'bald') {
    const hg = new THREE.Group(); headG.add(hg);
    if (o.hairStyle === 'cap') {
      const cap = tinted(MAT.cloth, 0x151413);
      hg.add(sph(.135, cap, 0, .11, -.005, 1.05, .72, 1.02));
      const brim = box(.22, .018, .13, cap, 0, .08, .1); brim.rotation.x = -.08; hg.add(brim);
    } else {
      const n = 10;
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2;
        const h = sph(.055 + (i % 3) * .008, hair, Math.cos(a) * .1, .16 + Math.sin(i * 2.1) * .012, Math.sin(a) * .075 - .01, 1.2, .8, 1.1); hg.add(h);
      }
      hg.add(sph(.12, hair, 0, .16, -.02, 1.02, .62, 1));
      if (o.hairStyle === 'long') hg.add(box(.17, .22, .08, hair, 0, .03, -.09));
    }
  }
  if (o.beard) {
    const bm = tinted(MAT.cloth, o.beardColor ?? hairCol);
    const b = sph(.092, bm, 0, -.045, .055, 1.03, .82, .72); b.scale.y = .7; headG.add(b);
    headG.add(box(.12, .025, .02, bm, 0, -.11, .095));
  }
  if (o.moustache) {
    const mm = tinted(MAT.cloth, o.beardColor ?? hairCol);
    headG.add(box(.075, .014, .018, mm, 0, -.006, .125));
  }
  if (o.hat === 'helmet') {
    const helm = new THREE.Mesh(new THREE.SphereGeometry(.145, 14, 10, 0, Math.PI * 2, 0, Math.PI * .62), MAT.iron);
    helm.position.y = .1; helm.castShadow = true; headG.add(helm);
    headG.add(box(.02, .11, .02, MAT.iron, 0, .02, .14));
    headG.add(cyl(.15, .15, .02, 14, MAT.iron, 0, .08, 0));
  } else if (o.hat === 'hood') {
    const hood = tinted(MAT.cloth, o.cloak ?? 0x3b3428);
    const hm = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 10, 0, Math.PI * 2, 0, Math.PI * .72), hood);
    hm.position.y = .1; hm.scale.z = 1.1; headG.add(hm);
    headG.add(box(.2, .24, .08, hood, 0, -.04, -.12));
  } else if (o.hat === 'straw') {
    headG.add(cyl(.23, .25, .02, 14, MAT.thatch, 0, .12, 0));
    headG.add(cyl(.1, .13, .1, 12, MAT.thatch, 0, .17, 0));
  } else if (o.hat === 'coif') {
    const coif = tinted(MAT.cloth, 0xcfc3a5);
    headG.add(sph(.138, coif, 0, .07, 0, 1.03, 1.05, 1.02));
    headG.add(box(.19, .14, .1, coif, 0, -.04, -.06));
  }

  // weapon in right hand
  let weapon = null;
  if (o.weapon) {
    weapon = makeWeaponMesh(o.weapon);
    weapon.position.set(0, -.02, .02);
    weapon.rotation.set(-.15, 0, -.12);
    ra.hand.add(weapon);
  }
  // side gear
  if (o.shield) {
    const sh = new THREE.Group();
    const board = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .045, 14), MAT.wood); board.rotation.z = Math.PI / 2; sh.add(board);
    sh.add(ring(.26, .014, MAT.iron, 0, 0, 0, 0)); sh.add(sph(.04, MAT.iron, 0, 0, .03));
    sh.position.set(-.16, 1.1, .12); sh.rotation.y = -.4; body.add(sh);
  }
  if (o.satchel) {
    body.add(box(.22, .18, .1, MAT.leather, -.25, 1.0, -.02));
    const strap = box(.035, .62, .02, MAT.leather, -.12, 1.25, .17); strap.rotation.z = .28; body.add(strap);
  }

  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const parts = { body, hips, torso, headG, leftArm, rightArm, la, ra, leftLeg: ll.g, rightLeg: rl.g, ll, rl, weapon };
  const api = {
    group: root, parts, opts: o, dead: false, attackT: 0, hurtT: 0, walkPhase: Math.random() * 10,
    update(dt, speed = 0) {
      if (this.dead) return;
      this.walkPhase += dt * (2.2 + speed * 3.2);
      const amp = Math.min(1, speed / 2.4);
      const sw = Math.sin(this.walkPhase) * .55 * amp;
      parts.leftLeg.rotation.x = sw; parts.rightLeg.rotation.x = -sw;
      parts.ll.lower.rotation.x = Math.max(0, -sw) * .6; parts.rl.lower.rotation.x = Math.max(0, sw) * .6;
      parts.leftArm.rotation.x = -sw * .7; parts.rightArm.rotation.x = sw * .7;
      parts.leftArm.rotation.z = -.04; parts.rightArm.rotation.z = .04;
      parts.body.position.y = Math.abs(Math.sin(this.walkPhase * 2)) * .025 * amp;
      parts.torso.rotation.z = Math.sin(this.walkPhase) * .018 * amp;
      if (this.attackT > 0) {
        this.attackT -= dt;
        const p = 1 - Math.max(0, this.attackT) / .42;
        parts.rightArm.rotation.x = -2.2 + p * 3.4;
        parts.rightArm.rotation.z = .1 + p * .5;
      }
      if (this.hurtT > 0) { this.hurtT -= dt; parts.torso.rotation.x = Math.sin(this.hurtT * 40) * .08; }
      else parts.torso.rotation.x = 0;
      // idle breath
      parts.torso.position.y = Math.sin(this.walkPhase * .45) * .006;
    },
    attack() { this.attackT = .42; },
    hurt() { this.hurtT = .28; },
    die() {
      this.dead = true; this.deathT = 0;
      const start = { x: root.rotation.x, y: root.position.y };
      const fall = () => {
        this.deathT += .016;
        root.rotation.x = Math.min(Math.PI / 2, this.deathT * 4);
        root.position.y = Math.max(-.1, -.25 * Math.min(1, this.deathT * 3));
        parts.leftArm.rotation.z = -.6; parts.rightArm.rotation.z = .6;
        if (this.deathT < .8) requestAnimationFrame(fall);
      };
      fall();
    },
    faceTo(x, z) { const a = Math.atan2(x - root.position.x, z - root.position.z); root.rotation.y = a; },
    setVisible(v) { root.visible = v; }
  };
  root.userData.api = api;
  root.userData.kind = 'human';
  return api;
}

export function createHorse(o = {}) {
  const root = new THREE.Group();
  const coat = tinted(MAT.cloth, o.color ?? 0x4a2f1d);
  const coatDark = tinted(MAT.cloth, new THREE.Color(o.color ?? 0x4a2f1d).multiplyScalar(.55).getHex());
  const mane = tinted(MAT.cloth, o.mane ?? 0x1c1510);
  const leather = MAT.leatherDark;
  const body = new THREE.Group(); body.position.y = 1.08; root.add(body);
  const barrel = sph(.42, coat, 0, 0, 0, 1.1, .72, 1.65); body.add(barrel);
  body.add(sph(.34, coat, 0, .08, .56, 1.05, .95, .95));
  body.add(sph(.32, coat, 0, -.02, -.55, 1.02, .95, 1));
  const neck = cyl(.15, .24, .75, 9, coat, 0, .45, .76); neck.rotation.x = -.52; body.add(neck);
  const head = new THREE.Group(); head.position.set(0, .78, 1.02); body.add(head);
  head.add(box(.19, .23, .46, coat, 0, 0, .12));
  head.add(box(.14, .13, .26, coatDark, 0, -.05, .36));
  head.add(box(.08, .06, .05, mane, 0, .08, .42));
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(.045, .14, 5), coat); ear.position.set(s * .07, .16, -.02); ear.rotation.z = s * .12; head.add(ear);
    head.add(sph(.03, new THREE.MeshStandardMaterial({ color: 0x0c0907, roughness: .2 }), s * .075, .04, .18));
  }
  head.add(box(.13, .02, .03, mane, 0, -.08, .42));
  // mane
  for (let i = 0; i < 7; i++) body.add(box(.045, .16, .12, mane, 0, .52 + i * .05, .64 - i * .06));
  // tail
  const tail = new THREE.Group(); tail.position.set(0, .28, -.66); body.add(tail);
  for (let i = 0; i < 6; i++) tail.add(box(.05, .32, .06, mane, 0, -.12 - i * .035, -.04 - i * .02));
  // saddle
  const saddle = box(.48, .11, .58, leather, 0, .37, .02); body.add(saddle);
  saddle.add(ring(.05, .012, MAT.gold, 0, 0, 0, 0));
  body.add(box(.55, .03, .06, leather, 0, .3, .28));
  for (const s of [-1, 1]) {
    body.add(box(.02, .5, .03, leather, s * .3, -.02, .12));
    body.add(box(.02, .5, .03, leather, s * .3, -.02, -.14));
  }
  // legs
  const legs = [];
  for (const [x, z] of [[-.23, .42], [.23, .42], [-.23, -.46], [.23, -.46]]) {
    const g = new THREE.Group(); g.position.set(x, .92, z); body.add(g);
    g.add(cyl(.07, .055, .48, 7, coat, 0, -.22, 0));
    g.add(cyl(.055, .045, .44, 7, coatDark, 0, -.64, 0));
    g.add(cyl(.07, .09, .09, 7, mane, 0, -.88, 0));
    legs.push(g);
  }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = {
    group: root, parts: { body, head, tail, legs }, mounted: false, walkPhase: Math.random() * 10,
    update(dt, speed = 0) {
      this.walkPhase += dt * (1.2 + speed * 1.3);
      const amp = Math.min(.7, speed * .3);
      legs[0].rotation.x = Math.sin(this.walkPhase) * amp; legs[3].rotation.x = Math.sin(this.walkPhase) * amp;
      legs[1].rotation.x = -Math.sin(this.walkPhase) * amp; legs[2].rotation.x = -Math.sin(this.walkPhase) * amp;
      body.position.y = 1.08 + Math.abs(Math.sin(this.walkPhase * 2)) * .025 * Math.min(1, speed);
      head.rotation.x = Math.sin(this.walkPhase) * .05;
      tail.rotation.x = Math.sin(this.walkPhase * .7) * .1;
    },
    rear() { this.rearT = 1.2; }
  };
  root.userData.api = api; root.userData.kind = 'horse';
  return api;
}

export function createDog(o = {}) {
  const root = new THREE.Group();
  const fur = tinted(MAT.cloth, o.color ?? 0x4d3a26), dark = tinted(MAT.cloth, 0x241a11);
  const body = sph(.2, fur, 0, .42, 0, .85, .8, 1.5); root.add(body);
  const head = new THREE.Group(); head.position.set(0, .55, .32); root.add(head);
  head.add(sph(.13, fur, 0, 0, 0, .9, .9, 1.1));
  head.add(box(.11, .09, .16, fur, 0, -.03, .14));
  head.add(sph(.035, dark, 0, -.01, .23));
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(.055, .15, 4), dark); ear.position.set(s * .09, .09, -.01); ear.rotation.z = s * .2; head.add(ear);
    head.add(sph(.018, new THREE.MeshBasicMaterial({ color: 0x090705 }), s * .055, .02, .11));
  }
  const tail = new THREE.Group(); tail.position.set(0, .48, -.27); root.add(tail);
  tail.add(box(.04, .04, .3, fur, 0, .08, -.13));
  const legs = [];
  for (const [x, z] of [[-.12, .18], [.12, .18], [-.12, -.18], [.12, -.18]]) {
    const g = new THREE.Group(); g.position.set(x, .3, z); root.add(g);
    g.add(cyl(.04, .035, .28, 6, fur, 0, -.14, 0)); legs.push(g);
  }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = { group: root, phase: Math.random() * 9, alert: 0, update(dt, speed = 0) { this.phase += dt * (2 + speed * 4); const a = Math.min(.5, speed * .3); legs[0].rotation.x = Math.sin(this.phase) * a; legs[3].rotation.x = Math.sin(this.phase) * a; legs[1].rotation.x = -Math.sin(this.phase) * a; legs[2].rotation.x = -Math.sin(this.phase) * a; tail.rotation.y = Math.sin(this.phase * 2) * .5; } };
  root.userData.api = api; root.userData.kind = 'dog';
  return api;
}

export function createCat(o = {}) {
  const root = new THREE.Group();
  const fur = tinted(MAT.cloth, o.color ?? 0x5d5143), dark = tinted(MAT.cloth, 0x2d241b);
  root.add(sph(.12, fur, 0, .2, 0, .9, .8, 1.6));
  const head = new THREE.Group(); head.position.set(0, .28, .18); root.add(head);
  head.add(sph(.08, fur, 0, 0, 0, 1, .95, 1));
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.04, .09, 4), dark); ear.position.set(s * .055, .08, 0); head.add(ear); head.add(sph(.012, new THREE.MeshBasicMaterial({ color: 0xc9d47a }), s * .03, .01, .07)); }
  const tail = new THREE.Group(); tail.position.set(0, .24, -.16); root.add(tail); tail.add(box(.025, .025, .32, fur, 0, .08, -.14));
  const legs = [];
  for (const [x, z] of [[-.07, .09], [.07, .09], [-.07, -.09], [.07, -.09]]) { const g = new THREE.Group(); g.position.set(x, .14, z); root.add(g); g.add(cyl(.02, .018, .13, 5, fur, 0, -.06, 0)); legs.push(g); }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = { group: root, phase: Math.random() * 9, update(dt) { this.phase += dt * 2; legs[0].rotation.x = Math.sin(this.phase) * .2; tail.rotation.y = Math.sin(this.phase) * .4; } };
  root.userData.api = api; root.userData.kind = 'cat'; return api;
}

export function createChicken(o = {}) {
  const root = new THREE.Group();
  const white = tinted(MAT.cloth, o.color ?? 0xc7bda6), red = tinted(MAT.cloth, 0x8f2f20);
  root.add(sph(.13, white, 0, .26, 0, .9, .9, 1.1));
  const head = new THREE.Group(); head.position.set(0, .4, .1); root.add(head);
  head.add(sph(.06, white, 0, 0, 0)); head.add(box(.03, .05, .05, red, 0, .06, 0));
  const beak = new THREE.Mesh(new THREE.ConeGeometry(.02, .06, 4), new THREE.MeshStandardMaterial({ color: 0xc2943d })); beak.position.set(0, 0, .07); beak.rotation.x = Math.PI / 2; head.add(beak);
  for (const s of [-1, 1]) head.add(sph(.01, new THREE.MeshBasicMaterial({ color: 0x0a0805 }), s * .03, .02, .04));
  const legs = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * .04, .16, 0); root.add(g); g.add(cyl(.01, .01, .15, 4, new THREE.MeshStandardMaterial({ color: 0xa47a3a }), 0, -.06, 0)); legs.push(g); }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = { group: root, phase: Math.random() * 9, update(dt) { this.phase += dt * 4; legs[0].rotation.x = Math.sin(this.phase) * .5; legs[1].rotation.x = -Math.sin(this.phase) * .5; head.rotation.x = Math.sin(this.phase * .5) * .3; } };
  root.userData.api = api; root.userData.kind = 'chicken'; return api;
}

export function createSheep(o = {}) {
  const root = new THREE.Group();
  const wool = tinted(MAT.cloth, o.color ?? 0xd0c6ad), face = tinted(MAT.cloth, 0x3a3025);
  for (let i = 0; i < 7; i++) root.add(sph(.17, wool, Math.cos(i) * .12, .42 + Math.sin(i * 2) * .04, (i % 2 ? .12 : -.12) * (i % 3), 1, .9, 1));
  const head = new THREE.Group(); head.position.set(0, .48, .3); root.add(head);
  head.add(sph(.1, face, 0, 0, 0, .8, 1, 1.2));
  for (const s of [-1, 1]) { const ear = box(.1, .03, .05, face, s * .1, .02, 0); ear.rotation.z = s * .3; head.add(ear); }
  const legs = [];
  for (const [x, z] of [[-.12, .16], [.12, .16], [-.12, -.16], [.12, -.16]]) { const g = new THREE.Group(); g.position.set(x, .3, z); root.add(g); g.add(cyl(.03, .025, .28, 5, face, 0, -.14, 0)); legs.push(g); }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = { group: root, phase: Math.random() * 9, update(dt, speed = 0) { this.phase += dt * 2; const a = Math.min(.35, speed * .3); legs[0].rotation.x = Math.sin(this.phase) * a; legs[3].rotation.x = Math.sin(this.phase) * a; legs[1].rotation.x = -Math.sin(this.phase) * a; legs[2].rotation.x = -Math.sin(this.phase) * a; head.rotation.x = Math.sin(this.phase * .3) * .1; } };
  root.userData.api = api; root.userData.kind = 'sheep'; return api;
}

export function createCow(o = {}) {
  const root = new THREE.Group();
  const hide = tinted(MAT.cloth, o.color ?? 0x5b4230), dark = tinted(MAT.cloth, 0x241811);
  root.add(sph(.36, hide, 0, .72, 0, .9, .75, 1.5));
  root.add(sph(.15, dark, .22, .76, .12, 1, 1, 1.4));
  root.add(sph(.12, dark, -.2, .68, -.18, 1, 1, 1.2));
  const head = new THREE.Group(); head.position.set(0, .92, .58); root.add(head);
  head.add(box(.22, .2, .28, hide, 0, 0, .08));
  head.add(box(.14, .12, .12, dark, 0, -.05, .25));
  for (const s of [-1, 1]) { const horn = new THREE.Mesh(new THREE.ConeGeometry(.035, .16, 5), new THREE.MeshStandardMaterial({ color: 0xc6b993 })); horn.position.set(s * .1, .14, .04); horn.rotation.z = s * .5; head.add(horn); head.add(sph(.022, new THREE.MeshBasicMaterial({ color: 0x0a0805 }), s * .08, .03, .14)); }
  const legs = [];
  for (const [x, z] of [[-.22, .32], [.22, .32], [-.22, -.32], [.22, -.32]]) { const g = new THREE.Group(); g.position.set(x, .6, z); root.add(g); g.add(cyl(.06, .05, .55, 6, hide, 0, -.27, 0)); g.add(cyl(.06, .07, .1, 6, dark, 0, -.55, 0)); legs.push(g); }
  root.traverse(o2 => { if (o2.isMesh) { o2.castShadow = true; o2.receiveShadow = true; } });
  const api = { group: root, phase: Math.random() * 9, update(dt, speed = 0) { this.phase += dt * 1.4; const a = Math.min(.25, speed * .2); legs[0].rotation.x = Math.sin(this.phase) * a; legs[3].rotation.x = Math.sin(this.phase) * a; legs[1].rotation.x = -Math.sin(this.phase) * a; legs[2].rotation.x = -Math.sin(this.phase) * a; } };
  root.userData.api = api; root.userData.kind = 'cow'; return api;
}

export function createBird(o = {}) {
  const root = new THREE.Group();
  const col = tinted(MAT.cloth, o.color ?? 0x2c241d);
  root.add(sph(.06, col, 0, 0, 0, .8, .7, 1.6));
  const wings = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Group(); w.position.set(s * .04, 0, 0); root.add(w);
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(s * .35, .02); shape.lineTo(s * .18, -.1); shape.lineTo(0, -.04); shape.closePath();
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: col.color, side: THREE.DoubleSide })); mesh.rotation.x = -Math.PI / 2; w.add(mesh); wings.push(w);
  }
  root.traverse(o2 => { if (o2.isMesh) o2.castShadow = false; });
  const api = { group: root, phase: Math.random() * 9, update(dt) { this.phase += dt * 8; wings[0].rotation.z = Math.sin(this.phase) * .6; wings[1].rotation.z = -Math.sin(this.phase) * .6; } };
  root.userData.api = api; root.userData.kind = 'bird'; return api;
}

// 2D portraits for dialogue
export function drawPortrait(ctx, o = {}) {
  const w = ctx.canvas.width, h = ctx.canvas.height;
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#2b241a'); bg.addColorStop(1, '#0d0b08');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  // subtle rays
  ctx.globalAlpha = .08; ctx.fillStyle = '#c9a45c';
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(w / 2, h * .5); ctx.lineTo(i * w / 7, 0); ctx.lineTo(i * w / 7 + 30, 0); ctx.fill(); }
  ctx.globalAlpha = 1;
  const skin = o.skin ? '#' + new THREE.Color(o.skin).getHexString() : '#c99b79';
  const hair = o.hair ? '#' + new THREE.Color(o.hair).getHexString() : '#241a14';
  const tunic = o.tunic ? '#' + new THREE.Color(o.tunic).getHexString() : '#6b5e47';
  const cx = w / 2, cy = h * .46, r = w * .27;
  // shoulders
  ctx.fillStyle = tunic; ctx.beginPath(); ctx.ellipse(cx, h * 1.02, w * .44, h * .32, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(cx, h * 1.08, w * .3, h * .22, 0, 0, Math.PI * 2); ctx.fill();
  // neck
  ctx.fillStyle = skin; ctx.fillRect(cx - r * .32, cy + r * .7, r * .64, r * .7);
  // head
  ctx.beginPath(); ctx.ellipse(cx, cy, r * .82, r * 1.05, 0, 0, Math.PI * 2); ctx.fill();
  // shading
  const sh = ctx.createLinearGradient(cx - r, 0, cx + r, 0); sh.addColorStop(0, 'rgba(70,30,10,.35)'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(40,15,5,.28)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(cx, cy, r * .82, r * 1.05, 0, 0, Math.PI * 2); ctx.fill();
  // jaw shadow
  ctx.fillStyle = 'rgba(100,55,35,.18)'; ctx.beginPath(); ctx.ellipse(cx, cy + r * .62, r * .55, r * .25, 0, 0, Math.PI * 2); ctx.fill();
  // ears
  for (const s of [-1, 1]) { ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(cx + s * r * .8, cy + r * .05, r * .12, r * .2, 0, 0, 7); ctx.fill(); }
  // hair
  ctx.fillStyle = hair;
  ctx.beginPath(); ctx.ellipse(cx, cy - r * .48, r * .86, r * .62, 0, Math.PI, Math.PI * 2); ctx.fill();
  if (o.hairStyle === 'cap') {
    ctx.fillStyle = '#151413'; ctx.beginPath(); ctx.ellipse(cx, cy - r * .52, r * .88, r * .58, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - r * .9, cy - r * .5, r * 1.8, r * .18);
  } else {
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(cx + (i - 4) * r * .18, cy - r * .62 + Math.sin(i) * r * .08, r * .17, 0, 7); ctx.fill(); }
  }
  // brows
  ctx.strokeStyle = hair; ctx.lineWidth = r * .07; ctx.lineCap = 'round';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + s * r * .14, cy - r * .18); ctx.lineTo(cx + s * r * .52, cy - r * .24); ctx.stroke(); }
  // eyes
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#e8e0ce'; ctx.beginPath(); ctx.ellipse(cx + s * r * .31, cy - r * .02, r * .15, r * .09, 0, 0, 7); ctx.fill();
    ctx.fillStyle = o.eye ? '#' + new THREE.Color(o.eye).getHexString() : '#3a2618'; ctx.beginPath(); ctx.arc(cx + s * r * .31, cy - r * .02, r * .07, 0, 7); ctx.fill();
    ctx.fillStyle = '#0c0806'; ctx.beginPath(); ctx.arc(cx + s * r * .31, cy - r * .02, r * .032, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(cx + s * r * .29, cy - r * .05, r * .015, 0, 7); ctx.fill();
  }
  // nose
  ctx.strokeStyle = 'rgba(110,60,40,.6)'; ctx.lineWidth = r * .04;
  ctx.beginPath(); ctx.moveTo(cx, cy + r * .02); ctx.lineTo(cx - r * .06, cy + r * .28); ctx.lineTo(cx + r * .06, cy + r * .3); ctx.stroke();
  ctx.fillStyle = 'rgba(80,40,30,.35)'; ctx.beginPath(); ctx.ellipse(cx, cy + r * .32, r * .1, r * .04, 0, 0, 7); ctx.fill();
  // mouth
  ctx.strokeStyle = 'rgba(100,45,35,.75)'; ctx.lineWidth = r * .035;
  ctx.beginPath(); ctx.moveTo(cx - r * .18, cy + r * .52); ctx.quadraticCurveTo(cx, cy + r * .58, cx + r * .18, cy + r * .51); ctx.stroke();
  if (o.beard) {
    ctx.fillStyle = o.beardColor ? '#' + new THREE.Color(o.beardColor).getHexString() : hair;
    ctx.globalAlpha = .85; ctx.beginPath(); ctx.ellipse(cx, cy + r * .62, r * .58, r * .38, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(cx, cy + r * .5, r * .2, r * .12, 0, 0, 7); ctx.fill();
  }
  if (o.hat === 'helmet') { ctx.fillStyle = '#8f949a'; ctx.beginPath(); ctx.ellipse(cx, cy - r * .5, r * .92, r * .62, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(cx - r * .05, cy - r * .5, r * .1, r * .55); }
  // vignette
  const vg = ctx.createRadialGradient(cx, cy, r * .4, cx, cy, w * .7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.72)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
}
