import * as THREE from 'three'
import { M, addBox, addCyl, textBoard } from './materials.js'
import { terrainHeight } from './terrain.js'
import { makeBarrel, makeCrate, makeFence, makeBench, makeTable, makeTorch, makeLantern, makeBannerPole, makeChest, makeForge, makeAnvil, makeWeaponRack, makeCart, makeHaystack, makeNoticeBoard, makeStall, makeGallows, makeWell, makeBedroll, makeSignpost, makeCage, makeScarecrow, makeTent, makeCampfire } from './props.js'
import { rand } from '../util.js'

function addWindow(g, x, y, z, rotY = 0, lit = true, shutters = true, scale = 1) {
  const wg = new THREE.Group()
  wg.position.set(x, y, z)
  wg.rotation.y = rotY
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.62 * scale, 0.72 * scale, 0.06), lit ? M.windowLit : M.glass)
  glass.position.z = 0.02
  wg.add(glass)
  addBox(wg, 0.78 * scale, 0.88 * scale, 0.07, M.woodDark, 0, 0, -0.01, 0, false)
  const glass2 = glass.clone()
  glass2.position.z = 0.04
  wg.add(glass2)
  addBox(wg, 0.05 * scale, 0.86 * scale, 0.09, M.woodDark, 0, 0, 0.02, 0, false)
  addBox(wg, 0.76 * scale, 0.05 * scale, 0.09, M.woodDark, 0, 0, 0.02, 0, false)
  if (shutters) {
    for (const s of [-1, 1]) {
      const sh = addBox(wg, 0.28 * scale, 0.8 * scale, 0.05, M.woodDark, s * (0.49 * scale), 0, 0.04, 0, false)
      sh.rotation.y = s * 0.35
    }
  }
  g.add(wg)
  return wg
}

function addDoor(g, w, h, z, mat = M.woodDark) {
  const dg = new THREE.Group()
  dg.position.set(0, 0.6 + h / 2, z)
  addBox(dg, w, h, 0.14, mat, 0, 0, 0)
  for (let i = 0; i < 4; i++) {
    addBox(dg, 0.05, h - 0.1, 0.03, M.wood, -w / 2 + 0.16 + i * ((w - 0.32) / 3), 0, 0.09, 0, false)
  }
  for (const x of [-w / 2 - 0.08, w / 2 + 0.08]) addBox(dg, 0.14, h + 0.2, 0.18, M.woodBeam, x, 0.02, 0.02)
  addBox(dg, w + 0.36, 0.15, 0.2, M.woodBeam, 0, h / 2 + 0.08, 0.02)
  addBox(dg, 0.1, 0.1, 0.1, M.ironDark, w * 0.3, 0, 0.1, 0, false)
  addBox(dg, w + 0.5, 0.12, 0.5, M.stoneDark, 0, -h / 2 + 0.02, 0.2, 0, false)
  g.add(dg)
  return dg
}

function addHangingSign(g, text, x, y, z, rotY = 0) {
  const sg = new THREE.Group()
  sg.position.set(x, y, z)
  sg.rotation.y = rotY
  addBox(sg, 0.08, 0.08, 1.0, M.ironDark, 0, 0.5, -0.45, 0, false)
  addBox(sg, 0.05, 0.6, 0.05, M.ironDark, 0, 0.22, -0.9, 0, false)
  const mat = textBoard(text, { w: 512, h: 128, font: 'bold 50px Georgia' })
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.48, 0.07), [M.woodDark, M.woodDark, M.woodDark, M.woodDark, mat, mat])
  board.position.set(0, -0.1, -0.9)
  board.castShadow = true
  sg.add(board)
  g.add(sg)
  return sg
}

