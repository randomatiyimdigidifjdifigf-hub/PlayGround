import * as THREE from 'three'
import { M, initMaterials } from './materials.js'
import { buildTerrain, terrainHeight, nearestPlace, PLACES, WATER_LEVEL, isInsideCity, ROAD_CURVES, WORLD_SIZE } from './terrain.js'
import { buildNature } from './nature.js'
import { createSky } from './sky.js'
import { buildVillage, buildCity, buildFarm, buildBanditCamp } from './structures.js'
import { makeHerb, makeChest, makeFirewood, makeBarrel, makeCrate, makeTorch, makeLantern, makeSignpost, makeBedroll, makeNoticeBoard, makeWell, makeSwordProp } from './props.js'
import { rand, pointInBox } from '../util.js'

export const FAST_TRAVEL_POINTS = [
  { id: 'village', name: 'Karaağaç Köyü', x: -58, z: 44, desc: 'Dumanı tüten bacalar, tanıdık yüzler.' },
  { id: 'tavern', name: 'Ala Geyik Hanı', x: -46, z: 36, desc: 'Sıcak çorba ve daha sıcak dedikodular.' },
  { id: 'citygate', name: 'Demirhisar Kapısı', x: 95, z: -21, desc: 'Muhafızların gölgesinde bir giriş.' },
  { id: 'market', name: 'Demirhisar Pazarı', x: 95, z: -72, desc: 'Para ve kanın aynı kaldırımda dolaştığı yer.' },
  { id: 'keep', name: 'Demirhisar Kalesi', x: 119, z: -100, desc: 'Lord Orhan’ın taştan yumruğu.' },
  { id: 'pond', name: 'Sazlı Göl', x: -95, z: 10, desc: 'Sazların arasında saklanan sular.' },
  { id: 'farm', name: 'Hayat Çiftliği', x: -21, z: 122, desc: 'Buğday, inek ve yorgun sırtlar.' },
  { id: 'camp', name: 'Kara Pençe Kampı', x: -135, z: -78, desc: 'Kanunun ulaşmadığı bir orman yarası.' }
]

