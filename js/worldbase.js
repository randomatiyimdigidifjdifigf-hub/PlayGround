import * as THREE from '../vendor/three.module.js';
import { materials, makeMat, grassTex, grassNormal, dirtTex, dirtNormal, cobbleTex, cobbleNormal } from './textures.js';
import { fbm, clamp, lerp, mulberry32, dist } from './utils.js';
import { mesh } from './props.js';

export const CITY = { x1: -56, x2: 56, z1: -176, z2: -74 };
export const VILLAGE = { x: 0, z: 8, r: 30 };
export const WATER_LEVEL = -0.75;

const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function rectDist(x, z, r) {
  const dx = Math.max(r.x1 - x, 0, x - r.x2);
  const dz = Math.max(r.z1 - z, 0, z - r.z2);
  return Math.hypot(dx, dz);
}

export function heightAt(x, z) {
  let h = fbm(x * 0.013 + 4.2, z * 0.013 + 9.7, 4) * 2.9 + fbm(x * 0.052, z * 0.052, 2) * 0.42;
  // köy düzlüğü
  const vd = Math.hypot(x, z - 8);
  const vf = 1 - smoothstep(26, 70, vd);
  h = lerp(h, 0.12, vf * 0.95);
  // şehir platosu
  const cd = rectDist(x, z, CITY);
  const cf = 1 - smoothstep(0, 24, cd);
  h = lerp(h, 0.35, cf * 0.97);
  // nehir yatağı
  const rd = Math.abs(x - 85);
  const rf = 1 - smoothstep(4, 15, rd);
  h -= rf * 3.2;
  // köyün güneyindeki tarla hafif dalgalı
  return h;
}

export function createTerrain(ctx) {
  const size = 420, seg = 168;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = heightAt(x, z);
    pos.setY(i, y);
    const n = fbm(x * 0.08 + 3, z * 0.08 - 2, 3);
    const dry = clamp(n * 0.6 + 0.5, 0, 1);
    c.setRGB(0.78 + dry * 0.18, 0.86 + dry * 0.1, 0.68 + dry * 0.12);
    if (y < WATER_LEVEL + 0.4) c.setRGB(0.62, 0.6, 0.5);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: grassTex(), normalMap: grassNormal(), normalScale: new THREE.Vector2(0.6, 0.6),
    vertexColors: true, roughness: 1, color: 0xa8b48a
  });
  const terrain = new THREE.Mesh(geo, mat);
  terrain.receiveShadow = true;
  terrain.castShadow = false;
  ctx.group.add(terrain);

  // nehir suyu
  const waterGeo = new THREE.PlaneGeometry(30, 440, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(waterGeo, new THREE.MeshStandardMaterial({
    color: 0x2b4d4f, roughness: 0.12, metalness: 0.4, transparent: true, opacity: 0.88,
    normalMap: materials().water.normalMap, normalScale: new THREE.Vector2(0.55, 0.55)
  }));
  water.position.set(85, WATER_LEVEL, 0);
  water.receiveShadow = true;
  ctx.group.add(water);
  ctx.water = water;

  // nehir taşları
  const rng = mulberry32(777);
  for (let i = 0; i < 34; i++) {
    const z = -200 + rng() * 400;
    const side = rng() > 0.5 ? 1 : -1;
    const x = 85 + side * (8 + rng() * 8);
    const y = heightAt(x, z);
    if (y < WATER_LEVEL - 0.2) continue;
    const s = 0.3 + rng() * 0.9;
    const rock = mesh(ctx.group, new THREE.DodecahedronGeometry(s, 0), materials().stoneDark, x, y + s * 0.3, z, rng() * 3, rng() * 3, rng() * 3);
    rock.scale.y = 0.6;
    if (s > 0.7) ctx.addCircleCollider(x, z, s * 0.8);
  }

  // köy meydanı toprağı
  const squareGeo = new THREE.CircleGeometry(24, 40);
  squareGeo.rotateX(-Math.PI / 2);
  const square = new THREE.Mesh(squareGeo, new THREE.MeshStandardMaterial({ map: dirtTex(), normalMap: dirtNormal(), roughness: 1, color: 0xb8a98e, transparent: true, opacity: 0.96 }));
  square.position.set(0, 0.16, 8);
  square.receiveShadow = true;
  ctx.group.add(square);
  const cobbleGeo = new THREE.CircleGeometry(9.5, 32);
  cobbleGeo.rotateX(-Math.PI / 2);
  const plaza = new THREE.Mesh(cobbleGeo, new THREE.MeshStandardMaterial({ map: cobbleTex(), normalMap: cobbleNormal(), roughness: 0.95, color: 0xb0aa9c }));
  plaza.position.set(0, 0.185, 8);
  plaza.receiveShadow = true;
  ctx.group.add(plaza);

  // şehir zemini
  const cityGeo = new THREE.PlaneGeometry(112, 102);
  cityGeo.rotateX(-Math.PI / 2);
  const cityGround = new THREE.Mesh(cityGeo, new THREE.MeshStandardMaterial({ map: cobbleTex(), normalMap: cobbleNormal(), normalScale: new THREE.Vector2(1, 1), roughness: 0.95, color: 0xa8a296 }));
  cityGround.position.set(0, 0.37, -125);
  cityGround.receiveShadow = true;
  ctx.group.add(cityGround);
  return terrain;
}

