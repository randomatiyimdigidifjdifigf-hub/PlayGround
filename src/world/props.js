import * as THREE from 'three'
import { M, addBox, addCyl, textBoard } from './materials.js'
import { terrainHeight } from './terrain.js'
import { rand, pick } from '../util.js'

export function makeBarrel(mat = M.wood) {
  const g = new THREE.Group()
  const body = addCyl(g, 0.34, 0.3, 0.86, 12, mat, 0, 0.43, 0)
  body.scale.set(1, 1, 1)
  for (const y of [0.18, 0.43, 0.68]) {
    const ring = addCyl(g, 0.355, 0.355, 0.055, 12, M.ironDark, 0, y, 0, false)
    ring.castShadow = false
  }
  addCyl(g, 0.28, 0.28, 0.04, 12, M.woodDark, 0, 0.87, 0, false)
  return g
}

export function makeCrate(size = 0.7) {
  const g = new THREE.Group()
  addBox(g, size, size, size, M.wood, 0, size / 2, 0)
  const t = 0.055
  for (const sx of [-1, 1]) {
    addBox(g, t, size + 0.02, t, M.woodDark, (sx * size) / 2, size / 2, size / 2, 0, false)
    addBox(g, t, size + 0.02, t, M.woodDark, (sx * size) / 2, size / 2, -size / 2, 0, false)
  }
  return g
}

export function makeHaystack() {
  const g = new THREE.Group()
  addCyl(g, 0.15, 1.25, 1.5, 12, M.thatch, 0, 0.75, 0)
  addCyl(g, 0.6, 0.95, 0.6, 12, M.thatchDark, 0, 1.65, 0)
  return g
}

export function makeFence(length = 6, mat = M.wood) {
  const g = new THREE.Group()
  const n = Math.max(2, Math.round(length / 1.7))
  for (let i = 0; i <= n; i++) {
    const x = -length / 2 + (length / n) * i
    addBox(g, 0.13, 1.15, 0.13, mat, x, 0.58, 0)
    addBox(g, 0.15, 0.06, 0.15, M.woodDark, x, 1.17, 0, 0, false)
  }
  for (const y of [0.42, 0.9]) addBox(g, length, 0.1, 0.07, M.woodDark, 0, y, 0, 0, false)
  return g
}

export function makeCart() {
  const g = new THREE.Group()
  addBox(g, 2.5, 0.16, 1.35, M.wood, 0, 0.62, 0)
  for (const z of [-0.62, 0.62]) {
    addBox(g, 2.5, 0.5, 0.09, M.woodDark, 0, 0.86, z, 0, false)
  }
  for (const x of [-1.2, 1.2]) addBox(g, 0.09, 0.42, 1.3, M.woodDark, x, 0.86, 0, 0, false)
  for (const x of [-0.85, 0.85]) {
    for (const z of [-0.7, 0.7]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.07, 8, 16), M.woodDark)
      wheel.rotation.y = Math.PI / 2
      wheel.position.set(x, 0.5, z)
      wheel.castShadow = true
      g.add(wheel)
      const spoke = addCyl(g, 0.035, 0.035, 0.9, 6, M.wood, x, 0.5, z, false)
      spoke.rotation.z = Math.PI / 2
    }
  }
  const shaft = addBox(g, 1.8, 0.1, 0.1, M.woodDark, 2.0, 0.55, 0, 0, false)
  shaft.rotation.z = -0.08
  return g
}

export function makeWell() {
  const g = new THREE.Group()
  addCyl(g, 1.15, 1.3, 0.9, 16, M.stone, 0, 0.45, 0)
  addCyl(g, 0.98, 0.98, 0.16, 16, M.stoneDark, 0, 0.87, 0)
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.85, 20), M.water)
  water.rotation.x = -Math.PI / 2
  water.position.y = 0.8
  g.add(water)
  for (const x of [-0.95, 0.95]) addBox(g, 0.16, 2.3, 0.16, M.woodDark, x, 1.9, 0)
  addBox(g, 2.35, 0.14, 0.2, M.woodDark, 0, 3.05, 0)
  const roof = addBox(g, 2.7, 0.12, 1.5, M.thatch, 0, 3.4, 0, 0, false)
  roof.rotation.x = 0.18
  const rope = addCyl(g, 0.018, 0.018, 1.1, 5, M.cloth, 0, 2.45, 0, false)
  rope.position.y = 2.45
  addCyl(g, 0.24, 0.2, 0.3, 10, M.woodDark, 0, 1.86, 0, false)
  return g
}