export function buildHouse(world, opts = {}) {
  const {
    x, z, rot = 0, w = 7, d = 8.5, levels = 1, roof = 'thatch', wall = 'plaster',
    sign = null, lit = true, chimney = true, clutter = true, door = true, porch = false
  } = opts
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)

  const wallMat = wall === 'grey' ? M.plasterGrey : wall === 'warm' ? M.plasterWarm : M.plaster
  const roofMat = roof === 'shingle' ? M.shingle : roof === 'dark' ? M.thatchDark : M.thatch
  const lowerH = 2.65
  const upperH = levels > 1 ? 2.35 : 0
  const totalH = lowerH + upperH
  const roofH = Math.max(1.6, d * 0.28)

  addBox(g, w + 0.5, 0.7, d + 0.5, M.stone, 0, 0.3, 0)
  addBox(g, w, lowerH, d, wallMat, 0, 0.65 + lowerH / 2, 0)
  if (levels > 1) {
    addBox(g, w + 0.32, upperH, d + 0.32, wallMat, 0, 0.65 + lowerH + upperH / 2, 0)
    addBox(g, w + 0.5, 0.14, d + 0.5, M.woodBeam, 0, 0.65 + lowerH, 0, 0, false)
  }

  // timber framing
  const beam = 0.13
  const topY = 0.65 + totalH
  for (const zz of [d / 2 + 0.03, -d / 2 - 0.03]) {
    addBox(g, w + 0.1, beam, beam, M.woodBeam, 0, 0.72, zz, 0, false)
    addBox(g, w + 0.1, beam, beam, M.woodBeam, 0, topY - 0.08, zz, 0, false)
    const n = Math.max(2, Math.round(w / 2.4))
    for (let i = 0; i <= n; i++) {
      const xx = -w / 2 + (w / n) * i
      addBox(g, beam, totalH, beam, M.woodBeam, xx, 0.65 + totalH / 2, zz, 0, false)
    }
    // diagonal braces
    for (const s of [-1, 1]) {
      const br = addBox(g, beam * 0.9, 1.6, beam * 0.8, M.woodBeam, s * (w / 2 - 0.5), 1.55, zz, 0, false)
      br.rotation.z = s * 0.6
      const br2 = addBox(g, beam * 0.9, 1.5, beam * 0.8, M.woodBeam, s * (w / 2 - 0.5), topY - 0.85, zz, 0, false)
      br2.rotation.z = -s * 0.6
    }
  }
  for (const xx of [w / 2 + 0.03, -w / 2 - 0.03]) {
    addBox(g, beam, totalH, beam, M.woodBeam, xx, 0.65 + totalH / 2, d / 2, 0, false)
    addBox(g, beam, totalH, beam, M.woodBeam, xx, 0.65 + totalH / 2, -d / 2, 0, false)
    addBox(g, beam, beam, d + 0.1, M.woodBeam, xx, topY - 0.08, 0, 0, false)
    addBox(g, beam, beam, d + 0.1, M.woodBeam, xx, 0.72, 0, 0, false)
    const n = Math.max(2, Math.round(d / 2.6))
    for (let i = 0; i <= n; i++) {
      const zz = -d / 2 + (d / n) * i
      addBox(g, beam, totalH, beam, M.woodBeam, xx, 0.65 + totalH / 2, zz, 0, false)
    }
  }
  if (levels > 1) {
    addBox(g, w + 0.15, beam, beam, M.woodBeam, 0, 0.65 + lowerH + 0.05, d / 2 + 0.19, 0, false)
    addBox(g, w + 0.15, beam, beam, M.woodBeam, 0, 0.65 + lowerH + 0.05, -d / 2 - 0.19, 0, false)
  }

  if (door) addDoor(g, 1.12, 2.1, d / 2 + 0.08)
  addWindow(g, -w * 0.3, 1.85, d / 2 + 0.07, 0, lit, true, 1)
  addWindow(g, w * 0.3, 1.85, d / 2 + 0.07, 0, lit, true, 1)
  if (levels > 1) {
    addWindow(g, -w * 0.26, lowerH + 1.55, d / 2 + 0.22, 0, lit, true, 0.9)
    addWindow(g, w * 0.26, lowerH + 1.55, d / 2 + 0.22, 0, lit, true, 0.9)
  }
  addWindow(g, w / 2 + 0.07, 1.8, 0, Math.PI / 2, lit, true, 0.9)
  addWindow(g, -w / 2 - 0.07, 1.8, 0, -Math.PI / 2, lit, true, 0.9)
  addWindow(g, 0, 1.85, -d / 2 - 0.07, Math.PI, lit, true, 1)

  // gable ends
  const shape = new THREE.Shape()
  shape.moveTo(-d / 2, 0)
  shape.lineTo(d / 2, 0)
  shape.lineTo(0, roofH)
  shape.closePath()
  for (const s of [-1, 1]) {
    const gable = new THREE.Mesh(new THREE.ShapeGeometry(shape), wallMat)
    gable.rotation.y = s * Math.PI / 2
    gable.position.set(s * (w / 2 + (levels > 1 ? 0.16 : 0)), topY, 0)
    gable.castShadow = true
    gable.receiveShadow = true
    g.add(gable)
  }

  // roof
  const angle = Math.atan2(roofH, d / 2 + 0.55)
  const slabLen = Math.hypot(d / 2 + 0.55, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, w + 1.0, 0.16, slabLen, roofMat, 0, topY + roofH / 2, s * ((d / 2 + 0.55) / 2), 0)
    slab.rotation.x = s * angle
    slab.receiveShadow = true
  }
  addBox(g, w + 1.05, 0.2, 0.22, M.woodBeam, 0, topY + roofH + 0.02, 0, 0, false)

  if (chimney) {
    addBox(g, 0.7, roofH + 1.4, 0.7, M.stone, w * 0.27, topY + roofH * 0.45, 0.3)
    addBox(g, 0.9, 0.18, 0.9, M.stoneDark, w * 0.27, topY + roofH + 1.15, 0.3, 0, false)
    world.addSmoke(new THREE.Vector3(x + Math.cos(rot) * w * 0.27, y + topY + roofH + 1.3, z - Math.sin(rot) * w * 0.27), 0.65)
  }

  if (sign) addHangingSign(g, sign, 0, 2.9, d / 2 + 0.35)

  if (porch) {
    for (const s of [-1, 1]) addBox(g, 0.16, 2.5, 0.16, M.woodDark, s * (w / 2 - 0.4), 1.25, d / 2 + 1.8)
    addBox(g, w - 0.5, 0.14, 2.3, M.thatch, 0, 2.55, d / 2 + 0.95, 0, false)
    const table = makeTable()
    table.position.set(0, 0, d / 2 + 1.2)
    g.add(table)
    const bench = makeBench()
    bench.position.set(0, 0, d / 2 + 1.95)
    g.add(bench)
  }

  if (clutter) {
    const barrel = makeBarrel()
    barrel.position.set(-w / 2 + 0.6, 0, d / 2 + 0.5)
    g.add(barrel)
    const crate = makeCrate(0.55)
    crate.position.set(-w / 2 + 1.4, 0, d / 2 + 0.35)
    crate.rotation.y = 0.3
    g.add(crate)
    if (Math.random() > 0.4) {
      const barrel2 = makeBarrel()
      barrel2.position.set(w / 2 - 0.6, 0, -d / 2 - 0.4)
      g.add(barrel2)
    }
  }

  world.addCollider({ x, z, hw: w / 2 + 0.2, hd: d / 2 + 0.2, rot })
  return g
}

export function buildSmithy(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 9
  const d = 7
  const h = 3.2

  addBox(g, w + 0.5, 0.55, d + 0.5, M.stone, 0, 0.27, 0)
  // back and side walls
  addBox(g, w, h, 0.5, M.woodDark, 0, 0.55 + h / 2, -d / 2 + 0.25)
  addBox(g, 0.5, h, d, M.woodDark, -w / 2 + 0.25, 0.55 + h / 2, 0)
  addBox(g, 0.5, h, d * 0.6, M.woodDark, w / 2 - 0.25, 0.55 + h / 2, -d * 0.2)
  // posts and open front
  for (const xx of [-w / 2 + 0.3, -w / 6, w / 6, w / 2 - 0.3]) addBox(g, 0.22, h + 0.4, 0.22, M.woodBeam, xx, 0.55 + (h + 0.4) / 2, d / 2 - 0.2)
  // roof
  const roofH = 2.3
  const angle = Math.atan2(roofH, d / 2 + 0.7)
  const slabLen = Math.hypot(d / 2 + 0.7, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, w + 1.1, 0.18, slabLen, M.thatchDark, 0, 0.55 + h + roofH / 2, s * ((d / 2 + 0.7) / 2), 0)
    slab.rotation.x = s * angle
  }
  addBox(g, w + 1.1, 0.2, 0.2, M.woodBeam, 0, 0.55 + h + roofH + 0.03, 0, 0, false)
  // gables
  const shape = new THREE.Shape()
  shape.moveTo(-d / 2, 0)
  shape.lineTo(d / 2, 0)
  shape.lineTo(0, roofH)
  shape.closePath()
  for (const s of [-1, 1]) {
    const gable = new THREE.Mesh(new THREE.ShapeGeometry(shape), M.woodDark)
    gable.rotation.y = s * Math.PI / 2
    gable.position.set(s * w / 2, 0.55 + h, 0)
    g.add(gable)
  }

  // forge, anvil, bench, rack
  const forge = makeForge()
  forge.position.set(-w / 2 + 1.6, 0.55, -d / 2 + 1.2)
  forge.rotation.y = 0.2
  g.add(forge)
  world.forges.push(forge)
  const anvil = makeAnvil()
  anvil.position.set(0.2, 0.55, -0.3)
  g.add(anvil)
  const rack = makeWeaponRack()
  rack.position.set(w / 2 - 1.1, 0.55, -d / 2 + 0.8)
  rack.rotation.y = -0.4
  g.add(rack)
  addBox(g, 2.0, 0.14, 0.8, M.wood, 1.8, 1.4, -d / 2 + 1.0)
  addBox(g, 0.12, 1.0, 0.12, M.woodDark, 1.0, 0.9, -d / 2 + 1.0)
  addBox(g, 0.12, 1.0, 0.12, M.woodDark, 2.6, 0.9, -d / 2 + 1.0)
  const barrel = makeBarrel()
  barrel.position.set(w / 2 - 0.8, 0.55, 0.5)
  g.add(barrel)
  const barrel2 = makeBarrel(M.woodDark)
  barrel2.position.set(w / 2 - 1.5, 0.55, 0.9)
  g.add(barrel2)
  // charred beams
  for (let i = 0; i < 3; i++) {
    const beam = addBox(g, 0.2, 2.8, 0.2, new THREE.MeshStandardMaterial({ color: 0x211a14, roughness: 1 }), -w / 2 + 1.0 + i * 1.3, 1.95, d / 2 - 0.9)
    beam.rotation.z = rand(-0.35, 0.35)
  }
  // clue pile
  const clue = new THREE.Group()
  const ashMat = new THREE.MeshStandardMaterial({ color: 0x2e2a24, roughness: 1 })
  for (let i = 0; i < 9; i++) {
    const c = new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.12, 0.3), 0), i % 3 ? ashMat : M.woodDark)
    c.position.set(rand(-0.7, 0.7), rand(0.08, 0.35), rand(-0.5, 0.5))
    c.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3))
    c.castShadow = true
    clue.add(c)
  }
  clue.position.set(-2.7, 0.58, 1.7)
  g.add(clue)
  world.registerInteract(clue, { type: 'clue', label: 'Kül yığınını incele', id: 'kul' })
  // hanging sign
  addHangingSign(g, 'YUSUF USTA', 0, 3.0, d / 2 + 0.2)
  world.addCollider({ x, z, hw: w / 2, hd: 0.4, rot, ox: 0, oz: -d / 2 + 0.25 })
  world.addCollider({ x, z, hw: 0.4, hd: d / 2, rot, ox: -w / 2 + 0.25, oz: 0 })
  world.addCollider({ x, z, hw: 1.2, hd: 0.8, rot, ox: -w / 2 + 1.6, oz: -d / 2 + 1.2 })
  return g
}

