import * as THREE from '../vendor/three.module.js';
import { materials, makeMat } from './textures.js';
import { rand } from './utils.js';

const clothMatCache = new Map();
function cloth(color, rough = 0.96) {
  const k = color + ':' + rough;
  if (!clothMatCache.has(k)) clothMatCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 }));
  return clothMatCache.get(k);
}
function skinMat(tone = 0xb98a68) { return makeMat(tone, { roughness: 0.8 }); }
function leatherMat(color = 0x6b4a2e) { return makeMat(color, { roughness: 0.78 }); }
function metalMat(color = 0xb9bcc2, rough = 0.4) { return makeMat(color, { roughness: rough, metalness: 0.75 }); }

function add(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = shadow; m.receiveShadow = true;
  parent.add(m);
  return m;
}

// ---------- Silahlar ----------
export function createWeapon(kind = 'sword', quality = 1) {
  const g = new THREE.Group();
  const M = materials();
  const steel = metalMat(quality > 1 ? 0xd6d9dd : 0xaeb3b9, 0.35);
  if (kind === 'sword' || kind === 'dagger') {
    const s = kind === 'dagger' ? 0.62 : 1;
    add(g, new THREE.BoxGeometry(0.012, 0.78 * s, 0.052 * s), steel, 0, 0.46 * s, 0);
    // keskin uç
    const tip = add(g, new THREE.ConeGeometry(0.031 * s, 0.11 * s, 4), steel, 0, 0.9 * s, 0);
    tip.rotation.y = Math.PI / 4; tip.scale.z = 0.35;
    add(g, new THREE.BoxGeometry(0.20, 0.024, 0.035), metalMat(0x6d6250, 0.5), 0, 0.065, 0);
    add(g, new THREE.CylinderGeometry(0.017, 0.019, 0.16 * s, 7), leatherMat(0x3a2a1c), 0, -0.01, 0);
    add(g, new THREE.SphereGeometry(0.032, 8, 6), metalMat(0x8a7748, 0.35), 0, -0.1 * s, 0);
  } else if (kind === 'axe') {
    add(g, new THREE.CylinderGeometry(0.019, 0.023, 0.78, 7), M.wood, 0, 0.3, 0);
    const head = add(g, new THREE.BoxGeometry(0.05, 0.24, 0.20), steel, 0, 0.62, 0.09);
    head.rotation.z = 0.05;
    add(g, new THREE.CylinderGeometry(0.028, 0.032, 0.06, 7), metalMat(0x6d6250, 0.5), 0, 0.62, 0);
    add(g, new THREE.ConeGeometry(0.035, 0.10, 4), steel, 0, 0.76, 0.03);
  } else if (kind === 'mace') {
    add(g, new THREE.CylinderGeometry(0.018, 0.022, 0.62, 7), M.wood, 0, 0.25, 0);
    add(g, new THREE.SphereGeometry(0.075, 8, 6), steel, 0, 0.6, 0);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      add(g, new THREE.ConeGeometry(0.02, 0.06, 4), steel, Math.cos(a) * 0.08, 0.6, Math.sin(a) * 0.08, Math.PI / 2, 0, -a);
    }
  } else if (kind === 'spear') {
    add(g, new THREE.CylinderGeometry(0.017, 0.02, 1.9, 6), M.wood, 0, 0.8, 0);
    add(g, new THREE.ConeGeometry(0.04, 0.26, 5), steel, 0, 1.82, 0);
    add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.06, 6), leatherMat(), 0, 1.64, 0);
  } else if (kind === 'bow') {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push(new THREE.Vector3(0, (t - 0.5) * 1.25, -Math.sin(t * Math.PI) * 0.18));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    add(g, new THREE.TubeGeometry(curve, 12, 0.014, 5), M.darkWood, 0, 0, 0);
    const string = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.62, 0), new THREE.Vector3(0, 0.62, 0)]), new THREE.LineBasicMaterial({ color: 0xcbbfa4 }));
    g.add(string);
    add(g, new THREE.CylinderGeometry(0.026, 0.022, 0.22, 6), leatherMat(0x4a3320), 0, 0.02, 0);
  } else if (kind === 'staff') {
    add(g, new THREE.CylinderGeometry(0.024, 0.028, 1.7, 7), M.wood, 0, 0.7, 0);
    add(g, new THREE.TorusGeometry(0.05, 0.014, 5, 10), metalMat(0x8a7748), 0, 1.6, 0, Math.PI / 2);
  } else if (kind === 'torch') {
    add(g, new THREE.CylinderGeometry(0.025, 0.03, 0.55, 6), M.wood, 0, 0.2, 0);
    add(g, new THREE.CylinderGeometry(0.045, 0.03, 0.12, 6), cloth(0x4a3520), 0, 0.5, 0);
    const flame = add(g, new THREE.ConeGeometry(0.07, 0.24, 6), M.flame, 0, 0.66, 0, 0, 0, 0, false);
    flame.material = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const core = add(g, new THREE.ConeGeometry(0.035, 0.15, 6), new THREE.MeshBasicMaterial({ color: 0xfff0b0 }), 0, 0.64, 0, 0, 0, 0, false);
    g.userData.flame = flame; g.userData.core = core;
  } else if (kind === 'hammer') {
    add(g, new THREE.CylinderGeometry(0.016, 0.02, 0.55, 7), M.wood, 0, 0.2, 0);
    add(g, new THREE.BoxGeometry(0.08, 0.09, 0.2), metalMat(0x555a5f, 0.6), 0, 0.48, 0.02);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return g;
}