export function makeBench() {
  const g = new THREE.Group()
  addBox(g, 1.8, 0.09, 0.42, M.wood, 0, 0.48, 0)
  for (const x of [-0.72, 0.72]) {
    addBox(g, 0.12, 0.48, 0.12, M.woodDark, x, 0.24, 0.14)
    addBox(g, 0.12, 0.48, 0.12, M.woodDark, x, 0.24, -0.14)
  }
  return g
}

export function makeTable() {
  const g = new THREE.Group()
  addBox(g, 1.8, 0.1, 0.9, M.wood, 0, 0.74, 0)
  for (const x of [-0.72, 0.72]) for (const z of [-0.32, 0.32]) addBox(g, 0.11, 0.74, 0.11, M.woodDark, x, 0.37, z)
  addCyl(g, 0.12, 0.1, 0.18, 10, M.cloth, -0.35, 0.88, 0.1, false)
  addBox(g, 0.22, 0.07, 0.22, M.woodDark, 0.35, 0.82, -0.08, 0, false)
  return g
}

export function makeStall(clothMat = M.clothRed) {
  const g = new THREE.Group()
  for (const x of [-1.5, 1.5]) for (const z of [-1, 1]) addBox(g, 0.12, 2.5, 0.12, M.woodDark, x, 1.25, z)
  addBox(g, 3.2, 0.1, 2.2, M.wood, 0, 1.0, 0)
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 2.5), clothMat)
  awning.position.set(0, 2.55, 0)
  awning.rotation.x = -0.1
  awning.castShadow = true
  g.add(awning)
  addBox(g, 3.0, 0.5, 0.9, M.wood, 0, 0.25, 0.55, 0, false)
  for (let i = 0; i < 8; i++) {
    const apple = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 6), i % 3 === 0 ? M.clothGreen : M.clothRed)
    apple.position.set(-1.1 + (i % 4) * 0.5, 1.1, -0.2 + Math.floor(i / 4) * 0.35)
    apple.castShadow = true
    g.add(apple)
  }
  return g
}

export function makeTorch(withLight = true) {
  const g = new THREE.Group()
  addCyl(g, 0.07, 0.09, 2.3, 7, M.woodDark, 0, 1.15, 0)
  addCyl(g, 0.17, 0.1, 0.3, 8, M.ironDark, 0, 2.3, 0)
  const flame = new THREE.Sprite(M.flame.clone())
  flame.scale.set(0.75, 1.15, 1)
  flame.position.y = 2.65
  g.add(flame)
  let light = null
  if (withLight) {
    light = new THREE.PointLight(0xff9b45, 12, 13, 2)
    light.position.y = 2.6
    g.add(light)
  }
  g.userData.flame = flame
  g.userData.light = light
  return g
}

export function makeLantern() {
  const g = new THREE.Group()
  addCyl(g, 0.015, 0.015, 1.2, 4, M.ironDark, 0, 0.6, 0, false)
  addBox(g, 0.24, 0.3, 0.24, M.ironDark, 0, 1.28, 0, 0, false)
  const glow = new THREE.Sprite(M.flame.clone())
  glow.scale.set(0.45, 0.55, 1)
  glow.position.y = 1.28
  g.add(glow)
  const light = new THREE.PointLight(0xffb15e, 7, 9, 2)
  light.position.y = 1.3
  g.add(light)
  g.userData.flame = glow
  g.userData.light = light
  return g
}