export function buildTavern(world, x, z, rot = 0) {
  const g = buildHouse(world, {
    x, z, rot, w: 10, d: 9, levels: 2, roof: 'shingle', wall: 'warm', sign: 'ALA GEYİK HANI', porch: true, clutter: false
  })
  const lantern = makeLantern()
  lantern.position.set(-4.2, 0, 5.1)
  g.add(lantern)
  world.lanterns.push(lantern)
  for (let i = 0; i < 3; i++) {
    const barrel = makeBarrel()
    barrel.position.set(4.1, 0, 4.2 - i * 0.9)
    g.add(barrel)
  }
  const table = makeTable()
  table.position.set(-2.4, 0, 6.1)
  g.add(table)
  const bench = makeBench()
  bench.position.set(-2.4, 0, 6.9)
  g.add(bench)
  const fence = makeFence(5)
  fence.position.set(4.5, 0, 6.0)
  fence.rotation.y = Math.PI / 2
  g.add(fence)
  return g
}

export function buildChapel(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 7
  const d = 12
  const h = 6
  addBox(g, w + 0.6, 0.7, d + 0.6, M.stone, 0, 0.35, 0)
  addBox(g, w, h, d, M.stone, 0, 0.7 + h / 2, 0)
  // buttresses
  for (const s of [-1, 1]) {
    for (const zz of [-3.5, 0, 3.5]) {
      addBox(g, 0.55, h * 0.85, 1.0, M.stoneDark, s * (w / 2 + 0.2), 0.7 + h * 0.42, zz)
    }
  }
  // tower
  const tower = new THREE.Group()
  tower.position.set(0, 0, d / 2 + 1.0)
  addBox(tower, 3.6, 10, 3.6, M.stone, 0, 5, 0)
  addBox(tower, 4.1, 0.5, 4.1, M.stoneDark, 0, 10.2, 0)
  // crenellations
  for (let i = 0; i < 4; i++) {
    addBox(tower, 0.7, 0.7, 0.7, M.stone, -1.6 + i * 1.07, 10.75, 1.85)
    addBox(tower, 0.7, 0.7, 0.7, M.stone, -1.6 + i * 1.07, 10.75, -1.85)
  }
  addBox(tower, 0.25, 2.0, 0.25, M.ironDark, 0, 12.0, 0)
  addBox(tower, 1.0, 0.2, 0.2, M.ironDark, 0, 12.6, 0)
  // bell
  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.6, 10, 1, true), M.ironDark)
  bell.position.set(0, 9.3, 1.9)
  bell.rotation.x = Math.PI
  tower.add(bell)
  g.add(tower)
  // roof
  const roofH = 2.6
  const angle = Math.atan2(roofH, w / 2 + 0.5)
  const slabLen = Math.hypot(w / 2 + 0.5, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, slabLen, 0.16, d + 1.0, M.shingle, s * ((w / 2 + 0.5) / 2), 0.7 + h + roofH / 2, 0, 0)
    slab.rotation.z = -s * angle
  }
  // windows: tall arched-ish with colored glass
  for (const s of [-1, 1]) {
    for (const zz of [-3.5, 0, 3.5]) {
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x27324a, emissive: 0x3d5a8c, emissiveIntensity: 0.4, roughness: 0.35 })
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.8), glassMat)
      win.position.set(s * (w / 2 + 0.02), 3.7, zz)
      win.rotation.y = s * Math.PI / 2
      g.add(win)
      addBox(g, 0.08, 2.0, 0.9, M.woodDark, s * (w / 2 + 0.04), 3.7, zz, 0, false)
    }
  }
  addDoor(g, 1.3, 2.5, d / 2 + 0.05)
  // graveyard
  for (let i = 0; i < 14; i++) {
    const cx = -8 + rand(0, 16)
    const cz = rand(3, 12) * (i % 2 ? 1 : -1)
    const cross = new THREE.Group()
    const mm = new THREE.MeshStandardMaterial({ color: 0x4b4438, roughness: 0.9 })
    addBox(cross, 0.16, 1.1, 0.16, mm, 0, 0.55, 0, 0, false)
    addBox(cross, 0.7, 0.15, 0.15, mm, 0, 0.85, 0, 0, false)
    cross.position.set(cx, 0, cz)
    cross.rotation.z = rand(-0.1, 0.1)
    g.add(cross)
  }
  world.addCollider({ x, z, hw: w / 2 + 0.2, hd: d / 2 + 0.2, rot })
  world.addCollider({ x: x + Math.sin(rot) * (d / 2 + 1), z: z + Math.cos(rot) * (d / 2 + 1), hw: 1.8, hd: 1.8, rot })
  return g
}

