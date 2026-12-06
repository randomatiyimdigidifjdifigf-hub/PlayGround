import * as THREE from 'three'
import { fbm, smoothstep, clamp, lerp } from '../util.js'
import { M } from './materials.js'

export const WORLD_SIZE = 640
export const PLACES = {
  village: { x: -60, z: 45, r: 50, name: 'Karaağaç Köyü' },
  city: { x: 95, z: -78, r: 62, name: 'Demirhisar' },
  camp: { x: -135, z: -85, r: 25, name: 'Kara Pençe Kampı' },
  farm: { x: -20, z: 120, r: 32, name: 'Hayat Çiftliği' },
  forest: { x: -130, z: -15, r: 105, name: 'Karaçam Ormanı' },
  pond: { x: -98, z: 6, r: 17, name: 'Sazlı Göl' }
}

export const ROAD_CURVES = [
  {
    name: 'ana yol',
    width: 4.6,
    points: [
      [-57, 47], [-42, 40], [-24, 29], [-4, 16], [22, 2], [48, -11], [72, -20], [91, -25]
    ]
  },
  {
    name: 'çiftlik yolu',
    width: 3.4,
    points: [[-56, 50], [-50, 67], [-44, 84], [-34, 99], [-26, 111], [-21, 121]]
  },
  {
    name: 'orman yolu',
    width: 3.2,
    points: [[-64, 42], [-80, 28], [-94, 9], [-104, -13], [-116, -38], [-126, -61], [-134, -80]]
  },
  {
    name: 'şehir içi',
    width: 5,
    points: [[94, -26], [94, -45], [94, -64], [98, -84], [108, -99], [117, -108]]
  },
  {
    name: 'çiftlik içi',
    width: 2.6,
    points: [[-21, 121], [-10, 118], [2, 112], [8, 101]]
  },
  {
    name: 'göl patikası',
    width: 2.2,
    points: [[-66, 42], [-76, 30], [-86, 20], [-94, 13], [-99, 7]]
  }
]

export function terrainHeight(x, z) {
  let base =
    (fbm(x * 0.0065 + 11.3, z * 0.0065 + 7.9, 4) - 0.48) * 18 +
    (fbm(x * 0.021 + 3.1, z * 0.021 + 5.4, 3) - 0.5) * 2.6

  let flat = 0
  const flats = [
    [PLACES.village.x, PLACES.village.z, 48, 84],
    [PLACES.city.x, PLACES.city.z, 68, 104],
    [PLACES.camp.x, PLACES.camp.z, 26, 46],
    [PLACES.farm.x, PLACES.farm.z, 38, 62]
  ]
  for (const [px, pz, r0, r1] of flats) {
    const d = Math.hypot(x - px, z - pz)
    flat = Math.max(flat, 1 - smoothstep(r0, r1, d))
  }
  base *= 1 - flat * 0.94

  // shallow pond basin
  const pd = Math.hypot(x - PLACES.pond.x, z - PLACES.pond.z)
  if (pd < 26) base -= (1 - smoothstep(5, 25, pd)) * 2.6

  // soft world rim
  const rim = Math.max(Math.abs(x), Math.abs(z))
  base += smoothstep(270, 340, rim) * 7
  return base
}

export const WATER_LEVEL = -0.62

function roadPointDistance(x, z, samples) {
  let best = 1e9
  for (const p of samples) {
    const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z)
    if (d < best) best = d
  }
  return Math.sqrt(best)
}

