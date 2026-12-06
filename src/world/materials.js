import * as THREE from 'three'
import { TEX } from '../textures.js'

export const M = {}

function cloneMap(t, rx, ry) {
  const m = t.clone()
  m.needsUpdate = true
  m.wrapS = m.wrapT = THREE.RepeatWrapping
  m.repeat.set(rx, ry)
  return m
}

function std(opts) {
  return new THREE.MeshStandardMaterial(opts)
}

export function initMaterials() {
  M.grass = std({
    map: cloneMap(TEX.grass, 30, 30),
    normalMap: cloneMap(TEX.grassN, 30, 30),
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.97,
    metalness: 0,
    vertexColors: true
  })
  M.dirt = std({
    map: cloneMap(TEX.dirt, 7, 7),
    normalMap: cloneMap(TEX.dirtN, 7, 7),
    normalScale: new THREE.Vector2(0.4, 0.4),
    roughness: 0.98,
    color: 0xffffff
  })
  M.road = std({
    map: cloneMap(TEX.dirt, 3, 18),
    normalMap: cloneMap(TEX.dirtN, 3, 18),
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughness: 1,
    color: 0xb5a98f
  })
  M.plaster = std({
    map: TEX.plaster,
    normalMap: TEX.plasterN,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.94,
    color: 0xf2e8d2
  })
  M.plasterWarm = std({
    map: TEX.plaster,
    normalMap: TEX.plasterN,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.94,
    color: 0xd9c7a6
  })
  M.plasterGrey = std({
    map: TEX.plaster,
    normalMap: TEX.plasterN,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.95,
    color: 0xbcb3a2
  })
  M.wood = std({
    map: TEX.wood,
    normalMap: TEX.woodN,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.86,
    metalness: 0.02,
    color: 0xd8c2a2
  })
  M.woodDark = std({
    map: TEX.wood,
    normalMap: TEX.woodN,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.9,
    color: 0x6b5138
  })
  M.woodBeam = std({
    map: TEX.wood,
    normalMap: TEX.woodN,
    normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.92,
    color: 0x4b3624
  })
  M.stone = std({
    map: cloneMap(TEX.stone, 2.4, 2.4),
    normalMap: cloneMap(TEX.stoneN, 2.4, 2.4),
    normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.96,
    color: 0xcfc9ba
  })
  M.stoneDark = std({
    map: cloneMap(TEX.stone, 2.4, 2.4),
    normalMap: cloneMap(TEX.stoneN, 2.4, 2.4),
    roughness: 0.97,
    color: 0x8e887c
  })
  M.stoneFloor = std({
    map: cloneMap(TEX.stoneFloor, 7, 7),
    normalMap: cloneMap(TEX.stoneN, 7, 7),
    normalScale: new THREE.Vector2(0.6, 0.6),
    roughness: 0.95,
    color: 0xb9b2a3
  })
  M.thatch = std({
    map: cloneMap(TEX.thatch, 3, 2),
    roughness: 1,
    color: 0xd6c08c
  })
  M.thatchDark = std({
    map: cloneMap(TEX.thatch, 3, 2),
    roughness: 1,
    color: 0x9e8659
  })
  M.shingle = std({
    map: cloneMap(TEX.shingle, 3, 3),
    roughness: 0.9,
    color: 0xb59d86
  })
  M.bark = std({
    map: cloneMap(TEX.bark, 1, 2),
    roughness: 0.98,
    color: 0xb0a08c
  })
  M.metal = std({
    map: TEX.metal,
    roughness: 0.42,
    metalness: 0.82,
    color: 0xc3c8cd
  })
  M.ironDark = std({
    map: TEX.metal,
    roughness: 0.55,
    metalness: 0.75,
    color: 0x62666b
  })
  M.chain = std({
    map: cloneMap(TEX.chain, 3, 3),
    roughness: 0.48,
    metalness: 0.85,
    color: 0x9da3a8
  })
  M.leather = std({
    map: TEX.leather,
    roughness: 0.82,
    metalness: 0.02,
    color: 0xa88a68
  })
  M.leatherDark = std({
    map: TEX.leather,
    roughness: 0.84,
    color: 0x5d4530
  })
  M.cloth = std({
    map: TEX.cloth,
    roughness: 0.96,
    color: 0xc4b393
  })
  M.clothRed = std({ map: TEX.cloth, roughness: 0.95, color: 0x7d2c26 })
  M.clothBlue = std({ map: TEX.cloth, roughness: 0.95, color: 0x354b68 })
  M.clothGreen = std({ map: TEX.cloth, roughness: 0.95, color: 0x4d5c37 })
  M.clothOchre = std({ map: TEX.cloth, roughness: 0.95, color: 0x9a7b3c })
  M.banner = std({ map: TEX.banner, roughness: 0.92, side: THREE.DoubleSide })
  M.bannerBlue = std({ map: TEX.banner, roughness: 0.92, side: THREE.DoubleSide, color: 0x7f9bc0 })
  M.glass = std({
    color: 0x181c1d,
    roughness: 0.22,
    metalness: 0.15,
    transparent: true,
    opacity: 0.82
  })
  M.windowLit = std({
    color: 0x241d12,
    emissive: 0xff9d3d,
    emissiveIntensity: 0.15,
    roughness: 0.35,
    metalness: 0.05
  })
  M.water = std({
    map: cloneMap(TEX.water, 4, 4),
    color: 0x5f7d72,
    roughness: 0.12,
    metalness: 0.32,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide
  })
  M.gold = std({ color: 0xc9a45c, roughness: 0.3, metalness: 0.9 })
  M.skin = std({ color: 0xb98a68, roughness: 0.72 })
  M.skinPale = std({ color: 0xc79c7c, roughness: 0.72 })
  M.hair = std({ color: 0x2e2118, roughness: 0.88 })
  M.hairGrey = std({ color: 0x8d877d, roughness: 0.9 })
  M.hairBlond = std({ color: 0x8b6d42, roughness: 0.86 })
  M.eyes = std({ color: 0x15110d, roughness: 0.3 })
  M.flame = new THREE.SpriteMaterial({
    map: TEX.flame,
    color: 0xffc06a,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
  M.smoke = new THREE.SpriteMaterial({
    map: TEX.smoke,
    color: 0x8a8780,
    transparent: true,
    opacity: 0.3,
    depthWrite: false
  })
  M.cloud = new THREE.SpriteMaterial({
    map: TEX.cloud,
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    fog: false
  })
  M.grassBlade = std({
    map: TEX.grassBlade,
    transparent: true,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    roughness: 1,
    color: 0x9aa46c
  })
  M.wheat = std({
    map: TEX.grassBlade,
    transparent: true,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    roughness: 1,
    color: 0xd9b35f
  })
  M.blood = new THREE.MeshBasicMaterial({
    map: TEX.blood,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
    polygonOffset: true,
    polygonOffsetFactor: -2
  })
  M.flowerWhite = std({ color: 0xe4dfcf, roughness: 0.8 })
  M.flowerYellow = std({ color: 0xd9b94a, roughness: 0.8 })
  M.flowerPurple = std({ color: 0x8b6a9a, roughness: 0.8 })
}

export function box(w, h, d, mat, x = 0, y = 0, z = 0, rot = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  m.position.set(x, y, z)
  m.rotation.y = rot
  m.castShadow = cast
  m.receiveShadow = true
  return m
}

export function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat)
  m.position.set(x, y, z)
  m.castShadow = cast
  m.receiveShadow = true
  return m
}

export function addBox(parent, w, h, d, mat, x, y, z, rot = 0, cast = true) {
  const m = box(w, h, d, mat, x, y, z, rot, cast)
  parent.add(m)
  return m
}

export function addCyl(parent, rt, rb, h, seg, mat, x, y, z, cast = true) {
  const m = cyl(rt, rb, h, seg, mat, x, y, z, cast)
  parent.add(m)
  return m
}

export function textBoard(text, { w = 512, h = 128, bg = '#2a1d12', fg = '#d9b978', font = 'bold 56px Georgia' } = {}) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = fg
  ctx.lineWidth = 5
  ctx.strokeRect(8, 8, w - 16, h - 16)
  ctx.fillStyle = fg
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, w / 2, h / 2 + 2)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })
}
