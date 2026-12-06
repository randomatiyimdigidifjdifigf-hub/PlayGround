import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { M } from './materials.js'
import { terrainHeight, PLACES, isInsideCity, WATER_LEVEL } from './terrain.js'
import { mulberry32, rand, clamp } from '../util.js'

function treeAvoids(x, z, roadDist) {
  if (Math.hypot(x - PLACES.village.x, z - PLACES.village.z) < 58) return true
  if (Math.hypot(x - PLACES.farm.x, z - PLACES.farm.z) < 38) return true
  if (Math.hypot(x - PLACES.camp.x, z - PLACES.camp.z) < 28) return true
  if (isInsideCity(x, z)) return true
  if (x > 35 && x < 155 && z > -140 && z < -18) return true
  if (Math.hypot(x - PLACES.pond.x, z - PLACES.pond.z) < 20) return true
  if (roadDist < 4.5) return true
  if (Math.abs(x) > 305 || Math.abs(z) > 305) return true
  return false
}

export function buildNature(world) {
  const rng = mulberry32(94217)
  const roadDist = world.roadPointDistance

  const deciduous = []
  const pines = []
  let guard = 0
  while (deciduous.length + pines.length < 330 && guard++ < 5000) {
    const x = (rng() - 0.5) * 600
    const z = (rng() - 0.5) * 600
    if (treeAvoids(x, z, roadDist(x, z))) continue
    const forestBias = x < -70 || z < 10 || z > 160 || x > 170 || z < -150
    if (!forestBias && rng() > 0.18) continue
    const y = terrainHeight(x, z)
    if (y < WATER_LEVEL + 0.25) continue
    const isPine = (x < -60 || z < -40) && rng() > 0.28
    const scale = 0.75 + rng() * 0.75
    const item = { x, y, z, scale, rot: rng() * Math.PI * 2, color: rng() }
    if (isPine) pines.push(item)
    else deciduous.push(item)
    world.addCollider({ type: 'circle', x, z, r: 0.38 * scale })
  }

  // deciduous trunks
  if (deciduous.length) {
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.42, 3.4, 7)
    trunkGeo.translate(0, 1.7, 0)
    const trunkMat = M.bark.clone()
    trunkMat.color = new THREE.Color(0x9c8a72)
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, deciduous.length)
    trunks.castShadow = true
    trunks.receiveShadow = true
    const folGeo = new THREE.IcosahedronGeometry(1, 1)
    const folMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.98, flatShading: true })
    const blobs = new THREE.InstancedMesh(folGeo, folMat, deciduous.length * 4)
    blobs.castShadow = true
    blobs.receiveShadow = true
    const dummy = new THREE.Object3D()
    const col = new THREE.Color()
    deciduous.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z)
      dummy.rotation.set(0, t.rot, 0)
      dummy.scale.set(t.scale, t.scale, t.scale)
      dummy.updateMatrix()
      trunks.setMatrixAt(i, dummy.matrix)
      for (let b = 0; b < 4; b++) {
        const a = t.rot + b * 1.7
        const rr = b === 0 ? 0 : 0.75 + (b % 2) * 0.5
        const bx = t.x + Math.cos(a) * rr * t.scale
        const bz = t.z + Math.sin(a) * rr * t.scale
        const by = t.y + (3.1 + (b === 0 ? 0.7 : 0.15)) * t.scale
        dummy.position.set(bx, by, bz)
        dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3)
        const s = (b === 0 ? 1.6 : 1.05 + rng() * 0.5) * t.scale
        dummy.scale.set(s, s * (0.75 + rng() * 0.3), s)
        dummy.updateMatrix()
        const idx = i * 4 + b
        blobs.setMatrixAt(idx, dummy.matrix)
        col.setHSL(0.23 + t.color * 0.05, 0.34 + rng() * 0.12, 0.18 + rng() * 0.1)
        blobs.setColorAt(idx, col)
      }
    })
    trunks.instanceMatrix.needsUpdate = true
    blobs.instanceMatrix.needsUpdate = true
    if (blobs.instanceColor) blobs.instanceColor.needsUpdate = true
    world.group.add(trunks, blobs)
  }

  // pines
  if (pines.length) {
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.35, 4.2, 6)
    trunkGeo.translate(0, 2.1, 0)
    const trunkMat = M.bark.clone()
    trunkMat.color = new THREE.Color(0x8a7760)
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pines.length)
    trunks.castShadow = true
    const coneGeo = new THREE.ConeGeometry(1, 1, 7)
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.97, flatShading: true })
    const cones = new THREE.InstancedMesh(coneGeo, coneMat, pines.length * 3)
    cones.castShadow = true
    cones.receiveShadow = true
    const dummy = new THREE.Object3D()
    const col = new THREE.Color()
    pines.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z)
      dummy.rotation.set(0, t.rot, 0)
      dummy.scale.set(t.scale, t.scale, t.scale)
      dummy.updateMatrix()
      trunks.setMatrixAt(i, dummy.matrix)
      for (let c = 0; c < 3; c++) {
        const rad = (1.55 - c * 0.38) * t.scale
        const hh = (2.5 - c * 0.35) * t.scale
        dummy.position.set(t.x, t.y + (2.9 + c * 1.25) * t.scale, t.z)
        dummy.rotation.set(0, t.rot + c * 0.7, 0)
        dummy.scale.set(rad, hh, rad)
        dummy.updateMatrix()
        const idx = i * 3 + c
        cones.setMatrixAt(idx, dummy.matrix)
        col.setHSL(0.3 + t.color * 0.04, 0.32, 0.13 + c * 0.018 + rng() * 0.03)
        cones.setColorAt(idx, col)
      }
    })
    trunks.instanceMatrix.needsUpdate = true
    cones.instanceMatrix.needsUpdate = true
    if (cones.instanceColor) cones.instanceColor.needsUpdate = true
    world.group.add(trunks, cones)
  }

  // bushes
  {
    const geo = new THREE.IcosahedronGeometry(1, 1)
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true })
    const n = 240
    const inst = new THREE.InstancedMesh(geo, mat, n)
    inst.castShadow = true
    inst.receiveShadow = true
    const dummy = new THREE.Object3D()
    const col = new THREE.Color()
    let placed = 0
    let guard2 = 0
    while (placed < n && guard2++ < 3000) {
      const x = (rng() - 0.5) * 520
      const z = (rng() - 0.5) * 520
      if (treeAvoids(x, z, roadDist(x, z)) && rng() > 0.25) continue
      if (isInsideCity(x, z)) continue
      if (Math.hypot(x - PLACES.village.x, z - PLACES.village.z) < 28) continue
      const y = terrainHeight(x, z)
      if (y < WATER_LEVEL + 0.2) continue
      dummy.position.set(x, y + 0.25, z)
      dummy.rotation.set(0, rng() * 6, 0)
      const s = 0.45 + rng() * 0.85
      dummy.scale.set(s * (0.8 + rng() * 0.4), s * (0.5 + rng() * 0.4), s * (0.8 + rng() * 0.4))
      dummy.updateMatrix()
      inst.setMatrixAt(placed, dummy.matrix)
      col.setHSL(0.24 + rng() * 0.06, 0.35, 0.15 + rng() * 0.08)
      inst.setColorAt(placed, col)
      placed++
    }
    inst.count = placed
    inst.instanceMatrix.needsUpdate = true
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true
    world.group.add(inst)
  }

  // grass tufts
  {
    const g1 = new THREE.PlaneGeometry(1, 1)
    const g2 = g1.clone()
    g2.rotateY(Math.PI / 2)
    const cross = mergeGeometries([g1, g2])
    const mat = M.grassBlade.clone()
    mat.color = new THREE.Color(0xa4ad70)
    const n = 4200
    const inst = new THREE.InstancedMesh(cross, mat, n)
    inst.receiveShadow = true
    const dummy = new THREE.Object3D()
    const col = new THREE.Color()
    let placed = 0
    let guard3 = 0
    while (placed < n && guard3++ < 12000) {
      const center = rng() > 0.5 ? PLACES.village : rng() > 0.5 ? PLACES.city : PLACES.farm
      const a = rng() * Math.PI * 2
      const r = Math.sqrt(rng()) * (center === PLACES.city ? 75 : 55)
      const x = center.x + Math.cos(a) * r
      const z = center.z + Math.sin(a) * r
      if (isInsideCity(x, z) && rng() > 0.25) continue
      if (roadDist(x, z) < 1.4) continue
      const y = terrainHeight(x, z)
      if (y < WATER_LEVEL + 0.1) continue
      const s = 0.45 + rng() * 0.95
      dummy.position.set(x, y + s * 0.5, z)
      dummy.rotation.set(0, rng() * Math.PI, 0)
      dummy.scale.set(s * (0.8 + rng() * 0.5), s, s * (0.8 + rng() * 0.5))
      dummy.updateMatrix()
      inst.setMatrixAt(placed, dummy.matrix)
      col.setHSL(0.19 + rng() * 0.08, 0.3 + rng() * 0.2, 0.32 + rng() * 0.16)
      inst.setColorAt(placed, col)
      placed++
    }
    inst.count = placed
    inst.instanceMatrix.needsUpdate = true
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true
    world.group.add(inst)
  }

  // flowers
  {
    const geo = new THREE.IcosahedronGeometry(0.05, 0)
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 })
    const n = 650
    const inst = new THREE.InstancedMesh(geo, mat, n)
    const dummy = new THREE.Object3D()
    const col = new THREE.Color()
    const palette = [0xe8e1c6, 0xd8b54a, 0x9c7bb0, 0xd17b73, 0xf0ece0]
    let placed = 0
    let guard4 = 0
    while (placed < n && guard4++ < 4000) {
      const a = rng() * Math.PI * 2
      const r = Math.sqrt(rng()) * 70
      const x = PLACES.village.x + Math.cos(a) * r
      const z = PLACES.village.z + Math.sin(a) * r
      if (roadDist(x, z) < 1.2) continue
      if (Math.hypot(x - PLACES.village.x, z - PLACES.village.z) < 14) continue
      const y = terrainHeight(x, z)
      dummy.position.set(x, y + 0.25 + rng() * 0.2, z)
      dummy.scale.setScalar(0.7 + rng() * 0.8)
      dummy.updateMatrix()
      inst.setMatrixAt(placed, dummy.matrix)
      col.setHex(palette[Math.floor(rng() * palette.length)])
      inst.setColorAt(placed, col)
      placed++
    }
    inst.count = placed
    inst.instanceMatrix.needsUpdate = true
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true
    world.group.add(inst)
  }

  // rocks
  {
    const geo = new THREE.DodecahedronGeometry(1, 0)
    const mat = M.stone.clone()
    mat.color = new THREE.Color(0x9a9488)
    const n = 130
    const inst = new THREE.InstancedMesh(geo, mat, n)
    inst.castShadow = true
    inst.receiveShadow = true
    const dummy = new THREE.Object3D()
    let placed = 0
    let guard5 = 0
    while (placed < n && guard5++ < 2000) {
      const x = (rng() - 0.5) * 540
      const z = (rng() - 0.5) * 540
      if (isInsideCity(x, z)) continue
      if (Math.hypot(x - PLACES.village.x, z - PLACES.village.z) < 30) continue
      if (roadDist(x, z) < 3) continue
      const y = terrainHeight(x, z)
      if (y < WATER_LEVEL) continue
      const s = 0.25 + rng() * 1.4
      dummy.position.set(x, y + s * 0.3, z)
      dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3)
      dummy.scale.set(s, s * (0.5 + rng() * 0.4), s * (0.8 + rng() * 0.5))
      dummy.updateMatrix()
      inst.setMatrixAt(placed, dummy.matrix)
      if (s > 0.8) world.addCollider({ type: 'circle', x, z, r: s * 0.55 })
      placed++
    }
    inst.count = placed
    inst.instanceMatrix.needsUpdate = true
    world.group.add(inst)
  }

  // reeds around pond
  {
    const geo = new THREE.ConeGeometry(0.06, 1.4, 4)
    geo.translate(0, 0.7, 0)
    const mat = M.clothGreen.clone()
    mat.color = new THREE.Color(0x6d7a3c)
    const n = 220
    const inst = new THREE.InstancedMesh(geo, mat, n)
    const dummy = new THREE.Object3D()
    let placed = 0
    let guard6 = 0
    while (placed < n && guard6++ < 2000) {
      const a = rng() * Math.PI * 2
      const r = 15.5 + rng() * 4.5
      const x = PLACES.pond.x + Math.cos(a) * r
      const z = PLACES.pond.z + Math.sin(a) * r
      const y = terrainHeight(x, z)
      if (y < WATER_LEVEL - 0.2) continue
      dummy.position.set(x, y, z)
      dummy.rotation.set(rand(-0.2, 0.2), rng() * 3, rand(-0.2, 0.2))
      dummy.scale.set(0.8 + rng(), 0.7 + rng() * 0.8, 0.8 + rng())
      dummy.updateMatrix()
      inst.setMatrixAt(placed, dummy.matrix)
      placed++
    }
    inst.count = placed
    inst.instanceMatrix.needsUpdate = true
    world.group.add(inst)
  }

  // lily pads
  {
    const geo = new THREE.CircleGeometry(0.45, 9, 0.2, Math.PI * 2 - 0.4)
    const mat = new THREE.MeshStandardMaterial({ color: 0x4c6438, roughness: 0.85, side: THREE.DoubleSide })
    for (let i = 0; i < 18; i++) {
      const a = rng() * Math.PI * 2
      const r = rng() * 13
      const pad = new THREE.Mesh(geo, mat)
      pad.rotation.x = -Math.PI / 2
      pad.rotation.z = rng() * 6
      pad.position.set(PLACES.pond.x + Math.cos(a) * r, WATER_LEVEL + 0.025, PLACES.pond.z + Math.sin(a) * r)
      pad.receiveShadow = true
      world.group.add(pad)
    }
  }

  // birds
  for (let i = 0; i < 14; i++) {
    const bird = new THREE.Group()
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 4), new THREE.MeshStandardMaterial({ color: 0x2a2620, roughness: 0.9 }))
    body.rotation.x = Math.PI / 2
    bird.add(body)
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.25), new THREE.MeshStandardMaterial({ color: 0x302c25, side: THREE.DoubleSide, roughness: 0.9 }))
      wing.position.set(s * 0.4, 0, 0)
      wing.rotation.z = s * 0.3
      bird.add(wing)
    }
    const a = rng() * Math.PI * 2
    const r = 60 + rng() * 100
    const h = 28 + rng() * 28
    bird.position.set(PLACES.village.x + Math.cos(a) * r, h, PLACES.village.z + Math.sin(a) * r)
    world.group.add(bird)
    world.birds.push({ obj: bird, a, r, h, speed: 0.03 + rng() * 0.05, phase: rng() * 6, cx: PLACES.village.x, cz: PLACES.village.z })
  }
}