export function makeSignpost(lines = []) {
  const g = new THREE.Group()
  addBox(g, 0.16, 2.4, 0.16, M.woodDark, 0, 1.2, 0)
  lines.forEach((line, i) => {
    const mat = textBoard(line, { w: 512, h: 96, font: 'bold 42px Georgia' })
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.3, 0.06), [M.woodDark, M.woodDark, M.woodDark, M.woodDark, mat, M.woodDark])
    board.position.set(i % 2 ? -0.4 : 0.4, 2.1 - i * 0.38, 0.03)
    board.rotation.y = i % 2 ? 0.15 : -0.12
    board.castShadow = true
    g.add(board)
  })
  return g
}

export function makeGallows() {
  const g = new THREE.Group()
  for (const x of [-1.4, 1.4]) addBox(g, 0.22, 4.2, 0.22, M.woodDark, x, 2.1, 0)
  addBox(g, 3.1, 0.22, 0.24, M.woodDark, 0, 4.1, 0)
  addBox(g, 0.06, 1.1, 0.06, M.leatherDark, 0, 3.5, 0, 0, false)
  const noose = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 5, 12), M.leatherDark)
  noose.position.set(0, 2.9, 0)
  noose.rotation.x = Math.PI / 2
  g.add(noose)
  addBox(g, 3.4, 0.3, 1.6, M.wood, 0, 0.15, 0)
  return g
}

export function makeBannerPole(mat = M.banner) {
  const g = new THREE.Group()
  addBox(g, 0.1, 5.2, 0.1, M.woodDark, 0, 2.6, 0)
  addBox(g, 1.35, 0.08, 0.08, M.woodDark, 0.62, 4.9, 0, 0, false)
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2, 1, 4), mat)
  banner.position.set(0.62, 3.75, 0)
  banner.castShadow = true
  g.add(banner)
  const tip = addCyl(g, 0.01, 0.06, 0.3, 6, M.gold, 0, 5.35, 0, false)
  tip.castShadow = false
  return g
}

export function makeWeaponRack() {
  const g = new THREE.Group()
  addBox(g, 1.8, 0.1, 0.1, M.woodDark, 0, 1.6, 0)
  addBox(g, 1.8, 0.1, 0.1, M.woodDark, 0, 0.45, 0)
  for (const x of [-0.8, 0.8]) addBox(g, 0.1, 1.7, 0.1, M.woodDark, x, 0.85, 0)
  for (let i = 0; i < 4; i++) {
    const sword = addBox(g, 0.05, 1.1, 0.02, M.metal, -0.6 + i * 0.4, 1.05, 0.08, 0, false)
    sword.rotation.z = 0.1 - i * 0.06
    addBox(g, 0.22, 0.05, 0.05, M.ironDark, -0.6 + i * 0.4, 1.55, 0.08, 0, false)
  }
  return g
}

export function makeAnvil() {
  const g = new THREE.Group()
  addBox(g, 0.65, 0.55, 0.4, M.woodDark, 0, 0.28, 0)
  addBox(g, 0.85, 0.22, 0.32, M.ironDark, 0, 0.68, 0)
  addBox(g, 0.3, 0.18, 0.2, M.ironDark, 0.28, 0.88, 0)
  return g
}

export function makeForge() {
  const g = new THREE.Group()
  addBox(g, 2.2, 1.0, 1.3, M.stone, 0, 0.5, 0)
  addBox(g, 1.2, 0.22, 0.8, M.stoneDark, 0.1, 1.05, 0, 0, false)
  const coals = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.62), new THREE.MeshStandardMaterial({ color: 0x401108, emissive: 0xff4d0a, emissiveIntensity: 2.2, roughness: 0.9 }))
  coals.position.set(0.1, 1.1, 0)
  g.add(coals)
  const glow = new THREE.PointLight(0xff5a1f, 16, 8, 2)
  glow.position.set(0.1, 1.5, 0)
  g.add(glow)
  addBox(g, 1.2, 3.2, 1.0, M.stoneDark, 0, 2.6, -0.45)
  g.userData.glow = glow
  g.userData.coals = coals
  return g
}

