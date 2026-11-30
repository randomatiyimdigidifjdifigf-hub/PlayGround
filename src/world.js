import * as THREE from '../vendor/three.module.js';
import { MAT, labelTexture, crestTexture, rand, rr, ri, pick } from './textures.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
function smooth(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
function lerp(a, b, t) { return a + (b - a) * t; }

export function terrainHeight(x, z) {
  let h = Math.sin(x * .034) * 1.5 + Math.cos(z * .041) * 1.15 + Math.sin((x * .7 + z) * .019) * 2.0;
  const dv = Math.hypot(x, z);
  if (dv < 62) h = lerp(h * .18, h, smooth(20, 62, dv));
  const dc = Math.hypot(x - 160, z + 30);
  if (dc < 92) h = lerp(.8, h, smooth(58, 92, dc));
  const dk = Math.hypot(x - 320, z);
  if (dk < 25) h = 0;
  return h;
}

function addBox(parent, w, h, d, mat, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
function addCyl(parent, rt, rb, h, seg, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
function addPlane(parent, w, h, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; parent.add(m); return m;
}

function ribbon(points, width, mat, yOff = .05, repeat = 8) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i], prev = points[Math.max(0, i - 1)], next = points[Math.min(points.length - 1, i + 1)];
    const dir = new THREE.Vector2(next[0] - prev[0], next[1] - prev[1]).normalize();
    const nx = -dir.y, nz = dir.x;
    for (const s of [-1, 1]) {
      const x = p[0] + nx * width / 2 * s, z = p[1] + nz * width / 2 * s;
      pos.push(x, terrainHeight(x, z) + yOff, z);
      uv.push(s > 0 ? 1 : 0, i / (points.length - 1) * repeat);
    }
    if (i < points.length - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
}

function makeSky() {
  const geo = new THREE.SphereGeometry(380, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x35506a) }, horizonColor: { value: new THREE.Color(0xd8b48c) },
      bottomColor: { value: new THREE.Color(0x171513) }, sunDir: { value: new THREE.Vector3(.4, .5, .4) },
      sunColor: { value: new THREE.Color(0xffd9a0) }, night: { value: 0 }, haze: { value: .5 }
    },
    vertexShader: `varying vec3 vWorld; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vWorld = wp.xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 topColor,horizonColor,bottomColor,sunColor; uniform vec3 sunDir; uniform float night,haze; varying vec3 vWorld;
      void main(){
        vec3 d = normalize(vWorld); float h = clamp(d.y,0.0,1.0);
        vec3 col = mix(horizonColor, topColor, pow(h,0.55));
        float glow = pow(max(dot(d, normalize(sunDir)),0.0), 8.0);
        col += sunColor * glow * (0.35 + night*0.15);
        float disc = smoothstep(0.9985,0.9995,dot(d,normalize(sunDir)));
        col += sunColor * disc * (1.0-night);
        col = mix(col, bottomColor, smoothstep(0.05,-0.15,d.y));
        float hazeBand = exp(-abs(d.y)*7.0)*haze;
        col = mix(col, horizonColor, hazeBand*0.55);
        gl_FragColor = vec4(col,1.0);
      }`
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; return m;
}

function makeStars() {
  const n = 900, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, e = Math.acos(rr(.02, 1));
    const r = 330;
    pos[i * 3] = Math.sin(e) * Math.cos(a) * r; pos[i * 3 + 1] = Math.cos(e) * r; pos[i * 3 + 2] = Math.sin(e) * Math.sin(a) * r;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: 0xd9d4c0, size: 1.3, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false });
  return new THREE.Points(g, m);
}

