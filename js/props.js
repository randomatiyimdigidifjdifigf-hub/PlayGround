import * as THREE from '../vendor/three.module.js';
import { materials, makeMat } from './textures.js';
import { rand } from './utils.js';

export function mesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = shadow; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function barrel(ctx, x, z, opts = {}) {
  const M = materials();
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  g.rotation.y = opts.rot ?? rand(0, 6.28);
  const r = opts.r || 0.34, h = opts.h || 0.85;
  mesh(g, new THREE.CylinderGeometry(r * 0.9, r, h, 10), M.wood, 0, h / 2, 0);
  for (const y of [0.14, h * 0.5, h - 0.14]) mesh(g, new THREE.TorusGeometry(r * 0.93, 0.022, 4, 12), M.iron, 0, y, 0, Math.PI / 2);
  mesh(g, new THREE.CylinderGeometry(r * 0.88, r * 0.88, 0.04, 10), M.darkWood, 0, h, 0);
  ctx.group.add(g);
  ctx.addCircleCollider(x, z, r * 0.9);
  if (opts.container !== false) ctx.addContainer({
    id: opts.id || `barrel_${x.toFixed(1)}_${z.toFixed(1)}`, name: opts.name || 'Fıçı', kind: 'barrel',
    position: new THREE.Vector3(x, ctx.heightAt(x, z) + 0.6, z), items: opts.items || [], owner: opts.owner || 'köy', settlement: opts.settlement || 'akcam', locked: false, mesh: g
  });
  return g;
}

export function crate(ctx, x, z, opts = {}) {
  const M = materials();
  const s = opts.s || 0.7;
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  g.rotation.y = opts.rot ?? rand(0, 6.28);
  mesh(g, new THREE.BoxGeometry(s, s, s), M.wood, 0, s / 2, 0);
  for (const [ax, az] of [[0, s / 2 + 0.01], [0, -s / 2 - 0.01], [s / 2 + 0.01, 0], [-s / 2 - 0.01, 0]]) {
    const horizontal = Math.abs(az) > 0;
    mesh(g, new THREE.BoxGeometry(horizontal ? s : 0.03, 0.05, horizontal ? 0.03 : s), M.darkWood, ax, s * 0.8, az);
    mesh(g, new THREE.BoxGeometry(horizontal ? s : 0.03, 0.05, horizontal ? 0.03 : s), M.darkWood, ax, s * 0.2, az);
  }
  ctx.group.add(g);
  ctx.addCircleCollider(x, z, s * 0.62);
  if (opts.container !== false) ctx.addContainer({
    id: opts.id || `crate_${x.toFixed(1)}_${z.toFixed(1)}`, name: opts.name || 'Ahşap Sandık', kind: 'crate',
    position: new THREE.Vector3(x, ctx.heightAt(x, z) + s * 0.6, z), items: opts.items || [], owner: opts.owner || 'köy', settlement: opts.settlement || 'akcam', locked: false, mesh: g
  });
  return g;
}

export function sack(ctx, x, z, opts = {}) {
  const M = materials();
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  g.rotation.y = rand(0, 6.28);
  const m = mesh(g, new THREE.SphereGeometry(0.3, 7, 6), M.cloth, 0, 0.3, 0);
  m.scale.set(1, 1.15, 0.85);
  mesh(g, new THREE.CylinderGeometry(0.1, 0.13, 0.12, 6), M.cloth, 0, 0.6, 0);
  ctx.group.add(g);
  return g;
}