// ---------- Yollar ----------
function roadMaterial(baseMat, repeat = 1) {
  const m = baseMat.clone();
  if (m.map) { m.map = m.map.clone(); m.map.repeat.set(1, 1); m.map.needsUpdate = true; }
  if (m.normalMap) { m.normalMap = m.normalMap.clone(); m.normalMap.repeat.set(1, 1); m.normalMap.needsUpdate = true; }
  m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2;
  return m;
}

export function makeRoad(ctx, points, width, kind = 'dirt', yOff = 0.055) {
  const M = materials();
  const mat = kind === 'cobble' ? roadMaterial(M.cobble) : roadMaterial(M.road);
  const verts = [], uvs = [], idx = [];
  let acc = 0;
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i];
    const [px, pz] = points[Math.max(0, i - 1)];
    const [nx, nz] = points[Math.min(points.length - 1, i + 1)];
    let dx = nx - px, dz = nz - pz;
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    const ox = -dz * width / 2, oz = dx * width / 2;
    if (i > 0) acc += Math.hypot(x - points[i - 1][0], z - points[i - 1][1]);
    for (const s of [-1, 1]) {
      const vx = x + ox * s, vz = z + oz * s;
      const vy = heightAt(vx, vz) + yOff;
      verts.push(vx, vy, vz);
      uvs.push(s < 0 ? 0 : 1, acc / 4);
    }
    if (i > 0) {
      const a = (i - 1) * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true;
  ctx.group.add(m);
  return m;
}

export function createRoads(ctx) {
  const roads = [];
  const add = (pts, w, kind = 'dirt') => { makeRoad(ctx, pts, w, kind); roads.push({ pts, w, kind }); };
  add([[0, 62], [0, 40], [0, 22], [0, 8], [0, -10], [0, -34], [0, -60], [0, -74]], 6.2);
  add([[-48, 8], [-30, 8], [-14, 9], [0, 8], [14, 9], [30, 9], [50, 8], [68, 8], [76, 8]], 4.8);
  add([[76, 8], [85, 8], [94, 8], [104, 6], [108, -2]], 4.4);
  add([[16, 26], [34, 30], [50, 31], [62, 32]], 4.0);
  add([[-18, 18], [-34, 17], [-48, 16], [-58, 16]], 3.6);
  add([[-34, -12], [-46, -24], [-58, -28], [-70, -30]], 3.2);
  // şehir sokakları
  add([[0, -70], [0, -90], [0, -118], [0, -150], [0, -160]], 8.2, 'cobble');
  add([[-48, -118], [-24, -118], [0, -118], [24, -118], [48, -118]], 6.8, 'cobble');
  add([[0, -118], [-10, -108], [-22, -100], [-34, -96]], 4.6, 'cobble');
  add([[0, -118], [12, -108], [24, -100], [34, -92]], 4.6, 'cobble');
  add([[0, -118], [8, -132], [16, -142], [24, -150]], 4.4, 'cobble');
  return roads;
}