function createShield(color = 0x7a2222) {
  const g = new THREE.Group();
  const M = materials();
  const shape = new THREE.Shape();
  shape.moveTo(-0.24, 0.24); shape.lineTo(0.24, 0.24); shape.lineTo(0.24, -0.06);
  shape.quadraticCurveTo(0.20, -0.34, 0, -0.44); shape.quadraticCurveTo(-0.20, -0.34, -0.24, -0.06);
  shape.lineTo(-0.24, 0.24);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 });
  const base = new THREE.Mesh(geo, cloth(color));
  base.castShadow = true; g.add(base);
  add(g, new THREE.BoxGeometry(0.03, 0.5, 0.02), metalMat(0x6d6a60, 0.6), 0, -0.05, 0.05);
  add(g, new THREE.SphereGeometry(0.05, 8, 6), metalMat(0x8a7748, 0.4), 0, 0.0, 0.05);
  return g;
}

// ---------- İnsan ----------
export function createHumanoid(opts = {}) {
  const M = materials();
  const o = {
    skin: 0xb98a68, hair: 0x2e2118, hairStyle: 'short', beard: false, female: false,
    tunic: 0x6b5a3e, trousers: 0x3f382e, cloak: null, hood: false, apron: null,
    armor: 'none', helmet: 'none', boots: 0x3a2b1e, gloves: false, belt: 0x4a3524,
    weapon: 'none', shield: false, shieldColor: 0x7a2222, scale: 1, hat: null,
    ...opts
  };
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(o.scale);
  root.add(body);
  const skin = skinMat(o.skin);
  const clothTop = cloth(o.tunic);
  const clothPants = cloth(o.trousers);
  const bootM = leatherMat(o.boots);
  const beltM = leatherMat(o.belt);

  // bacaklar
  const legL = new THREE.Group(); legL.position.set(0.105, 0.9, 0); body.add(legL);
  const legR = new THREE.Group(); legR.position.set(-0.105, 0.9, 0); body.add(legR);
  for (const [leg, side] of [[legL, 1], [legR, -1]]) {
    const thigh = add(leg, new THREE.CylinderGeometry(0.085, 0.072, 0.42, 7), clothPants, 0, -0.2, 0);
    const knee = new THREE.Group(); knee.position.set(0, -0.41, 0); leg.add(knee);
    add(knee, new THREE.CylinderGeometry(0.069, 0.055, 0.36, 7), clothPants, 0, -0.18, 0);
    const ankle = new THREE.Group(); ankle.position.set(0, -0.36, 0); knee.add(ankle);
    add(ankle, new THREE.BoxGeometry(0.115, 0.15, 0.16), bootM, 0, -0.02, 0.01);
    add(ankle, new THREE.BoxGeometry(0.12, 0.09, 0.27), bootM, 0, -0.075, 0.06);
    leg.userData.knee = knee; leg.userData.ankle = ankle;
    if (o.armor === 'mail') add(leg, new THREE.CylinderGeometry(0.095, 0.075, 0.34, 7), M.mail, 0, -0.14, 0);
  }

  // gövde
  const torso = new THREE.Group(); torso.position.set(0, 0.9, 0); body.add(torso);
  add(torso, new THREE.CylinderGeometry(0.185, 0.145, 0.5, 8), clothTop, 0, 0.28, 0);
  add(torso, new THREE.CylinderGeometry(0.145, 0.19, 0.25, 8), clothTop, 0, 0.04, 0);
  // gömlek yakası
  add(torso, new THREE.CylinderGeometry(0.1, 0.13, 0.09, 8), cloth(0xd0c6ad), 0, 0.51, 0);
  // kemer
  add(torso, new THREE.CylinderGeometry(0.168, 0.168, 0.065, 8), beltM, 0, 0.02, 0);
  add(torso, new THREE.BoxGeometry(0.055, 0.05, 0.02), metalMat(0x9b7b3f, 0.4), 0, 0.02, 0.17);
  // kıyafet kırışıklıkları
  for (let i = 0; i < 5; i++) {
    add(torso, new THREE.BoxGeometry(0.015, 0.11 + rand(0, 0.08), 0.008), cloth(0x000000), 0.06 - i * 0.03, 0.18 + rand(-0.06, 0.1), 0.155, 0, 0, rand(-0.2, 0.2), false).material = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.13 });
  }
  if (o.apron) {
    add(torso, new THREE.BoxGeometry(0.3, 0.5, 0.02), leatherMat(o.apron), 0, 0.02, 0.16);
  }
  if (o.armor === 'mail') {
    add(torso, new THREE.CylinderGeometry(0.2, 0.17, 0.46, 8), M.mail, 0, 0.28, 0);
    add(torso, new THREE.CylinderGeometry(0.2, 0.21, 0.2, 8), M.mail, 0, 0.05, 0);
  } else if (o.armor === 'leather') {
    add(torso, new THREE.CylinderGeometry(0.196, 0.16, 0.4, 8), leatherMat(0x5a3a24), 0, 0.28, 0);
    add(torso, new THREE.BoxGeometry(0.34, 0.05, 0.22), leatherMat(0x6d4a2c), 0, 0.42, 0);
  } else if (o.armor === 'plate') {
    add(torso, new THREE.CylinderGeometry(0.205, 0.175, 0.44, 8), metalMat(0xaeb4bb, 0.32), 0, 0.29, 0);
    add(torso, new THREE.SphereGeometry(0.1, 8, 6), metalMat(0xc4c9ce, 0.3), 0.16, 0.44, 0);
    add(torso, new THREE.SphereGeometry(0.1, 8, 6), metalMat(0xc4c9ce, 0.3), -0.16, 0.44, 0);
  }
  // omuz pelerini / yaka
  if (o.cloak) {
    const cloak = new THREE.Group(); torso.add(cloak);
    const cg = new THREE.CylinderGeometry(0.22, 0.36, 0.72, 10, 1, true, Math.PI * 0.15, Math.PI * 0.7);
    const cm = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: o.cloak, roughness: 0.98, side: THREE.DoubleSide }));
    cm.position.set(0, 0.12, 0); cm.rotation.y = Math.PI; cm.castShadow = true; cloak.add(cm);
    add(torso, new THREE.TorusGeometry(0.14, 0.02, 5, 12), metalMat(0x8a7748, 0.5), 0, 0.48, 0, Math.PI / 2);
  }

  // kollar
  const armL = new THREE.Group(); armL.position.set(0.215, 0.48, 0); torso.add(armL);
  const armR = new THREE.Group(); armR.position.set(-0.215, 0.48, 0); torso.add(armR);
  for (const [arm, side] of [[armL, 1], [armR, -1]]) {
    add(arm, new THREE.SphereGeometry(0.082, 7, 6), clothTop, 0, 0, 0);
    add(arm, new THREE.CylinderGeometry(0.075, 0.06, 0.3, 7), o.armor === 'mail' ? M.mail : clothTop, 0, -0.16, 0);
    const elbow = new THREE.Group(); elbow.position.set(0, -0.31, 0); arm.add(elbow);
    add(elbow, new THREE.CylinderGeometry(0.058, 0.048, 0.27, 7), o.armor === 'mail' ? M.mail : clothTop, 0, -0.14, 0);
    const wrist = new THREE.Group(); wrist.position.set(0, -0.28, 0); elbow.add(wrist);
    const hand = add(wrist, new THREE.BoxGeometry(0.072, 0.105, 0.055), o.gloves ? leatherMat(0x3d2a1c) : skin, 0, -0.045, 0);
    add(wrist, new THREE.BoxGeometry(0.03, 0.06, 0.04), o.gloves ? leatherMat(0x3d2a1c) : skin, side * 0.035, -0.03, 0.01, 0, 0, side * 0.4);
    arm.userData.elbow = elbow; arm.userData.wrist = wrist; arm.userData.hand = hand;
  }

  // baş
  const headG = new THREE.Group(); headG.position.set(0, 0.61, 0); torso.add(headG);
  add(headG, new THREE.CylinderGeometry(0.052, 0.062, 0.1, 7), skin, 0, -0.04, 0);
  const head = add(headG, new THREE.SphereGeometry(0.113, 12, 10), skin, 0, 0.055, 0);
  head.scale.set(0.94, 1.12, 0.95);
  // çene
  const jaw = add(headG, new THREE.BoxGeometry(0.13, 0.09, 0.12), skin, 0, -0.02, 0.022);
  jaw.geometry.translate(0, 0, 0);
  // elmacık
  add(headG, new THREE.SphereGeometry(0.032, 6, 5), skin, 0.072, 0.055, 0.055, 0, 0, 0, false);
  add(headG, new THREE.SphereGeometry(0.032, 6, 5), skin, -0.072, 0.055, 0.055, 0, 0, 0, false);
  // burun
  add(headG, new THREE.ConeGeometry(0.026, 0.075, 4), skin, 0, 0.035, 0.115, Math.PI / 2.15);
  // gözler
  for (const s of [-1, 1]) {
    add(headG, new THREE.SphereGeometry(0.0165, 6, 5), M.white, s * 0.042, 0.075, 0.095, 0, 0, 0, false);
    add(headG, new THREE.SphereGeometry(0.009, 5, 4), M.eye, s * 0.042, 0.075, 0.107, 0, 0, 0, false);
    add(headG, new THREE.BoxGeometry(0.042, 0.009, 0.012), cloth(o.hair), s * 0.043, 0.102, 0.099, 0, 0, s * 0.1, false);
  }
  // ağız
  add(headG, new THREE.BoxGeometry(0.045, 0.008, 0.012), makeMat(0x6a3b32, { roughness: 0.7 }), 0, -0.032, 0.103, 0, 0, 0, false);
  // kulaklar
  add(headG, new THREE.SphereGeometry(0.026, 6, 5), skin, 0.105, 0.05, 0, 0, 0, 0.2, false).scale.set(0.5, 1.2, 0.8);
  add(headG, new THREE.SphereGeometry(0.026, 6, 5), skin, -0.105, 0.05, 0, 0, 0, -0.2, false).scale.set(0.5, 1.2, 0.8);
  // saç
  const hairMat = cloth(o.hair);
  if (o.hairStyle !== 'bald') {
    const cap = add(headG, new THREE.SphereGeometry(0.121, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat, 0, 0.06, -0.006);
    cap.scale.set(1, 1.06, 1.02);
    if (o.hairStyle === 'long') {
      add(headG, new THREE.BoxGeometry(0.19, 0.3, 0.09), hairMat, 0, -0.06, -0.08);
      add(headG, new THREE.BoxGeometry(0.06, 0.22, 0.06), hairMat, 0.095, -0.03, 0.0);
      add(headG, new THREE.BoxGeometry(0.06, 0.22, 0.06), hairMat, -0.095, -0.03, 0.0);
    } else if (o.hairStyle === 'messy') {
      for (let i = 0; i < 7; i++) add(headG, new THREE.ConeGeometry(0.03, 0.07, 4), hairMat, rand(-0.08, 0.08), 0.16, rand(-0.06, 0.06), rand(-0.4, 0.4), 0, rand(-0.4, 0.4), false);
    }
  }
  if (o.female && o.hairStyle === 'short') {
    add(headG, new THREE.BoxGeometry(0.16, 0.13, 0.06), hairMat, 0, -0.02, -0.1);
  }
  // sakal
  if (o.beard) {
    const bm = cloth(o.beardColor || o.hair);
    const beard = add(headG, new THREE.ConeGeometry(0.085, 0.15, 7), bm, 0, -0.09, 0.045, 0.18);
    beard.scale.z = 0.75;
    add(headG, new THREE.BoxGeometry(0.15, 0.035, 0.03), bm, 0, 0.0, 0.09);
    add(headG, new THREE.BoxGeometry(0.035, 0.05, 0.02), bm, 0, -0.065, 0.115);
  }
  // başlıklar
  if (o.hat === 'straw') {
    add(headG, new THREE.CylinderGeometry(0.3, 0.32, 0.025, 12), M.straw, 0, 0.15, 0);
    add(headG, new THREE.CylinderGeometry(0.11, 0.14, 0.11, 10), M.straw, 0, 0.21, 0);
  } else if (o.hat === 'cap') {
    add(headG, new THREE.SphereGeometry(0.125, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), cloth(0x5a3d28), 0, 0.09, 0);
  } else if (o.hat === 'hood') {
    const hood = add(headG, new THREE.SphereGeometry(0.15, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.72), cloth(o.hoodColor || 0x4b4636), 0, 0.04, -0.01);
    hood.scale.set(1, 1.06, 1.08);
    add(headG, new THREE.BoxGeometry(0.2, 0.2, 0.12), cloth(o.hoodColor || 0x4b4636), 0, -0.02, -0.09);
  }
  if (o.helmet === 'kettle') {
    add(headG, new THREE.SphereGeometry(0.13, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), metalMat(0x9ba0a5, 0.4), 0, 0.07, 0);
    add(headG, new THREE.CylinderGeometry(0.22, 0.23, 0.018, 12), metalMat(0x9ba0a5, 0.4), 0, 0.11, 0.01);
  } else if (o.helmet === 'nasal') {
    add(headG, new THREE.SphereGeometry(0.125, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.58), metalMat(0xa7acb1, 0.38), 0, 0.06, 0);
    add(headG, new THREE.BoxGeometry(0.022, 0.14, 0.03), metalMat(0xa7acb1, 0.38), 0, 0.02, 0.11);
    add(headG, new THREE.CylinderGeometry(0.135, 0.135, 0.03, 12), leatherMat(0x3d2a1c), 0, 0.0, 0);
  } else if (o.helmet === 'great') {
    add(headG, new THREE.CylinderGeometry(0.12, 0.13, 0.24, 10), metalMat(0xb2b7bc, 0.35), 0, 0.06, 0);
    add(headG, new THREE.BoxGeometry(0.18, 0.018, 0.03), metalMat(0x6d6250, 0.5), 0, 0.075, 0.11);
    add(headG, new THREE.BoxGeometry(0.03, 0.16, 0.02), metalMat(0x6d6250, 0.5), 0, 0.0, 0.112);
  }

  // ellerinde silah / kalkan
  const weaponMount = new THREE.Group();
  weaponMount.position.set(0, -0.055, 0.015);
  weaponMount.rotation.set(Math.PI * 0.5, 0, 0);
  armR.userData.wrist.add(weaponMount);
  if (o.weapon !== 'none') weaponMount.add(createWeapon(o.weapon));
  if (o.shield) {
    const sh = createShield(o.shieldColor);
    sh.position.set(0.02, -0.08, 0.04);
    sh.rotation.set(0.2, Math.PI / 2, 0.1);
    armL.userData.wrist.add(sh);
  }

  root.userData = {
    body, torso, head: headG, armL, armR, legL, legR, weaponMount,
    weapon: o.weapon, shield: o.shield, opts: o,
    height: 1.78 * o.scale
  };
  root.traverse(m => { if (m.isMesh) { m.castShadow = m.castShadow !== false; m.receiveShadow = true; } });
  return root;
}

