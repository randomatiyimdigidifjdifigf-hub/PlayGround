import * as THREE from '../vendor/three.module.js';
import { materials } from './textures.js';
import { createTerrain, createSky, createRoads, createNature, createFields, heightAt, CITY, VILLAGE, WATER_LEVEL } from './worldbase.js';
import { createHouse, createSmithy, createStable, createChurch, createKeep, createCityWall, createGate } from './building.js';
import { well, marketStall, bench, barrel, crate, sack, cart, haystack, fence, lantern, campfire, tent, gravestone, gallows, bridge, weaponRack, table, waterwheel, pileOfSacks } from './props.js';
import { batchStaticMeshes } from './staticbatch.js';

export function createWorld(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const colliders = [], containers = [], fires = [], windows = [], banners = [], wheels = [], chimneys = [], pickups = [], buildings = [], bridges = [];
  const roads = [];

  const addBoxCollider = (minX, maxX, minZ, maxZ) => colliders.push({ type: 'box', minX, maxX, minZ, maxZ });
  const addCircleCollider = (x, z, r) => colliders.push({ type: 'circle', x, z, r });
  const localToWorld = (bx, bz, rot, lx, lz) => {
    const c = Math.cos(rot), s = Math.sin(rot);
    return [bx + lx * c + lz * s, bz - lx * s + lz * c];
  };
  const addLocalCollider = (bx, bz, rot, lx, lz, lw, ld) => {
    const pts = [[-lw / 2, -ld / 2], [lw / 2, -ld / 2], [lw / 2, ld / 2], [-lw / 2, ld / 2]].map(([x, z]) => localToWorld(bx, bz, rot, lx + x, lz + z));
    addBoxCollider(Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[1])));
  };
  const addContainer = c => containers.push(c);

  const ctx = {
    group, colliders, containers, fires, windows, banners, wheels, chimneys, pickups, buildings, roads,
    addBoxCollider, addCircleCollider, addLocalCollider, addContainer, localToWorld, heightAt, trees: []
  };

  // --- Gökyüzü ve zemin ---
  const sky = createSky(ctx);
  createTerrain(ctx);
  const roadList = createRoads(ctx);
  roads.push(...roadList);
  ctx.roads = roads;

  // --- Köprü ---
  bridge(ctx, 85, 8, { len: 32, w: 4.8, rot: Math.PI / 2, y: 0.05 });
  bridges.push({ x: 85, z: 8, len: 32, w: 4.8, rot: Math.PI / 2, deckY: 0.12 });

  // --- Köy ---
  createHouse(ctx, { x: -16, z: -4, rot: 0, w: 12, d: 9, style: 'village', roof: 'thatch', enterable: true, interior: 'tavern', name: 'Karaca Han', owner: 'Gülbahar', settlement: 'akcam', sign: { title: 'KARACA HAN', sub: 'Yemek · Yatak · Sıcak Ocak' } });
  createSmithy(ctx, { x: 16, z: 2, rot: 0 });
  createHouse(ctx, { x: 16, z: 14, rot: Math.PI, w: 8, d: 6, style: 'village', roof: 'thatch', enterable: true, interior: 'home', name: 'Bahri’nin Evi', owner: 'Bahri', settlement: 'akcam' });
  createStable(ctx, { x: 27, z: -11, rot: 0 });
  createChurch(ctx, { x: -7, z: -31, rot: 0 });
  const houses = [
    { x: -31, z: 4, rot: Math.PI / 2, w: 8, d: 6 },
    { x: -31, z: 20, rot: Math.PI / 2, w: 7, d: 5.5 },
    { x: 30, z: 17, rot: -Math.PI / 2, w: 8, d: 6 },
    { x: -13, z: 25, rot: Math.PI, w: 8, d: 6 },
    { x: 13, z: 26, rot: Math.PI, w: 7, d: 5.5 },
    { x: 34, z: -2, rot: -Math.PI / 2, w: 7, d: 6 },
    { x: -35, z: -15, rot: Math.PI / 2, w: 7, d: 6 },
    { x: 25, z: -28, rot: 0.2, w: 7, d: 5.5 },
    { x: -25, z: -20, rot: 0, w: 7, d: 5.5 },
    { x: 3, z: 33, rot: Math.PI, w: 6.5, d: 5 }
  ];
  houses.forEach((h, i) => createHouse(ctx, { ...h, style: 'village', roof: i % 3 === 0 ? 'thatch' : 'thatch', enterable: false, name: 'Köy Evi', settlement: 'akcam' }));

  well(ctx, 0, 8);
  marketStall(ctx, 7, 6, { color: 0x8a3a2e, w: 2.8, d: 1.6, rot: 0.1 });
  marketStall(ctx, 13, 2, { color: 0x4a5a3a, w: 2.6, d: 1.5, rot: 0.5 });
  marketStall(ctx, 7, -2, { color: 0x6a4a6a, w: 2.4, d: 1.4, rot: -0.3 });
  bench(ctx, -2.4, 6.5, Math.PI / 2);
  bench(ctx, 2.4, 6.5, -Math.PI / 2);
  barrel(ctx, -11, 1.5, { name: 'Han Fıçısı', owner: 'Gülbahar', settlement: 'akcam', items: [{ id: 'ale', qty: 2 }, { id: 'bread', qty: 1 }] });
  barrel(ctx, -10.2, 2.4, { name: 'Fıçı', owner: 'Gülbahar', settlement: 'akcam', items: [{ id: 'coin', qty: 7 }] });
  crate(ctx, -20, 3, { name: 'Han Sandığı', owner: 'Gülbahar', settlement: 'akcam', items: [{ id: 'cheese', qty: 1 }, { id: 'ale', qty: 1 }] });
  crate(ctx, 21, 7, { name: 'Demirci Sandığı', owner: 'Bahri', settlement: 'akcam', items: [{ id: 'iron_ore', qty: 2 }, { id: 'hammer', qty: 1 }] });
  cart(ctx, 22, -3, { rot: 0.4 });
  haystack(ctx, 33, 7, 1.1);
  haystack(ctx, 30, -18, 0.9);
  haystack(ctx, -20, 15, 0.8);
  lantern(ctx, 3.6, 10.4, { light: 6 });
  lantern(ctx, -3.6, 10.4, { light: 6 });
  lantern(ctx, 0, -1, { light: 5 });
  fence(ctx, -26, 31, 10, 31);
  fence(ctx, 10, 31, 10, 55);
  fence(ctx, 10, 55, -26, 55);
  fence(ctx, -26, 55, -26, 31);
  createFields(ctx);
  // mezarlık
  for (let i = 0; i < 12; i++) gravestone(ctx, -16 + (i % 4) * 2.1, -43 - Math.floor(i / 4) * 2.6, { rot: (Math.random() - 0.5) * 0.3 });
  // köy hayvanları için küçük alan
  fence(ctx, 17, 30, 26, 30, { collide: false });
  fence(ctx, 26, 30, 26, 38, { collide: false });

  // --- Değirmen ---
  createHouse(ctx, { x: 65, z: 33, rot: 0, w: 9, d: 7, style: 'village', roof: 'thatch', enterable: false, name: 'Değirmen', settlement: 'akcam' });
  waterwheel(ctx, 73.5, 33);
  pileOfSacks(ctx, 60, 31);
  barrel(ctx, 61, 35, { name: 'Değirmen Fıçısı', settlement: 'akcam', owner: 'Değirmenci', items: [{ id: 'flour', qty: 2 }] });
  crate(ctx, 67, 29, { name: 'Un Sandığı', settlement: 'akcam', owner: 'Değirmenci', items: [{ id: 'flour', qty: 1 }, { id: 'coin', qty: 12 }] });
  fence(ctx, 57, 27, 69, 27, { collide: false });

  // --- Avcı kampı ---
  tent(ctx, -58, 16, { color: 0x5c4a32, rot: 0.4 });
  campfire(ctx, -54, 18, { light: 10 });
  weaponRack(ctx, -61, 20, 0.8);
  crate(ctx, -55, 13, { name: 'Avcı Sandığı', settlement: 'akcam', owner: 'Ferhat', items: [{ id: 'deer_meat', qty: 1 }, { id: 'arrow', qty: 6 }] });
  barrel(ctx, -60, 13, { name: 'Avcı Fıçısı', settlement: 'akcam', owner: 'Ferhat', items: [{ id: 'leather', qty: 1 }] });
  bench(ctx, -56, 20, 1.2);

  // --- Asi kampı ---
  tent(ctx, -76, -32, { color: 0x4a4432, rot: 0.8, w: 4 });
  tent(ctx, -82, -27, { color: 0x50442e, rot: -0.4 });
  campfire(ctx, -77, -26, { light: 12 });
  weaponRack(ctx, -71, -34, 1.2);
  crate(ctx, -79, -22, { name: 'Asi Sandığı', settlement: 'akcam', owner: 'Kuzgun', items: [{ id: 'coin', qty: 40 }, { id: 'bandage', qty: 2 }] });
  bench(ctx, -74, -23, 0.3);

  // --- Haydut kampı ---
  tent(ctx, 98, -14, { color: 0x5a3a2a, rot: 0.2, w: 4.2 });
  tent(ctx, 104, -8, { color: 0x4a3022, rot: -0.5 });
  campfire(ctx, 99, -5, { light: 11 });
  crate(ctx, 94, -16, { name: 'Haydut Sandığı', settlement: 'akcam', owner: 'Haydutlar', locked: true, items: [{ id: 'relic', qty: 1 }, { id: 'coin', qty: 60 }, { id: 'silver_ring', qty: 1 }] });
  weaponRack(ctx, 102, -18, 0.6);
  barrel(ctx, 96, -3, { name: 'Haydut Fıçısı', settlement: 'akcam', owner: 'Haydutlar', items: [{ id: 'ale', qty: 2 }] });
  gallows(ctx, 92, -22);

  // --- Şehir surları ---
  createCityWall(ctx, { x1: -56, z1: -74, x2: 56, z2: -74, gates: [{ at: 56, w: 8 }], towers: [{ x: -56, z: -74, r: 4.5 }, { x: 56, z: -74, r: 4.5 }, { x: -56, z: -125, r: 3.6 }, { x: 56, z: -125, r: 3.6 }] });
  createCityWall(ctx, { x1: -56, z1: -176, x2: 56, z2: -176, towers: [{ x: -56, z: -176, r: 4.5 }, { x: 56, z: -176, r: 4.5 }] });
  createCityWall(ctx, { x1: -56, z1: -176, x2: -56, z2: -74, towers: [] });
  createCityWall(ctx, { x1: 56, z1: -176, x2: 56, z2: -74, towers: [] });
  createGate(ctx, { x: 0, z: -74, w: 8, h: 8 });

  // --- Şehir yapıları ---
  createKeep(ctx, { x: 0, z: -162, rot: 0 });
  createChurch(ctx, { x: -30, z: -140, rot: Math.PI / 2 });
  createHouse(ctx, { x: 22, z: -98, rot: -Math.PI / 2, w: 9, d: 8, floors: 2, style: 'city', roof: 'tile', enterable: true, interior: 'scribe', name: 'Katip Evi', owner: 'Katip Selim', settlement: 'turkbel' });
  createHouse(ctx, { x: -26, z: -108, rot: Math.PI / 2, w: 10, d: 9, floors: 2, style: 'city', roof: 'tile', enterable: true, interior: 'tavern', name: 'Kuzgun Kanadı', owner: 'Rüstem', settlement: 'turkbel', sign: { title: 'KUZGUN KANADI', sub: 'Şehir Hanı' } });
  createSmithy(ctx, { x: 34, z: -116, rot: -Math.PI / 2 });
  const cityHouses = [
    { x: 34, z: -88, rot: -Math.PI / 2, w: 8, d: 7 },
    { x: 44, z: -104, rot: -Math.PI / 2, w: 8, d: 7 },
    { x: -36, z: -90, rot: Math.PI / 2, w: 8, d: 7 },
    { x: -46, z: -106, rot: Math.PI / 2, w: 8, d: 7 },
    { x: 36, z: -136, rot: -Math.PI / 2, w: 8, d: 7 },
    { x: -38, z: -130, rot: Math.PI / 2, w: 8, d: 7 },
    { x: 18, z: -150, rot: 0, w: 7, d: 6 },
    { x: -18, z: -152, rot: 0, w: 7, d: 6 },
    { x: 46, z: -152, rot: -Math.PI / 2, w: 8, d: 7 },
    { x: -48, z: -152, rot: Math.PI / 2, w: 8, d: 7 },
    { x: 12, z: -86, rot: Math.PI, w: 7, d: 6 },
    { x: -12, z: -88, rot: Math.PI, w: 7, d: 6 }
  ];
  cityHouses.forEach((h, i) => createHouse(ctx, { ...h, floors: i % 3 === 0 ? 2 : 1, style: i % 4 === 0 ? 'stone' : 'city', roof: 'tile', enterable: false, name: 'Şehir Evi', settlement: 'turkbel' }));

  well(ctx, -14, -118);
  marketStall(ctx, -8, -112, { color: 0x8a3a2e, w: 2.8, d: 1.6, rot: 0.2 });
  marketStall(ctx, 8, -112, { color: 0x4a5a3a, w: 2.6, d: 1.5, rot: -0.3 });
  marketStall(ctx, -8, -124, { color: 0x6a4a6a, w: 2.4, d: 1.4, rot: 0.4 });
  marketStall(ctx, 8, -124, { color: 0x3a4a5a, w: 2.6, d: 1.5, rot: -0.1 });
  gallows(ctx, 24, -122);
  for (const z of [-88, -104, -132, -148]) {
    lantern(ctx, 5.2, z, { light: 7 });
    lantern(ctx, -5.2, z, { light: 7 });
  }
  barrel(ctx, -22, -102, { name: 'Han Fıçısı', settlement: 'turkbel', owner: 'Rüstem', items: [{ id: 'wine', qty: 2 }] });
  crate(ctx, 28, -94, { name: 'Pazarcı Sandığı', settlement: 'turkbel', owner: 'Rüstem', items: [{ id: 'apple', qty: 2 }, { id: 'coin', qty: 15 }] });
  cart(ctx, 4, -94, { rot: 1.4 });
  haystack(ctx, 44, -80, 1.0);

  // --- Doğa ---
  createNature(ctx);
  ctx.roads = roads;

  // --- Yerdeki toplanabilirler ---
  const herb = (x, z, id, name) => {
    const y = heightAt(x, z);
    const g = new THREE.Group(); g.position.set(x, y, z); group.add(g);
    const M = materials();
    for (let i = 0; i < 3; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34, 4), new THREE.MeshStandardMaterial({ color: id === 'mushroom' ? 0x8a5a4a : 0x5a7a3a, roughness: 1 }));
      leaf.position.set((i - 1) * 0.09, 0.16, 0); leaf.rotation.z = (i - 1) * 0.35; g.add(leaf);
    }
    if (id === 'mushroom') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x7a3a2a, roughness: 1 }));
      cap.position.y = 0.2; cap.scale.y = 0.55; g.add(cap);
    }
    pickups.push({ id: `herb_${pickups.length}`, itemId: id, name, position: new THREE.Vector3(x, y + 0.2, z), mesh: g, owner: 'doğa', settlement: 'akcam' });
  };
  herb(-22, 28, 'herb', 'Şifalı Ot');
  herb(-24, 26, 'herb', 'Şifalı Ot');
  herb(-18, 30, 'herb', 'Şifalı Ot');
  herb(-47, 12, 'herb', 'Şifalı Ot');
  herb(-66, -18, 'mushroom', 'Orman Mantarı');
  herb(-72, -20, 'mushroom', 'Orman Mantarı');
  herb(60, 20, 'herb', 'Şifalı Ot');
  herb(72, 46, 'herb', 'Şifalı Ot');
  herb(20, 35, 'herb', 'Şifalı Ot');

  // --- Konumlar ---
  const POI = {
    villageStart: { x: 0, z: 18 },
    villageWell: { x: 0, z: 8 },
    tavernV: { x: -16, z: 2 },
    smithy: { x: 16, z: 6 },
    bahriHome: { x: 16, z: 10 },
    stable: { x: 27, z: -11 },
    church: { x: -7, z: -24 },
    market: { x: 8, z: 4 },
    field: { x: -10, z: 40 },
    mill: { x: 60, z: 34 },
    hunter: { x: -58, z: 16 },
    rebel: { x: -77, z: -30 },
    bandit: { x: 98, z: -12 },
    bridge: { x: 85, z: 8 },
    cityGate: { x: 0, z: -68 },
    citySquare: { x: -14, z: -118 },
    keep: { x: 0, z: -150 },
    cathedral: { x: -30, z: -132 },
    scribe: { x: 22, z: -94 },
    cityTavern: { x: -26, z: -102 },
    cityBlacksmith: { x: 34, z: -112 },
    siegeGate: { x: 0, z: -64 },
    siegeField: { x: 0, z: -45 }
  };

  const locations = [
    { id: 'akcam', name: 'Akçam Köyü', x: 0, z: 18, discovered: true, desc: 'Kül kokan ocaklar ve eski bir meydan.' },
    { id: 'bridge', name: 'Taş Köprü', x: 85, z: 8, discovered: false, desc: 'Nehri geçen eski ahşap köprü.' },
    { id: 'mill', name: 'Değirmen', x: 58, z: 34, discovered: false, desc: 'Suyun çevirdiği çark, un kokusu.' },
    { id: 'hunter', name: 'Avcı Kampı', x: -58, z: 16, discovered: false, desc: 'Deri ve duman kokan küçük kamp.' },
    { id: 'rebel', name: 'Kuzgun Kampı', x: -77, z: -30, discovered: false, desc: 'Ağaçların arasında gizli bir ocak.' },
    { id: 'bandit', name: 'Haydut Kampı', x: 98, z: -12, discovered: false, desc: 'Nehir kıyısında yağmacı çadırları.' },
    { id: 'gate', name: 'Türkbel Kapısı', x: 0, z: -68, discovered: false, desc: 'Sur kapısı; mızraklı nöbetçiler.' },
    { id: 'square', name: 'Türkbel Meydanı', x: -14, z: -118, discovered: false, desc: 'Pazar, han ve darağacı.' },
    { id: 'keep', name: 'Kale Avlusu', x: 0, z: -148, discovered: false, desc: 'Lord Vuk’un taş kalesi.' }
  ];

  function groundHeightAt(x, z) {
    for (const b of bridges) {
      const c = Math.cos(b.rot), s = Math.sin(b.rot);
      const dx = x - b.x, dz = z - b.z;
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (Math.abs(lx) < b.len / 2 && Math.abs(lz) < b.w / 2) return b.deckY;
    }
    let h = heightAt(x, z);
    if (x > CITY.x1 + 1 && x < CITY.x2 - 1 && z > CITY.z1 + 1 && z < CITY.z2 - 1) h += 0.02;
    return h;
  }

  // Statik dünyayı malzemeye göre birleştir. Dinamik nesneler korunur.
  const dynamicRoots = [
    sky.moon,
    ...containers.map(c => c.mesh),
    ...pickups.map(p => p.mesh),
    ...fires.map(f => f.group),
    ...wheels,
    ...banners
  ];
  batchStaticMeshes(group, dynamicRoots);

  const sun = sky.sun;
  return {
    group, colliders, containers, fires, windows, banners, wheels, chimneys, pickups, buildings, bridges,
    roads, sky, sun, hemi: sky.hemi, water: ctx.water, trees: ctx.trees,
    POI, locations, heightAt, groundHeightAt, CITY, VILLAGE, WATER_LEVEL,
    start: { x: 0, z: 18, yaw: Math.PI },
    horseSpawn: { x: 24, z: -8 },
    siege: { gate: { x: 0, z: -64 }, city: { x: 0, z: -118 }, field: { x: 0, z: -38 } },
    updateEnvironment: (hours, player, dt) => sky.update(hours, player, windows, fires, dt),
    localToWorld
  };
}