export function buildStable(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 9
  const d = 6
  const h = 2.8
  addBox(g, w + 0.4, 0.4, d + 0.4, M.stoneFloor, 0, 0.2, 0)
  addBox(g, w, h, 0.4, M.woodDark, 0, 0.4 + h / 2, -d / 2 + 0.2)
  for (let i = 0; i <= 4; i++) addBox(g, 0.22, h + 0.6, 0.22, M.woodBeam, -w / 2 + (w / 4) * i, 0.4 + (h + 0.6) / 2, d / 2 - 0.2)
  const roofH = 1.9
  const angle = Math.atan2(roofH, d / 2 + 0.6)
  const slabLen = Math.hypot(d / 2 + 0.6, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, w + 0.8, 0.16, slabLen, M.thatch, 0, 0.4 + h + roofH / 2, s * ((d / 2 + 0.6) / 2), 0)
    slab.rotation.x = s * angle
  }
  // stalls
  for (const s of [-1, 1]) {
    addBox(g, 0.15, 1.6, d * 0.8, M.woodDark, s * w * 0.22, 0.9, 0, 0, false)
    addBox(g, 0.12, 0.6, d * 0.8, M.wood, s * w * 0.22, 0.35, 0, 0, false)
  }
  const hay = makeHaystack()
  hay.position.set(-3.1, 0, -1.6)
  hay.scale.set(0.7, 0.8, 0.7)
  g.add(hay)
  const trough = addBox(g, 2.4, 0.4, 0.7, M.woodDark, 2.2, 0.5, 1.8)
  trough.castShadow = true
  const water = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), M.water)
  water.rotation.x = -Math.PI / 2
  water.position.set(2.2, 0.72, 1.8)
  g.add(water)
  const bed = makeCart()
  bed.position.set(2.0, 0, -1.8)
  bed.rotation.y = 0.2
  g.add(bed)
  // bedroll for saving
  const bedroll = makeBedroll()
  bedroll.position.set(-3.0, 0, 1.6)
  bedroll.rotation.y = 0.2
  g.add(bedroll)
  world.registerInteract(bedroll, { type: 'bed', label: 'Saman yatağında uyu', id: 'stable_bed' })
  world.addCollider({ x, z, hw: w / 2, hd: 0.3, rot, ox: 0, oz: -d / 2 + 0.2 })
  return g
}

export function buildCityWalls(world) {
  const h = 7.4
  const t = 2.2
  const zS = -28
  const zN = -128
  const xW = 45
  const xE = 145
  const segments = [
    [xW, zS, 88, zS],
    [102, zS, xE, zS],
    [xW, zN, xE, zN],
    [xW, zS, xW, zN],
    [xE, zS, xE, zN]
  ]
  for (const [x1, z1, x2, z2] of segments) {
    const dx = x2 - x1
    const dz = z2 - z1
    const len = Math.hypot(dx, dz)
    const rot = Math.atan2(-dz, dx)
    const cx = (x1 + x2) / 2
    const cz = (z1 + z2) / 2
    const y = terrainHeight(cx, cz)
    const g = new THREE.Group()
    g.position.set(cx, y, cz)
    g.rotation.y = rot
    world.group.add(g)
    addBox(g, len, h, t, M.stone, 0, h / 2, 0)
    addBox(g, len, 0.5, t + 0.5, M.stoneDark, 0, h + 0.1, 0)
    const n = Math.floor(len / 2.4)
    for (let i = 0; i <= n; i++) {
      const lx = -len / 2 + (len / n) * i
      addBox(g, 0.9, 0.9, t + 0.1, M.stone, lx, h + 0.7, 0, 0, false)
    }
    // arrow slits
    for (let i = 0; i < Math.floor(len / 10); i++) {
      addBox(g, 0.18, 1.0, 0.1, M.stoneDark, -len / 2 + 5 + i * 10, 4.0, t / 2 + 0.01, 0, false)
    }
    world.addCollider({ x: cx, z: cz, hw: len / 2, hd: t / 2, rot })
  }
  // corner towers
  for (const [x, z] of [[xW, zS], [xE, zS], [xW, zN], [xE, zN], [88, zS], [102, zS]]) {
    buildTower(world, x, z, 5.2, 11, true)
  }
  // gate arch
  const gx = 95
  const gz = zS
  const gy = terrainHeight(gx, gz)
  addBox(world.group, 7.4, 1.8, 2.6, M.stone, gx, gy + 6.2, gz)
  addBox(world.group, 7.4, 0.4, 2.8, M.stoneDark, gx, gy + 7.2, gz)
  // portcullis
  for (let i = 0; i < 7; i++) {
    addBox(world.group, 0.1, 4.2, 0.1, M.ironDark, gx - 3.0 + i, gy + 3.4, gz + 0.5, 0, false)
  }
  for (let i = 0; i < 4; i++) addBox(world.group, 7.0, 0.08, 0.08, M.ironDark, gx, gy + 1.6 + i * 1.1, gz + 0.5, 0, false)
  // banners on gate
  for (const s of [-1, 1]) {
    const bp = makeBannerPole(M.banner)
    bp.position.set(gx + s * 3.8, gy + 6.0, gz + 0.4)
    bp.scale.set(0.8, 0.8, 0.8)
    world.group.add(bp)
  }
  // gate lanterns
  for (const s of [-1, 1]) {
    const lan = makeLantern()
    lan.position.set(gx + s * 4.0, gy + 3.0, gz + 1.0)
    lan.scale.set(1.2, 1.2, 1.2)
    world.group.add(lan)
    world.lanterns.push(lan)
  }
  // gallows outside gate
  const gallows = makeGallows()
  gallows.position.set(gx - 9, terrainHeight(gx - 9, gz + 6), gz + 6)
  gallows.rotation.y = 0.3
  world.group.add(gallows)
}

export function buildTower(world, x, z, w = 5, h = 10, crenels = true) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  world.group.add(g)
  addBox(g, w, h, w, M.stone, 0, h / 2, 0)
  addBox(g, w + 0.6, 0.5, w + 0.6, M.stoneDark, 0, h + 0.2, 0)
  if (crenels) {
    const n = 3
    for (let i = 0; i < n; i++) {
      const off = -w / 2 + (w / (n - 1)) * i
      addBox(g, 0.8, 0.8, 0.8, M.stone, off, h + 0.9, w / 2, 0, false)
      addBox(g, 0.8, 0.8, 0.8, M.stone, off, h + 0.9, -w / 2, 0, false)
      addBox(g, 0.8, 0.8, 0.8, M.stone, w / 2, h + 0.9, off, 0, false)
      addBox(g, 0.8, 0.8, 0.8, M.stone, -w / 2, h + 0.9, off, 0, false)
    }
  }
  // slit windows
  for (const s of [-1, 1]) {
    addBox(g, 0.16, 1.2, 0.1, M.stoneDark, s * (w / 2 + 0.01), h * 0.6, 0, 0, false)
  }
  world.addCollider({ x, z, hw: w / 2, hd: w / 2, rot: 0 })
  return g
}