export function makeChest(locked = false) {
  const g = new THREE.Group()
  addBox(g, 1.0, 0.55, 0.58, M.wood, 0, 0.28, 0)
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 1.0, 12, 1, false, 0, Math.PI), M.woodDark)
  lid.rotation.z = Math.PI / 2
  lid.position.set(0, 0.55, 0)
  lid.castShadow = true
  g.add(lid)
  for (const x of [-0.38, 0.38]) addBox(g, 0.07, 0.6, 0.62, M.ironDark, x, 0.3, 0, 0, false)
  addBox(g, 0.14, 0.18, 0.06, M.gold, 0, 0.38, 0.31, 0, false)
  if (locked) {
    addBox(g, 0.12, 0.22, 0.08, M.ironDark, 0, 0.38, 0.35, 0, false)
  }
  g.userData.lid = lid
  return g
}

export function makeBedroll() {
  const g = new THREE.Group()
  addBox(g, 0.9, 0.12, 1.9, M.cloth, 0, 0.06, 0, 0, false)
  addBox(g, 0.55, 0.14, 0.35, M.clothRed, 0, 0.16, -0.72, 0, false)
  addBox(g, 0.85, 0.06, 0.5, M.clothBlue, 0, 0.1, 0.35, 0, false)
  return g
}

export function makeCampfire() {
  const g = new THREE.Group()
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + Math.random() * 0.1, 0), M.stoneDark)
    s.position.set(Math.cos(a) * 0.9, 0.12, Math.sin(a) * 0.9)
    s.rotation.set(Math.random(), Math.random(), Math.random())
    s.castShadow = true
    g.add(s)
  }
  for (let i = 0; i < 4; i++) {
    const log = addCyl(g, 0.09, 0.11, 1.1, 7, M.woodDark, 0, 0.18, 0, false)
    log.rotation.z = Math.PI / 2
    log.rotation.y = (i / 4) * Math.PI
  }
  const flames = []
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Sprite(M.flame.clone())
    f.position.set(rand(-0.25, 0.25), 0.5 + i * 0.16, rand(-0.2, 0.2))
    f.scale.set(0.6 + i * 0.12, 1.0 + i * 0.15, 1)
    g.add(f)
    flames.push(f)
  }
  const light = new THREE.PointLight(0xff7a2a, 24, 16, 2)
  light.position.y = 1.2
  g.add(light)
  g.userData.flames = flames
  g.userData.light = light
  return g
}

export function makeTent(big = false) {
  const g = new THREE.Group()
  const w = big ? 4.2 : 2.6
  const d = big ? 3.6 : 2.4
  const h = big ? 2.6 : 1.9
  const mat = big ? M.clothRed : M.cloth
  const geo = new THREE.BufferGeometry()
  const hw = w / 2
  const hd = d / 2
  const verts = [
    -hw, 0, -hd, hw, 0, -hd, 0, h, -hd,
    -hw, 0, hd, hw, 0, hd, 0, h, hd
  ]
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3))
  geo.setIndex([0, 1, 2, 3, 5, 4, 0, 2, 5, 0, 5, 3, 1, 4, 5, 1, 5, 2])
  geo.computeVertexNormals()
  const tent = new THREE.Mesh(geo, mat)
  tent.castShadow = true
  tent.receiveShadow = true
  g.add(tent)
  addBox(g, 0.08, h + 0.2, 0.08, M.woodDark, 0, h / 2, -hd, 0, false)
  addBox(g, 0.08, h + 0.2, 0.08, M.woodDark, 0, h / 2, hd, 0, false)
  addBox(g, w + 0.4, 0.06, 0.06, M.woodDark, 0, h, 0, 0, false)
  // opening flap
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.8, h * 0.75), M.clothGreen)
  flap.position.set(0, h * 0.38, hd + 0.01)
  g.add(flap)
  return g
}

export function makeCage() {
  const g = new THREE.Group()
  const w = 2.0
  const d = 2.0
  const h = 2.2
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) addBox(g, 0.14, h, 0.14, M.woodDark, x, h / 2, z)
  for (let i = 0; i < 5; i++) {
    addBox(g, 0.08, h, 0.08, M.woodDark, -w / 2 + (w / 4) * i, h / 2, d / 2, 0, false)
    addBox(g, 0.08, h, 0.08, M.woodDark, -w / 2 + (w / 4) * i, h / 2, -d / 2, 0, false)
  }
  addBox(g, w + 0.2, 0.12, d + 0.2, M.woodDark, 0, h, 0)
  addBox(g, w + 0.2, 0.12, d + 0.2, M.woodDark, 0, 0.08, 0)
  addBox(g, 0.1, 0.1, 0.4, M.ironDark, w / 2, 1.0, 0, 0, false)
  return g
}