// ---------- At ----------
export function createHorse(color = 0x4a2f1d) {
  const g = new THREE.Group();
  const bodyG = new THREE.Group(); g.add(bodyG);
  const hide = makeMat(color, { roughness: 0.85 });
  const dark = makeMat(0x241811, { roughness: 0.9 });
  const M = materials();
  const body = add(bodyG, new THREE.CapsuleGeometry(0.36, 0.85, 4, 8), hide, 0, 1.18, 0, 0, 0, Math.PI / 2);
  body.scale.set(1, 1.18, 1.0);
  add(bodyG, new THREE.CylinderGeometry(0.3, 0.36, 0.5, 8), hide, 0, 1.22, -0.5, 0.15, 0, 0);
  // boyun
  const neck = new THREE.Group(); neck.position.set(0, 1.38, 0.52); bodyG.add(neck);
  add(neck, new THREE.CylinderGeometry(0.17, 0.25, 0.66, 7), hide, 0, 0.18, 0.1, -0.55, 0, 0);
  const headG = new THREE.Group(); headG.position.set(0, 0.47, 0.32); neck.add(headG);
  add(headG, new THREE.BoxGeometry(0.2, 0.23, 0.48), hide, 0, 0, 0.16, 0.1);
  add(headG, new THREE.BoxGeometry(0.15, 0.16, 0.16), hide, 0, -0.04, 0.42, 0.2);
  add(headG, new THREE.BoxGeometry(0.13, 0.05, 0.18), dark, 0, -0.11, 0.39, 0.2);
  add(headG, new THREE.ConeGeometry(0.035, 0.1, 4), hide, 0.06, 0.13, 0.02, 0, 0, -0.2);
  add(headG, new THREE.ConeGeometry(0.035, 0.1, 4), hide, -0.06, 0.13, 0.02, 0, 0, 0.2);
  add(headG, new THREE.SphereGeometry(0.022, 6, 5), M.eye, 0.09, 0.03, 0.23, 0, 0, 0, false);
  add(headG, new THREE.SphereGeometry(0.022, 6, 5), M.eye, -0.09, 0.03, 0.23, 0, 0, 0, false);
  // yele
  for (let i = 0; i < 8; i++) {
    add(bodyG, new THREE.ConeGeometry(0.035, 0.22, 4), dark, 0, 1.55 - i * 0.04, 0.18 + i * 0.05, 0.5, 0, 0, false);
  }
  // kuyruk
  const tail = new THREE.Group(); tail.position.set(0, 1.32, -0.85); bodyG.add(tail);
  add(tail, new THREE.CylinderGeometry(0.03, 0.09, 0.75, 5), dark, 0, -0.3, 0, 0.2);
  // eyer
  add(bodyG, new THREE.BoxGeometry(0.46, 0.12, 0.52), leatherMat(0x4a2f1c), 0, 1.56, 0.0);
  add(bodyG, new THREE.BoxGeometry(0.5, 0.05, 0.12), leatherMat(0x6d4a2c), 0, 1.52, 0.24);
  add(bodyG, new THREE.CylinderGeometry(0.035, 0.035, 0.14, 6), metalMat(0x9b7b3f), 0.24, 1.54, 0.05, 0, 0, Math.PI / 2);
  add(bodyG, new THREE.CylinderGeometry(0.035, 0.035, 0.14, 6), metalMat(0x9b7b3f), -0.24, 1.54, 0.05, 0, 0, Math.PI / 2);
  // bacaklar
  const legs = [];
  for (const [x, z] of [[0.24, 0.48], [-0.24, 0.48], [0.24, -0.52], [-0.24, -0.52]]) {
    const leg = new THREE.Group(); leg.position.set(x, 1.12, z); bodyG.add(leg);
    add(leg, new THREE.CylinderGeometry(0.09, 0.06, 0.55, 6), hide, 0, -0.27, 0);
    const knee = new THREE.Group(); knee.position.set(0, -0.53, 0); leg.add(knee);
    add(knee, new THREE.CylinderGeometry(0.055, 0.04, 0.5, 6), hide, 0, -0.25, 0);
    add(knee, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 6), dark, 0, -0.52, 0.02);
    leg.userData.knee = knee;
    legs.push(leg);
  }
  g.userData = { legs, neck, head: headG, tail, body: bodyG };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