export function buildKeep(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 17
  const d = 14
  const h = 12
  addBox(g, w + 1, 0.8, d + 1, M.stone, 0, 0.4, 0)
  addBox(g, w, h, d, M.stone, 0, h / 2, 0)
  // battlements
  const n = 7
  for (let i = 0; i <= n; i++) {
    const off = -w / 2 + (w / n) * i
    addBox(g, 0.9, 0.9, 0.9, M.stone, off, h + 0.9, d / 2, 0, false)
    addBox(g, 0.9, 0.9, 0.9, M.stone, off, h + 0.9, -d / 2, 0, false)
  }
  for (let i = 0; i <= 5; i++) {
    const off = -d / 2 + (d / 5) * i
    addBox(g, 0.9, 0.9, 0.9, M.stone, w / 2, h + 0.9, off, 0, false)
    addBox(g, 0.9, 0.9, 0.9, M.stone, -w / 2, h + 0.9, off, 0, false)
  }
  // corner tower
  const tower = new THREE.Group()
  tower.position.set(w / 2 - 1.5, 0, d / 2 - 1.5)
  addBox(tower, 6, 18, 6, M.stone, 0, 9, 0)
  addBox(tower, 6.8, 0.6, 6.8, M.stoneDark, 0, 18.2, 0)
  for (let i = 0; i < 3; i++) {
    for (const [dx, dz] of [[-2.4, 2.9], [0, 2.9], [2.4, 2.9], [-2.4, -2.9], [0, -2.9], [2.4, -2.9]]) {
      addBox(tower, 0.8, 0.8, 0.8, M.stone, dx, 18.9, dz, 0, false)
    }
  }
  g.add(tower)
  // windows and door
  for (const zz of [-3, 0, 3]) {
    for (let lvl = 0; lvl < 2; lvl++) {
      addWindow(g, -w / 2 - 0.02, 4 + lvl * 4, zz, -Math.PI / 2, lvl === 1, false, 0.8)
      addWindow(g, w / 2 + 0.02, 4 + lvl * 4, zz, Math.PI / 2, false, false, 0.8)
    }
  }
  addDoor(g, 1.6, 2.8, d / 2 + 0.08)
  addBox(g, 2.4, 0.2, 1.2, M.woodDark, 0, 1.4, d / 2 + 0.7, 0, false)
  // banners
  for (const s of [-1, 1]) {
    const bp = makeBannerPole(M.banner)
    bp.position.set(s * (w / 2 - 1), h - 1, d / 2 + 0.5)
    bp.scale.set(1.1, 1.1, 1.1)
    g.add(bp)
  }
  world.addCollider({ x, z, hw: w / 2, hd: d / 2, rot })
  world.addCollider({ x: x + Math.cos(rot) * (w / 2 - 1.5), z: z - Math.sin(rot) * (w / 2 - 1.5), hw: 3, hd: 3, rot })
  return g
}

export function buildChurch(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 9
  const d = 17
  const h = 8
  addBox(g, w + 0.8, 0.7, d + 0.8, M.stone, 0, 0.35, 0)
  addBox(g, w, h, d, M.stone, 0, 0.7 + h / 2, 0)
  // buttresses
  for (const s of [-1, 1]) {
    for (const zz of [-6, -2, 2, 6]) addBox(g, 0.7, h * 0.9, 1.2, M.stoneDark, s * (w / 2 + 0.3), 0.7 + h * 0.45, zz)
  }
  const roofH = 3.2
  const angle = Math.atan2(roofH, w / 2 + 0.5)
  const slabLen = Math.hypot(w / 2 + 0.5, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, slabLen, 0.18, d + 1.2, M.shingle, s * ((w / 2 + 0.5) / 2), 0.7 + h + roofH / 2, 0, 0)
    slab.rotation.z = -s * angle
  }
  // tower
  const tower = new THREE.Group()
  tower.position.set(0, 0, d / 2 + 1.4)
  addBox(tower, 5, 14, 5, M.stone, 0, 7, 0)
  addBox(tower, 5.8, 0.6, 5.8, M.stoneDark, 0, 14.2, 0)
  for (let i = 0; i < 3; i++) {
    addBox(tower, 0.9, 0.9, 0.9, M.stone, -2.4 + i * 2.4, 14.9, 2.4, 0, false)
    addBox(tower, 0.9, 0.9, 0.9, M.stone, -2.4 + i * 2.4, 14.9, -2.4, 0, false)
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(3.4, 7, 8), M.shingle)
  spire.position.y = 18.2
  spire.castShadow = true
  tower.add(spire)
  addBox(tower, 0.2, 2.2, 0.2, M.ironDark, 0, 22.0, 0)
  addBox(tower, 1.1, 0.2, 0.2, M.ironDark, 0, 22.8, 0)
  // stained glass
  const colors = [0x3d5a8c, 0x7c2f38, 0x3e6b4f]
  for (const s of [-1, 1]) {
    for (const zz of [-6, -2, 2, 6]) {
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x1c2530, emissive: colors[(zz + 8) % 3], emissiveIntensity: 0.55, roughness: 0.3 })
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.0), glassMat)
      win.position.set(s * (w / 2 + 0.02), 4.5, zz)
      win.rotation.y = s * Math.PI / 2
      g.add(win)
      addBox(g, 0.12, 3.4, 1.4, M.stoneDark, s * (w / 2 + 0.04), 4.5, zz, 0, false)
    }
  }
  addDoor(g, 1.8, 3.2, d / 2 + 0.08)
  world.addCollider({ x, z, hw: w / 2 + 0.2, hd: d / 2 + 0.2, rot })
  world.addCollider({ x: x + Math.sin(rot) * (d / 2 + 1.4), z: z + Math.cos(rot) * (d / 2 + 1.4), hw: 2.5, hd: 2.5, rot })
  return g
}

export function buildWindmill(world, x, z) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  world.group.add(g)
  addCyl(g, 2.6, 3.4, 2.4, 12, M.stone, 0, 1.2, 0)
  addCyl(g, 2.3, 2.7, 5.0, 12, M.plasterWarm, 0, 4.6, 0)
  addCyl(g, 2.7, 2.5, 0.3, 12, M.woodDark, 0, 7.2, 0)
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2.9, 2.6, 12), M.thatchDark)
  cap.position.y = 8.6
  cap.castShadow = true
  g.add(cap)
  const hub = new THREE.Group()
  hub.position.set(0, 8.1, 2.9)
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group()
    blade.rotation.z = (i / 4) * Math.PI * 2
    addBox(blade, 0.25, 5.2, 0.12, M.woodDark, 0, 2.8, 0)
    addBox(blade, 0.9, 4.6, 0.05, M.cloth, 0.4, 2.9, 0.06, 0, false)
    hub.add(blade)
  }
  g.add(hub)
  world.windmills.push(hub)
  world.addCollider({ x, z, hw: 3.2, hd: 3.2, rot: 0 })
  return g
}

