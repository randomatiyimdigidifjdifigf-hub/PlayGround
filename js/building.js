import * as THREE from '../vendor/three.module.js';
import { materials, makeMat, bannerTex } from './textures.js';
import { mesh, barrel, crate, sack, table, bench, haystack, weaponRack, anvil, grindstone, forge, campfire, lantern } from './props.js';
import { rand } from './utils.js';

function signTexture(text, sub = '') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#4a3320'; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = '#8a6a35'; x.lineWidth = 6; x.strokeRect(5, 5, 246, 118);
  x.fillStyle = '#e8d9b0'; x.font = 'bold 34px Georgia'; x.textAlign = 'center';
  x.fillText(text, 128, 58);
  if (sub) { x.font = '18px Georgia'; x.fillStyle = '#c9b383'; x.fillText(sub, 128, 92); }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.1})`; x.fillRect(Math.random() * 256, Math.random() * 128, 4, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function banner(ctx, x, z, rot, color = '#7a1d1d', emblem = '⚔') {
  const tex = bannerTex(color, emblem);
  const g = new THREE.Group(); g.position.set(x, ctx.heightAt(x, z), z); g.rotation.y = rot;
  mesh(g, new THREE.CylinderGeometry(0.045, 0.045, 3.2, 5), materials().darkWood, 0, 1.6, 0);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.6, 6, 6), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 1 }));
  cloth.position.set(0.62, 2.0, 0); cloth.castShadow = true; g.add(cloth);
  const pos = cloth.geometry.attributes.position;
  cloth.userData.base = pos.array.slice();
  ctx.banners.push(cloth);
  ctx.group.add(g);
}

function chestAt(ctx, g, x, z, rot, lx, lz, opts = {}) {
  const M = materials();
  const c = new THREE.Group(); c.position.set(lx, 0.08, lz); c.rotation.y = rot; g.add(c);
  const w = 0.95, h = 0.55, d = 0.52;
  mesh(c, new THREE.BoxGeometry(w, h, d), M.wood, 0, h / 2, 0);
  const lid = mesh(c, new THREE.CylinderGeometry(d / 2, d / 2, w, 8, 1, false, 0, Math.PI), M.darkWood, 0, h, 0, 0, 0, Math.PI / 2);
  lid.rotation.x = 0; lid.rotation.z = Math.PI / 2;
  lid.scale.set(1, 0.8, 1);
  for (const s of [-1, 1]) mesh(c, new THREE.BoxGeometry(0.07, h + 0.03, d + 0.03), M.iron, s * 0.33, h / 2, 0);
  mesh(c, new THREE.BoxGeometry(0.12, 0.14, 0.05), M.iron, 0, 0.34, d / 2 + 0.03);
  ctx.addLocalCollider(...opts.parent, lx, lz, w, d);
  const world = ctx.localToWorld(opts.parent[0], opts.parent[1], opts.parent[2], lx, lz);
  ctx.addContainer({
    id: opts.id || `chest_${world[0].toFixed(1)}_${world[1].toFixed(1)}`,
    name: opts.name || 'Sandık', kind: 'chest',
    position: new THREE.Vector3(world[0], ctx.heightAt(world[0], world[1]) + 0.6, world[1]),
    items: opts.items || [], owner: opts.owner || 'köy', settlement: opts.settlement || 'akcam',
    locked: !!opts.locked, mesh: c
  });
  return c;
}

function bedAt(g, lx, lz, rot) {
  const M = materials();
  const b = new THREE.Group(); b.position.set(lx, 0, lz); b.rotation.y = rot; g.add(b);
  mesh(b, new THREE.BoxGeometry(1.05, 0.32, 2.0), M.darkWood, 0, 0.3, 0);
  mesh(b, new THREE.BoxGeometry(0.95, 0.16, 1.85), M.cloth, 0, 0.52, 0);
  mesh(b, new THREE.BoxGeometry(0.95, 0.1, 1.2), makeMat(0x6b3a2e, { roughness: 1 }), 0, 0.6, 0.3);
  mesh(b, new THREE.BoxGeometry(0.6, 0.14, 0.32), makeMat(0xd0c6ad, { roughness: 1 }), 0, 0.63, -0.75);
  mesh(b, new THREE.BoxGeometry(1.1, 0.8, 0.08), M.darkWood, 0, 0.6, -1.0);
  return b;
}

function shelfAt(g, lx, lz, rot, w = 1.4) {
  const M = materials();
  const s = new THREE.Group(); s.position.set(lx, 0, lz); s.rotation.y = rot; g.add(s);
  for (const y of [0.35, 0.85, 1.35, 1.8]) mesh(s, new THREE.BoxGeometry(w, 0.07, 0.34), M.wood, 0, y, 0);
  for (const x of [-w / 2, w / 2]) mesh(s, new THREE.BoxGeometry(0.08, 1.9, 0.36), M.darkWood, x, 0.95, 0);
  for (let i = 0; i < 5; i++) mesh(s, new THREE.BoxGeometry(0.1, 0.26, 0.22), makeMat([0x6a2e2e, 0x2e4a5a, 0x5a4a2e][i % 3]), -0.4 + i * 0.2, 1.0, 0.02, 0, 0, rand(-0.1, 0.1), false);
  return s;
}

function tableAt(g, lx, lz, rot, w = 1.8, d = 0.9) {
  const M = materials();
  const t = new THREE.Group(); t.position.set(lx, 0, lz); t.rotation.y = rot; g.add(t);
  mesh(t, new THREE.BoxGeometry(w, 0.1, d), M.wood, 0, 0.8, 0);
  for (const [sx, sz] of [[-w / 2 + 0.1, -d / 2 + 0.08], [w / 2 - 0.1, -d / 2 + 0.08], [-w / 2 + 0.1, d / 2 - 0.08], [w / 2 - 0.1, d / 2 - 0.08]]) {
    mesh(t, new THREE.BoxGeometry(0.09, 0.8, 0.09), M.darkWood, sx, 0.4, sz);
  }
  // tabaklar
  mesh(t, new THREE.CylinderGeometry(0.13, 0.13, 0.02, 8), makeMat(0xb8a888), -0.3, 0.86, 0, 0, 0, 0, false);
  mesh(t, new THREE.CylinderGeometry(0.07, 0.09, 0.18, 7), makeMat(0x8a6a4a), 0.35, 0.94, 0.05, 0, 0, 0, false);
  return t;
}

function benchAt(g, lx, lz, rot) {
  const M = materials();
  const b = new THREE.Group(); b.position.set(lx, 0, lz); b.rotation.y = rot; g.add(b);
  mesh(b, new THREE.BoxGeometry(1.6, 0.1, 0.4), M.wood, 0, 0.46, 0);
  for (const s of [-1, 1]) mesh(b, new THREE.BoxGeometry(0.1, 0.46, 0.36), M.darkWood, s * 0.65, 0.23, 0);
  return b;
}

function barrelAt(g, lx, lz, rot = 0) {
  const M = materials();
  const b = new THREE.Group(); b.position.set(lx, 0, lz); b.rotation.y = rot; g.add(b);
  mesh(b, new THREE.CylinderGeometry(0.3, 0.34, 0.85, 9), M.wood, 0, 0.42, 0);
  for (const y of [0.14, 0.42, 0.7]) mesh(b, new THREE.TorusGeometry(0.32, 0.022, 4, 12), M.iron, 0, y, 0, Math.PI / 2);
  return b;
}

function hearthAt(ctx, g, lx, lz, rot) {
  const M = materials();
  const h = new THREE.Group(); h.position.set(lx, 0, lz); h.rotation.y = rot; g.add(h);
  mesh(h, new THREE.BoxGeometry(1.7, 1.5, 0.55), M.stoneDark, 0, 0.75, 0);
  mesh(h, new THREE.BoxGeometry(1.15, 0.9, 0.3), new THREE.MeshBasicMaterial({ color: 0x1a0f08 }), 0, 0.5, 0.16, 0, 0, 0, false);
  for (let i = 0; i < 3; i++) mesh(h, new THREE.ConeGeometry(0.14, 0.5, 5), new THREE.MeshBasicMaterial({ color: i ? 0xff7a22 : 0xffcf6a, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), -0.2 + i * 0.2, 0.38, 0.22, 0, 0, 0, false);
  const light = new THREE.PointLight(0xff8a3a, 6, 8, 2);
  light.position.set(0, 0.8, 0.5); h.add(light);
  ctx.fires.push({ group: h, flames: [], light, base: 6, x: lx, z: lz, y: 0.5 });
  ctx.addLocalCollider(g.position.x, g.position.z, g.rotation.y, lx, lz, 1.7, 0.6);
}

export function createHouse(ctx, opts) {
  const M = materials();
  const {
    x, z, rot = 0, w = 8, d = 6, floors = 1, style = 'village', roof = 'thatch',
    enterable = false, name = '', owner = 'köy', settlement = 'akcam', interior = null,
    doorOpen = enterable, sign = null
  } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const H = 2.55 * floors;
  const t = 0.2;
  const wallMat = style === 'stone' ? M.stone : M.plaster;
  const roofMat = roof === 'tile' ? M.tile : M.thatch;
  const doorW = 1.5;

  // temel
  mesh(g, new THREE.BoxGeometry(w + 0.35, 0.5, d + 0.35), M.stoneDark, 0, 0.22, 0);
  // zemin
  const floorMat = interior ? M.wood : M.dirt;
  mesh(g, new THREE.BoxGeometry(w - 0.2, 0.06, d - 0.2), floorMat, 0, 0.06, 0, 0, 0, 0, false);

  const wall = (lx, lz, lw, ld, hh = H, yy = 0) => {
    mesh(g, new THREE.BoxGeometry(lw, hh, ld), wallMat, lx, yy + hh / 2, lz);
    ctx.addLocalCollider(x, z, rot, lx, lz, lw, ld);
  };

  // arka ve yanlar
  wall(0, -d / 2 + t / 2, w, t);
  wall(-w / 2 + t / 2, 0, t, d);
  wall(w / 2 - t / 2, 0, t, d);
  // ön duvar + kapı boşluğu
  if (enterable) {
    const seg = (w - doorW) / 2;
    wall(-w / 2 + seg / 2, d / 2 - t / 2, seg, t);
    wall(w / 2 - seg / 2, d / 2 - t / 2, seg, t);
    mesh(g, new THREE.BoxGeometry(doorW, 0.55, t), wallMat, 0, 2.28, d / 2 - t / 2);
  } else {
    wall(0, d / 2 - t / 2, w, t);
  }

  // kat arası kiriş
  if (floors > 1) {
    mesh(g, new THREE.BoxGeometry(w + 0.4, 0.22, d + 0.4), M.darkWood, 0, 2.55, 0);
  }
  // ahşap iskelet
  const beam = (lx, ly, lz, bw, bh, bd, rz = 0) => mesh(g, new THREE.BoxGeometry(bw, bh, bd), M.darkWood, lx, ly, lz, 0, 0, rz);
  for (const zz of [d / 2 + 0.02, -d / 2 - 0.02]) {
    for (let fx = -w / 2 + 0.35; fx <= w / 2 - 0.3; fx += 1.55) {
      if (zz > 0 && Math.abs(fx) < doorW / 2 + 0.1) continue;
      beam(fx, H / 2, zz, 0.14, H, 0.1);
    }
    beam(0, 0.52, zz, w + 0.1, 0.16, 0.1);
    beam(0, H - 0.16, zz, w + 0.1, 0.18, 0.1);
    beam(0, H * 0.52, zz, w + 0.1, 0.14, 0.1);
    // çapraz destekler
    beam(-w * 0.32, H * 0.72, zz, 0.1, Math.hypot(w * 0.3, H * 0.34), 0.08, 0.6);
    beam(w * 0.32, H * 0.72, zz, 0.1, Math.hypot(w * 0.3, H * 0.34), 0.08, -0.6);
  }
  for (const xx of [-w / 2 - 0.02, w / 2 + 0.02]) {
    for (let fz = -d / 2 + 0.5; fz <= d / 2 - 0.4; fz += 1.7) beam(xx, H / 2, fz, 0.1, H, 0.14);
    beam(xx, 0.52, 0, 0.1, 0.16, d + 0.1);
    beam(xx, H - 0.16, 0, 0.1, 0.18, d + 0.1);
  }

  // pencere ve kapı
  const winMat = new THREE.MeshStandardMaterial({ color: 0x171c1e, emissive: 0xffa54a, emissiveIntensity: 0, roughness: 0.35 });
  ctx.windows.push(winMat);
  const windowAt = (lx, lz, ry, lit = true) => {
    const wg = new THREE.Group(); wg.position.set(lx, 0, lz); wg.rotation.y = ry; g.add(wg);
    mesh(wg, new THREE.BoxGeometry(0.72, 0.82, 0.06), winMat, 0, 1.55, 0);
    mesh(wg, new THREE.BoxGeometry(0.86, 0.1, 0.12), M.darkWood, 0, 1.98, 0.02);
    mesh(wg, new THREE.BoxGeometry(0.86, 0.1, 0.12), M.darkWood, 0, 1.12, 0.02);
    mesh(wg, new THREE.BoxGeometry(0.08, 0.9, 0.12), M.darkWood, 0, 1.55, 0.02);
    // kepenk
    mesh(wg, new THREE.BoxGeometry(0.38, 0.86, 0.05), M.darkWood, -0.58, 1.55, 0.06, 0, 0.3, 0);
    mesh(wg, new THREE.BoxGeometry(0.38, 0.86, 0.05), M.darkWood, 0.58, 1.55, 0.06, 0, -0.3, 0);
  };
  windowAt(-w * 0.28, d / 2 + 0.04, 0);
  windowAt(w * 0.28, d / 2 + 0.04, 0);
  windowAt(-w / 2 - 0.04, -d * 0.18, -Math.PI / 2);
  windowAt(w / 2 + 0.04, -d * 0.18, Math.PI / 2);
  if (floors > 1) {
    for (const wx of [-w * 0.26, w * 0.26]) {
      mesh(g, new THREE.BoxGeometry(0.72, 0.82, 0.06), winMat, wx, 3.8, d / 2 + 0.04);
      mesh(g, new THREE.BoxGeometry(0.9, 0.1, 0.12), M.darkWood, wx, 4.22, d / 2 + 0.06);
    }
  }

  // kapı
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-doorW / 2, 0, d / 2 + 0.04);
  g.add(doorPivot);
  const door = mesh(doorPivot, new THREE.BoxGeometry(doorW, 2.1, 0.09), M.darkWood, doorW / 2, 1.05, 0);
  for (const yy of [0.4, 1.05, 1.7]) mesh(doorPivot, new THREE.BoxGeometry(doorW - 0.08, 0.07, 0.11), M.iron, doorW / 2, yy, 0);
  mesh(doorPivot, new THREE.TorusGeometry(0.07, 0.016, 4, 8), M.iron, doorW - 0.18, 1.02, 0.07, 0, 0, 0, false);
  if (doorOpen) doorPivot.rotation.y = 1.15;
  // kapı sövesi
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.14, 2.3, 0.18), M.darkWood, s * (doorW / 2 + 0.07), 1.15, d / 2 + 0.02);
  mesh(g, new THREE.BoxGeometry(doorW + 0.32, 0.18, 0.18), M.darkWood, 0, 2.2, d / 2 + 0.02);

  // çatı
  const rise = Math.min(3.4, d * 0.44);
  const over = 0.55;
  const slope = Math.sqrt((d / 2 + over) ** 2 + rise ** 2);
  const ang = Math.atan2(rise, d / 2 + over);
  const roofFront = mesh(g, new THREE.BoxGeometry(w + over * 2, 0.16, slope), roofMat, 0, H + rise / 2, d / 4 + 0.12, -ang);
  const roofBack = mesh(g, new THREE.BoxGeometry(w + over * 2, 0.16, slope), roofMat, 0, H + rise / 2, -d / 4 - 0.12, ang);
  roofFront.castShadow = roofBack.castShadow = true;
  // saçak kalınlığı
  for (const s of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(w + over * 2, 0.3, 0.18), roof === 'tile' ? M.darkWood : M.thatch, 0, H - 0.02, s * (d / 2 + over));
  }
  // mahya
  mesh(g, new THREE.CylinderGeometry(0.19, 0.19, w + over * 2, 6), roof === 'tile' ? M.stoneDark : M.hay, 0, H + rise + 0.05, 0, 0, 0, Math.PI / 2);
  // alınlık
  const gableGeo = new THREE.BufferGeometry();
  const verts = [];
  for (const sx of [-1, 1]) {
    verts.push(sx * w / 2, H, -d / 2, sx * w / 2, H, d / 2, sx * w / 2, H + rise, 0);
  }
  gableGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  gableGeo.computeVertexNormals();
  const gable = new THREE.Mesh(gableGeo, new THREE.MeshStandardMaterial({ color: style === 'stone' ? 0x9a9488 : 0xd8cdb8, roughness: 1, side: THREE.DoubleSide }));
  gable.castShadow = true; g.add(gable);
  // baca
  const cx = w * 0.27, cz = -d * 0.2;
  mesh(g, new THREE.BoxGeometry(0.72, rise * 0.9 + 0.8, 0.72), M.stoneDark, cx, H + rise * 0.5, cz);
  mesh(g, new THREE.BoxGeometry(0.9, 0.12, 0.9), M.stone, cx, H + rise * 0.95 + 0.4, cz);
  ctx.chimneys.push(new THREE.Vector3(x + cx, y + H + rise * 0.95 + 0.6, z + cz));

  // tabela
  if (sign) {
    const sg = new THREE.Group(); sg.position.set(w / 2 + 0.1, 2.5, d / 2 - 0.4); g.add(sg);
    mesh(sg, new THREE.BoxGeometry(0.9, 0.08, 0.08), M.iron, 0.35, 0.3, 0);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.7), new THREE.MeshStandardMaterial({ map: signTexture(sign.title, sign.sub), roughness: 0.9, side: THREE.DoubleSide }));
    board.position.set(0.8, -0.05, 0); board.rotation.y = Math.PI / 2; sg.add(board);
    mesh(sg, new THREE.BoxGeometry(0.04, 0.5, 0.04), M.iron, 0.55, 0.05, 0);
  }

  // iç mekân
  if (enterable) {
    // Kapalı mekânın üstünü kapat; aksi hâlde çatı arasından gökyüzü görünüyor.
    mesh(g, new THREE.PlaneGeometry(w - 0.12, d - 0.12), new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 1, side: THREE.DoubleSide }), 0, H - 0.04, 0, Math.PI / 2, 0, 0, false);
    for (const bz of [-d * 0.32, 0, d * 0.32]) {
      mesh(g, new THREE.BoxGeometry(w - 0.2, 0.11, 0.13), M.darkWood, 0, H - 0.12, bz, 0, 0, 0, false);
    }
    if (interior === 'tavern') {
      // bar
      mesh(g, new THREE.BoxGeometry(4.4, 1.05, 0.7), M.wood, -w * 0.12, 0.53, -d * 0.25);
      mesh(g, new THREE.BoxGeometry(4.5, 0.12, 0.85), M.darkWood, -w * 0.12, 1.12, -d * 0.25);
      for (let i = 0; i < 3; i++) mesh(g, new THREE.CylinderGeometry(0.15, 0.13, 0.3, 8), M.wood, -w * 0.3 + i * 0.55, 1.33, -d * 0.25, 0, 0, 0, false);
      tableAt(g, -w * 0.22, d * 0.12, 0.1, 1.7, 0.8);
      for (const s of [-1, 1]) benchAt(g, -w * 0.22, d * 0.12 + s * 0.65, s > 0 ? Math.PI : 0);
      tableAt(g, w * 0.22, -d * 0.06, -0.2, 1.5, 0.8);
      for (const s of [-1, 1]) benchAt(g, w * 0.22, -d * 0.06 + s * 0.62, s > 0 ? Math.PI : 0);
      hearthAt(ctx, g, w * 0.35, -d * 0.32, 0);
      shelfAt(g, -w * 0.42, -d * 0.35, 0, 1.6);
      for (let i = 0; i < 3; i++) barrelAt(g, -w * 0.4 + i * 0.6, -d * 0.4);
      // şamdan
      mesh(g, new THREE.CylinderGeometry(0.05, 0.08, 0.12, 6), M.iron, 0, 1.16, -d * 0.25);
      mesh(g, new THREE.CylinderGeometry(0.02, 0.02, 0.3, 5), makeMat(0xd8c9a0), 0, 1.35, -d * 0.25, 0, 0, 0, false);
    } else if (interior === 'scribe') {
      tableAt(g, 0, -d * 0.18, 0, 2.4, 1.1);
      benchAt(g, 0, -d * 0.18 - 0.9, 0);
      shelfAt(g, -w * 0.4, -d * 0.42, 0, 2.0);
      shelfAt(g, w * 0.32, -d * 0.42, 0, 1.2);
      chestAt(ctx, g, x, z, rot, w * 0.28, -d * 0.12, { parent: [x, z, rot], id: 'scribe_chest', name: 'Katip Sandığı', owner: 'Katip Selim', settlement: 'turkbel', locked: true, items: [{ id: 'ledger', qty: 1 }, { id: 'coin', qty: 34 }, { id: 'wax_seal', qty: 2 }] });
      // raflarda parşömenler
      for (let i = 0; i < 5; i++) mesh(g, new THREE.CylinderGeometry(0.045, 0.045, 0.34, 5), makeMat(0xd8c9a0), -w * 0.4 + 0.1 + i * 0.16, 0.9, -d * 0.42, 0, 0, Math.PI / 2, false);
      // mum
      mesh(g, new THREE.CylinderGeometry(0.035, 0.04, 0.2, 6), makeMat(0xe8dfc4), 0.7, 1.0, -d * 0.18, 0, 0, 0, false);
      const candle = new THREE.PointLight(0xffb45a, 3, 5, 2); candle.position.set(0.7, 1.3, -d * 0.18); g.add(candle);
    } else if (interior === 'home') {
      bedAt(g, -w * 0.27, -d * 0.2, 0);
      tableAt(g, w * 0.2, 0, 0.2, 1.5, 0.8);
      benchAt(g, w * 0.2, 0.7, Math.PI);
      chestAt(ctx, g, x, z, rot, w * 0.35, -d * 0.35, { parent: [x, z, rot], name: 'Ev Sandığı', owner, settlement, items: [{ id: 'coin', qty: 8 }, { id: 'bread', qty: 1 }] });
      shelfAt(g, -w * 0.4, -d * 0.38, 0, 1.2);
      hearthAt(ctx, g, w * 0.34, -d * 0.32, 0);
    } else if (interior === 'church') {
      for (let i = 0; i < 5; i++) {
        bench(g, -1.6, -d * 0.3 + i * 1.4, 0);
        bench(g, 1.6, -d * 0.3 + i * 1.4, 0);
      }
      mesh(g, new THREE.BoxGeometry(2.2, 1.0, 0.9), M.stone, 0, 0.5, -d * 0.44);
      mesh(g, new THREE.BoxGeometry(1.4, 0.08, 0.7), M.cloth, 0, 1.02, -d * 0.44);
      const candle = new THREE.PointLight(0xffc070, 5, 10, 2); candle.position.set(0, 2.4, -d * 0.4); g.add(candle);
    }
  }

  // dış dekor
  if (style === 'village') {
    barrel(ctx, ...ctx.localToWorld(x, z, rot, w / 2 + 0.7, d / 2 - 0.3));
    woodpileSafe(ctx, ...ctx.localToWorld(x, z, rot, -w / 2 - 0.8, d / 2 - 0.8));
  }

  ctx.buildings.push({ name, x, z, rot, w, d, enterable, settlement, y });
  return g;
}

function woodpileSafe(ctx, x, z) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 5 - row; i++) {
    mesh(g, new THREE.CylinderGeometry(0.12, 0.13, 1.0, 6), M.wood, -0.35 + i * 0.24 + row * 0.12, 0.14 + row * 0.24, rand(-0.05, 0.05), 0, 0, Math.PI / 2, false);
  }
  ctx.addCircleCollider(x, z, 0.7);
}

export function createSmithy(ctx, opts) {
  const M = materials();
  const { x, z, rot = 0 } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const w = 8.5, d = 6.5;
  // taş zemin
  mesh(g, new THREE.BoxGeometry(w, 0.12, d), M.cobble, 0, 0.05, 0);
  // arka duvar
  mesh(g, new THREE.BoxGeometry(w, 2.6, 0.25), M.stone, 0, 1.3, -d / 2);
  ctx.addLocalCollider(x, z, rot, 0, -d / 2, w, 0.3);
  // direkler
  for (const [sx, sz] of [[-w / 2 + 0.2, d / 2 - 0.2], [w / 2 - 0.2, d / 2 - 0.2], [-w / 2 + 0.2, -d / 2 + 0.4], [w / 2 - 0.2, -d / 2 + 0.4]]) {
    mesh(g, new THREE.BoxGeometry(0.24, 3.2, 0.24), M.darkWood, sx, 1.6, sz);
    const wp = ctx.localToWorld(x, z, rot, sx, sz);
    ctx.addCircleCollider(wp[0], wp[1], 0.24);
  }
  // çatı
  mesh(g, new THREE.BoxGeometry(w + 0.8, 0.18, d + 0.8), M.thatch, 0, 3.2, 0, 0.08);
  mesh(g, new THREE.CylinderGeometry(0.22, 0.22, w + 0.8, 5), M.hay, 0, 3.45, 0, 0, 0, Math.PI / 2);
  // ocak, örs vb.
  const fw = ctx.localToWorld(x, z, rot, -2.1, -1.7);
  forge(ctx, fw[0], fw[1], rot);
  const aw = ctx.localToWorld(x, z, rot, 1.4, -0.6);
  anvil(ctx, aw[0], aw[1], rot + 0.2);
  const gw = ctx.localToWorld(x, z, rot, 2.8, 1.8);
  grindstone(ctx, gw[0], gw[1], rot);
  // tezgah
  mesh(g, new THREE.BoxGeometry(3.2, 0.12, 0.9), M.wood, 0.6, 0.95, 2.2);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.12, 0.95, 0.8), M.darkWood, 0.6 + s * 1.4, 0.48, 2.2);
  ctx.addLocalCollider(x, z, rot, 0.6, 2.2, 3.2, 0.9);
  // aletler
  for (let i = 0; i < 6; i++) mesh(g, new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), M.iron, -1.4 + i * 0.35, 1.15, 2.15, 0, 0, Math.PI / 2 + 0.2, false);
  // kömür
  for (let i = 0; i < 8; i++) mesh(g, new THREE.SphereGeometry(0.12, 5, 4), makeMat(0x1b1a18), 2.5 + rand(-0.3, 0.3), 0.15, -2.2 + rand(-0.3, 0.3), 0, 0, 0, false);
  const wr = ctx.localToWorld(x, z, rot, 3.4, -2.0);
  weaponRack(ctx, wr[0], wr[1], rot + Math.PI / 2);
  const bw = ctx.localToWorld(x, z, rot, -3.4, 1.6);
  barrel(ctx, bw[0], bw[1], { name: 'Demirci Fıçısı', settlement: 'akcam', owner: 'Bahri', items: [{ id: 'iron_ore', qty: 2 }] });
  // tabela
  const sg = new THREE.Group(); sg.position.set(-w / 2 - 0.15, 2.9, 0.4); g.add(sg);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), new THREE.MeshStandardMaterial({ map: signTexture('DEMİRCİ', 'Bahri Usta'), roughness: 0.9, side: THREE.DoubleSide }));
  board.rotation.y = Math.PI / 2; sg.add(board);
  mesh(sg, new THREE.BoxGeometry(0.06, 0.8, 0.06), M.iron, 0.1, 0.4, 0);
  ctx.buildings.push({ name: 'Demirci Ocağı', x, z, rot, w, d, enterable: true, settlement: 'akcam', y });
  return g;
}

export function createStable(ctx, opts) {
  const M = materials();
  const { x, z, rot = 0 } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const w = 8, d = 7;
  mesh(g, new THREE.BoxGeometry(w, 0.1, d), M.dirt, 0, 0.05, 0);
  for (const [sx, sz] of [[-w / 2 + 0.2, d / 2], [w / 2 - 0.2, d / 2], [-w / 2 + 0.2, -d / 2], [w / 2 - 0.2, -d / 2]]) {
    mesh(g, new THREE.BoxGeometry(0.22, 3.0, 0.22), M.darkWood, sx, 1.5, sz);
    const wp = ctx.localToWorld(x, z, rot, sx, sz);
    ctx.addCircleCollider(wp[0], wp[1], 0.22);
  }
  mesh(g, new THREE.BoxGeometry(w + 0.9, 0.16, d + 0.9), M.thatch, 0, 3.05, 0, 0.05);
  // bölmeler
  for (let i = 0; i < 3; i++) {
    mesh(g, new THREE.BoxGeometry(w - 0.4, 1.4, 0.1), M.wood, 0, 0.7, -d / 2 + 0.9 + i * 2.1);
    mesh(g, new THREE.BoxGeometry(0.1, 1.4, d - 0.4), M.wood, -w / 2 + 1.2 + i * 2.2, 0.7, 0);
  }
  ctx.addLocalCollider(x, z, rot, 0, -d / 2 + 0.2, w, 0.2);
  // yemlik
  mesh(g, new THREE.BoxGeometry(1.6, 0.4, 0.5), M.wood, 0, 0.5, -d / 2 + 0.6);
  mesh(g, new THREE.BoxGeometry(1.3, 0.1, 0.3), M.hay, 0, 0.72, -d / 2 + 0.6);
  const hw = ctx.localToWorld(x, z, rot, w / 2 - 1.2, -d / 2 + 1.4);
  haystack(ctx, hw[0], hw[1], 0.65);
  const tw = ctx.localToWorld(x, z, rot, -w / 2 + 1.5, d / 2 - 1.0);
  barrel(ctx, tw[0], tw[1], { name: 'Su Fıçısı', settlement: 'akcam', owner: 'Seyis', items: [] });
  ctx.buildings.push({ name: 'Ahır', x, z, rot, w, d, enterable: true, settlement: 'akcam', y });
  return g;
}

export function createChurch(ctx, opts) {
  const M = materials();
  const { x, z, rot = 0 } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const w = 9, d = 15, H = 6.2;
  mesh(g, new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5), M.stoneDark, 0, 0.25, 0);
  mesh(g, new THREE.BoxGeometry(w, H, d), M.stone, 0, H / 2, 0);
  ctx.addLocalCollider(x, z, rot, 0, 0, w, d);
  // kule
  mesh(g, new THREE.BoxGeometry(4.2, 11, 4.2), M.stone, 0, 5.5, d / 2 + 0.4);
  ctx.addLocalCollider(x, z, rot, 0, d / 2 + 0.4, 4.2, 4.2);
  mesh(g, new THREE.ConeGeometry(3.1, 3.6, 4), M.tile, 0, 12.8, d / 2 + 0.4, 0, Math.PI / 4);
  mesh(g, new THREE.BoxGeometry(0.16, 1.2, 0.16), M.iron, 0, 15.0, d / 2 + 0.4);
  mesh(g, new THREE.BoxGeometry(0.7, 0.16, 0.16), M.iron, 0, 15.3, d / 2 + 0.4);
  // kule pencereleri
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.5, 1.1, 0.08), M.window, s * 0.9, 8.2, d / 2 + 2.52);
  // nef pencereleri (sivri kemer)
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.1, 1.8, 0.75), M.window, s * (w / 2 + 0.02), 3.6, -d * 0.32 + i * 3.6);
    mesh(g, new THREE.CylinderGeometry(0.38, 0.38, 0.1, 8, 1, false, 0, Math.PI), M.stone, s * (w / 2 + 0.03), 4.5, -d * 0.32 + i * 3.6, Math.PI / 2, 0, Math.PI / 2);
  }
  // giriş
  const doorW = 1.9;
  mesh(g, new THREE.BoxGeometry(doorW, 2.7, 0.12), M.darkWood, 0, 1.35, d / 2 + 2.55);
  for (let i = 0; i < 3; i++) mesh(g, new THREE.BoxGeometry(doorW - 0.1, 0.08, 0.14), M.iron, 0, 0.5 + i * 0.9, d / 2 + 2.56);
  mesh(g, new THREE.CylinderGeometry(1.05, 1.05, 0.2, 12, 1, false, 0, Math.PI), M.stone, 0, 2.8, d / 2 + 2.5, 0, 0, Math.PI / 2);
  // payandalar
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.5, 3.5, 1.1), M.stoneDark, s * (w / 2 + 0.4), 1.75, -d * 0.35 + i * 4.2, 0, 0, s * 0.12);
  }
  // çatı
  const rise = 3.4, over = 0.6;
  const slope = Math.sqrt((w / 2 + over) ** 2 + rise ** 2);
  const ang = Math.atan2(rise, w / 2 + over);
  mesh(g, new THREE.BoxGeometry(slope, 0.2, d + over * 2), M.tile, -w / 4, H + rise / 2, 0, 0, 0, ang);
  mesh(g, new THREE.BoxGeometry(slope, 0.2, d + over * 2), M.tile, w / 4, H + rise / 2, 0, 0, 0, -ang);
  mesh(g, new THREE.CylinderGeometry(0.2, 0.2, d + over * 2, 6), M.stoneDark, 0, H + rise, 0, Math.PI / 2);
  // iç
  for (let i = 0; i < 6; i++) {
    mesh(g, new THREE.BoxGeometry(0.5, 0.9, 0.14), M.wood, -1.6, 0.45, -d * 0.32 + i * 1.5);
    mesh(g, new THREE.BoxGeometry(0.5, 0.9, 0.14), M.wood, 1.6, 0.45, -d * 0.32 + i * 1.5);
  }
  mesh(g, new THREE.BoxGeometry(2.4, 1.1, 0.9), M.stone, 0, 0.55, -d * 0.42);
  mesh(g, new THREE.BoxGeometry(1.6, 0.1, 0.8), M.cloth, 0, 1.15, -d * 0.42);
  const candle = new THREE.PointLight(0xffc070, 6, 14, 2); candle.position.set(0, 3.2, -d * 0.3); g.add(candle);
  ctx.buildings.push({ name: 'Akçam Şapeli', x, z, rot, w, d, enterable: true, settlement: 'akcam', y });
  return g;
}

export function createKeep(ctx, opts) {
  const M = materials();
  const { x, z, rot = 0 } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const w = 24, d = 18, H = 11;
  mesh(g, new THREE.BoxGeometry(w + 1, 0.8, d + 1), M.stoneDark, 0, 0.4, 0);
  mesh(g, new THREE.BoxGeometry(w, H, d), M.stone, 0, H / 2, 0);
  ctx.addLocalCollider(x, z, rot, 0, 0, w, d);
  // köşe kuleleri
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const tx = sx * (w / 2 - 1.2), tz = sz * (d / 2 - 1.2);
    mesh(g, new THREE.CylinderGeometry(3.0, 3.2, H + 5, 10), M.stone, tx, (H + 5) / 2, tz);
    mesh(g, new THREE.CylinderGeometry(3.4, 3.4, 0.5, 10), M.stoneDark, tx, H + 5, tz);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      mesh(g, new THREE.BoxGeometry(0.7, 0.9, 0.5), M.stoneDark, tx + Math.cos(a) * 3.05, H + 5.4, tz + Math.sin(a) * 3.05, 0, -a, 0);
    }
    ctx.addLocalCollider(x, z, rot, tx, tz, 6, 6);
    if (sx === 1 && sz === 1) {
      const wp = ctx.localToWorld(x, z, rot, tx + 3.1, tz);
      banner(ctx, wp[0], wp[1], rot + Math.PI / 2);
    }
  }
  // mazgallar
  for (let i = 0; i < Math.floor(w / 2); i++) {
    for (const sz of [-1, 1]) {
      mesh(g, new THREE.BoxGeometry(1.0, 1.2, 0.7), M.stoneDark, -w / 2 + 1 + i * 2, H + 0.6, sz * (d / 2));
    }
  }
  // giriş + merdiven
  mesh(g, new THREE.BoxGeometry(3.4, 4.2, 0.5), M.darkWood, 0, 2.1, d / 2 + 0.28);
  for (let i = 0; i < 3; i++) mesh(g, new THREE.BoxGeometry(5 - i, 0.22, 1.1), M.stone, 0, 0.11 + i * 0.22, d / 2 + 1.0 + i * 0.9);
  for (let i = 0; i < 3; i++) mesh(g, new THREE.BoxGeometry(4.5 - i * 0.7, 0.22, 1.0), M.stone, 0, 0.11 + i * 0.22, -d / 2 - 0.9 - i * 0.8);
  // pencereler
  for (let i = 0; i < 4; i++) for (const sz of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.9, 1.5, 0.1), M.window, -w / 2 + 3 + i * 5, 6.2, sz * (d / 2 + 0.02));
  }
  // sancaklar
  const b1 = ctx.localToWorld(x, z, rot, -w / 2 + 2, d / 2 + 0.2);
  banner(ctx, b1[0], b1[1], rot, '#7a1d1d', '⚔');
  const b2 = ctx.localToWorld(x, z, rot, w / 2 - 2, d / 2 + 0.2);
  banner(ctx, b2[0], b2[1], rot, '#2e3f5a', '✠');
  // avlu fenerleri
  const l1 = ctx.localToWorld(x, z, rot, -w / 2 - 2, d / 2 + 2);
  lantern(ctx, l1[0], l1[1], { light: 5 });
  ctx.buildings.push({ name: 'Türkbel Kalesi', x, z, rot, w, d, enterable: false, settlement: 'turkbel', y });
  return g;
}

export function createCityWall(ctx, opts) {
  const M = materials();
  const { x1, z1, x2, z2, h = 7.5, thick = 2.2, gates = [] } = opts;
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const rot = Math.atan2(dx, dz);
  const nx = dx / len, nz = dz / len;
  // kapı aralıklarına göre parçalara böl
  const cuts = [0, ...gates.flatMap(g => [g.at - g.w / 2, g.at + g.w / 2]), len].sort((a, b) => a - b);
  for (let i = 0; i < cuts.length; i += 2) {
    const a = cuts[i], b = cuts[i + 1];
    if (b - a < 0.2) continue;
    const cx = x1 + nx * (a + b) / 2, cz = z1 + nz * (a + b) / 2;
    const y = ctx.heightAt(cx, cz);
    const g = new THREE.Group(); g.position.set(cx, y, cz); g.rotation.y = rot; ctx.group.add(g);
    const L = b - a;
    mesh(g, new THREE.BoxGeometry(thick, h, L), M.stone, 0, h / 2, 0);
    mesh(g, new THREE.BoxGeometry(thick + 0.4, 0.6, L + 0.2), M.stoneDark, 0, h + 0.2, 0);
    // mazgallar
    for (let k = 1; k < L / 2.2; k++) {
      mesh(g, new THREE.BoxGeometry(thick + 0.1, 1.0, 0.9), M.stoneDark, 0, h + 0.9, -L / 2 + k * 2.2);
    }
    // ok yarıkları
    for (let k = 1; k < L / 4; k++) mesh(g, new THREE.BoxGeometry(thick + 0.05, 1.5, 0.16), M.window, 0, h * 0.62, -L / 2 + k * 4.4);
    // çarpışma
    const hx = Math.abs(nx) * L / 2 + Math.abs(nz) * thick / 2;
    const hz = Math.abs(nz) * L / 2 + Math.abs(nx) * thick / 2;
    ctx.addBoxCollider(cx - hx - 0.15, cx + hx + 0.15, cz - hz - 0.15, cz + hz + 0.15);
    // sancak
    if (L > 12) {
      const bx = cx + nz * 0.2, bz = cz - nx * 0.2;
      banner(ctx, bx, bz, rot + Math.PI / 2, '#7a1d1d', '⚔');
    }
  }
  // kuleler
  for (const t of opts.towers || []) {
    const y = ctx.heightAt(t.x, t.z);
    const g = new THREE.Group(); g.position.set(t.x, y, t.z); ctx.group.add(g);
    mesh(g, new THREE.CylinderGeometry(t.r || 4, (t.r || 4) + 0.3, h + 3, 10), M.stone, 0, (h + 3) / 2, 0);
    mesh(g, new THREE.CylinderGeometry((t.r || 4) + 0.5, (t.r || 4) + 0.5, 0.5, 10), M.stoneDark, 0, h + 3, 0);
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      mesh(g, new THREE.BoxGeometry(0.8, 1.0, 0.55), M.stoneDark, Math.cos(a) * ((t.r || 4) + 0.1), h + 3.5, Math.sin(a) * ((t.r || 4) + 0.1), 0, -a, 0);
    }
    mesh(g, new THREE.BoxGeometry(0.6, 1.5, 0.12), M.window, 0, h * 0.6, (t.r || 4) + 0.02);
    ctx.addCircleCollider(t.x, t.z, (t.r || 4) + 0.2);
    const wp = [t.x + (t.r || 4) + 0.6, t.z];
    banner(ctx, wp[0], wp[1], 0);
  }
}

export function createGate(ctx, opts) {
  const M = materials();
  const { x, z, rot = 0, w = 8, h = 8 } = opts;
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  // iki kule
  for (const s of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(5, h + 3, 6), M.stone, s * (w / 2 + 2.5), (h + 3) / 2, 0);
    mesh(g, new THREE.BoxGeometry(5.4, 0.6, 6.4), M.stoneDark, s * (w / 2 + 2.5), h + 3, 0);
    for (let i = 0; i < 3; i++) mesh(g, new THREE.BoxGeometry(1.1, 1.0, 0.7), M.stoneDark, s * (w / 2 + 2.5) - 1.4 + i * 1.4, h + 3.6, 3.05);
    mesh(g, new THREE.BoxGeometry(0.6, 1.5, 0.12), M.window, s * (w / 2 + 2.5), h * 0.62, 3.02);
    ctx.addLocalCollider(x, z, rot, s * (w / 2 + 2.5), 0, 5, 6);
  }
  // üst geçit
  mesh(g, new THREE.BoxGeometry(w + 10, 3.0, 4.5), M.stone, 0, h + 1.5, 0);
  // kapı kemeri
  mesh(g, new THREE.BoxGeometry(w, 1.4, 2.4), M.stoneDark, 0, h - 0.4, 0);
  mesh(g, new THREE.CylinderGeometry(w / 2, w / 2, 2.4, 14, 1, false, 0, Math.PI), M.stone, 0, h - 1.1, 0, Math.PI / 2, 0, Math.PI / 2);
  // portkuliz
  for (let i = 0; i < 7; i++) mesh(g, new THREE.BoxGeometry(0.12, h - 1.2, 0.12), M.iron, -w / 2 + 0.6 + i * (w - 1.2) / 6, (h - 1.2) / 2, 0.4);
  for (let i = 0; i < 4; i++) mesh(g, new THREE.BoxGeometry(w - 0.8, 0.1, 0.12), M.iron, 0, 0.9 + i * 1.4, 0.4);
  // sancak
  banner(ctx, x + w / 2 + 2.5 + 2.7, z + 0.2, 0, '#7a1d1d', '⚔');
  banner(ctx, x - w / 2 - 2.5 - 2.7, z + 0.2, 0, '#2e3f5a', '✠');
  // meşaleler
  lantern(ctx, x + w / 2 + 0.6, z + 3.4, { light: 6 });
  lantern(ctx, x - w / 2 - 0.6, z + 3.4, { light: 6 });
  ctx.buildings.push({ name: 'Türkbel Kapısı', x, z, rot, w, d: 6, enterable: true, settlement: 'turkbel', y });
  return g;
}

export { banner };