export function well(ctx, x, z) {
  const M = materials();
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  mesh(g, new THREE.CylinderGeometry(1.05, 1.15, 0.9, 12, 1, true), M.stone, 0, 0.45, 0);
  mesh(g, new THREE.CylinderGeometry(1.15, 1.2, 0.16, 12), M.stoneDark, 0, 0.08, 0);
  mesh(g, new THREE.TorusGeometry(1.05, 0.08, 5, 14), M.stoneDark, 0, 0.9, 0, Math.PI / 2);
  mesh(g, new THREE.CylinderGeometry(0.95, 0.95, 0.06, 12), M.water, 0, 0.42, 0);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.14, 2.1, 0.14), M.darkWood, s * 0.85, 1.6, 0);
  mesh(g, new THREE.BoxGeometry(2.0, 0.12, 0.12), M.darkWood, 0, 2.55, 0);
  mesh(g, new THREE.CylinderGeometry(0.09, 0.09, 1.8, 6), M.wood, 0, 2.35, 0, 0, 0, Math.PI / 2);
  mesh(g, new THREE.CylinderGeometry(0.012, 0.012, 1.1, 4), M.cloth, 0.35, 1.85, 0);
  mesh(g, new THREE.CylinderGeometry(0.16, 0.13, 0.25, 8), M.wood, 0.35, 1.28, 0);
  // çatı
  mesh(g, new THREE.ConeGeometry(1.3, 0.8, 4), M.thatch, 0, 3.05, 0, 0, Math.PI / 4);
  ctx.group.add(g);
  ctx.addCircleCollider(x, z, 1.2);
  return g;
}

export function marketStall(ctx, x, z, opts = {}) {
  const M = materials();
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  g.rotation.y = opts.rot || 0;
  const w = opts.w || 2.6, d = opts.d || 1.5;
  for (const [sx, sz] of [[-w / 2, d / 2], [w / 2, d / 2], [-w / 2, -d / 2], [w / 2, -d / 2]]) {
    mesh(g, new THREE.BoxGeometry(0.1, 2.25, 0.1), M.darkWood, sx, 1.12, sz);
  }
  mesh(g, new THREE.BoxGeometry(w + 0.2, 0.12, 0.85), M.wood, 0, 0.85, 0.18);
  // gölgelik
  const canopy = mesh(g, new THREE.BoxGeometry(w + 0.5, 0.05, d + 1.1), new THREE.MeshStandardMaterial({ color: opts.color || 0x8a3a2e, roughness: 1, side: THREE.DoubleSide }), 0, 2.2, 0.1, -0.12);
  canopy.castShadow = true;
  for (let i = 0; i < 7; i++) {
    mesh(g, new THREE.BoxGeometry(0.06, 0.4, 0.02), new THREE.MeshStandardMaterial({ color: opts.color || 0x8a3a2e, roughness: 1 }), -w / 2 + i * w / 6, 2.02, d / 2 + 0.62, 0.12, 0, 0, false);
  }
  // mallar
  for (let i = 0; i < 4; i++) {
    mesh(g, new THREE.SphereGeometry(0.08, 6, 5), makeMat(i % 2 ? 0xa34a2a : 0xc0a34a), -0.8 + i * 0.5, 0.95, 0.2, 0, 0, 0, false);
  }
  mesh(g, new THREE.BoxGeometry(0.5, 0.3, 0.4), M.cloth, 0.8, 1.0, 0.15);
  mesh(g, new THREE.CylinderGeometry(0.16, 0.12, 0.3, 7), makeMat(0x8a6a4a), 0.3, 1.03, 0.2);
  ctx.group.add(g);
  ctx.addBoxCollider(x - w / 2 - 0.1, x + w / 2 + 0.1, z - d / 2 - 0.1, z + d / 2 + 0.1);
  return g;
}

export function fence(ctx, x1, z1, x2, z2, opts = {}) {
  const M = materials();
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const rot = Math.atan2(dx, dz);
  const n = Math.max(1, Math.round(len / 2.2));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const px = x1 + dx * t, pz = z1 + dz * t;
    const post = mesh(ctx.group, new THREE.BoxGeometry(0.12, 1.25, 0.12), M.darkWood, px, ctx.heightAt(px, pz) + 0.62, pz, 0, rot + rand(-0.08, 0.08), rand(-0.04, 0.04));
    post.receiveShadow = true;
  }
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = x1 + dx * t, pz = z1 + dz * t;
    for (const y of [0.55, 1.0]) {
      mesh(ctx.group, new THREE.BoxGeometry(0.05, 0.11, len / n + 0.1), M.wood, px, ctx.heightAt(px, pz) + y, pz, 0, rot, 0, false);
    }
  }
  // kaba çit çarpışması
  if (opts.collide !== false) {
    const steps = Math.max(1, Math.ceil(len / 3));
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      ctx.addCircleCollider(x1 + dx * t, z1 + dz * t, 0.35);
    }
  }
}