export function buildBarn(world, x, z, rot = 0) {
  const g = new THREE.Group()
  const y = terrainHeight(x, z)
  g.position.set(x, y, z)
  g.rotation.y = rot
  world.group.add(g)
  const w = 12
  const d = 9
  const h = 4.4
  addBox(g, w + 0.5, 0.4, d + 0.5, M.stoneFloor, 0, 0.2, 0)
  addBox(g, w, h, 0.4, M.woodDark, 0, h / 2, -d / 2 + 0.2)
  addBox(g, 0.4, h, d, M.woodDark, -w / 2 + 0.2, h / 2, 0)
  addBox(g, 0.4, h, d, M.woodDark, w / 2 - 0.2, h / 2, 0)
  for (let i = 0; i <= 6; i++) addBox(g, 0.24, h + 0.5, 0.24, M.woodBeam, -w / 2 + (w / 6) * i, (h + 0.5) / 2, d / 2 - 0.2)
  const roofH = 2.8
  const angle = Math.atan2(roofH, d / 2 + 0.6)
  const slabLen = Math.hypot(d / 2 + 0.6, roofH)
  for (const s of [1, -1]) {
    const slab = addBox(g, w + 1.0, 0.18, slabLen, M.thatchDark, 0, h + roofH / 2, s * ((d / 2 + 0.6) / 2), 0)
    slab.rotation.x = s * angle
  }
  for (let i = 0; i < 4; i++) {
    const hay = makeHaystack()
    hay.position.set(-4.4 + i * 1.6, 0, -2.4)
    hay.scale.set(0.75, 0.9, 0.75)
    g.add(hay)
  }
  const cart = makeCart()
  cart.position.set(3.2, 0, 2.2)
  cart.rotation.y = 0.4
  g.add(cart)
  world.addCollider({ x, z, hw: w / 2, hd: 0.3, rot, ox: 0, oz: -d / 2 + 0.2 })
  world.addCollider({ x, z, hw: 0.3, hd: d / 2, rot, ox: -w / 2 + 0.2, oz: 0 })
  world.addCollider({ x, z, hw: 0.3, hd: d / 2, rot, ox: w / 2 - 0.2, oz: 0 })
  return g
}

export function buildVillage(world) {
  buildSmithy(world, -72, 37, 0.12)
  buildTavern(world, -46, 30, -0.05)
  buildHouse(world, { x: -63, z: 57, rot: 0.05, w: 7.2, d: 8, levels: 1, roof: 'thatch', wall: 'plaster', clutter: true })
  buildHouse(world, { x: -44, z: 55, rot: -0.1, w: 8, d: 9, levels: 2, roof: 'shingle', wall: 'warm', sign: 'MUHTAR BEKİR' })
  buildHouse(world, { x: -80, z: 55, rot: 0.12, w: 6.2, d: 6.6, levels: 1, roof: 'thatch', wall: 'grey', clutter: true })
  buildChapel(world, -67, 70, 0.02)
  buildStable(world, -35, 42, -0.25)
  buildHouse(world, { x: -84, z: 39, rot: -0.2, w: 7, d: 8, levels: 1, roof: 'thatch', wall: 'plaster' })
  buildHouse(world, { x: -30, z: 60, rot: 0.25, w: 6.6, d: 7.4, levels: 1, roof: 'thatch', wall: 'warm' })
  buildHouse(world, { x: -79, z: 69, rot: 0.1, w: 6, d: 7, levels: 1, roof: 'thatch', wall: 'grey' })
  buildHouse(world, { x: -38, z: 72, rot: -0.2, w: 7, d: 8, levels: 2, roof: 'shingle', wall: 'plaster' })
  buildHouse(world, { x: -23, z: 46, rot: 0.3, w: 6.4, d: 7.2, levels: 1, roof: 'thatch', wall: 'warm' })
  buildHouse(world, { x: -50, z: 79, rot: 0.05, w: 6.2, d: 7, levels: 1, roof: 'thatch', wall: 'plaster' })

  // village green props
  const well = makeWell()
  well.position.set(-57, terrainHeight(-57, 43), 43)
  world.group.add(well)
  world.addCollider({ x: -57, z: 43, hw: 1.2, hd: 1.2, rot: 0 })
  world.registerInteract(well, { type: 'well', label: 'Kuyudan su iç', id: 'kuyu' })

  const notice = makeNoticeBoard()
  notice.position.set(-52.5, terrainHeight(-52.5, 37.5), 37.5)
  notice.rotation.y = -0.3
  world.group.add(notice)
  world.registerInteract(notice, { type: 'notice', label: 'İlan tahtasını oku', id: 'ilan' })

  const sign = makeSignpost(['DEMİRHİSAR', 'HAYAT ÇİFTLİĞİ', 'KARAÇAM'])
  sign.position.set(-60, terrainHeight(-60, 34), 34)
  sign.rotation.y = 0.2
  world.group.add(sign)
  world.registerInteract(sign, { type: 'signpost', label: 'Yol işaretlerini oku', id: 'sign_village' })

  const stall = makeStall(M.clothRed)
  stall.position.set(-49, terrainHeight(-49, 45), 45)
  stall.rotation.y = -0.4
  world.group.add(stall)
  const stall2 = makeStall(M.clothBlue)
  stall2.position.set(-65, terrainHeight(-65, 44), 44)
  stall2.rotation.y = 0.5
  world.group.add(stall2)

  for (const [x, z, rot] of [[-61, 38, 0], [-54, 48, Math.PI / 2], [-63, 49, 0.3], [-40, 39, Math.PI / 2]]) {
    const torch = makeTorch(x > -60)
    torch.position.set(x, terrainHeight(x, z), z)
    torch.rotation.y = rot
    world.group.add(torch)
    world.torches.push(torch)
  }
  for (const [x, z] of [[-75, 49], [-44, 49], [-58, 59]]) {
    const fence = makeFence(4)
    fence.position.set(x, terrainHeight(x, z), z)
    fence.rotation.y = (x + z) * 0.1
    world.group.add(fence)
  }
  for (let i = 0; i < 5; i++) {
    const barrel = makeBarrel()
    const x = -50 + rand(-12, 12)
    const z = 42 + rand(-8, 8)
    barrel.position.set(x, terrainHeight(x, z), z)
    world.group.add(barrel)
  }
  const cart = makeCart()
  cart.position.set(-61, terrainHeight(-61, 47), 47)
  cart.rotation.y = 0.7
  world.group.add(cart)
  world.addCollider({ x: -61, z: 47, hw: 1.3, hd: 0.8, rot: 0.7 })

  // training dummy
  const dummy = new THREE.Group()
  addBox(dummy, 0.15, 2.0, 0.15, M.woodDark, 0, 1.0, 0)
  addBox(dummy, 1.1, 0.15, 0.15, M.woodDark, 0, 1.55, 0)
  const sack = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.9, 9), M.clothOchre)
  sack.position.y = 1.35
  sack.castShadow = true
  dummy.add(sack)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 7), M.cloth)
  head.position.y = 1.95
  head.castShadow = true
  dummy.add(head)
  dummy.position.set(-30, terrainHeight(-30, 36), 36)
  dummy.rotation.y = 0.4
  world.group.add(dummy)
  world.registerInteract(dummy, { type: 'dummy', label: 'Talim kuklası', id: 'dummy' })

  // archery target
  const target = new THREE.Group()
  addBox(target, 1.3, 1.3, 0.16, M.wood, 0, 1.4, 0)
  const rings = [1.0, 0.75, 0.5, 0.25]
  rings.forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.CircleGeometry(r, 24), i % 2 ? M.clothRed : M.cloth)
    ring.position.set(0, 1.4, 0.09 + i * 0.002)
    target.add(ring)
  })
  for (const x of [-0.7, 0.7]) addBox(target, 0.12, 1.6, 0.12, M.woodDark, x, 0.8, 0)
  target.position.set(-24, terrainHeight(-24, 52), 52)
  target.rotation.y = -0.5
  world.group.add(target)
  world.registerInteract(target, { type: 'target', label: 'Nişan tahtası', id: 'target' })

  // small shrine
  const shrine = new THREE.Group()
  addBox(shrine, 1.2, 0.4, 1.2, M.stone, 0, 0.2, 0)
  addBox(shrine, 0.9, 1.0, 0.9, M.stoneDark, 0, 0.9, 0)
  addBox(shrine, 0.15, 1.2, 0.15, M.woodDark, 0, 2.0, 0)
  addBox(shrine, 0.6, 0.15, 0.15, M.woodDark, 0, 2.3, 0)
  shrine.position.set(-67, terrainHeight(-67, 32), 32)
  world.group.add(shrine)
}