export function makeNoticeBoard() {
  const g = new THREE.Group()
  for (const x of [-1.0, 1.0]) addBox(g, 0.13, 2.5, 0.13, M.woodDark, x, 1.25, 0)
  addBox(g, 2.2, 1.3, 0.1, M.wood, 0, 1.75, 0)
  addBox(g, 2.4, 0.1, 0.4, M.woodDark, 0, 2.45, 0)
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.55), M.cloth)
    p.position.set(-0.7 + i * 0.46, 1.8 + (i % 2) * 0.05, 0.06)
    p.rotation.z = (i - 1.5) * 0.03
    g.add(p)
  }
  return g
}

export function makeScarecrow() {
  const g = new THREE.Group()
  addBox(g, 0.1, 2.1, 0.1, M.woodDark, 0, 1.05, 0)
  addBox(g, 1.6, 0.1, 0.1, M.woodDark, 0, 1.6, 0)
  addBox(g, 0.55, 0.75, 0.28, M.clothOchre, 0, 1.45, 0, 0, false)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 7), M.cloth)
  head.position.y = 1.98
  head.castShadow = true
  g.add(head)
  const hat = addCyl(g, 0.42, 0.42, 0.05, 10, M.thatchDark, 0, 2.12, 0, false)
  hat.castShadow = true
  addCyl(g, 0.16, 0.2, 0.28, 10, M.thatchDark, 0, 2.28, 0, false)
  return g
}

export function makeRowboat() {
  const g = new THREE.Group()
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.4, 3.2, 10, 1, true, 0, Math.PI), M.woodDark)
  hull.rotation.z = Math.PI / 2
  hull.rotation.x = Math.PI
  hull.position.y = 0.28
  hull.castShadow = true
  g.add(hull)
  for (const x of [-0.6, 0.6]) addBox(g, 0.12, 0.1, 1.4, M.wood, x, 0.5, 0, 0, false)
  const oar = addBox(g, 1.8, 0.05, 0.15, M.wood, 0, 0.62, 0.5, 0, false)
  oar.rotation.y = 0.3
  return g
}

export function makeSwordProp(mat = M.metal) {
  const g = new THREE.Group()
  addBox(g, 0.045, 0.85, 0.012, mat, 0, 0.45, 0, 0, false)
  addBox(g, 0.24, 0.035, 0.035, M.ironDark, 0, 0.05, 0, 0, false)
  addBox(g, 0.045, 0.2, 0.045, M.leatherDark, 0, -0.08, 0, 0, false)
  return g
}

export function makeHerb(color = 0x6f8a4a) {
  const g = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.34), mat)
    leaf.position.set(Math.cos(i * 1.7) * 0.12, 0.18 + (i % 3) * 0.06, Math.sin(i * 1.7) * 0.12)
    leaf.rotation.set(0.6 + Math.random() * 0.4, i * 1.7, 0.2)
    g.add(leaf)
  }
  for (let i = 0; i < 3; i++) {
    const stem = addCyl(g, 0.008, 0.012, 0.4, 4, M.clothGreen, Math.cos(i * 2.1) * 0.06, 0.2, Math.sin(i * 2.1) * 0.06, false)
    stem.castShadow = false
  }
  return g
}

export function makeFirewood() {
  const g = new THREE.Group()
  for (let i = 0; i < 7; i++) {
    const log = addCyl(g, 0.07, 0.08, 0.8, 6, M.bark, (i % 3) * 0.15, 0.08 + Math.floor(i / 3) * 0.14, 0, false)
    log.rotation.z = Math.PI / 2
    log.rotation.y = rand(-0.1, 0.1)
  }
  return g
}

export function placeOnTerrain(obj, x, z, yOffset = 0) {
  obj.position.set(x, terrainHeight(x, z) + yOffset, z)
  return obj
}