export function campfire(ctx, x, z, opts = {}) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2;
    mesh(g, new THREE.SphereGeometry(0.12 + rand(0, 0.05), 5, 4), M.stoneDark, Math.cos(a) * 0.55, 0.08, Math.sin(a) * 0.55, 0, 0, 0, false);
  }
  for (let i = 0; i < 5; i++) {
    mesh(g, new THREE.CylinderGeometry(0.05, 0.06, 0.8, 5), M.darkWood, rand(-0.15, 0.15), 0.18, rand(-0.15, 0.15), Math.PI / 2.3, i * 1.3, rand(-0.2, 0.2));
  }
  const flames = [];
  for (let i = 0; i < 5; i++) {
    const f = mesh(g, new THREE.ConeGeometry(0.13 - i * 0.015, 0.4 + i * 0.05, 5), new THREE.MeshBasicMaterial({ color: i < 2 ? 0xffd070 : 0xff7a22, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), rand(-0.1, 0.1), 0.35, rand(-0.1, 0.1), 0, rand(0, 3), 0, false);
    flames.push(f);
  }
  const light = new THREE.PointLight(0xff8a3a, opts.light ?? 12, 14, 2);
  light.position.set(0, 1.1, 0); g.add(light);
  ctx.fires.push({ group: g, flames, light, base: opts.light ?? 12, x, z, y });
  ctx.addCircleCollider(x, z, 0.6);
  return g;
}

export function lantern(ctx, x, z, opts = {}) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(0.16, 0.14, 0.16), M.stoneDark, 0, 0.07, 0);
  mesh(g, new THREE.BoxGeometry(0.08, 2.6, 0.08), M.darkWood, 0, 1.35, 0);
  mesh(g, new THREE.BoxGeometry(0.6, 0.08, 0.08), M.darkWood, 0.24, 2.55, 0);
  mesh(g, new THREE.BoxGeometry(0.22, 0.32, 0.22), M.iron, 0.46, 2.3, 0);
  const glow = mesh(g, new THREE.BoxGeometry(0.15, 0.24, 0.15), new THREE.MeshBasicMaterial({ color: 0xffb45a }), 0.46, 2.3, 0, 0, 0, 0, false);
  const light = new THREE.PointLight(0xffa04a, opts.light ?? 7, 13, 2);
  light.position.set(0.46, 2.3, 0); g.add(light);
  ctx.fires.push({ group: g, flames: [], light, glow, base: opts.light ?? 7, x, z, y });
  ctx.addCircleCollider(x, z, 0.18);
  return g;
}

export function tent(ctx, x, z, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, ctx.heightAt(x, z), z);
  g.rotation.y = opts.rot || 0;
  const w = opts.w || 3.2, d = opts.d || 3.4, h = opts.h || 2.2;
  const mat = new THREE.MeshStandardMaterial({ color: opts.color || 0x6d5c40, roughness: 1, side: THREE.DoubleSide });
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, 0); shape.lineTo(d / 2, 0); shape.lineTo(0, h); shape.lineTo(-d / 2, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
  const m = new THREE.Mesh(geo, mat);
  m.rotation.y = Math.PI / 2; m.position.set(-w / 2, 0, 0);
  m.castShadow = true; m.receiveShadow = true;
  g.add(m);
  // arka kapalı yüz
  const back = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
  back.rotation.y = Math.PI / 2; back.position.set(-w / 2, 0, 0); g.add(back);
  // giriş kanadı
  mesh(g, new THREE.BoxGeometry(0.05, h * 0.7, d * 0.4), mat, w / 2, h * 0.3, d * 0.18, 0, 0, 0.1);
  // ipler
  for (const [sx, sz] of [[-w / 2, d / 2], [w / 2, d / 2], [-w / 2, -d / 2], [w / 2, -d / 2]]) {
    mesh(g, new THREE.CylinderGeometry(0.012, 0.012, h * 1.05, 3), makeMat(0x8a7a5a), sx * 1.05, h * 0.52, sz * 1.05, 0, 0, 0, false);
  }
  ctx.group.add(g);
  ctx.addBoxCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
  return g;
}