export function createWorld(scene, renderer) {
  initMaterials()

  const world = {
    group: new THREE.Group(),
    colliders: [],
    interactables: [],
    torches: [],
    lanterns: [],
    forges: [],
    campfires: [],
    windmills: [],
    smokes: [],
    birds: [],
    fireflies: null,
    time: 9,
    scene,
    renderer,
    locationsSeen: new Set(),
    addCollider(def) {
      if (def.type === 'circle') {
        world.colliders.push(def)
        return
      }
      const rot = def.rot || 0
      const ox = def.ox || 0
      const oz = def.oz || 0
      const c = Math.cos(rot)
      const s = Math.sin(rot)
      const x = def.x + ox * c + oz * s
      const z = def.z - ox * s + oz * c
      world.colliders.push({ type: 'box', x, z, hw: def.hw, hd: def.hd, rot })
    },
    registerInteract(object, data) {
      const p = new THREE.Vector3()
      object.getWorldPosition(p)
      world.interactables.push({ object, data, position: p })
    },
    addSmoke(pos, scale = 1) {
      const mat = M.smoke.clone()
      mat.opacity = 0.22
      const sp = new THREE.Sprite(mat)
      sp.position.copy(pos)
      sp.scale.set(1.5 * scale, 1.5 * scale, 1)
      scene.add(sp)
      world.smokes.push({ sprite: sp, base: pos.clone(), phase: Math.random() * 10, scale })
    }
  }
  scene.add(world.group)
  world.group.name = 'dünya'

  const terrainInfo = buildTerrain(scene, world.colliders)
  world.terrainInfo = terrainInfo
  world.water = terrainInfo.water
  world.roadSamples = terrainInfo.roadSamples
  world.roadPointDistance = terrainInfo.roadPointDistance

  buildNature(world)
  buildVillage(world)
  buildCity(world)
  buildFarm(world)
  buildBanditCamp(world)

  // herbs
  const herbSpots = [
    [-87, 22], [-104, 13], [-92, 2], [-108, -5], [-85, 32], [-116, -30], [-76, 24], [-125, -50]
  ]
  herbSpots.forEach(([x, z], i) => {
    const herb = makeHerb(i % 2 ? 0x728a4a : 0x84965a)
    herb.position.set(x, terrainHeight(x, z), z)
    herb.scale.setScalar(1 + (i % 3) * 0.15)
    world.group.add(herb)
    world.registerInteract(herb, { type: 'herb', label: 'Adaçayı topla', id: 'herb_' + i })
  })

  // chests
  const chestSpots = [
    { x: 58, z: -47, rot: 0.4, loot: 'city', locked: false },
    { x: -16, z: 130, rot: -0.3, loot: 'farm', locked: false },
    { x: -87, z: 60, rot: 0.6, loot: 'house', locked: true },
    { x: 138, z: -116, rot: -0.4, loot: 'keep', locked: true }
  ]
  for (const c of chestSpots) {
    const chest = makeChest(c.locked)
    chest.position.set(c.x, terrainHeight(c.x, c.z), c.z)
    chest.rotation.y = c.rot
    world.group.add(chest)
    world.registerInteract(chest, { type: 'chest', label: c.locked ? 'Kilidi aç' : 'Sandığı aç', id: 'chest_' + c.loot, locked: c.locked, loot: c.loot })
  }

  // small roadside detail
  for (const [x, z] of [[-30, 24], [15, 4], [48, -10], [-88, 26], [-112, -18], [62, -18]]) {
    const wood = makeFirewood()
    wood.position.set(x, terrainHeight(x, z), z)
    wood.rotation.y = rand(0, 3)
    world.group.add(wood)
  }
  for (let i = 0; i < 14; i++) {
    const x = -70 + rand(-35, 35)
    const z = 30 + rand(-20, 20)
    if (Math.hypot(x + 60, z - 45) < 16) continue
    const barrel = Math.random() > 0.4 ? makeBarrel() : makeCrate(0.55)
    barrel.position.set(x, terrainHeight(x, z), z)
    barrel.rotation.y = rand(0, 3)
    world.group.add(barrel)
  }

  // extra beds / save points
  const campBed = makeBedroll()
  campBed.position.set(101, terrainHeight(101, -59), -59)
  campBed.rotation.y = 0.4
  world.group.add(campBed)
  world.registerInteract(campBed, { type: 'bed', label: 'Yatakta dinlen', id: 'city_bed' })

  // fireflies
  {
    const n = 90
    const geo = new THREE.BufferGeometry()
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2
      const r = Math.sqrt(Math.random()) * 30
      arr[i * 3] = PLACES.pond.x + Math.cos(a) * r
      arr[i * 3 + 1] = terrainHeight(arr[i * 3], PLACES.pond.z + Math.sin(a) * r) + 0.5 + Math.random() * 2.2
      arr[i * 3 + 2] = PLACES.pond.z + Math.sin(a) * r
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    const mat = new THREE.PointsMaterial({ color: 0xd7e07a, size: 0.16, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
    const points = new THREE.Points(geo, mat)
    points.name = 'ateşböcekleri'
    scene.add(points)
    world.fireflies = points
  }

  const sky = createSky(scene, renderer)
  world.sky = sky

  // distant ambient smoke columns
  world.addSmoke(new THREE.Vector3(-46, terrainHeight(-46, 30) + 7.4, 30), 1.2)
  world.addSmoke(new THREE.Vector3(119, terrainHeight(119, -110) + 15, -110), 1.6)
  world.addSmoke(new THREE.Vector3(-8, terrainHeight(-8, 116) + 8, 116), 1.2)

  world.collides = (x, z, r = 0.35) => {
    if (Math.abs(x) > 305 || Math.abs(z) > 305) return true
    for (const c of world.colliders) {
      if (c.type === 'circle') {
        const dx = x - c.x
        const dz = z - c.z
        if (dx * dx + dz * dz < (r + c.r) * (r + c.r)) return true
      } else if (pointInBox(x, z, c, r)) return true
    }
    return false
  }
  world.getLocation = (x, z) => nearestPlace(x, z)
  world.isInsideCity = isInsideCity
  world.fastTravelPoints = FAST_TRAVEL_POINTS
  world.terrainHeight = terrainHeight

  world.update = (dt, elapsed, hour, playerPos, camera) => {
    sky.update(hour, elapsed, playerPos, camera)
    const night = sky.state.night
    // water
    if (M.water.map) {
      M.water.map.offset.x += dt * 0.008
      M.water.map.offset.y += dt * 0.004
    }
    for (const t of world.torches) {
      const f = t.userData.flame
      if (f) {
        const s = 0.8 + Math.sin(elapsed * 9 + t.position.x) * 0.12 + Math.random() * 0.08
        f.scale.set(0.62 * s, 1.0 * s, 1)
      }
      if (t.userData.light) t.userData.light.intensity = (6 + night * 10) * (0.85 + Math.random() * 0.25)
    }
    for (const t of world.lanterns) {
      if (t.userData.light) t.userData.light.intensity = (3 + night * 8) * (0.9 + Math.random() * 0.18)
      if (t.userData.flame) t.userData.flame.scale.setScalar(0.38 + night * 0.14)
    }
    for (const f of world.forges) {
      if (f.userData.glow) f.userData.glow.intensity = 10 + Math.sin(elapsed * 5) * 3 + Math.random() * 3
      if (f.userData.coals) f.userData.coals.material.emissiveIntensity = 1.7 + Math.sin(elapsed * 7) * 0.4
    }
    for (const f of world.campfires) {
      if (f.userData.light) f.userData.light.intensity = 16 + Math.sin(elapsed * 8) * 5 + Math.random() * 5
      f.userData.flames?.forEach((s, i) => {
        s.scale.set(0.45 + Math.sin(elapsed * 6 + i) * 0.12, 0.85 + Math.sin(elapsed * 7 + i * 1.3) * 0.18, 1)
      })
    }
    for (const w of world.windmills) w.rotation.z += dt * 0.35
    for (const b of world.birds) {
      b.a += b.speed * dt
      const x = b.cx + Math.cos(b.a) * b.r
      const z = b.cz + Math.sin(b.a) * b.r
      b.obj.position.set(x, b.h + Math.sin(elapsed * 0.7 + b.phase) * 1.6, z)
      b.obj.rotation.y = -b.a + Math.PI / 2
      const flap = Math.sin(elapsed * 7 + b.phase) * 0.35
      b.obj.children.forEach((c, i) => {
        if (i > 0) c.rotation.z = (i === 1 ? 1 : -1) * (0.3 + flap)
      })
    }
    for (const s of world.smokes) {
      s.phase += dt
      const life = (s.phase % 9) / 9
      s.sprite.position.set(
        s.base.x + life * 2.4 + Math.sin(s.phase * 0.8) * 0.5,
        s.base.y + life * 9,
        s.base.z + Math.cos(s.phase * 0.6) * 0.8
      )
      s.sprite.scale.setScalar((1.2 + life * 5.5) * s.scale)
      s.sprite.material.opacity = (1 - life) * 0.2
    }
    if (world.fireflies) {
      world.fireflies.material.opacity = night * 0.85
      world.fireflies.rotation.y = elapsed * 0.02
    }
    if (world.terrainInfo.water) world.terrainInfo.water.position.y = WATER_LEVEL + Math.sin(elapsed * 0.6) * 0.02
    M.windowLit.emissiveIntensity = 0.12 + night * 1.9
  }

  return world
}