function makeHouse(opt, colliders, interactables, lights, fires, T) {
  const { x, z, w = 6, d = 7, h = 3.4, rot = 0, two = false, sign = '', signSub = '', open = false, forge = false, shop = null, name = '' } = opt;
  const g = new THREE.Group();
  const y0 = terrainHeight(x, z);
  g.position.set(x, y0, z); g.rotation.y = rot;
  const baseH = .65;
  addBox(g, w + .45, baseH, d + .45, MAT.stone, 0, baseH / 2, 0);
  const wallH = two ? h * 1.55 : h;
  addBox(g, w, wallH, d, MAT.plaster, 0, baseH + wallH / 2, 0);
  // timber frame
  const beam = MAT.beam;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, .16, wallH + .1, .16, beam, sx * w / 2, baseH + wallH / 2, sz * d / 2);
  addBox(g, w + .05, .16, .16, beam, 0, baseH + wallH * .48, d / 2);
  addBox(g, w + .05, .16, .16, beam, 0, baseH + wallH * .92, d / 2);
  addBox(g, w + .05, .16, .16, beam, 0, baseH + wallH * .48, -d / 2);
  for (const sx of [-1, 1]) {
    addBox(g, .14, wallH, .14, beam, sx * w * .28, baseH + wallH / 2, d / 2 + .01);
    const brace = addBox(g, .11, wallH * .55, .11, beam, sx * w * .32, baseH + wallH * .25, d / 2 + .02); brace.rotation.z = sx * .55;
  }
  if (two) {
    addBox(g, w + .8, .2, d + .8, MAT.darkWood, 0, baseH + h * .82, 0);
    addBox(g, w + .5, .16, .16, beam, 0, baseH + h * .8, d / 2 + .4);
  }
  // roof
  const rh = 1.9, roofW = w + 1.4, half = d / 2 + .55;
  const slope = Math.atan2(rh, half);
  const slabLen = Math.hypot(rh, half);
  for (const s of [-1, 1]) {
    const roof = addBox(g, roofW, .16, slabLen, MAT.thatch, 0, baseH + wallH + rh / 2, s * half / 2);
    roof.rotation.x = s * slope;
    roof.castShadow = true;
  }
  addBox(g, roofW + .1, .14, .2, MAT.darkWood, 0, baseH + wallH + rh + .02, 0);
  // chimney
  const ch = addBox(g, .7, 1.5, .7, MAT.stone, w * .28, baseH + wallH + rh * .55, -d * .2); ch.castShadow = true;
  // door
  const doorX = open ? -w * .25 : 0;
  addBox(g, 1.1, 2.0, .12, MAT.darkWood, doorX, baseH + 1.0, d / 2 + .07);
  addBox(g, 1.35, 2.25, .08, MAT.stoneDark, doorX, baseH + 1.06, d / 2 + .02);
  addBox(g, .07, .07, .08, MAT.gold, doorX + .3, baseH + 1.0, d / 2 + .15);
  addBox(g, 1.7, .18, .8, MAT.stone, doorX, baseH + .09, d / 2 + .42);
  // windows
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffb45a, transparent: true, opacity: 0 });
  for (const sx of [-1, 1]) {
    for (let level = 0; level < (two ? 2 : 1); level++) {
      const wy = baseH + 1.55 + level * (two ? h * .72 : 0);
      const wm = addBox(g, .85, 1.0, .06, MAT.darkWood, sx * w * .27, wy, d / 2 + .05);
      const glow = addPlane(g, .72, .86, winMat, sx * w * .27, wy, d / 2 + .085);
      glow.userData.glow = true;
      addBox(g, 1.02, .08, .12, MAT.darkWood, sx * w * .27, wy + .56, d / 2 + .08);
      for (const ss of [-1, 1]) addBox(g, .42, 1.0, .06, MAT.darkWood, sx * w * .27 + ss * .62, wy, d / 2 + .06);
    }
  }
  if (sign) {
    const bracket = addBox(g, .9, .07, .07, MAT.iron, w * .22, baseH + 2.55, d / 2 + .5);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.55, .58), new THREE.MeshBasicMaterial({ map: labelTexture(sign, signSub), side: THREE.DoubleSide, transparent: true }));
    board.position.set(w * .22, baseH + 2.22, d / 2 + .8); board.rotation.y = 0; g.add(board);
    addBox(g, .02, .4, .02, MAT.iron, w * .22 - .4, baseH + 2.4, d / 2 + .78);
    addBox(g, .02, .4, .02, MAT.iron, w * .22 + .4, baseH + 2.4, d / 2 + .78);
  }
  if (forge) {
    // open forge lean-to at front-left
    const shed = new THREE.Group(); shed.position.set(-w * .75, 0, d * .65); g.add(shed);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(shed, .16, 2.4, .16, MAT.beam, sx * 1.6, 1.2, sz * 1.4);
    const sr = addBox(shed, 3.7, .15, 3.4, MAT.thatch, 0, 2.55, 0); sr.rotation.x = .05;
    addBox(shed, 1.4, .8, 1.2, MAT.stone, .6, .45, -.2);
    const fireGlow = addPlane(shed, 1.0, .55, MAT.fire, .6, .95, .42);
    fireGlow.userData.fire = true;
    const coals = addBox(shed, 1.0, .18, .9, new THREE.MeshStandardMaterial({ color: 0x40180a, emissive: 0xff5a12, emissiveIntensity: .7, roughness: 1 }), .6, .78, -.2); coals.userData.coals = true;
    const anvil = new THREE.Group(); anvil.position.set(-.6, .7, .2); shed.add(anvil);
    addBox(anvil, .22, .38, .26, MAT.darkWood, 0, -.19, 0);
    addBox(anvil, .48, .16, .3, MAT.iron, 0, .03, 0);
    addBox(anvil, .28, .12, .2, MAT.iron, -.28, .04, 0);
    const horn = new THREE.Mesh(new THREE.ConeGeometry(.1, .22, 5), MAT.iron); horn.position.set(.34, .04, 0); horn.rotation.z = -Math.PI / 2; anvil.add(horn);
    // tools
    for (let i = 0; i < 4; i++) { const t = addBox(shed, .05, .7, .05, MAT.darkWood, -1.3 + i * .18, 1.25, -.95); t.rotation.z = .1; }
    // bellows
    const bel = addBox(shed, .5, .4, .8, MAT.leather, 1.3, .75, -.7); bel.rotation.x = -.2;
    // light
    const l = new THREE.PointLight(0xff8a35, 2.4, 12, 2); l.position.set(x - w * .75 + .6, y0 + 1.3, z + d * .65 + .2); lights.push({ light: l, base: 2.4, flicker: .35 }); g.add(l); l.position.set(-w * .75 + .6, 1.3, d * .65 + .2);
    const smoke = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smoke, color: 0x8c887c, transparent: true, opacity: .22, depthWrite: false }));
    smoke.position.set(-w * .75 + .6, 3.2, d * .65 - .2); smoke.scale.set(2.4, 3.2, 1); g.add(smoke); fires.push({ sprite: smoke, baseY: 3.2, phase: rand() * 9, rise: .3 });
    interactables.push({ id: 'anvil', type: 'anvil', pos: V(x + (-w * .75 - .6) * Math.cos(rot) + (d * .65 + .2) * Math.sin(rot), y0 + 1, z + (-w * .75 - .6) * Math.sin(rot) + (d * .65 + .2) * Math.cos(rot)), radius: 2.2, label: 'Örs', prompt: 'Çekiç salla', mesh: anvil });
  }
  if (shop) {
    interactables.push({ id: 'shop_' + shop, type: 'shop', pos: V(x + Math.sin(rot) * (d / 2 + 1.0), y0 + 1.1, z + Math.cos(rot) * (d / 2 + 1.0)), radius: 2.3, label: name, prompt: 'Dükkâna gir', data: shop, mesh: null });
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  colliders.push({ minX: x - w / 2 - .2, maxX: x + w / 2 + .2, minZ: z - d / 2 - .2, maxZ: z + d / 2 + .2, minY: y0 - 1, maxY: y0 + wallH + rh });
  return g;
}

function addTree(parent, x, z, s, colliders) {
  const y = terrainHeight(x, z);
  const trunk = addCyl(parent, .15 * s, .28 * s, 2.6 * s, 7, MAT.darkWood, x, y + 1.3 * s, z);
  trunk.rotation.z = rr(-.04, .04);
  const foliage = [0x4d5c33, 0x3e4c2b, 0x5b693a];
  for (let i = 0; i < 3; i++) {
    const r = (1.15 - i * .18) * s;
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: foliage[i], roughness: 1, flatShading: true }));
    m.position.set(x + rr(-.35, .35) * s, y + (2.4 + i * .72) * s, z + rr(-.3, .3) * s);
    m.scale.set(1, .8, 1); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  }
  if (s > 1.1) colliders.push({ minX: x - .35, maxX: x + .35, minZ: z - .35, maxZ: z + .35, minY: y - 1, maxY: y + 2 });
}