export function gravestone(ctx, x, z, opts = {}) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = opts.rot ?? rand(-0.2, 0.2); ctx.group.add(g);
  const stone = mesh(g, new THREE.BoxGeometry(0.5, 0.9, 0.14), M.stoneDark, 0, 0.45, 0, rand(-0.06, 0.06));
  stone.geometry = new THREE.BoxGeometry(0.5, 0.9, 0.14);
  mesh(g, new THREE.BoxGeometry(0.6, 0.12, 0.3), M.stoneDark, 0, 0.06, 0);
  mesh(g, new THREE.BoxGeometry(0.26, 0.05, 0.02), M.stone, 0, 0.65, 0.08, 0, 0, 0.04, false);
  return g;
}

export function haystack(ctx, x, z, s = 1) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  const m = mesh(g, new THREE.ConeGeometry(1.1 * s, 1.9 * s, 9), M.hay, 0, 0.95 * s, 0);
  m.rotation.y = rand(0, 3);
  mesh(g, new THREE.CylinderGeometry(0.03, 0.03, 2.2 * s, 4), M.darkWood, 0, 1.1 * s, 0, 0, 0, 0, false);
  ctx.addCircleCollider(x, z, 1.1 * s);
  return g;
}

export function cart(ctx, x, z, opts = {}) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = opts.rot ?? 0; ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(2.1, 0.18, 1.15), M.wood, 0, 0.78, 0);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(2.1, 0.42, 0.06), M.wood, 0, 0.98, s * 0.55);
  for (const [wx, wz] of [[-0.65, 0.68], [0.65, 0.68], [-0.65, -0.68], [0.65, -0.68]]) {
    const wheel = mesh(g, new THREE.CylinderGeometry(0.52, 0.52, 0.1, 12), M.darkWood, wx, 0.55, wz, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) mesh(g, new THREE.BoxGeometry(0.07, 1.0, 0.04), M.wood, wx, 0.55, wz, 0, 0, i * Math.PI / 6 + 0.4, false);
    mesh(g, new THREE.CylinderGeometry(0.12, 0.12, 0.14, 8), M.iron, wx, 0.55, wz, 0, 0, Math.PI / 2, false);
  }
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(1.8, 0.1, 0.1), M.darkWood, 1.5, 0.72, s * 0.4, 0, 0, 0.08);
  ctx.addBoxCollider(x - 1.2, x + 1.2, z - 0.8, z + 0.8);
  return g;
}

export function bench(ctx, x, z, rot = 0) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(1.6, 0.1, 0.4), M.wood, 0, 0.46, 0);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.1, 0.46, 0.36), M.darkWood, s * 0.65, 0.23, 0);
  return g;
}

export function table(ctx, x, z, rot = 0, opts = {}) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  const w = opts.w || 1.8, d = opts.d || 0.9;
  mesh(g, new THREE.BoxGeometry(w, 0.1, d), M.wood, 0, 0.8, 0);
  for (const [sx, sz] of [[-w / 2 + 0.1, -d / 2 + 0.08], [w / 2 - 0.1, -d / 2 + 0.08], [-w / 2 + 0.1, d / 2 - 0.08], [w / 2 - 0.1, d / 2 - 0.08]]) {
    mesh(g, new THREE.BoxGeometry(0.09, 0.8, 0.09), M.darkWood, sx, 0.4, sz);
  }
  ctx.addBoxCollider(x - w / 2 - 0.1, x + w / 2 + 0.1, z - d / 2 - 0.1, z + d / 2 + 0.1);
  return g;
}