// ---------- Gökyüzü ----------
function cloudTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 256, 256);
  const rng = mulberry32(88);
  for (let i = 0; i < 26; i++) {
    const cx = 50 + rng() * 156, cy = 70 + rng() * 110, r = 25 + rng() * 55;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createSky(ctx) {
  const uniforms = {
    top: { value: new THREE.Color(0x2f5f96) },
    bottom: { value: new THREE.Color(0xbcc9cf) },
    sunDir: { value: new THREE.Vector3(0.4, 0.7, 0.2).normalize() },
    sunColor: { value: new THREE.Color(0xfff0c8) },
    sunPower: { value: 1.0 }
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; uniform float sunPower;
      varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(bottom, top, pow(h, 0.62));
        float sd = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        float disk = smoothstep(0.9993, 0.9997, sd);
        float glow = pow(sd, 18.0) * 0.55 + pow(sd, 4.0) * 0.12;
        col += sunColor * (disk * 2.2 + glow) * sunPower;
        float horizon = exp(-abs(vDir.y) * 18.0) * 0.25;
        col += sunColor * horizon * 0.25 * sunPower;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(340, 32, 20), skyMat);
  sky.renderOrder = -10;
  ctx.group.add(sky);

  // yıldızlar
  const starGeo = new THREE.BufferGeometry();
  const sp = [];
  const rng = mulberry32(99);
  for (let i = 0; i < 1300; i++) {
    const u = rng() * 2 - 1, a = rng() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    sp.push(Math.cos(a) * r * 320, Math.abs(u) * 320, Math.sin(a) * r * 320);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.7, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  ctx.group.add(stars);

  // ay
  const moon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 12), new THREE.MeshBasicMaterial({ color: 0xe8e4d0, fog: false }));
  moon.visible = false; ctx.group.add(moon);
  const moonGlowC = document.createElement('canvas'); moonGlowC.width = moonGlowC.height = 128;
  const mg = moonGlowC.getContext('2d');
  const grad = mg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(230,235,255,0.55)'); grad.addColorStop(0.4, 'rgba(180,200,240,0.18)'); grad.addColorStop(1, 'rgba(180,200,240,0)');
  mg.fillStyle = grad; mg.fillRect(0, 0, 128, 128);
  const moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(moonGlowC), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  moonSprite.scale.set(34, 34, 1); ctx.group.add(moonSprite);

  // bulutlar
  const cloudTex = cloudTexture();
  const clouds = [];
  for (let i = 0; i < 11; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(70 + rng() * 60, 55 + rng() * 45), new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.32, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(-160 + rng() * 320, 55 + rng() * 30, -180 + rng() * 360);
    m.renderOrder = -5;
    ctx.group.add(m); clouds.push(m);
  }

  // ışıklar
  const hemi = new THREE.HemisphereLight(0xbdd3e6, 0x4a4232, 0.62);
  ctx.group.add(hemi);
  const ambient = new THREE.AmbientLight(0x8899aa, 0.16);
  ctx.group.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -62; sun.shadow.camera.right = 62;
  sun.shadow.camera.top = 62; sun.shadow.camera.bottom = -62;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 260;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  ctx.group.add(sun);
  const sunTarget = new THREE.Object3D();
  ctx.group.add(sunTarget);
  sun.target = sunTarget;

  const moonLight = new THREE.DirectionalLight(0x8fa8cc, 0.0);
  ctx.group.add(moonLight);

  const tmp = new THREE.Color();
  const dayTop = new THREE.Color(0x2f5f96), dayBot = new THREE.Color(0xc4d2d6);
  const duskTop = new THREE.Color(0x2c3457), duskBot = new THREE.Color(0xd08a5a);
  const nightTop = new THREE.Color(0x04070f), nightBot = new THREE.Color(0x101a2a);
  const dawnTop = new THREE.Color(0x3a4a72), dawnBot = new THREE.Color(0xd8a070);

  function update(hours, player, windows, fires, dt = 0.016) {
    const angle = ((hours - 6) / 14) * Math.PI;
    const elev = Math.sin(angle);
    const dir = new THREE.Vector3(Math.cos(angle) * 0.92, elev, 0.34).normalize();
    const sunPos = new THREE.Vector3(player.x + dir.x * 150, player.y + dir.y * 150, player.z + dir.z * 150);
    sun.position.copy(sunPos);
    sunTarget.position.set(player.x, player.y, player.z);
    const moonDir = dir.clone().negate();
    moon.position.set(player.x + moonDir.x * 300, player.y + Math.abs(moonDir.y) * 300, player.z + moonDir.z * 300);
    moonSprite.position.copy(moon.position);
    uniforms.sunDir.value.copy(dir);
    uniforms.sunPower.value = clamp(elev * 3 + 0.4, 0, 1);

    const day = smoothstep(0.02, 0.35, elev);
    const night = 1 - smoothstep(-0.12, 0.06, elev);
    const dusk = (1 - day) * (1 - night) * 1.4;
    uniforms.top.value.copy(nightTop).lerp(dayTop, day);
    uniforms.bottom.value.copy(nightBot).lerp(dayBot, day);
    if (dusk > 0) {
      uniforms.top.value.lerp(duskTop, dusk * 0.55);
      uniforms.bottom.value.lerp(duskBot, dusk * 0.8);
    }
    if (hours < 7.5 && hours > 4.5) {
      const k = 1 - Math.abs(hours - 6) / 1.5;
      uniforms.bottom.value.lerp(dawnBot, Math.max(0, k) * 0.5);
    }
    uniforms.sunColor.value.copy(new THREE.Color(0xffd9a0)).lerp(new THREE.Color(0xfff3da), day);

    sun.intensity = 2.6 * day + 0.15 * dusk;
    sun.color.copy(new THREE.Color(0xffb070)).lerp(new THREE.Color(0xfff2dc), day);
    hemi.intensity = 0.12 + 0.55 * day + 0.1 * dusk;
    hemi.color.copy(new THREE.Color(0x8fa8cc)).lerp(new THREE.Color(0xbdd3e6), day);
    hemi.groundColor.copy(new THREE.Color(0x1a1a20)).lerp(new THREE.Color(0x4a4232), day);
    moonLight.intensity = night * 0.42;
    moonLight.position.set(player.x + moonDir.x * 120, player.y + Math.abs(moonDir.y) * 120 + 20, player.z + moonDir.z * 120);
    moon.visible = night > 0.35;
    moonSprite.visible = night > 0.35;
    stars.material.opacity = night * 0.9;
    moonSprite.material.opacity = night * 0.8;

    for (const w of windows) w.emissiveIntensity = night * 1.5 + dusk * 0.5;
    for (const f of fires) {
      if (!f.light) continue;
      const flicker = 0.82 + Math.sin(performance.now() * 0.012 + f.x * 3.1) * 0.1 + Math.sin(performance.now() * 0.031 + f.z) * 0.08;
      f.light.intensity = f.base * (night * 0.9 + 0.35) * flicker;
      if (f.glow) f.glow.material.opacity = night > 0.4 ? 1 : 0.3;
      for (const fl of f.flames || []) {
        fl.scale.y = 0.8 + Math.sin(performance.now() * 0.02 + fl.position.x * 10) * 0.22;
        fl.rotation.y += dt * 0.5;
      }
    }
    for (const cl of clouds) {
      cl.position.x += dt * 0.6;
      if (cl.position.x > 200) cl.position.x = -200;
      cl.material.color.copy(new THREE.Color(0xffffff)).lerp(new THREE.Color(0x6a7890), night * 0.8);
      cl.material.opacity = 0.32 * (1 - night * 0.55);
    }
    ctx.skyColor = uniforms.bottom.value.clone();
    return { elev, day, night };
  }

  return { group: sky, sun, hemi, moon, stars, clouds, update, uniforms, sunPos: sun.position };
}