function addBarrel(parent, x, z, y0) {
  const b = addCyl(parent, .32, .36, .85, 10, MAT.wood, x, y0 + .43, z); b.castShadow = true;
  for (const yy of [.18, .68]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.35, .025, 5, 14), MAT.iron); r.rotation.x = Math.PI / 2; r.position.set(x, y0 + yy, z); parent.add(r); }
  return b;
}
function addCrate(parent, x, z, y0, s = .65) { const c = addBox(parent, s, s, s, MAT.wood, x, y0 + s / 2, z); c.rotation.y = rr(-.2, .2); return c; }
function addFence(parent, x, z, len, rot, colliders) {
  const g = new THREE.Group(); g.position.set(x, terrainHeight(x, z), z); g.rotation.y = rot; parent.add(g);
  const n = Math.floor(len / 1.4);
  for (let i = 0; i <= n; i++) addBox(g, .11, 1.15, .11, MAT.darkWood, -len / 2 + i * (len / n), .57, 0);
  for (const yy of [.35, .82]) addBox(g, len, .08, .07, MAT.darkWood, 0, yy, 0);
  if (colliders) colliders.push({ minX: x - Math.abs(Math.cos(rot)) * len / 2 - .1, maxX: x + Math.abs(Math.cos(rot)) * len / 2 + .1, minZ: z - Math.abs(Math.sin(rot)) * len / 2 - .1, maxZ: z + Math.abs(Math.sin(rot)) * len / 2 + .1, minY: terrainHeight(x, z) - 1, maxY: terrainHeight(x, z) + 1.2 });
  return g;
}
function addTorch(parent, x, z, y0, lights) {
  const pole = addCyl(parent, .035, .045, 1.9, 6, MAT.darkWood, x, y0 + .95, z);
  const cage = new THREE.Mesh(new THREE.ConeGeometry(.13, .3, 5), MAT.iron); cage.position.set(x, y0 + 1.95, z); parent.add(cage);
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: MAT.fire.map, color: 0xffb45a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.position.set(x, y0 + 2.06, z); flame.scale.set(.45, .8, 1); parent.add(flame);
  const l = new THREE.PointLight(0xff9a45, 1.4, 9, 2); l.position.set(x, y0 + 2.0, z); parent.add(l);
  lights.push({ light: l, base: 1.4, flicker: .5 }); return { flame, l };
}

function addMarketStall(parent, x, z, y0, color, goods) {
  const g = new THREE.Group(); g.position.set(x, y0, z); parent.add(g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, .09, 2.1, .09, MAT.darkWood, sx * 1.3, 1.05, sz * .7);
  addBox(g, 2.9, .12, 1.7, MAT.wood, 0, .92, 0);
  const cloth = new THREE.MeshStandardMaterial({ color, roughness: .95, side: THREE.DoubleSide });
  const aw = addBox(g, 3.3, .08, 2.1, cloth, 0, 2.15, 0); aw.rotation.z = .08;
  addBox(g, 3.2, .18, .06, cloth, 0, 2.0, .9);
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 5), new THREE.MeshStandardMaterial({ color: pick([0x9b3a24, 0xb37b2b, 0x6f7c36]), roughness: .8 })); m.position.set(rr(-1, 1), 1.03, rr(-.5, .5)); g.add(m); }
  return g;
}