export function bridge(ctx, x, z, opts = {}) {
  const M = materials();
  const len = opts.len || 18, w = opts.w || 4.4;
  const y = opts.y ?? -0.35;
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = opts.rot || 0; ctx.group.add(g);
  for (let i = 0; i < 14; i++) {
    mesh(g, new THREE.BoxGeometry(w, 0.12, len / 14 + 0.02), M.wood, 0, 0, -len / 2 + (i + 0.5) * len / 14, 0, 0, 0);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 4; i++) {
      mesh(g, new THREE.BoxGeometry(0.16, 1.5, 0.16), M.darkWood, s * w / 2, 0.35, -len / 2 + i * len / 4);
    }
    mesh(g, new THREE.BoxGeometry(0.1, 0.1, len), M.wood, s * w / 2, 1.0, 0);
    for (let i = 0; i < 9; i++) mesh(g, new THREE.BoxGeometry(0.08, 0.8, 0.08), M.darkWood, s * w / 2, 0.55, -len / 2 + (i + 0.5) * len / 9, 0, 0, 0.05, false);
  }
  ctx.addBoxCollider(x - w / 2, x + w / 2, z - len / 2, z + len / 2);
  return g;
}

export function gallows(ctx, x, z) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(0.22, 3.6, 0.22), M.darkWood, 0, 1.8, 0);
  mesh(g, new THREE.BoxGeometry(0.22, 3.6, 0.22), M.darkWood, 2.6, 1.8, 0);
  mesh(g, new THREE.BoxGeometry(2.9, 0.22, 0.22), M.darkWood, 1.3, 3.5, 0);
  mesh(g, new THREE.BoxGeometry(0.08, 1.2, 0.08), M.cloth, 1.9, 2.9, 0);
  mesh(g, new THREE.TorusGeometry(0.12, 0.02, 4, 8), M.iron, 1.9, 2.25, 0, 0, 0, 0, false);
  mesh(g, new THREE.BoxGeometry(2.2, 0.15, 1.8), M.wood, 1.3, 0.6, 0);
  mesh(g, new THREE.BoxGeometry(0.15, 0.6, 1.8), M.darkWood, 0.2, 0.3, 0);
  ctx.addBoxCollider(x - 0.4, x + 3, z - 1, z + 1);
}

export function woodpile(ctx, x, z) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); ctx.group.add(g);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 5 - row; i++) {
    mesh(g, new THREE.CylinderGeometry(0.12, 0.13, 1.0, 6), M.wood, -0.35 + i * 0.24 + row * 0.12, 0.14 + row * 0.24, rand(-0.05, 0.05), 0, 0, Math.PI / 2, false);
  }
  ctx.addCircleCollider(x, z, 0.7);
}

export function weaponRack(ctx, x, z, rot = 0) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(2.2, 0.1, 0.1), M.darkWood, 0, 1.4, 0);
  mesh(g, new THREE.BoxGeometry(2.2, 0.1, 0.1), M.darkWood, 0, 0.5, 0);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.1, 1.9, 0.1), M.darkWood, s * 1.0, 0.95, 0);
  for (let i = 0; i < 4; i++) {
    mesh(g, new THREE.CylinderGeometry(0.018, 0.022, 1.5, 5), M.wood, -0.7 + i * 0.45, 0.95, 0.08, 0, 0, 0.04);
    mesh(g, new THREE.ConeGeometry(0.03, 0.18, 4), M.metal, -0.7 + i * 0.45, 1.72, 0.08, 0, 0, 0.04);
  }
  ctx.addBoxCollider(x - 1.1, x + 1.1, z - 0.2, z + 0.2);
}