// ---------- Doğa ----------
export function createNature(ctx) {
  const M = materials();
  const rng = mulberry32(2024);
  const cityPad = { x1: CITY.x1 - 10, x2: CITY.x2 + 10, z1: CITY.z1 - 10, z2: CITY.z2 + 10 };
  const inCity = (x, z) => x > cityPad.x1 && x < cityPad.x2 && z > cityPad.z1 && z < cityPad.z2;
  const nearVillage = (x, z) => dist(x, z, 0, 8) < 26;
  const inField = (x, z) => x > -30 && x < 14 && z > 27 && z < 59;
  const nearRoad = (x, z, m = 4) => ctx.roads.some(r => {
    for (let i = 1; i < r.pts.length; i++) {
      const [x1, z1] = r.pts[i - 1], [x2, z2] = r.pts[i];
      const dx = x2 - x1, dz = z2 - z1;
      const t = clamp(((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz), 0, 1);
      if (Math.hypot(x - (x1 + dx * t), z - (z1 + dz * t)) < m + r.w / 2) return true;
    }
    return false;
  });
  const ok = (x, z, roadPad = 4) => !inCity(x, z) && !nearVillage(x, z) && !inField(x, z) && !nearRoad(x, z, roadPad) && heightAt(x, z) > WATER_LEVEL + 0.5;

  // orman (instanced)
  const trees = [];
  let guard = 0;
  while (trees.length < 110 && guard++ < 3000) {
    const x = -200 + rng() * 400, z = -200 + rng() * 400;
    if (!ok(x, z, 5)) continue;
    if (trees.some(t => dist(t.x, t.z, x, z) < 5)) continue;
    // ağaç yoğunluğu: orman bölgelerinde daha fazla
    const density = fbm(x * 0.02, z * 0.02, 2);
    if (density < -0.05 && rng() > 0.35) continue;
    trees.push({ x, z, h: heightAt(x, z), s: 0.75 + rng() * 0.7, rot: rng() * 6.28 });
  }
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 3.4, 6);
  const trunk = new THREE.InstancedMesh(trunkGeo, M.darkWood, trees.length);
  trunk.castShadow = true; trunk.receiveShadow = true;
  const leafGeo = new THREE.IcosahedronGeometry(1, 0);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
  const leafCount = trees.length * 5;
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  leaves.castShadow = true; leaves.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let li = 0;
  const greens = [0x3e5428, 0x4a6130, 0x354a24, 0x566d38, 0x2e421f];
  trees.forEach((t, i) => {
    dummy.position.set(t.x, t.h + 1.7 * t.s, t.z);
    dummy.scale.set(t.s, t.s, t.s);
    dummy.rotation.set(0, t.rot, 0);
    dummy.updateMatrix();
    trunk.setMatrixAt(i, dummy.matrix);
    ctx.addCircleCollider(t.x, t.z, 0.38 * t.s);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + t.rot;
      const rr = k === 0 ? 0 : (0.75 + rng() * 0.75) * t.s;
      dummy.position.set(t.x + Math.cos(a) * rr, t.h + (2.9 + (k === 0 ? 1.3 : rng() * 1.2)) * t.s, t.z + Math.sin(a) * rr);
      const sc = (1.15 + rng() * 0.9) * t.s;
      dummy.scale.set(sc, sc * (0.8 + rng() * 0.35), sc);
      dummy.rotation.set(rng(), rng() * 6, rng());
      dummy.updateMatrix();
      leaves.setMatrixAt(li, dummy.matrix);
      color.setHex(greens[(i + k) % greens.length]);
      leaves.setColorAt(li, color);
      li++;
    }
  });
  trunk.instanceMatrix.needsUpdate = true;
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  ctx.group.add(trunk); ctx.group.add(leaves);
  ctx.trees = trees;

  // çalılar
  const bushCount = 150;
  const bush = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.75, 0), new THREE.MeshStandardMaterial({ color: 0x40512c, roughness: 1, flatShading: true }), bushCount);
  bush.castShadow = true;
  let bi = 0; guard = 0;
  while (bi < bushCount && guard++ < 2000) {
    const x = -190 + rng() * 380, z = -190 + rng() * 380;
    if (!ok(x, z, 3)) continue;
    const s = 0.5 + rng() * 0.9;
    dummy.position.set(x, heightAt(x, z) + 0.3 * s, z);
    dummy.scale.set(s, s * 0.7, s);
    dummy.rotation.set(0, rng() * 6, 0);
    dummy.updateMatrix();
    bush.setMatrixAt(bi++, dummy.matrix);
  }
  bush.count = bi; bush.instanceMatrix.needsUpdate = true;
  ctx.group.add(bush);

  // çim tutamları
  const tuftGeo = new THREE.BufferGeometry();
  const tv = [];
  for (let a = 0; a < 3; a++) {
    const ang = a / 3 * Math.PI;
    const dx = Math.cos(ang) * 0.06, dz = Math.sin(ang) * 0.06;
    tv.push(-dx, 0, -dz, dx, 0, dz, dx * 0.15, 0.42, dz * 0.15);
  }
  tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(tv, 3));
  tuftGeo.computeVertexNormals();
  const grassCount = 7000;
  const grass = new THREE.InstancedMesh(tuftGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, side: THREE.DoubleSide }), grassCount);
  grass.receiveShadow = false; grass.castShadow = false;
  let gi = 0; guard = 0;
  const gcols = [0x5a6b34, 0x6b7a3c, 0x4c5c2c, 0x7a8448];
  while (gi < grassCount && guard++ < 30000) {
    const x = -150 + rng() * 300, z = -190 + rng() * 380;
    if (inCity(x, z)) continue;
    if (heightAt(x, z) < WATER_LEVEL + 0.2) continue;
    if (nearRoad(x, z, 1.5)) continue;
    const s = 0.65 + rng() * 1.2;
    dummy.position.set(x, heightAt(x, z) + 0.01, z);
    dummy.scale.set(s, s, s);
    dummy.rotation.set(0, rng() * 6.28, 0);
    dummy.updateMatrix();
    grass.setMatrixAt(gi, dummy.matrix);
    color.setHex(gcols[gi % gcols.length]);
    grass.setColorAt(gi, color);
    gi++;
  }
  grass.count = gi; grass.instanceMatrix.needsUpdate = true;
  if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  ctx.group.add(grass);

  // çiçekler
  const flowerCount = 520;
  const flowers = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.075, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), flowerCount);
  let fi = 0; guard = 0;
  const fcols = [0xd8c24a, 0xc45a6a, 0xe8e0d0, 0x7a6ac0, 0xd87a3a];
  while (fi < flowerCount && guard++ < 5000) {
    const x = -100 + rng() * 200, z = -160 + rng() * 280;
    if (!ok(x, z, 2)) continue;
    dummy.position.set(x, heightAt(x, z) + 0.18, z);
    dummy.scale.setScalar(0.8 + rng() * 0.6);
    dummy.rotation.set(0, rng() * 6, 0);
    dummy.updateMatrix();
    flowers.setMatrixAt(fi, dummy.matrix);
    color.setHex(fcols[fi % fcols.length]);
    flowers.setColorAt(fi, color);
    fi++;
  }
  flowers.count = fi; flowers.instanceMatrix.needsUpdate = true;
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  ctx.group.add(flowers);

  // kayalar
  guard = 0;
  for (let i = 0; i < 55 && guard < 1000; i++) {
    let x, z;
    do { x = -170 + rng() * 340; z = -170 + rng() * 340; guard++; } while (!ok(x, z, 3));
    const s = 0.4 + rng() * 1.5;
    const y = heightAt(x, z);
    const rock = mesh(ctx.group, new THREE.DodecahedronGeometry(s, 0), M.stoneDark, x, y + s * 0.35, z, rng() * 3, rng() * 3, rng() * 3);
    rock.scale.set(1, 0.55 + rng() * 0.4, 0.8 + rng() * 0.4);
    if (s > 0.9) ctx.addCircleCollider(x, z, s * 0.8);
  }

  // kütükler
  for (let i = 0; i < 12; i++) {
    let x, z, tries = 0;
    do { x = -120 + rng() * 240; z = -160 + rng() * 280; tries++; } while (!ok(x, z, 3) && tries < 100);
    const y = heightAt(x, z);
    mesh(ctx.group, new THREE.CylinderGeometry(0.35, 0.42, 1.3, 7), M.darkWood, x, y + 0.35, z, Math.PI / 2, rng() * 6, 0);
    mesh(ctx.group, new THREE.CylinderGeometry(0.36, 0.36, 0.04, 7), M.wood, x + Math.cos(rng() * 6) * 0.62, y + 0.35, z + Math.sin(rng() * 6) * 0.62, 0, 0, Math.PI / 2, false);
    ctx.addCircleCollider(x, z, 0.5);
  }
  return { trees, bush, grass };
}