// ---------- Vahşi yaşam ----------
export function createDeer(scale = 1) {
  const g = new THREE.Group();
  const fur = makeMat(0x7a5a35, { roughness: 0.95 });
  const light = makeMat(0xb59a70, { roughness: 0.95 });
  const dark = makeMat(0x2c2117, { roughness: 0.9 });
  add(g, new THREE.CapsuleGeometry(0.26, 0.62, 4, 7), fur, 0, 0.98, 0, 0, 0, Math.PI / 2).scale.set(1, 1.1, 1);
  const neck = new THREE.Group(); neck.position.set(0, 1.05, 0.48); g.add(neck);
  add(neck, new THREE.CylinderGeometry(0.11, 0.17, 0.55, 6), fur, 0, 0.22, 0.06, -0.35);
  const head = new THREE.Group(); head.position.set(0, 0.48, 0.15); neck.add(head);
  add(head, new THREE.BoxGeometry(0.17, 0.19, 0.34), fur, 0, 0, 0.12);
  add(head, new THREE.BoxGeometry(0.11, 0.1, 0.12), light, 0, -0.05, 0.3);
  add(head, new THREE.SphereGeometry(0.025, 6, 5), dark, 0.075, 0.045, 0.21, 0, 0, 0, false);
  add(head, new THREE.SphereGeometry(0.025, 6, 5), dark, -0.075, 0.045, 0.21, 0, 0, 0, false);
  for (const s of [-1, 1]) {
    add(head, new THREE.ConeGeometry(0.025, 0.12, 4), light, s * 0.06, 0.14, 0.0, 0, 0, s * 0.35);
    const a1 = add(head, new THREE.CylinderGeometry(0.014, 0.02, 0.3, 4), light, s * 0.07, 0.24, -0.02, 0, 0, s * 0.3);
    add(head, new THREE.CylinderGeometry(0.01, 0.014, 0.16, 4), light, s * 0.13, 0.36, -0.02, 0, 0, s * 0.9);
    add(head, new THREE.CylinderGeometry(0.008, 0.01, 0.12, 4), light, s * 0.09, 0.4, 0.02, 0.3, 0, s * 0.6);
  }
  const legs = [];
  for (const [x, z] of [[0.16, 0.32], [-0.16, 0.32], [0.16, -0.34], [-0.16, -0.34]]) {
    const leg = new THREE.Group(); leg.position.set(x, 0.85, z); g.add(leg);
    add(leg, new THREE.CylinderGeometry(0.045, 0.035, 0.5, 5), fur, 0, -0.25, 0);
    const knee = new THREE.Group(); knee.position.set(0, -0.48, 0); leg.add(knee);
    add(knee, new THREE.CylinderGeometry(0.03, 0.022, 0.42, 5), fur, 0, -0.2, 0);
    add(knee, new THREE.BoxGeometry(0.07, 0.05, 0.1), dark, 0, -0.41, 0.02);
    leg.userData.knee = knee; legs.push(leg);
  }
  add(g, new THREE.ConeGeometry(0.05, 0.18, 5), light, 0, 1.06, -0.52, -0.5);
  g.scale.setScalar(scale);
  g.userData = { legs, head, neck };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

export function createSheep(scale = 1) {
  const g = new THREE.Group();
  const wool = makeMat(0xd6cdb8, { roughness: 1 });
  const dark = makeMat(0x2a2119, { roughness: 0.9 });
  const face = makeMat(0x8b7a62, { roughness: 0.9 });
  const body = add(g, new THREE.SphereGeometry(0.36, 9, 7), wool, 0, 0.68, 0);
  body.scale.set(1.25, 0.9, 1);
  for (let i = 0; i < 8; i++) add(g, new THREE.SphereGeometry(0.13 + rand(0, 0.05), 6, 5), wool, rand(-0.3, 0.3), 0.78 + rand(-0.1, 0.12), rand(-0.25, 0.25), 0, 0, 0, false);
  const head = new THREE.Group(); head.position.set(0, 0.8, 0.38); g.add(head);
  add(head, new THREE.BoxGeometry(0.18, 0.22, 0.24), face, 0, 0.02, 0.1);
  add(head, new THREE.SphereGeometry(0.02, 5, 4), dark, 0.07, 0.05, 0.2, 0, 0, 0, false);
  add(head, new THREE.SphereGeometry(0.02, 5, 4), dark, -0.07, 0.05, 0.2, 0, 0, 0, false);
  for (const s of [-1, 1]) add(head, new THREE.BoxGeometry(0.12, 0.03, 0.05), face, s * 0.13, 0.05, 0.06, 0, 0, s * 0.3, false);
  const legs = [];
  for (const [x, z] of [[0.18, 0.2], [-0.18, 0.2], [0.18, -0.22], [-0.18, -0.22]]) {
    const leg = new THREE.Group(); leg.position.set(x, 0.5, z); g.add(leg);
    add(leg, new THREE.CylinderGeometry(0.035, 0.03, 0.5, 5), dark, 0, -0.25, 0);
    legs.push(leg);
  }
  g.scale.setScalar(scale);
  g.userData = { legs, head };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

export function createChicken() {
  const g = new THREE.Group();
  const bodyM = makeMat(0xcfc3a5, { roughness: 1 });
  const red = makeMat(0x9c2f23, { roughness: 0.9 });
  add(g, new THREE.SphereGeometry(0.13, 8, 6), bodyM, 0, 0.25, 0).scale.set(1, 0.9, 1.25);
  add(g, new THREE.SphereGeometry(0.075, 7, 5), bodyM, 0, 0.38, 0.1);
  add(g, new THREE.ConeGeometry(0.022, 0.06, 4), makeMat(0xc79a3a), 0, 0.37, 0.19, Math.PI / 2);
  add(g, new THREE.BoxGeometry(0.02, 0.05, 0.05), red, 0, 0.45, 0.11);
  add(g, new THREE.SphereGeometry(0.018, 5, 4), makeMat(0x161210), 0.055, 0.4, 0.14, 0, 0, 0, false);
  add(g, new THREE.SphereGeometry(0.018, 5, 4), makeMat(0x161210), -0.055, 0.4, 0.14, 0, 0, 0, false);
  for (const x of [0.04, -0.04]) add(g, new THREE.CylinderGeometry(0.008, 0.01, 0.2, 4), makeMat(0xc79a3a), x, 0.1, 0);
  add(g, new THREE.ConeGeometry(0.05, 0.14, 4), bodyM, 0, 0.32, -0.14, -0.7);
  g.userData = { legs: [] };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
  return g;
}

export function createDog(color = 0x6b5038) {
  const g = new THREE.Group();
  const fur = makeMat(color, { roughness: 0.95 });
  const dark = makeMat(0x211812, { roughness: 0.9 });
  add(g, new THREE.CapsuleGeometry(0.12, 0.36, 4, 6), fur, 0, 0.4, 0, 0, 0, Math.PI / 2);
  const head = new THREE.Group(); head.position.set(0, 0.52, 0.28); g.add(head);
  add(head, new THREE.BoxGeometry(0.16, 0.15, 0.2), fur, 0, 0, 0.02);
  add(head, new THREE.BoxGeometry(0.1, 0.09, 0.14), fur, 0, -0.04, 0.15);
  add(head, new THREE.SphereGeometry(0.014, 5, 4), dark, 0, -0.03, 0.22, 0, 0, 0, false);
  for (const s of [-1, 1]) {
    add(head, new THREE.ConeGeometry(0.04, 0.1, 4), fur, s * 0.06, 0.1, 0.0, 0, 0, s * 0.2);
    add(head, new THREE.SphereGeometry(0.016, 5, 4), dark, s * 0.055, 0.03, 0.11, 0, 0, 0, false);
  }
  const legs = [];
  for (const [x, z] of [[0.08, 0.15], [-0.08, 0.15], [0.08, -0.18], [-0.08, -0.18]]) {
    const leg = new THREE.Group(); leg.position.set(x, 0.32, z); g.add(leg);
    add(leg, new THREE.CylinderGeometry(0.022, 0.018, 0.32, 5), fur, 0, -0.16, 0);
    legs.push(leg);
  }
  const tail = new THREE.Group(); tail.position.set(0, 0.45, -0.26); g.add(tail);
  add(tail, new THREE.CylinderGeometry(0.015, 0.03, 0.24, 4), fur, 0, 0.1, -0.04, -0.9);
  g.userData = { legs, head, tail };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
  return g;
}

// ---------- Animasyon ----------
export function animateHumanoid(model, state, t, dt) {
  const u = model.userData;
  if (!u || !u.legL) return;
  const { legL, legR, armL, armR, torso, head } = u;
  const phase = state.phase || 0;
  if (state.dead) {
    model.rotation.z = Math.min(Math.PI / 2, (state.deathT || 0) * 3.2);
    return;
  }
  if (state.sitting) {
    legL.rotation.x = -1.45; legR.rotation.x = -1.45;
    legL.userData.knee.rotation.x = 1.5; legR.userData.knee.rotation.x = 1.5;
    torso.rotation.x = 0.08;
    armL.rotation.x = -0.5; armR.rotation.x = -0.4;
    head.rotation.y = Math.sin(t * 0.3) * 0.15;
    return;
  }
  const speed = state.speed || 0;
  const walkAmt = Math.min(1, speed / 2.2);
  const swing = Math.sin(phase) * (0.55 + walkAmt * 0.35) * Math.min(1, speed * 1.4);
  legL.rotation.x = swing; legR.rotation.x = -swing;
  legL.userData.knee.rotation.x = Math.max(0, -swing) * 0.8;
  legR.userData.knee.rotation.x = Math.max(0, swing) * 0.8;
  armL.rotation.x = -swing * 0.8; armR.rotation.x = swing * 0.8;
  armL.rotation.z = 0.08 + Math.sin(t * 1.2) * 0.01;
  armR.rotation.z = -0.08;
  torso.rotation.x = walkAmt * 0.05 + Math.sin(t * 1.5) * 0.01;
  torso.rotation.y = swing * 0.05;
  head.rotation.y = state.lookYaw || Math.sin(t * 0.22) * 0.08;
  head.rotation.x = Math.sin(t * 0.37) * 0.02;
  u.body.position.y = Math.abs(Math.sin(phase)) * 0.035 * walkAmt;
  if (state.working) {
    armR.rotation.x = -1.2 + Math.sin(t * 5.5) * 0.8;
    armR.rotation.z = -0.3;
    torso.rotation.x = 0.22 + Math.sin(t * 5.5) * 0.08;
    head.rotation.x = 0.35;
  }
  if (state.blocking) {
    armL.rotation.x = -1.25; armL.rotation.z = 0.5;
    armR.rotation.x = -0.9; armR.rotation.z = -0.3;
    torso.rotation.y = 0.2;
  }
  if (state.attackT !== undefined && state.attackT >= 0) {
    const p = state.attackT;
    const wind = Math.min(1, p * 3);
    const strike = p > 0.32 ? Math.min(1, (p - 0.32) * 4) : 0;
    armR.rotation.x = -2.3 * wind + 3.4 * strike;
    armR.rotation.z = -0.5 * wind + 0.2 * strike;
    armR.rotation.y = -0.7 * wind + 0.9 * strike;
    torso.rotation.y = -0.5 * wind + 0.7 * strike;
  }
  if (state.casting) {
    armL.rotation.x = -1.6; armR.rotation.x = -1.5;
  }
}

export function animateQuadruped(model, state, t) {
  const u = model.userData;
  if (!u || !u.legs) return;
  const speed = state.speed || 0;
  const phase = state.phase || 0;
  const amt = Math.min(1, speed / 3);
  u.legs.forEach((leg, i) => {
    const s = Math.sin(phase + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.4 : 0));
    leg.rotation.x = s * 0.55 * amt;
    if (leg.userData.knee) leg.userData.knee.rotation.x = Math.max(0, -s) * 0.5 * amt;
  });
  if (u.head) u.head.rotation.x = Math.sin(t * 0.6) * 0.06;
  if (u.tail) u.tail.rotation.z = Math.sin(t * 2.3) * 0.25;
  if (u.neck) u.neck.rotation.x = Math.sin(phase * 0.5) * 0.05 * amt;
}