export function buildCity(world) {
  buildCityWalls(world)
  buildKeep(world, 119, -110, 0.05)
  buildChurch(world, 73, -100, 0)

  const houses = [
    [-1, 0.1, 7, 8, 2, 'shingle', 'plaster', null],
    [1, -0.15, 8, 9, 2, 'shingle', 'warm', null],
    [-1, 0.05, 6.5, 7.5, 1, 'thatch', 'grey', null],
    [1, 0.2, 7, 8, 2, 'shingle', 'plaster', null],
    [-1, -0.2, 8, 8.5, 1, 'thatch', 'warm', null],
    [1, 0.1, 6.8, 7.2, 2, 'shingle', 'grey', null],
    [-1, 0.25, 7.5, 8, 1, 'thatch', 'plaster', null],
    [1, -0.1, 7, 9, 2, 'shingle', 'warm', null]
  ]
  const spots = [
    [66, -50], [121, -51], [63, -70], [128, -70],
    [63, -88], [130, -90], [68, -120], [133, -119]
  ]
  spots.forEach(([x, z], i) => {
    const [, rot, w, d, levels, roof, wall, sign] = houses[i]
    buildHouse(world, { x, z, rot, w, d, levels, roof, wall, sign, clutter: true })
  })

  // market
  const well = makeWell()
  well.position.set(95, terrainHeight(95, -72), -72)
  well.scale.set(1.2, 1.2, 1.2)
  world.group.add(well)
  world.addCollider({ x: 95, z: -72, hw: 1.4, hd: 1.4, rot: 0 })
  const cloths = [M.clothRed, M.clothBlue, M.clothOchre, M.clothGreen]
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4
    const x = 95 + Math.cos(a) * 7.5
    const z = -72 + Math.sin(a) * 7.5
    const st = makeStall(cloths[i])
    st.position.set(x, terrainHeight(x, z), z)
    st.rotation.y = -a + Math.PI / 2
    world.group.add(st)
    world.addCollider({ x, z, hw: 1.6, hd: 1.1, rot: -a + Math.PI / 2 })
  }

  const notice = makeNoticeBoard()
  notice.position.set(88, terrainHeight(88, -63), -63)
  notice.rotation.y = 0.4
  world.group.add(notice)
  world.registerInteract(notice, { type: 'notice', label: 'Şehir ilanlarını oku', id: 'ilan_city' })

  const sign = makeSignpost(['KALE', 'PAZAR', 'KİLİSE'])
  sign.position.set(94, terrainHeight(94, -36), -36)
  sign.rotation.y = -0.15
  world.group.add(sign)
  world.registerInteract(sign, { type: 'signpost', label: 'Yol işaretlerini oku', id: 'sign_city' })

  // street lanterns / torches
  for (const [x, z] of [[84, -55], [106, -55], [84, -86], [106, -86], [95, -102], [95, -40], [70, -72], [120, -72]]) {
    const torch = makeTorch(true)
    torch.position.set(x, terrainHeight(x, z), z)
    world.group.add(torch)
    world.torches.push(torch)
  }

  // barrels/crates clutter
  for (let i = 0; i < 10; i++) {
    const x = 55 + rand(0, 80)
    const z = -120 + rand(0, 84)
    const prop = Math.random() > 0.5 ? makeBarrel() : makeCrate(0.6)
    prop.position.set(x, terrainHeight(x, z), z)
    prop.rotation.y = rand(0, 3)
    world.group.add(prop)
  }

  // gallows
  const gallows = makeGallows()
  gallows.position.set(80, terrainHeight(80, -35), -35)
  gallows.rotation.y = 0.2
  world.group.add(gallows)

  // market cross
  const cross = new THREE.Group()
  addBox(cross, 1.6, 0.5, 1.6, M.stone, 0, 0.25, 0)
  addBox(cross, 0.8, 2.8, 0.8, M.stone, 0, 1.8, 0)
  addBox(cross, 0.18, 1.0, 0.18, M.ironDark, 0, 3.6, 0)
  addBox(cross, 0.9, 0.18, 0.18, M.ironDark, 0, 3.9, 0)
  cross.position.set(95, terrainHeight(95, -72), -72)
  cross.position.x = 95
  world.group.add(cross)
}