export function anvil(ctx, x, z, rot = 0) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  mesh(g, new THREE.CylinderGeometry(0.22, 0.32, 0.55, 8), M.darkWood, 0, 0.28, 0);
  mesh(g, new THREE.BoxGeometry(0.75, 0.18, 0.26), M.iron, 0, 0.65, 0);
  mesh(g, new THREE.BoxGeometry(0.3, 0.12, 0.2), M.iron, 0.42, 0.65, 0);
  mesh(g, new THREE.BoxGeometry(0.24, 0.14, 0.2), M.iron, -0.42, 0.65, 0, 0, 0, 0.2);
  ctx.addCircleCollider(x, z, 0.45);
}

export function grindstone(ctx, x, z, rot = 0) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(0.9, 0.18, 0.5), M.darkWood, 0, 0.12, 0);
  mesh(g, new THREE.CylinderGeometry(0.3, 0.3, 0.12, 12), M.stone, 0, 0.5, 0, 0, 0, Math.PI / 2);
  mesh(g, new THREE.CylinderGeometry(0.03, 0.03, 0.7, 5), M.iron, 0, 0.5, 0, 0, 0, Math.PI / 2);
  ctx.addCircleCollider(x, z, 0.5);
}

export function forge(ctx, x, z, rot = 0) {
  const M = materials();
  const y = ctx.heightAt(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; ctx.group.add(g);
  mesh(g, new THREE.BoxGeometry(2.0, 1.0, 1.2), M.stoneDark, 0, 0.5, 0);
  mesh(g, new THREE.BoxGeometry(1.2, 0.18, 0.9), M.stone, 0, 1.05, 0.05);
  mesh(g, new THREE.BoxGeometry(1.0, 0.16, 0.7), new THREE.MeshBasicMaterial({ color: 0xff5a1a }), 0, 1.06, 0.05, 0, 0, 0, false);
  // körük
  mesh(g, new THREE.BoxGeometry(0.9, 0.5, 0.4), M.leather, -1.2, 0.6, -0.3, 0, 0, 0.2);
  // duman bacası
  mesh(g, new THREE.BoxGeometry(0.8, 3.0, 0.8), M.stone, 0, 2.1, -0.35);
  const light = new THREE.PointLight(0xff6a22, 9, 10, 2);
  light.position.set(0, 1.4, 0.2); g.add(light);
  ctx.fires.push({ group: g, flames: [], light, base: 9, x, z, y, forge: true });
  ctx.addBoxCollider(x - 1.1, x + 1.1, z - 0.7, z + 0.7);
}

export function waterwheel(ctx, x, z) {
  const M = materials();
  const g = new THREE.Group(); g.position.set(x, ctx.heightAt(x, z) + 0.8, z); ctx.group.add(g);
  const wheel = new THREE.Group(); g.add(wheel);
  for (const s of [-1, 1]) {
    mesh(wheel, new THREE.TorusGeometry(1.9, 0.09, 6, 20), M.darkWood, s * 0.5, 0, 0, 0, Math.PI / 2, 0);
    for (let i = 0; i < 8; i++) mesh(wheel, new THREE.BoxGeometry(0.08, 3.6, 0.08), M.wood, s * 0.5, 0, 0, 0, 0, i * Math.PI / 8, false);
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    mesh(wheel, new THREE.BoxGeometry(1.0, 0.55, 0.06), M.wood, 0, Math.cos(a) * 1.85, Math.sin(a) * 1.85, a, 0, 0, false);
  }
  mesh(wheel, new THREE.CylinderGeometry(0.18, 0.18, 1.4, 8), M.iron, 0, 0, 0, 0, 0, Math.PI / 2);
  ctx.wheels.push(wheel);
}

export function pileOfSacks(ctx, x, z) {
  sack(ctx, x, z);
  sack(ctx, x + 0.4, z + 0.2);
  sack(ctx, x - 0.3, z + 0.35);
}