export function buildTerrain(scene, colliders) {
  const group = new THREE.Group()
  group.name = 'arazi'
  scene.add(group)

  const seg = 170
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, seg, seg)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const cGrass = new THREE.Color(0x8a9a5a)
  const cDry = new THREE.Color(0xb0a56a)
  const cDark = new THREE.Color(0x55653a)
  const cDirt = new THREE.Color(0x8b7a5c)
  const tmp = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const y = terrainHeight(x, z)
    pos.setY(i, y)
    const n = fbm(x * 0.03 + 2, z * 0.03 + 9, 3)
    tmp.copy(cGrass).lerp(cDry, smoothstep(0.42, 0.78, n))
    tmp.lerp(cDark, smoothstep(0.55, 0.28, n) * 0.6)
    const pd = Math.hypot(x - PLACES.pond.x, z - PLACES.pond.z)
    tmp.lerp(cDirt, (1 - smoothstep(12, 28, pd)) * 0.65)
    const cityD = Math.hypot(x - PLACES.city.x, z - PLACES.city.z)
    tmp.lerp(cDirt, (1 - smoothstep(25, 58, cityD)) * 0.22)
    colors[i * 3] = tmp.r
    colors[i * 3 + 1] = tmp.g
    colors[i * 3 + 2] = tmp.b
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, M.grass)
  mesh.receiveShadow = true
  mesh.name = 'toprak'
  group.add(mesh)

  const roadSamples = []
  for (const road of ROAD_CURVES) {
    const pts = road.points.map(([x, z]) => new THREE.Vector3(x, 0, z))
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25)
    const n = 110
    const verts = []
    const uvs = []
    const idx = []
    let dist = 0
    let prev = null
    const samples = []
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const p = curve.getPoint(t)
      const tan = curve.getTangent(t)
      const px = -tan.z
      const pz = tan.x
      const len = Math.hypot(px, pz) || 1
      const half = road.width / 2
      const y = terrainHeight(p.x, p.z) + 0.055
      if (prev) dist += p.distanceTo(prev)
      prev = p.clone()
      const wob = 0.18 * Math.sin(t * 23 + road.width)
      verts.push(p.x + (px / len) * (half + wob), y, p.z + (pz / len) * (half + wob))
      verts.push(p.x - (px / len) * (half - wob), y, p.z - (pz / len) * (half - wob))
      uvs.push(0, dist / 4, 1, dist / 4)
      if (i < n) {
        const a = i * 2
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
      }
      samples.push({ x: p.x, z: p.z })
    }
    const rg = new THREE.BufferGeometry()
    rg.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3))
    rg.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    rg.setIndex(idx)
    rg.computeVertexNormals()
    const rm = new THREE.Mesh(rg, M.road)
    rm.receiveShadow = true
    rm.name = road.name
    group.add(rm)
    roadSamples.push(...samples)
  }

  // village green and city market paving
  const green = new THREE.Mesh(new THREE.CircleGeometry(11, 32), M.dirt)
  green.rotation.x = -Math.PI / 2
  green.position.set(PLACES.village.x, terrainHeight(PLACES.village.x, PLACES.village.z) + 0.045, PLACES.village.z)
  green.receiveShadow = true
  group.add(green)

  const square = new THREE.Mesh(new THREE.CircleGeometry(15, 40), M.stoneFloor)
  square.rotation.x = -Math.PI / 2
  square.position.set(95, terrainHeight(95, -72) + 0.05, -72)
  square.receiveShadow = true
  group.add(square)

  // pond water
  const waterGeo = new THREE.CircleGeometry(18.5, 48)
  const water = new THREE.Mesh(waterGeo, M.water)
  water.rotation.x = -Math.PI / 2
  water.position.set(PLACES.pond.x, WATER_LEVEL, PLACES.pond.z)
  water.receiveShadow = true
  water.name = 'göl suyu'
  group.add(water)

  // mountains on the horizon
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x697582, roughness: 1, flatShading: true })
  const mountainMat2 = new THREE.MeshStandardMaterial({ color: 0x596672, roughness: 1, flatShading: true })
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + 0.17
    const r = 330 + Math.sin(i * 7.3) * 45
    const h = 45 + Math.sin(i * 2.7 + 1.2) * 34 + (i % 3) * 12
    const rad = 55 + Math.sin(i * 5.1) * 25
    const m = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 6 + (i % 3), 2), i % 2 ? mountainMat : mountainMat2)
    m.position.set(Math.cos(a) * r, h / 2 - 8, Math.sin(a) * r)
    m.rotation.y = i * 1.7
    m.scale.set(1, 0.75 + (i % 4) * 0.1, 1)
    m.receiveShadow = true
    group.add(m)
  }

  return { group, roadSamples, terrainMesh: mesh, water, roadPointDistance: (x, z) => roadPointDistance(x, z, roadSamples) }
}

export function nearestPlace(x, z) {
  let best = null
  let bestD = 1e9
  for (const key of Object.keys(PLACES)) {
    if (key === 'forest') continue
    const p = PLACES[key]
    const d = Math.hypot(x - p.x, z - p.z)
    if (d < p.r * 1.25 && d < bestD) {
      best = { key, ...p, d }
      bestD = d
    }
  }
  if (best) return best
  if (x < -55 && z < 25) return { key: 'forest', ...PLACES.forest, d: 0 }
  return { key: 'wild', name: 'Kefaret Vadisi', d: 999 }
}

export function isInsideCity(x, z) {
  return x > 44 && x < 146 && z > -130 && z < -27
}

export function randomTerrainPoint(rng, cx, cz, radius) {
  const a = rng() * Math.PI * 2
  const r = Math.sqrt(rng()) * radius
  const x = cx + Math.cos(a) * r
  const z = cz + Math.sin(a) * r
  return { x, z, y: terrainHeight(x, z) }
}