export function buildFarm(world) {
  buildHouse(world, { x: -22, z: 127, rot: 0.1, w: 9, d: 8, levels: 1, roof: 'thatch', wall: 'warm', sign: null })
  buildBarn(world, -8, 116, -0.2)
  buildWindmill(world, -55, 105)

  const field = new THREE.Group()
  for (let r = 0; r < 14; r++) {
    for (let c = 0; c < 30; c++) {
      const x = -38 + c * 1.15
      const z = 88 + r * 1.4
      if (x > -24 && z > 104) continue
      const stalk = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.2), M.wheat)
      stalk.position.set(x + rand(-0.2, 0.2), terrainHeight(x, z) + 0.55, z + rand(-0.2, 0.2))
      stalk.rotation.y = rand(0, Math.PI)
      field.add(stalk)
    }
  }
  world.group.add(field)
  world.wheatField = field

  const scare = makeScarecrow()
  scare.position.set(-26, terrainHeight(-26, 96), 96)
  scare.rotation.y = 0.5
  world.group.add(scare)

  for (const [x, z, rot, len] of [[-36, 100, 0, 8], [-36, 100, Math.PI / 2, 16], [-20, 100, 0, 8], [-20, 100, Math.PI / 2, 16], [-36, 116, 0, 8]]) {
    const f = makeFence(len)
    f.position.set(x, terrainHeight(x, z), z)
    f.rotation.y = rot
    world.group.add(f)
  }
  const cart = makeCart()
  cart.position.set(-14, terrainHeight(-14, 124), 124)
  cart.rotation.y = 0.8
  world.group.add(cart)
  const well = makeWell()
  well.position.set(-19, terrainHeight(-19, 119), 119)
  world.group.add(well)
  world.addCollider({ x: -19, z: 119, hw: 1.2, hd: 1.2, rot: 0 })

  const sign = makeSignpost(['KARAAĞAÇ', 'DEMİRHİSAR'])
  sign.position.set(-21, terrainHeight(-21, 132), 132)
  sign.rotation.y = 0.1
  world.group.add(sign)
  world.registerInteract(sign, { type: 'signpost', label: 'Yol işaretlerini oku', id: 'sign_farm' })
  world.registerInteract(well, { type: 'well', label: 'Kuyudan su iç', id: 'kuyu_farm' })
}

export function buildBanditCamp(world) {
  const cx = -135
  const cz = -85
  const cy = terrainHeight(cx, cz)
  const g = new THREE.Group()
  g.position.set(cx, cy, cz)
  world.group.add(g)

  // dirt clearing
  const dirt = new THREE.Mesh(new THREE.CircleGeometry(19, 32), M.dirt)
  dirt.rotation.x = -Math.PI / 2
  dirt.position.y = 0.05
  dirt.receiveShadow = true
  g.add(dirt)

  // palisade
  const R = 18.5
  for (let i = 0; i < 62; i++) {
    const a = (i / 62) * Math.PI * 2
    if (Math.abs(a - Math.PI / 2) < 0.2) continue
    const x = Math.cos(a) * R
    const z = Math.sin(a) * R
    const post = addCyl(g, 0.16, 0.2, 2.8 + rand(-0.3, 0.4), 6, M.woodDark, x, 1.4, z, false)
    post.rotation.z = rand(-0.06, 0.06)
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.4, 6), M.woodDark)
    tip.position.set(x, 2.9, z)
    g.add(tip)
  }
  for (const y of [1.0, 2.0]) {
    for (let i = 0; i < 20; i++) {
      const a0 = (i / 20) * Math.PI * 2
      const a1 = ((i + 1) / 20) * Math.PI * 2
      if (Math.abs(a0 - Math.PI / 2) < 0.2) continue
      const x0 = Math.cos(a0) * R
      const z0 = Math.sin(a0) * R
      const x1 = Math.cos(a1) * R
      const z1 = Math.sin(a1) * R
      const len = Math.hypot(x1 - x0, z1 - z0)
      const rail = addBox(g, len, 0.1, 0.08, M.woodDark, (x0 + x1) / 2, y, (z0 + z1) / 2, 0, false)
      rail.rotation.y = -Math.atan2(z1 - z0, x1 - x0)
    }
  }

  const tents = [
    [5, 3, 0.4, false], [-5, 4, -0.2, false], [7, -5, 0.8, false], [-7, -4, -0.7, false], [0, -8, 0, true]
  ]
  for (const [x, z, rot, big] of tents) {
    const t = makeTent(big)
    t.position.set(x, 0.05, z)
    t.rotation.y = rot
    g.add(t)
    world.addCollider({ x: cx + x, z: cz + z, hw: big ? 2.2 : 1.4, hd: big ? 1.9 : 1.2, rot })
  }

  const fire = makeCampfire()
  fire.position.set(0, 0.05, 0)
  g.add(fire)
  world.campfires.push(fire)

  const cage = makeCage()
  cage.position.set(-8.5, 0.05, 5.5)
  cage.rotation.y = 0.3
  g.add(cage)
  world.addCollider({ x: cx - 8.5, z: cz + 5.5, hw: 1.1, hd: 1.1, rot: 0.3 })
  world.registerInteract(cage, { type: 'cage', label: 'Kafesi incele', id: 'kafes' })

  const chest = makeChest(true)
  chest.position.set(7.0, 0.05, -7.6)
  chest.rotation.y = -0.4
  g.add(chest)
  world.registerInteract(chest, { type: 'chest', label: 'Kilidi aç', id: 'bandit_chest', locked: true, loot: 'bandit' })

  const rack = makeWeaponRack()
  rack.position.set(-3.5, 0.05, -6.0)
  rack.rotation.y = 0.5
  g.add(rack)

  const banner = makeBannerPole(M.banner)
  banner.position.set(3, 0.05, -8)
  banner.scale.set(1.2, 1.2, 1.2)
  g.add(banner)

  // watchtower
  const tower = new THREE.Group()
  for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) addBox(tower, 0.2, 4.5, 0.2, M.woodDark, x, 2.25, z)
  addBox(tower, 3.6, 0.2, 3.6, M.wood, 0, 4.4, 0)
  addBox(tower, 3.9, 0.15, 3.9, M.thatchDark, 0, 5.4, 0)
  for (let i = 0; i < 6; i++) addBox(tower, 0.1, 0.5, 0.1, M.woodDark, -1.7 + i * 0.68, 5.0, 1.8, 0, false)
  tower.position.set(10, 0.05, 8)
  tower.rotation.y = -0.4
  g.add(tower)

  // hay and crates
  for (let i = 0; i < 4; i++) {
    const crate = makeCrate(0.55 + rand(0, 0.2))
    crate.position.set(rand(-12, 12), 0.05, rand(-10, 10))
    crate.rotation.y = rand(0, 3)
    g.add(crate)
  }
  const cart = makeCart()
  cart.position.set(-11, 0.05, -8)
  cart.rotation.y = 1.0
  g.add(cart)

  return g
}