export function buildWorld(T) {
  const root = new THREE.Group();
  const colliders = [], interactables = [], lights = [], fires = [], platforms = [], fastTravel = [];
  const flags = {};

  // ---------- SKY & LIGHTS ----------
  const sky = makeSky(); root.add(sky);
  const stars = makeStars(); root.add(stars);
  const hemi = new THREE.HemisphereLight(0x9bb4c9, 0x3f3626, .65); root.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe0b0, 2.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -85; sun.shadow.camera.right = 85; sun.shadow.camera.top = 85; sun.shadow.camera.bottom = -85; sun.shadow.camera.near = .5; sun.shadow.camera.far = 260; sun.shadow.bias = -.0008; sun.shadow.normalBias = .04; root.add(sun);
  const moon = new THREE.DirectionalLight(0x93a9d6, .25); root.add(moon);

  // ---------- TERRAIN ----------
  const geo = new THREE.PlaneGeometry(440, 440, 150, 150); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position; const cols = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); const h = terrainHeight(x, z); p.setY(i, h);
    const dv = Math.hypot(x, z), dc = Math.hypot(x - 160, z + 30);
    let c = new THREE.Color(0x69784b);
    if (h > 3.5) c.lerp(new THREE.Color(0x586541), .5);
    if (dv < 35 || dc < 55) c.lerp(new THREE.Color(0x6f6b4f), .45);
    if (Math.abs(z) < 4 && x > 5 && x < 110) c.lerp(new THREE.Color(0x62563e), .35);
    c.offsetHSL(0, rr(-.03, .03), rr(-.03, .03));
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: T.grass, vertexColors: true, bumpMap: T.grass, bumpScale: .05, roughness: 1 }));
  ground.receiveShadow = true; root.add(ground);

  // roads
  const villageRoad = ribbon([[-26, 2], [-12, 1], [0, 0], [12, 2], [25, 4], [38, 2], [52, -2], [66, -8], [80, -14], [94, -21], [105, -27], [114, -30]], 4.6, MAT.mud, .045, 18);
  root.add(villageRoad);
  const cityRoad = ribbon([[114, -30], [124, -30], [136, -30], [150, -30], [166, -30], [181, -30], [192, -30]], 5.5, MAT.cobble, .06, 10);
  root.add(cityRoad);
  const alley = ribbon([[14, 7], [17, 10], [21, 14], [25, 18]], 2.3, MAT.mud, .04, 5); root.add(alley);
  // puddles / mud
  for (let i = 0; i < 30; i++) {
    const x = rr(-30, 30), z = rr(-15, 25);
    if (Math.hypot(x, z) < 6) continue;
    const pm = new THREE.Mesh(new THREE.CircleGeometry(rr(.4, 1.8), 12), new THREE.MeshStandardMaterial({ color: 0x2c2a20, roughness: .35, metalness: .15, transparent: true, opacity: .65 }));
    pm.rotation.x = -Math.PI / 2; pm.position.set(x, terrainHeight(x, z) + .06, z); pm.receiveShadow = true; root.add(pm);
  }

  // ---------- VILLAGE ----------
  const villageHouses = [
    { x: -12, z: -9, w: 7.4, d: 8.2, h: 3.6, two: true, forge: true, sign: 'VEYSEL OCAK', signSub: 'Demirci', name: 'Veysel’in Ocağı', rot: 0 },
    { x: 14, z: 8, w: 8.4, d: 9.2, h: 3.4, two: true, sign: 'KANLI KUPA', signSub: 'Meyhane', shop: 'tavern', name: 'Kanlı Kupa', rot: 0 },
    { x: -21, z: 12, w: 6.6, d: 7.4, h: 3.2, sign: 'MUHTAR', name: 'Muhtar’ın Evi', rot: 0 },
    { x: 8, z: -14, w: 5.8, d: 6.2, h: 3.0, rot: 0 },
    { x: -25, z: -4, w: 5.4, d: 6.0, h: 2.9, rot: .12 },
    { x: 24, z: -7, w: 6.2, d: 6.6, h: 3.1, rot: -.08 },
    { x: -8, z: 20, w: 5.6, d: 6.4, h: 2.8, rot: .06 },
    { x: 29, z: 18, w: 6.4, d: 7.0, h: 3.2, rot: 0, two: true },
    { x: -32, z: 20, w: 5.2, d: 5.8, h: 2.7, rot: -.1 },
    { x: 36, z: -18, w: 5.6, d: 6.0, h: 2.8, rot: .1 }
  ];
  for (const h of villageHouses) root.add(makeHouse(h, colliders, interactables, lights, fires, T));
  // forge interaction id custom
  const anvilIt = interactables.find(i => i.type === 'anvil');
  if (anvilIt) anvilIt.pos.set(-18.2, terrainHeight(-18.2, -2.4) + 1, -2.4);

  // well
  const well = new THREE.Group(); const wy = terrainHeight(3, 4); well.position.set(3, wy, 4); root.add(well);
  addCyl(well, 1.15, 1.3, .85, 14, MAT.stone, 0, .42, 0);
  addCyl(well, .95, .95, .15, 14, MAT.water, 0, .72, 0);
  for (const s of [-1, 1]) addBox(well, .12, 1.8, .12, MAT.darkWood, s * 1.0, 1.55, 0);
  addBox(well, 2.3, .14, .14, MAT.darkWood, 0, 2.4, 0);
  addCyl(well, .12, .12, .7, 8, MAT.wood, 0, 2.05, 0);
  colliders.push({ minX: 1.7, maxX: 4.3, minZ: 2.7, maxZ: 5.3, minY: wy - 1, maxY: wy + 1 });
  // fences & fields
  addFence(root, -4, 30, 16, 0, colliders); addFence(root, -12, 24, 10, Math.PI / 2, colliders);
  addFence(root, 20, 27, 18, 0, colliders); addFence(root, 29, 27, 10, Math.PI / 2, colliders);
  // hay
  for (let i = 0; i < 7; i++) {
    const hx = rr(16, 27), hz = rr(24, 32), hy = terrainHeight(hx, hz);
    const bale = addCyl(root, .65, .7, 1.1, 8, MAT.thatch, hx, hy + .55, hz); bale.rotation.z = Math.PI / 2;
  }
  // carts
  const cart = new THREE.Group(); const cy = terrainHeight(-4, 12); cart.position.set(-4, cy, 12); root.add(cart);
  addBox(cart, 1.7, .45, 2.8, MAT.wood, 0, .7, 0);
  for (const s of [-1, 1]) { const wh = addCyl(cart, .55, .55, .12, 12, MAT.darkWood, s * .9, .55, .5); wh.rotation.z = Math.PI / 2; }
  addBox(cart, .1, .8, .1, MAT.darkWood, -.7, 1.2, 1.1); addBox(cart, .1, .8, .1, MAT.darkWood, .7, 1.2, 1.1);
  // barrels and crates
  for (const [bx, bz] of [[-8, 5], [-7, 5.8], [10, 4], [11, 4.8], [18, 12], [19, 12.8], [-14, 15], [24, 2]]) addBarrel(root, bx, bz, terrainHeight(bx, bz));
  for (const [cx, cz] of [[-6.5, 6], [12, 5], [19.5, 13.5], [-16, 16], [26, 4]]) addCrate(root, cx, cz, terrainHeight(cx, cz));
  // tavern benches / tables
  const ty = terrainHeight(14, 14);
  for (let i = 0; i < 3; i++) { const tx = 11 + i * 2.2, tz = 15; addBox(root, 1.4, .08, .7, MAT.wood, tx, ty + .75, tz); for (const s of [-1, 1]) addBox(root, .08, .7, .08, MAT.darkWood, tx + s * .55, ty + .38, tz); addBox(root, 1.5, .07, .35, MAT.wood, tx, ty + .42, tz + .7); }
  // torches
  addTorch(root, 10, 13.2, terrainHeight(10, 13.2), lights);
  addTorch(root, 18, 13.2, terrainHeight(18, 13.2), lights);
  addTorch(root, -17.5, -4.5, terrainHeight(-17.5, -4.5), lights);
  addTorch(root, 2, 1, terrainHeight(2, 1), lights);
  // village sign
  const vsign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.1), new THREE.MeshBasicMaterial({ map: labelTexture('KARAAĞAÇ', 'Köyü'), side: THREE.DoubleSide }));
  vsign.position.set(-2, terrainHeight(-2, -2) + 2.4, -2); root.add(vsign);
  for (const s of [-1, 1]) addBox(root, .12, 2.3, .12, MAT.darkWood, -2 + s * 1.4, terrainHeight(-2, -2) + 1.15, -2);

  // ---------- FOREST & ROCKS ----------
  const treePos = [];
  for (let i = 0; i < 190; i++) {
    const a = rand() * Math.PI * 2, r = rr(38, 160);
    const x = Math.cos(a) * r + 15, z = Math.sin(a) * r + 10;
    if (Math.hypot(x - 160, z + 30) < 70) continue;
    if (x > 95 && x < 215 && z > -85 && z < 25) continue;
    if (Math.abs(z - (-30)) < 8 && x > 0 && x < 120) continue;
    if (Math.hypot(x, z) < 30) continue;
    treePos.push([x, z, rr(.75, 1.35)]);
  }
  // add forest cluster east
  for (let i = 0; i < 70; i++) { const x = rr(42, 95), z = rr(28, 95); if (Math.hypot(x, z) > 40) treePos.push([x, z, rr(.8, 1.3)]); }
  for (const [x, z, s] of treePos) addTree(root, x, z, s, colliders);
  // rocks
  for (let i = 0; i < 95; i++) {
    const x = rr(-120, 250), z = rr(-120, 130);
    if (Math.hypot(x, z) < 20 || Math.hypot(x - 160, z + 30) < 55) continue;
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(rr(.3, 1.4), 0), new THREE.MeshStandardMaterial({ color: 0x76705f, roughness: .95, flatShading: true }));
    r.position.set(x, terrainHeight(x, z) + .1, z); r.rotation.set(rand() * 3, rand() * 3, rand() * 3); r.castShadow = r.receiveShadow = true; root.add(r);
  }
  // grass clumps
  const grassGeo = new THREE.PlaneGeometry(1, 1); const grassMat = new THREE.MeshStandardMaterial({ map: T.grassBlade, transparent: true, alphaTest: .35, side: THREE.DoubleSide, roughness: 1, color: 0x9aa46a });
  const grass = new THREE.InstancedMesh(grassGeo, grassMat, 1500); const dummy = new THREE.Object3D();
  for (let i = 0; i < 1500; i++) {
    let x = rr(-50, 240), z = rr(-70, 90);
    if (Math.hypot(x - 160, z + 30) < 48) { x += rr(-90, 90); z += rr(-70, 70); }
    dummy.position.set(x, terrainHeight(x, z) + .45, z); dummy.rotation.set(0, rand() * 6.28, 0); dummy.scale.set(rr(.6, 1.4), rr(.6, 1.2), 1); dummy.updateMatrix(); grass.setMatrixAt(i, dummy.matrix);
  }
  grass.castShadow = false; grass.receiveShadow = true; root.add(grass);

  // ---------- WALLED CITY ----------
  const cx = 160, cz = -30;
  // cobble plaza
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), MAT.cobble); plaza.rotation.x = -Math.PI / 2; plaza.position.set(cx, .83, cz); plaza.receiveShadow = true; root.add(plaza);
  // city houses
  const cityBuildings = [
    { x: 132, z: -14, w: 7.2, d: 7.8, h: 3.8, two: true, sign: 'KANLI KUPA', signSub: 'Meyhane', shop: 'tavern', name: 'Kanlı Kupa', rot: Math.PI },
    { x: 145, z: -48, w: 7.6, d: 7.2, h: 3.7, sign: 'İĞNE İPLİK', signSub: 'Terzi', shop: 'tailor', name: 'İğne ve İplik', rot: 0 },
    { x: 163, z: -52, w: 8.2, d: 7.8, h: 4.0, sign: 'DEMİR KABUK', signSub: 'Zırh Ustası', shop: 'armorer', name: 'Demir Kabuk', rot: 0 },
    { x: 180, z: -14, w: 8.0, d: 7.4, h: 3.9, sign: 'ÖRS ALEV', signSub: 'Silah Ustası', shop: 'weaponsmith', name: 'Örs ve Alev', rot: Math.PI },
    { x: 127, z: -55, w: 6.8, d: 7.0, h: 3.5, sign: 'ORMAN SESİ', signSub: 'Avcı', shop: 'hunter', name: 'Ormanın Sesi', rot: 0 },
    { x: 158, z: -8, w: 6.4, d: 6.6, h: 3.4, sign: 'TÜY TEL', signSub: 'Okçu', shop: 'fletcher', name: 'Tüy ve Tel', rot: Math.PI },
    { x: 170, z: -31, w: 12, d: 10, h: 5.4, two: true, sign: 'LONCA', signSub: 'Tüccar Loncası', name: 'Lonca Salonu', rot: 0, guild: true },
    { x: 128, z: -42, w: 6.4, d: 6.8, h: 3.4, rot: .05 },
    { x: 141, z: -62, w: 6.0, d: 6.4, h: 3.2, rot: -.05 },
    { x: 174, z: -58, w: 7.0, d: 7.4, h: 3.8, two: true, rot: 0 },
    { x: 188, z: -10, w: 6.8, d: 7.2, h: 3.6, rot: .04 },
    { x: 151, z: -70, w: 6.2, d: 6.4, h: 3.3, rot: 0 },
    { x: 198, z: -58, w: 6.6, d: 7.0, h: 3.7, rot: -.04 },
    { x: 122, z: -8, w: 5.6, d: 6.0, h: 3.1, rot: .08 }
  ];
  for (const h of cityBuildings) root.add(makeHouse(h, colliders, interactables, lights, fires, T));
  // guild hall door/chest interactables
  interactables.push({ id: 'guilddoor', type: 'door', pos: V(170, 1.9, -25.6), radius: 2.4, label: 'Lonca Mahzeni', prompt: 'Mahzen kapısını aç', data: { key: 'vaultkey' } });
  interactables.push({ id: 'ledgerchest', type: 'chest', pos: V(170, 1.0, -31), radius: 2.4, label: 'Lonca Sandığı', prompt: 'Sandığı aç', data: { loot: ['ledger'], gold: 24 } });
  // keep
  const keep = new THREE.Group(); keep.position.set(192, .8, -30); root.add(keep);
  addBox(keep, 26, 15, 22, MAT.stone, 0, 7.5, 0);
  addBox(keep, 28, 1.2, 24, MAT.stoneDark, 0, 15.4, 0);
  for (let i = 0; i < 9; i++) addBox(keep, 1.4, 1.6, 1.2, MAT.stone, -12 + i * 3, 16.2, 11.5);
  addBox(keep, 5, 3.6, .4, MAT.darkWood, 0, 2.2, 11.2);
  addBox(keep, 3.2, 2.4, 1.8, MAT.stoneDark, 0, 1.2, 12.0);
  for (const s of [-1, 1]) {
    const tower = addCyl(keep, 2.6, 3.0, 17, 10, MAT.stone, s * 13, 8.5, 8);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; addBox(keep, .9, 1.2, .9, MAT.stone, s * 13 + Math.cos(a) * 2.6, 17.3, 8 + Math.sin(a) * 2.6); }
  }
  addBox(keep, .6, 10, .6, MAT.stone, -4, 20, -3);
  const bannerMat = new THREE.MeshStandardMaterial({ map: crestTexture(), transparent: true, side: THREE.DoubleSide, roughness: .9 });
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.2), bannerMat); b.position.set(s * 7, 7, 11.1); keep.add(b); }
  colliders.push({ minX: 178, maxX: 206, minZ: -42, maxZ: -18, minY: -1, maxY: 17 });
  interactables.push({ id: 'keepdoor', type: 'door', pos: V(192, 2.0, -18.2), radius: 3.0, label: 'İç Kale', prompt: 'İç kaleye gir', data: { to: 'vault' } });
  addTorch(root, 181, -18.4, .9, lights); addTorch(root, 203, -18.4, .9, lights);

  // city walls
  const wallMat = MAT.stone, wallH = 8, wallT = 2.2, half = 43;
  function wallSeg(x, z, w, d, h = wallH) {
    addBox(root, w, h, d, wallMat, x, .9 + h / 2, z);
    const n = Math.floor(Math.max(w, d) / 2.4);
    for (let i = 0; i < n; i++) {
      if (w > d) addBox(root, 1.2, 1.4, d + .3, wallMat, x - w / 2 + 1.2 + i * 2.4, .9 + h + .7, z);
      else addBox(root, w + .3, 1.4, 1.2, wallMat, x, .9 + h + .7, z - d / 2 + 1.2 + i * 2.4);
    }
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, minY: -1, maxY: .9 + h });
  }
  wallSeg(cx, cz - half, half * 2, wallT); // north? z=-73
  wallSeg(cx, cz + half, half * 2, wallT); // south z=13
  wallSeg(cx - half, cz - 23, wallT, 40); // west, north of gate
  wallSeg(cx - half, cz + 23, wallT, 40); // west, south of gate
  wallSeg(cx + half, cz, wallT, half * 2); // east
  // gate opening: remove is not possible; rebuild west wall split (we already added full; add gatehouse in front hides)
  // gatehouse towers
  for (const s of [-1, 1]) {
    const t = addBox(root, 4.6, 11, 4.6, wallMat, 117, .9 + 5.5, -30 + s * 5.4);
    for (let i = 0; i < 4; i++) addBox(root, 1.1, 1.5, 1.1, wallMat, 117 + (i % 2 ? 1.5 : -1.5), 12.2, -30 + s * 5.4 + (i < 2 ? -1.5 : 1.5));
    colliders.push({ minX: 114.5, maxX: 119.5, minZ: -30 + s * 5.4 - 2.5, maxZ: -30 + s * 5.4 + 2.5, minY: -1, maxY: 12 });
  }
  addBox(root, 5.2, 3.6, 3.4, MAT.stoneDark, 117, 8.2, -30);
  addBox(root, 4.4, 2.6, .3, MAT.darkWood, 117, 2.4, -26.8);
  // portcullis bars
  for (let i = 0; i < 7; i++) addBox(root, .12, 4.8, .12, MAT.iron, 115.3, 2.9, -32.5 + i * .75);
  addBox(root, .3, .2, 5.6, MAT.iron, 115.3, 5.2, -30);
  // wall walkway platform west
  addBox(root, 3.0, .35, half * 2, MAT.stone, 117, 9.15, -30); platforms.push({ minX: 115.5, maxX: 118.5, minZ: -73, maxZ: 13, top: 9.33 });
  // stairs to wall inside
  for (let i = 0; i < 16; i++) addBox(root, 2.6, .5, 1.0, MAT.stone, 121, .9 + i * .5, -52 - i * .9);
  platforms.push({ minX: 119.7, maxX: 122.3, minZ: -67, maxZ: -52, top: 9.33 });
  // torches on walls
  for (let i = 0; i < 6; i++) addTorch(root, 118.6, -65 + i * 13, 9.2, lights);
  // banners on walls
  for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.4), bannerMat); b.position.set(116.8, 5.8, -62 + i * 16); b.rotation.y = -Math.PI / 2; root.add(b); }
  // gate interactables
  interactables.push({ id: 'citygate', type: 'gate', pos: V(117, 1.8, -30), radius: 3.6, label: 'Şehir Kapısı', prompt: 'Muhafızlarla konuş', data: {} });
  interactables.push({ id: 'oilcauldron', type: 'cauldron', pos: V(117.4, 10.2, -40), radius: 2.4, label: 'Kızgın Yağ Kazanı', prompt: 'Yağı dök', data: {} });
  interactables.push({ id: 'lantern', type: 'lantern', pos: V(117.6, 11.4, -60), radius: 2.5, label: 'Burç Feneri', prompt: 'Feneri incele', data: {} });
  // market stalls
  addMarketStall(root, 145, -24, .83, 0x7b3a2c); addMarketStall(root, 152, -24, .83, 0x53613c); addMarketStall(root, 145, -37, .83, 0x3f4d58); addMarketStall(root, 152, -37, .83, 0x7a6236);
  // barrels crates city
  for (const [bx, bz] of [[138, -10], [139, -9], [156, -18], [171, -24], [126, -30], [183, -44], [149, -57]]) addBarrel(root, bx, bz, .83);
  for (const [bx, bz] of [[140, -12], [157, -20], [170, -22], [125, -33], [184, -42], [150, -55]]) addCrate(root, bx, bz, .83);
  // city torches
  for (const [tx, tz] of [[130, -30], [144, -30], [158, -30], [176, -30], [136, -42], [160, -44], [148, -12], [180, -38]]) addTorch(root, tx, tz, .83, lights);
  // fountain
  const fountain = new THREE.Group(); fountain.position.set(148, .83, -30); root.add(fountain);
  addCyl(fountain, 2.1, 2.3, .8, 16, MAT.stone, 0, .4, 0); addCyl(fountain, 1.85, 1.85, .12, 16, MAT.water, 0, .82, 0);
  addCyl(fountain, .25, .35, 2.1, 8, MAT.stone, 0, 1.05, 0); addCyl(fountain, .75, .75, .15, 12, MAT.stone, 0, 2.1, 0);
  colliders.push({ minX: 145.7, maxX: 150.3, minZ: -32.3, maxZ: -27.7, minY: -1, maxY: 3 });
  // stables
  const stable = new THREE.Group(); stable.position.set(125, .83, -18); root.add(stable);
  for (const s of [-1, 1]) for (const t of [-1, 1]) addBox(stable, .16, 2.7, .16, MAT.beam, s * 2.3, 1.35, t * 2.4);
  const stRoof = addBox(stable, 5.6, .16, 5.6, MAT.thatch, 0, 2.8, 0); stRoof.rotation.z = .04;
  addBox(stable, 4.8, 1.2, .2, MAT.darkWood, 0, .9, 2.5);
  addFence(root, 125, -13.8, 8, 0, colliders);
  // city sign
  const csign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.4), new THREE.MeshBasicMaterial({ map: labelTexture('DEMİRHAN', 'Surlu Şehir'), side: THREE.DoubleSide }));
  csign.position.set(112.8, 5.6, -30); csign.rotation.y = -Math.PI / 2; root.add(csign);

  // ---------- VAULT ----------
  const vx = 320, vz = 0;
  const vault = new THREE.Group(); vault.position.set(vx, 0, vz); root.add(vault);
  addBox(vault, 26, .3, 20, MAT.stoneDark, 0, -.15, 0);
  addBox(vault, 26, .3, 20, MAT.stoneDark, 0, 6.2, 0);
  for (const [wx, wz, ww, wd] of [[0, -10, 26, .6], [0, 10, 26, .6], [-13, 0, .6, 20], [13, 0, .6, 20]]) addBox(vault, ww, 6.4, wd, MAT.stone, wx, 3.1, wz);
  for (const [px, pz] of [[-6, -4], [6, -4], [-6, 4], [6, 4]]) {
    addBox(vault, 1.2, 6, 1.2, MAT.stone, px, 3, pz);
    addBox(vault, 1.8, .3, 1.8, MAT.stoneDark, px, .15, pz);
    addBox(vault, 1.8, .3, 1.8, MAT.stoneDark, px, 5.9, pz);
  }
  // arches
  for (let i = 0; i < 3; i++) { addBox(vault, 26, .4, 1.0, MAT.stone, 0, 5.4, -6 + i * 6); }
  // table
  addBox(vault, 5, .2, 2.2, MAT.wood, 2, 1.0, 0);
  for (const [tx, tz] of [[-.2, -.8], [4.2, -.8], [-.2, .8], [4.2, .8]]) addBox(vault, .16, 1.0, .16, MAT.darkWood, tx, .5, tz);
  addBox(vault, 1.2, .05, .8, MAT.cloth, 2.4, 1.12, 0);
  addBox(vault, .5, .1, .3, MAT.leather, 1.2, 1.14, 0);
  // treasure
  addBox(vault, 3.0, 1.4, 1.6, MAT.wood, -8, .7, -6.5);
  addBox(vault, 3.1, .5, 1.7, MAT.darkWood, -8, 1.5, -6.5);
  for (let i = 0; i < 30; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .02, 8), MAT.gold); c.rotation.x = Math.PI / 2; c.position.set(-8 + rr(-1.2, 1.2), rr(1.55, 1.7), -6.5 + rr(-.6, .6)); vault.add(c); }
  // braziers
  for (const [bx, bz] of [[-10, -8], [10, -8], [-10, 8], [10, 8]]) {
    addCyl(vault, .5, .35, .8, 8, MAT.iron, bx, .4, bz);
    const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: MAT.fire.map, color: 0xffa040, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); flame.position.set(bx, 1.2, bz); flame.scale.set(.9, 1.5, 1); vault.add(flame);
    const l = new THREE.PointLight(0xff8a35, 2.4, 14, 2); l.position.set(bx, 1.4, bz); vault.add(l); lights.push({ light: l, base: 2.4, flicker: .4 });
  }
  // stairs / exit
  for (let i = 0; i < 8; i++) addBox(vault, 4, .35, .9, MAT.stone, 10, .2 + i * .45, 7.2 - i * .6);
  interactables.push({ id: 'vaultexit', type: 'stairs', pos: V(vx + 10, 1.0, vz + 7), radius: 2.6, label: 'Şafağa Çık', prompt: 'Merdivenlerden çık', data: {} });
  interactables.push({ id: 'vaulttable', type: 'chest', pos: V(vx + 2, 1.2, vz), radius: 2.4, label: 'Kaya’nın Masası', prompt: 'Planları incele', data: { loot: ['plans'], gold: 0, flag: 'plans' } });
  // vault entrance marker
  addBox(vault, 2.4, 3.4, .4, MAT.darkWood, 0, 1.7, -10.1);
  // vault ambient dust
  const dustGeo = new THREE.BufferGeometry(); const dp = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) { dp[i * 3] = rr(-12, 12); dp[i * 3 + 1] = rr(.2, 5.8); dp[i * 3 + 2] = rr(-9, 9); }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xc9b487, size: .035, transparent: true, opacity: .35 })); vault.add(dust);

  // ---------- CLOUDS / BIRDS ----------
  const clouds = [];
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smoke, color: 0xaaa89e, transparent: true, opacity: rr(.08, .16), depthWrite: false }));
    s.position.set(rr(-160, 260), rr(45, 75), rr(-140, 120)); s.scale.set(rr(30, 70), rr(12, 26), 1); root.add(s); clouds.push({ s, speed: rr(.15, .45) });
  }

  // ---------- FAST TRAVEL ----------
  const ft = [
    ['village', 'Karaağaç Köyü', 0, 0, true], ['forge', 'Veysel’in Ocağı', -12, 2, true], ['tavern', 'Kanlı Kupa (Köy)', 12, 16, true],
    ['muhtar', 'Muhtar’ın Evi', -19, 18, true], ['citygate', 'Demirhan Kapısı', 112, -30, false], ['market', 'Pazar Meydanı', 148, -30, false],
    ['guild', 'Lonca Salonu', 170, -22, false], ['keep', 'İç Kale', 190, -18, false], ['vault', 'Mahzen', 320, 2, false]
  ];
  for (const [id, name, x, z, discovered] of ft) fastTravel.push({ id, name, x, z, discovered });

  // ---------- MARKERS ----------
  const markers = [];
  function addMarker(id, pos, color = 0xe8c66d) {
    const g = new THREE.Group(); g.position.copy(pos); g.visible = false;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(.16, 0), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .9 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .018, 6, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .5 }));
    ring.rotation.x = Math.PI / 2; g.add(core, ring);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smoke, color, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.set(1.5, 1.5, 1); g.add(glow);
    root.add(g); markers.push({ id, g, core, ring, baseY: pos.y }); return g;
  }
  addMarker('anvil', V(-18.2, 2.0, -2.4));
  addMarker('veysel', V(-12, 2.4, -5));
  addMarker('alley', V(21, 1.4, 14));
  addMarker('citygate', V(112, 2.4, -30));
  addMarker('courier', V(150, 2.2, -28));
  addMarker('guilddoor', V(170, 2.4, -25.6));
  addMarker('ledgerchest', V(170, 2.4, -31));
  addMarker('tavernmeet', V(134, 2.4, -20));
  addMarker('oilcauldron', V(117.4, 11.4, -40));
  addMarker('lantern', V(117.6, 12.4, -60));
  addMarker('keepdoor', V(192, 3.0, -18.2));
  addMarker('vaulttable', V(322, 2.2, 0));
  addMarker('vaultexit', V(330, 2.4, 7));
  addMarker('kaya', V(320, 2.6, -5));

  // ---------- NPC/ANIMAL SPAWN LOCATIONS ----------
  const animalSpawns = [
    { kind: 'horse', x: 20, z: 20, color: 0x4a2f1d, name: 'Kestane' },
    { kind: 'horse', x: -6, z: -15, color: 0x2f241c, name: 'Gece' },
    { kind: 'horse', x: 126, z: -20, color: 0x59402a, name: 'Demir' },
    { kind: 'dog', x: 8, z: 10, color: 0x4d3a26, name: 'Boz' },
    { kind: 'dog', x: 132, z: -24, color: 0x2f261d, name: 'Gölge' },
    { kind: 'cat', x: 16, z: 12, color: 0x5d5143, name: 'Kül' },
    { kind: 'cat', x: 146, z: -20, color: 0x3a3128, name: 'Duman' },
    { kind: 'chicken', x: 6, z: 22, color: 0xc7bda6 }, { kind: 'chicken', x: 7, z: 22.6, color: 0xb8ab90 }, { kind: 'chicken', x: 5.5, z: 23.2, color: 0xd0c6ad },
    { kind: 'sheep', x: -6, z: 31, color: 0xd0c6ad }, { kind: 'sheep', x: -3, z: 32, color: 0xc7bda6 }, { kind: 'sheep', x: -9, z: 32.5, color: 0xd8cfb8 },
    { kind: 'cow', x: 22, z: 30, color: 0x5b4230 }, { kind: 'cow', x: 26, z: 31, color: 0x4b3628 }
  ];
  const npcSpots = {
    veysel: [-12.5, -4.5], muhtar: [-21, 16], marta: [14, 12], yorgi: [145, -46], bahadir: [163, -50],
    radomir: [180, -12], duran: [127, -53], mihail: [158, -10], kosta: [126, -17], kaya: [320, -5],
    servet: [150, -28], guard1: [118, -30], guard2: [130, -30], guard3: [190, -20], cemil: [142, -33],
    villager1: [4, 2], villager2: [-2, 6], villager3: [20, -2], villager4: [152, -32], villager5: [140, -20], villager6: [168, -30]
  };

  // ---------- UPDATE ----------
  let time = 0;
  const api = {
    root, colliders, interactables, lights, fires, platforms, fastTravel, markers, animalSpawns, npcSpots, flags,
    sky, stars, sun, moon, hemi, clouds, terrainHeight, ground,
    update(dt, t, weather = 'clear') {
      time += dt;
      for (const L of lights) {
        const f = 1 + Math.sin(time * (7 + L.flicker * 4) + L.base) * .09 + Math.sin(time * 17.3) * .035;
        L.light.intensity = L.base * f * (L.light.parent && L.light.parent.type === 'PointLight' ? 1 : 1);
      }
      for (const f of fires) {
        if (f.sprite) { f.sprite.position.y = f.baseY + Math.sin(time * .7 + f.phase) * f.rise; f.sprite.material.opacity = .16 + Math.sin(time * 3 + f.phase) * .04; }
      }
      for (const m of markers) {
        if (!m.g.visible) continue;
        m.g.position.y = m.baseY + Math.sin(time * 2 + m.baseY) * .16;
        m.core.rotation.y += dt * 1.6; m.ring.rotation.z += dt * .7;
      }
      for (const c of clouds) { c.s.position.x += c.speed * dt; if (c.s.position.x > 280) c.s.position.x = -170; }
      stars.material.opacity = Math.max(0, Math.min(1, (nightFactor - .45) * 1.8));
    }
  };
  let nightFactor = 0;
  Object.defineProperty(api, 'nightFactor', { get: () => nightFactor, set: v => nightFactor = v });
  return api;
}
