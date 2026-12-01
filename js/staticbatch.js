import * as THREE from '../vendor/three.module.js';

// Statik dünya geometrisini malzemeye göre birleştirir.
// Böylece binlerce küçük mesh yerine onlarca büyük mesh çizilir;
// çizim çağrısı sayısı özellikle mobil cihazlarda ciddi biçimde düşer.
//
// Dinamik nesneler (ateşler, tekerlekler, sancaklar, sandıklar,
// toplanabilirler) korunur ve birleştirmeye dahil edilmez.

function mergeGeometries(geometries) {
  const list = geometries.map(g => (g.index ? g.toNonIndexed() : g));
  const names = Object.keys(list[0].attributes);
  let total = 0;
  for (const g of list) total += g.attributes.position.count;

  const out = new THREE.BufferGeometry();
  for (const name of names) {
    const first = list[0].attributes[name];
    const itemSize = first.itemSize;
    const ArrayType = first.array.constructor;
    const array = new ArrayType(total * itemSize);
    let offset = 0;
    for (const g of list) {
      const attr = g.attributes[name];
      array.set(attr.array, offset);
      offset += attr.array.length;
    }
    out.setAttribute(name, new THREE.BufferAttribute(array, itemSize, first.normalized));
  }
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}

export function batchStaticMeshes(root, skipRoots = []) {
  if (!root) return { before: 0, after: 0, batches: 0 };
  root.updateMatrixWorld(true);

  const skip = new Set();
  for (const r of skipRoots) {
    if (!r) continue;
    if (r.isObject3D) r.traverse(o => skip.add(o));
  }

  const inverseRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  const removable = [];
  const geoUse = new Map();
  let before = 0;

  root.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    const id = o.geometry.uuid;
    geoUse.set(id, (geoUse.get(id) || 0) + 1);
  });

  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return;
    if (skip.has(o)) return;
    if (Array.isArray(o.material)) return;
    const mat = o.material;
    if (!mat || mat.isShaderMaterial || mat.transparent || mat.depthWrite === false) return;
    const geo = o.geometry;
    if (!geo || !geo.attributes || !geo.attributes.position) return;
    if (geo.morphAttributes && Object.keys(geo.morphAttributes).length) return;
    if (geo.drawRange && geo.drawRange.count !== Infinity && geo.drawRange.count < geo.attributes.position.count) return;

    const names = Object.keys(geo.attributes).sort();
    for (const name of names) {
      const attr = geo.attributes[name];
      if (!attr || attr.isInterleavedBufferAttribute) return;
    }
    const attrs = names.map(name => {
      const a = geo.attributes[name];
      return `${name}:${a.itemSize}:${a.normalized ? 1 : 0}:${a.array.constructor.name}`;
    }).join(',');
    const key = `${mat.uuid}|${attrs}|${o.castShadow ? 1 : 0}|${o.receiveShadow ? 1 : 0}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { material: mat, castShadow: o.castShadow, receiveShadow: o.receiveShadow, geos: [] };
      buckets.set(key, bucket);
    }
    const clone = geo.clone();
    const local = new THREE.Matrix4().multiplyMatrices(inverseRoot, o.matrixWorld);
    clone.applyMatrix4(local);
    bucket.geos.push(clone);
    removable.push(o);
    before++;
  });

  if (!buckets.size) return { before, after: before, batches: 0 };

  for (const bucket of buckets.values()) {
    const merged = mergeGeometries(bucket.geos);
    for (const g of bucket.geos) g.dispose();
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.castShadow = bucket.castShadow;
    mesh.receiveShadow = bucket.receiveShadow;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    root.add(mesh);
  }

  for (const o of removable) {
    if (o.parent) o.parent.remove(o);
    if (o.geometry && geoUse.get(o.geometry.uuid) === 1) o.geometry.dispose();
  }

  // Boş kalan grupları temizle (ışık taşıyanlar kalır).
  const empties = [];
  root.traverse(o => {
    if (o !== root && o.isGroup && o.children.length === 0) empties.push(o);
  });
  for (const g of empties) if (g.parent) g.parent.remove(g);

  let after = 0;
  root.traverse(o => { if (o.isMesh) after++; });
  return { before, after, batches: buckets.size };
}