export function createFields(ctx) {
  const M = materials();
  const rng = mulberry32(505);
  const baseX = -10, baseZ = 42;
  // çit
  const fencePts = [[-26, 32], [-4, 32], [-4, 54], [-26, 54], [-26, 32]];
  // buğday
  const count = 1500;
  const wheat = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 0.85, 3), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), count);
  const dummy = new THREE.Object3D(); const color = new THREE.Color();
  let n = 0;
  for (let row = 0; row < 22; row++) for (let col = 0; col < 34; col++) {
    if (n >= count) break;
    const x = baseX - 12 + col * 0.55 + (rng() - 0.5) * 0.18;
    const z = baseZ - 8 + row * 0.9 + (rng() - 0.5) * 0.2;
    dummy.position.set(x, heightAt(x, z) + 0.42, z);
    dummy.rotation.set((rng() - 0.5) * 0.15, rng() * 3, (rng() - 0.5) * 0.15);
    const s = 0.8 + rng() * 0.5;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    wheat.setMatrixAt(n, dummy.matrix);
    color.setHex(n % 3 ? 0xb99a4e : 0xc8ab5e);
    wheat.setColorAt(n, color);
    n++;
  }
  wheat.count = n; wheat.instanceMatrix.needsUpdate = true;
  if (wheat.instanceColor) wheat.instanceColor.needsUpdate = true;
  ctx.group.add(wheat);
  // korkuluk
  const sx = -16, sz = 44;
  const sy = heightAt(sx, sz);
  mesh(ctx.group, new THREE.CylinderGeometry(0.05, 0.06, 2.2, 5), M.darkWood, sx, sy + 1.1, sz);
  mesh(ctx.group, new THREE.BoxGeometry(1.5, 0.06, 0.06), M.darkWood, sx, sy + 1.7, sz);
  mesh(ctx.group, new THREE.BoxGeometry(0.55, 0.7, 0.3), M.cloth, sx, sy + 1.45, sz);
  mesh(ctx.group, new THREE.SphereGeometry(0.2, 7, 6), M.hay, sx, sy + 2.05, sz);
  mesh(ctx.group, new THREE.ConeGeometry(0.32, 0.28, 8), M.hay, sx, sy + 2.25, sz);
  return wheat;
}
