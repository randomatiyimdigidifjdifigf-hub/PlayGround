import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { M } from './world/materials.js'
import { terrainHeight } from './world/terrain.js'
import { clamp, dampAngle, angleDelta, rand, pick } from './util.js'
import { HORSE_DEF } from './data.js'

function rbox(w, h, d, r, mat) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.24, h * 0.24, d * 0.24)), mat)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function sphere(r, mat, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), mat)
  m.scale.set(sx, sy, sz)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function mat(color, map = null, rough = 0.9, metal = 0) {
  return new THREE.MeshStandardMaterial({ color, map, roughness: rough, metalness: metal })
}

function skinMat(tone = 0) {
  const m = M.skin.clone()
  m.color.setHSL(0.055 + tone * 0.01, 0.32 - tone * 0.03, 0.42 + tone * 0.08)
  return m
}

function addSword(parent, scale = 1) {
  const g = new THREE.Group()
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045 * scale, 0.82 * scale, 0.012 * scale), M.metal)
  blade.position.y = -0.52 * scale
  blade.castShadow = true
  g.add(blade)
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.028 * scale, 0.12 * scale, 4), M.metal)
  tip.rotation.x = Math.PI
  tip.position.y = -0.98 * scale
  g.add(tip)
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.24 * scale, 0.035 * scale, 0.035 * scale), M.ironDark)
  guard.position.y = -0.09 * scale
  guard.castShadow = true
  g.add(guard)
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022 * scale, 0.025 * scale, 0.22 * scale, 6), M.leatherDark)
  grip.position.y = 0.035 * scale
  g.add(grip)
  const pommel = sphere(0.045 * scale, M.gold)
  pommel.position.y = 0.16 * scale
  g.add(pommel)
  parent.add(g)
  return g
}

function addAxe(parent, scale = 1) {
  const g = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028 * scale, 0.032 * scale, 0.95 * scale, 6), M.woodDark)
  shaft.position.y = -0.36 * scale
  shaft.castShadow = true
  g.add(shaft)
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32 * scale, 0.2 * scale, 0.035 * scale), M.ironDark)
  head.position.set(0.12 * scale, -0.78 * scale, 0)
  head.rotation.z = 0.18
  head.castShadow = true
  g.add(head)
  const spike = new THREE.Mesh(new THREE.ConeGeometry(0.04 * scale, 0.24 * scale, 5), M.metal)
  spike.rotation.z = -Math.PI / 2
  spike.position.set(0.32 * scale, -0.76 * scale, 0)
  g.add(spike)
  parent.add(g)
  return g
}

function addSpear(parent, scale = 1) {
  const g = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * scale, 0.03 * scale, 2.2 * scale, 6), M.wood)
  shaft.position.y = -0.75 * scale
  shaft.castShadow = true
  g.add(shaft)
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055 * scale, 0.28 * scale, 4), M.metal)
  tip.position.y = -1.96 * scale
  g.add(tip)
  parent.add(g)
  return g
}

function addBow(parent, scale = 1) {
  const g = new THREE.Group()
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.55, 0),
    new THREE.Vector3(0.22, 0.2, 0),
    new THREE.Vector3(0.3, -0.1, 0),
    new THREE.Vector3(0.18, -0.5, 0),
    new THREE.Vector3(0, -0.7, 0)
  ])
  const bow = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.022 * scale, 5, false), M.woodDark)
  bow.castShadow = true
  g.add(bow)
  const string = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.55, 0), new THREE.Vector3(0, -0.7, 0)]), new THREE.LineBasicMaterial({ color: 0xd8d0b8 }))
  g.add(string)
  parent.add(g)
  return g
}

function addShield(parent, tabard = 0x2f4a6b) {
  const g = new THREE.Group()
  const shape = new THREE.Shape()
  shape.moveTo(-0.24, 0.34)
  shape.lineTo(0.24, 0.34)
  shape.lineTo(0.22, -0.1)
  shape.quadraticCurveTo(0.1, -0.32, 0, -0.42)
  shape.quadraticCurveTo(-0.1, -0.32, -0.22, -0.1)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 })
  const shield = new THREE.Mesh(geo, mat(tabard, null, 0.85))
  shield.castShadow = true
  g.add(shield)
  const boss = sphere(0.07, M.metal, 1, 1, 0.5)
  boss.position.z = 0.08
  g.add(boss)
  const rim = new THREE.Mesh(geo.clone(), M.ironDark)
  rim.scale.set(1.03, 1.03, 0.6)
  rim.position.z = -0.03
  g.add(rim)
  parent.add(g)
  return g
}

function addLute(parent) {
  const g = new THREE.Group()
  const body = sphere(0.18, M.wood, 1, 1.35, 0.45)
  body.position.set(0, -0.35, 0.02)
  g.add(body)
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.03), M.woodDark)
  neck.position.y = 0.15
  g.add(neck)
  g.rotation.z = 0.4
  g.position.set(-0.18, -0.1, 0.08)
  parent.add(g)
  return g
}

function makeNameSprite(name, title, hostile = false) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, 512, 128)
  ctx.textAlign = 'center'
  ctx.font = '600 42px Georgia, serif'
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.fillText(name, 258, 55)
  ctx.fillStyle = hostile ? '#e8b0a0' : '#eadfc4'
  ctx.fillText(name, 256, 52)
  ctx.font = 'italic 24px Georgia, serif'
  ctx.fillStyle = 'rgba(220,200,160,0.75)'
  ctx.fillText(title, 256, 88)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: true }))
  sp.scale.set(2.2, 0.55, 1)
  return sp
}

function makeHealthBar() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 32
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }))
  sp.scale.set(1.4, 0.17, 1)
  sp.visible = false
  const draw = (frac) => {
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, 256, 32)
    ctx.fillStyle = 'rgba(10,8,6,0.8)'
    ctx.fillRect(0, 0, 256, 32)
    ctx.fillStyle = '#3a1b18'
    ctx.fillRect(4, 4, 248, 24)
    ctx.fillStyle = frac > 0.5 ? '#8a2a22' : frac > 0.25 ? '#9d3a20' : '#b8482a'
    ctx.fillRect(4, 4, 248 * clamp(frac, 0, 1), 24)
    ctx.strokeStyle = 'rgba(220,200,160,0.7)'
    ctx.lineWidth = 2
    ctx.strokeRect(2, 2, 252, 28)
    tex.needsUpdate = true
  }
  draw(1)
  return { sprite: sp, draw }
}

export function buildHumanoid(style = {}) {
  const root = new THREE.Group()
  const rig = {}
  const female = style.gender === 'f'
  const build = style.build || 1
  const skin = skinMat(style.tone || 0)
  const hairColor = style.hair === 'grey' ? 0x9a9388 : style.hair === 'blond' ? 0x9b7a47 : style.hair === 'brown' ? 0x4a3324 : 0x241a12
  const hairMat = mat(hairColor, null, 0.9)
  const tunicColor = style.tunic ?? (style.dress ?? 0x6d5a3f)
  const tunicMat = mat(tunicColor, M.cloth.map, 0.92)
  const pantsMat = mat(style.pants ?? 0x4a4033, M.cloth.map, 0.95)
  const bootMat = M.leatherDark
  const beltMat = M.leatherDark

  const hips = new THREE.Group()
  hips.position.y = 0.92
  root.add(hips)

  // torso
  const torso = new THREE.Group()
  torso.position.y = 0.38
  hips.add(torso)
  const chest = rbox(0.42 * build, 0.62, 0.27 * build, 0.09, tunicMat)
  chest.position.y = 0.27
  torso.add(chest)
  if (style.belly) {
    const belly = sphere(0.24, tunicMat, 1.0, 0.9, 0.75)
    belly.position.set(0, 0.12, 0.06)
    torso.add(belly)
  }
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * build, 0.31 * build, 0.5, 9, 1, true), tunicMat)
  skirt.position.y = -0.18
  skirt.castShadow = true
  torso.add(skirt)
  // belt
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.225 * build, 0.235 * build, 0.09, 10), beltMat)
  belt.position.y = 0.02
  belt.castShadow = true
  torso.add(belt)
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.02), M.gold)
  buckle.position.set(0, 0.02, 0.235)
  torso.add(buckle)
  // pouch
  const pouch = rbox(0.15, 0.16, 0.08, 0.03, M.leather)
  pouch.position.set(0.2, -0.12, 0.1)
  torso.add(pouch)

  // shoulders
  for (const s of [-1, 1]) {
    const sh = sphere(0.105 * build, tunicMat, 1.1, 0.9, 1)
    sh.position.set(s * 0.235 * build, 0.53, 0)
    torso.add(sh)
  }

  // neck / head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.11, 8), skin)
  neck.position.y = 0.62
  torso.add(neck)
  const head = new THREE.Group()
  head.position.y = 0.79
  torso.add(head)
  rig.head = head
  const skull = sphere(0.135, skin, 0.9, 1.05, 0.92)
  skull.position.y = 0.02
  head.add(skull)
  const jaw = rbox(0.15, 0.1, 0.14, 0.04, skin)
  jaw.position.set(0, -0.09, 0.02)
  head.add(jaw)
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 5), skin)
  nose.rotation.x = Math.PI / 2
  nose.position.set(0, -0.01, 0.135)
  head.add(nose)
  for (const s of [-1, 1]) {
    const eye = sphere(0.016, M.eyes, 1, 1, 0.6)
    eye.position.set(s * 0.048, 0.025, 0.122)
    head.add(eye)
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.02), hairMat)
    brow.position.set(s * 0.05, 0.058, 0.128)
    brow.rotation.z = s * 0.08
    head.add(brow)
    const ear = sphere(0.03, skin, 0.6, 1, 0.8)
    ear.position.set(s * 0.125, 0, 0.0)
    head.add(ear)
  }
  // hair
  if (style.hair !== 'bald') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.142, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat)
    cap.position.y = 0.035
    cap.castShadow = true
    head.add(cap)
    if (female) {
      const back = rbox(0.24, 0.3, 0.1, 0.04, hairMat)
      back.position.set(0, -0.08, -0.09)
      head.add(back)
      for (const s of [-1, 1]) {
        const side = rbox(0.05, 0.26, 0.1, 0.02, hairMat)
        side.position.set(s * 0.12, -0.08, -0.02)
        head.add(side)
      }
    }
  }
  // beard
  if (style.beard === 'full' || style.beard === 'scruffy' || style.beard === 'goatee') {
    const b = new THREE.Mesh(new THREE.ConeGeometry(style.beard === 'goatee' ? 0.05 : 0.1, style.beard === 'full' ? 0.2 : 0.13, 7), hairMat)
    b.rotation.x = Math.PI
    b.position.set(0, style.beard === 'goatee' ? -0.15 : -0.14, 0.075)
    b.castShadow = true
    head.add(b)
    if (style.beard !== 'goatee') {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 0.03), hairMat)
      m.position.set(0, -0.06, 0.135)
      head.add(m)
    }
  } else if (style.beard === 'mustache') {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 0.03), hairMat)
    m.position.set(0, -0.06, 0.135)
    head.add(m)
  }

  // headwear
  if (style.hat === 'straw') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.33, 0.025, 14), M.thatch)
    brim.position.y = 0.14
    brim.castShadow = true
    head.add(brim)
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.16, 10), M.thatch)
    crown.position.y = 0.22
    crown.castShadow = true
    head.add(crown)
  } else if (style.hat === 'fur') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.16, 12), mat(0x3b2f24, M.leather.map, 1))
    brim.position.y = 0.14
    brim.castShadow = true
    head.add(brim)
  } else if (style.hat === 'noble') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 12), mat(0x2a2220, M.leather.map, 0.85))
    brim.position.y = 0.13
    head.add(brim)
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.13, 10), mat(0x2a2220, M.leather.map, 0.85))
    crown.position.y = 0.2
    head.add(crown)
    const feather = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.3), mat(0xc9a45c, null, 0.8))
    feather.position.set(0.13, 0.22, 0)
    feather.rotation.z = -0.5
    head.add(feather)
  } else if (style.helmet === 'kettle') {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), M.ironDark)
    dome.position.y = 0.06
    dome.castShadow = true
    head.add(dome)
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.03, 12), M.ironDark)
    brim.position.y = 0.05
    head.add(brim)
    const noseGuard = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.03), M.ironDark)
    noseGuard.position.set(0, -0.03, 0.145)
    head.add(noseGuard)
  } else if (style.hood) {
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.72), mat(style.hood, M.cloth.map, 0.95))
    hood.position.y = 0.03
    hood.castShadow = true
    head.add(hood)
  }
  if (style.scarf) {
    const scarf = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.1, 10, 1, true), mat(style.scarf, M.cloth.map, 0.95))
    scarf.position.y = -0.07
    head.add(scarf)
  }
  if (style.cross) {
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.13, 0.02), M.gold)
    c1.position.set(0, 0.27, 0.14)
    torso.add(c1)
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.02), M.gold)
    c2.position.set(0, 0.3, 0.14)
    torso.add(c2)
  }

  // arms
  const armMat = style.robe ? mat(style.robe, M.cloth.map, 0.95) : tunicMat
  for (const s of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(s * 0.27 * build, 0.52, 0)
    torso.add(arm)
    const upper = rbox(0.115, 0.34, 0.125, 0.04, armMat)
    upper.position.y = -0.17
    arm.add(upper)
    const fore = new THREE.Group()
    fore.position.y = -0.34
    arm.add(fore)
    const lower = rbox(0.1, 0.32, 0.11, 0.035, skin)
    lower.position.y = -0.16
    fore.add(lower)
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.08, 8), armMat)
    cuff.position.y = -0.02
    fore.add(cuff)
    const hand = rbox(0.085, 0.11, 0.09, 0.03, skin)
    hand.position.y = -0.37
    fore.add(hand)
    if (s === -1) {
      rig.leftArm = arm
      rig.leftFore = fore
      rig.leftHand = hand
    } else {
      rig.rightArm = arm
      rig.rightFore = fore
      rig.rightHand = hand
    }
  }

  // legs
  for (const s of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(s * 0.115 * build, 0.92, 0)
    root.add(leg)
    const upper = rbox(0.15, 0.4, 0.16, 0.045, pantsMat)
    upper.position.y = -0.2
    leg.add(upper)
    const lower = new THREE.Group()
    lower.position.y = -0.42
    leg.add(lower)
    const shin = rbox(0.13, 0.38, 0.14, 0.04, pantsMat)
    shin.position.y = -0.19
    lower.add(shin)
    const boot = rbox(0.15, 0.2, 0.25, 0.04, bootMat)
    boot.position.set(0, -0.4, 0.04)
    lower.add(boot)
    if (s === -1) rig.leftLeg = leg
    else rig.rightLeg = leg
  }

  // apron
  if (style.apron) {
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.55), mat(style.apron, M.cloth.map, 0.95))
    apron.position.set(0, 0.88, 0.155)
    root.add(apron)
  }
  // cloak
  if (style.cloak) {
    const cloak = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.05, 1, 3), mat(style.cloak, M.cloth.map, 0.96))
    cloak.position.set(0, 1.1, -0.18)
    cloak.rotation.x = -0.12
    cloak.castShadow = true
    root.add(cloak)
  }
  // fur mantle
  if (style.fur) {
    const fur = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.22, 10, 1, true), mat(0x3c3025, M.leather.map, 1))
    fur.position.y = 1.45
    fur.castShadow = true
    root.add(fur)
  }

  // armor
  if (style.armor === 'guard' || style.armor === 'rusty' || style.armor === 'bandit') {
    const chainMat = style.armor === 'bandit' ? mat(0x3a3026, M.leather.map, 0.9) : M.chain
    const chestArmor = rbox(0.44 * build, 0.55, 0.29 * build, 0.08, chainMat)
    chestArmor.position.y = 1.29
    root.add(chestArmor)
    if (style.armor === 'guard') {
      const tab = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.58), mat(style.tabard || 0x2f4a6b, M.cloth.map, 0.9))
      tab.position.set(0, 1.2, 0.155)
      root.add(tab)
      const emblem = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.01), M.gold)
      emblem.position.set(0, 1.25, 0.17)
      root.add(emblem)
      for (const s of [-1, 1]) {
        const p = rbox(0.18, 0.14, 0.24, 0.05, M.ironDark)
        p.position.set(s * 0.27, 1.5, 0)
        root.add(p)
      }
    } else if (style.armor === 'rusty') {
      for (const s of [-1, 1]) {
        const p = rbox(0.17, 0.15, 0.22, 0.05, M.ironDark)
        p.position.set(s * 0.27, 1.5, 0)
        root.add(p)
      }
      const dent = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.01), M.metal)
      dent.position.set(-0.08, 1.34, 0.16)
      dent.rotation.z = 0.3
      root.add(dent)
    } else if (style.armor === 'bandit') {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.02), M.leatherDark)
      strap.position.set(0.08, 1.3, 0.155)
      strap.rotation.z = -0.35
      root.add(strap)
    }
  }
  if (style.soot) {
    const smudge = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), mat(0x1a1612, null, 1))
    smudge.position.set(0.05, 1.66, 0.125)
    smudge.rotation.z = 0.3
    root.add(smudge)
  }
  if (style.dirt) {
    const smudge = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), mat(0x4a3b2b, null, 1))
    smudge.position.set(-0.04, 1.64, 0.125)
    smudge.rotation.z = -0.2
    root.add(smudge)
  }
  if (style.scar) {
    const scar = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.11), mat(0x8a5a4a, null, 1))
    scar.position.set(0.05, 1.78, 0.128)
    scar.rotation.z = 0.4
    root.add(scar)
  }

  // weapons / props
  if (style.sword) addSword(rig.rightHand, 0.92)
  if (style.axe) addAxe(rig.rightHand, 1.05)
  if (style.spear) addSpear(rig.rightHand, 1)
  if (style.bow) addBow(rig.leftHand, 1)
  if (style.shield) {
    const sh = addShield(rig.leftFore, style.tabard || 0x2f4a6b)
    sh.position.set(-0.12, -0.16, 0.03)
    sh.rotation.y = Math.PI / 2
    sh.rotation.z = 0.2
  }
  if (style.lute) {
    const l = addLute(torso)
    rig.lute = l
  }
  if (style.purse) {
    const p = rbox(0.13, 0.16, 0.08, 0.03, M.leather)
    p.position.set(-0.21, 1.0, 0.09)
    root.add(p)
  }

  root.scale.setScalar(0.98 * build)
  rig.torso = torso
  rig.hips = hips
  rig.root = root
  return { root, rig }
}

export class NPC {
  constructor(game, def) {
    this.game = game
    this.def = def
    this.id = def.id
    this.name = def.name
    this.title = def.title
    this.faction = def.faction
    this.isEnemy = !!def.enemy
    this.isGuard = def.faction === 'guard'
    this.health = def.health || 100
    this.maxHealth = this.health
    this.damage = def.damage || 8
    this.speed = def.speed || 0.9
    this.aggroRange = def.aggro || 14
    this.home = def.home || [0, 0]
    this.root = new THREE.Group()
    const built = buildHumanoid(def.style)
    this.model = built.root
    this.rig = built.rig
    this.root.add(this.model)
    this.root.userData.entity = this
    this.pos = new THREE.Vector3(def.home[0], terrainHeight(def.home[0], def.home[1]), def.home[1])
    this.root.position.copy(this.pos)
    this.baseY = this.pos.y
    this.phase = Math.random() * 10
    this.state = 'idle'
    this.hostile = false
    this.aggroed = false
    this.dead = false
    this.deathT = 0
    this.stagger = 0
    this.attackCd = rand(0.5, 1.5)
    this.windup = 0
    this.hitFlash = 0
    this.captive = !!def.captive
    this.freed = false
    this.patrolIndex = 0
    this.waitTimer = 0
    this.talkTimer = 0
    this.lastTarget = new THREE.Vector3().copy(this.pos)
    this.nameSprite = makeNameSprite(def.name, def.title, this.isEnemy)
    this.nameSprite.position.y = 2.3
    this.root.add(this.nameSprite)
    this.healthBar = makeHealthBar()
    this.healthBar.sprite.position.y = 2.25
    this.root.add(this.healthBar.sprite)
    this.loot = null
    this.archerCd = 1
    game.scene.add(this.root)
    game.entities.push(this)
  }

  targetForHour(hour) {
    const d = this.def
    if (this.captive && !this.freed) return this.home
    if (d.patrol && d.patrol.length) {
      const p = d.patrol[this.patrolIndex % d.patrol.length]
      return p
    }
    if (!d.schedule || !d.schedule.length) return this.home
    let entry = d.schedule.find((s) => hour >= s.from && hour < s.to)
    if (!entry) entry = d.schedule[d.schedule.length - 1]
    return d[entry.at] || this.home
  }

  faceTowards(x, z, dt, rate = 6) {
    const target = Math.atan2(x - this.pos.x, z - this.pos.z)
    this.root.rotation.y = dampAngle(this.root.rotation.y, target, rate, dt)
  }

  moveToward(tx, tz, dt, speed = this.speed) {
    const dx = tx - this.pos.x
    const dz = tz - this.pos.z
    const dist = Math.hypot(dx, dz)
    if (dist < 0.55) return false
    const step = Math.min(speed * dt, dist)
    const nx = this.pos.x + (dx / dist) * step
    const nz = this.pos.z + (dz / dist) * step
    const world = this.game.world
    if (!world.collides(nx, nz, 0.32)) {
      this.pos.x = nx
      this.pos.z = nz
    } else if (!world.collides(nx, this.pos.z, 0.32)) {
      this.pos.x = nx
    } else if (!world.collides(this.pos.x, nz, 0.32)) {
      this.pos.z = nz
    } else {
      return false
    }
    this.pos.y = terrainHeight(this.pos.x, this.pos.z)
    this.faceTowards(tx, tz, dt, 8)
    return true
  }

  animateWalk(moving, dt, speed = 1) {
    const r = this.rig
    this.phase += dt * (moving ? 4.8 * speed : 1.3)
    const swing = moving ? Math.sin(this.phase) * 0.5 : Math.sin(this.phase) * 0.02
    if (r.leftLeg) r.leftLeg.rotation.x = swing
    if (r.rightLeg) r.rightLeg.rotation.x = -swing
    if (r.leftArm) r.leftArm.rotation.x = -swing * 0.75 + (r.leftArm.userData.baseX || 0)
    if (r.rightArm) r.rightArm.rotation.x = swing * 0.75 + (r.rightArm.userData.baseX || 0)
    if (r.head) {
      r.head.rotation.z = moving ? Math.sin(this.phase * 2) * 0.02 : Math.sin(this.phase * 0.7) * 0.01
    }
    const bob = moving ? Math.abs(Math.sin(this.phase * 2)) * 0.025 : Math.sin(this.phase * 0.7) * 0.006
    this.root.position.y = this.baseY + bob
  }

  lookAtPlayer(playerPos, dt) {
    const dx = playerPos.x - this.pos.x
    const dz = playerPos.z - this.pos.z
    const dist = Math.hypot(dx, dz)
    if (dist < 4.5 && !this.isEnemy) {
      this.faceTowards(playerPos.x, playerPos.z, dt, 3)
    }
  }

  update(dt, elapsed, hour, playerPos) {
    if (this.dead) {
      this.deathT += dt
      const t = Math.min(1, this.deathT / 0.7)
      this.model.rotation.z = t * Math.PI * 0.48
      this.root.position.y = this.baseY - t * 0.55
      this.nameSprite.visible = false
      this.healthBar.sprite.visible = false
      return
    }
    this.hitFlash = Math.max(0, this.hitFlash - dt)
    this.stagger = Math.max(0, this.stagger - dt)
    const dist = this.pos.distanceTo(playerPos)

    this.nameSprite.visible = dist < 22 && !this.isEnemy && !this.captive
    if (this.isEnemy) {
      this.nameSprite.visible = false
      const showBar = this.hostile || this.aggroed || this.health < this.maxHealth
      this.healthBar.sprite.visible = showBar && dist < 26
    }

    if (this.isEnemy) {
      this.updateEnemy(dt, elapsed, playerPos, dist)
      return
    }

    // guards become hostile when the player is wanted and close
    if (this.isGuard && this.game.crime.wanted > 0 && this.game.crime.bounty > 0) {
      if (dist < 12) {
        this.hostile = true
        this.aggroed = true
      }
    }
    if (this.hostile) {
      this.updateEnemy(dt, elapsed, playerPos, dist)
      return
    }

    if (this.captive && !this.freed) {
      this.animateWalk(false, dt)
      this.lookAtPlayer(playerPos, dt)
      return
    }

    this.lookAtPlayer(playerPos, dt)
    let target = this.targetForHour(hour)
    if (this.def.patrol && this.def.patrol.length) {
      target = this.def.patrol[this.patrolIndex % this.def.patrol.length]
      if (Math.hypot(this.pos.x - target[0], this.pos.z - target[1]) < 1.2) {
        this.waitTimer += dt
        if (this.waitTimer > 2.5) {
          this.waitTimer = 0
          this.patrolIndex++
        }
      }
    }
    const dx = target[0] - this.pos.x
    const dz = target[1] - this.pos.z
    const tdist = Math.hypot(dx, dz)
    const moving = tdist > 0.6 && this.stagger <= 0
    if (moving) this.moveToward(target[0], target[1], dt)
    this.animateWalk(moving, dt, this.speed)
  }

  updateEnemy(dt, elapsed, playerPos, dist) {
    this.attackCd = Math.max(0, this.attackCd - dt)
    this.archerCd = Math.max(0, this.archerCd - dt)
    if (this.stagger > 0) {
      this.animateWalk(false, dt)
      return
    }
    if (dist < this.aggroRange) {
      this.aggroed = true
      this.hostile = true
    }
    if (!this.aggroed) {
      this.animateWalk(false, dt)
      return
    }
    if (dist > 36) {
      this.aggroed = false
      this.hostile = false
      this.windup = 0
      return
    }
    this.faceTowards(playerPos.x, playerPos.z, dt, 5)

    if (this.def.archer) {
      if (dist < 5) {
        // back away
        const dx = this.pos.x - playerPos.x
        const dz = this.pos.z - playerPos.z
        const len = Math.hypot(dx, dz) || 1
        const nx = this.pos.x + (dx / len) * dt * 2.2
        const nz = this.pos.z + (dz / len) * dt * 2.2
        if (!this.game.world.collides(nx, nz, 0.3)) {
          this.pos.x = nx
          this.pos.z = nz
          this.pos.y = terrainHeight(nx, nz)
        }
      }
      if (this.archerCd <= 0 && dist < 24) {
        this.archerCd = 2.2
        this.rig.rightArm.rotation.x = -1.5
        this.game.enemyShoot(this, playerPos)
        setTimeout(() => {
          if (!this.dead) this.rig.rightArm.rotation.x = 0
        }, 300)
      }
      this.animateWalk(dist < 5, dt, 0.6)
      return
    }

    if (this.windup > 0) {
      this.windup -= dt
      const t = 1 - this.windup / 0.55
      this.rig.rightArm.rotation.x = -1.2 - t * 1.1
      if (this.windup <= 0) {
        this.rig.rightArm.rotation.x = 0.55
        if (dist < 2.7 && !this.game.player.invulnerable) {
          this.game.player.takeDamage(this.damage, this)
        } else {
          this.game.audio?.whoosh(0.2, 0.5)
        }
        this.attackCd = rand(1.2, 1.9)
        setTimeout(() => {
          if (!this.dead) this.rig.rightArm.rotation.x = 0
        }, 220)
      }
      return
    }

    if (dist > 1.9) {
      this.moveToward(playerPos.x, playerPos.z, dt, this.speed * 1.15)
      this.animateWalk(true, dt, this.speed)
    } else {
      this.animateWalk(false, dt)
      if (this.attackCd <= 0) {
        this.windup = 0.55
        this.game.audio?.enemyTelegraph()
      }
    }
  }

  takeDamage(dmg, source = 'player') {
    if (this.dead) return
    this.health -= dmg
    this.hitFlash = 0.25
    this.stagger = 0.3
    this.aggroed = true
    this.hostile = true
    this.healthBar.draw(this.health / this.maxHealth)
    this.healthBar.sprite.visible = true
    this.game.spawnBlood(this.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), 12)
    this.game.audio?.fleshHit()
    if (this.health <= 0) {
      this.die()
    } else {
      // small knockback
      if (source === 'player') {
        const dx = this.pos.x - this.game.player.position.x
        const dz = this.pos.z - this.game.player.position.z
        const len = Math.hypot(dx, dz) || 1
        const nx = this.pos.x + (dx / len) * 0.35
        const nz = this.pos.z + (dz / len) * 0.35
        if (!this.game.world.collides(nx, nz, 0.32)) {
          this.pos.x = nx
          this.pos.z = nz
        }
      }
    }
  }

  die() {
    this.dead = true
    this.hostile = false
    this.healthBar.sprite.visible = false
    this.game.onEntityDeath(this)
  }

  getInteractData() {
    if (this.dead) return { type: 'corpse', label: 'Cesedi yağmala', id: 'corpse_' + this.id, entity: this }
    if (this.captive && !this.freed) return { type: 'captive', label: 'Elif ile konuş', id: 'elif_captive', entity: this }
    if (this.isEnemy || this.hostile) return null
    return { type: 'npc', label: this.name + ' ile konuş', id: 'npc_' + this.id, entity: this }
  }

  setFreed() {
    this.freed = true
    this.captive = false
    this.def.schedule = [{ from: 0, to: 24, at: 'home' }]
    this.home = [-21, 128]
    this.name = 'Elif'
    this.def.name = 'Elif'
    this.nameSprite.visible = false
    const p = this.nameSprite
    this.root.remove(p)
    this.nameSprite = makeNameSprite('Elif', 'İsmail’in Kızı')
    this.nameSprite.position.y = 2.3
    this.root.add(this.nameSprite)
  }
}

export class Horse {
  constructor(game, def = HORSE_DEF) {
    this.game = game
    this.def = def
    this.id = def.id
    this.name = def.name
    this.root = new THREE.Group()
    this.build()
    this.root.userData.entity = this
    this.pos = new THREE.Vector3(def.home[0], terrainHeight(def.home[0], def.home[1]), def.home[1])
    this.root.position.copy(this.pos)
    this.root.rotation.y = 1.2
    this.home = def.home
    this.phase = Math.random() * 10
    this.mounted = false
    this.wanderTimer = 0
    this.target = new THREE.Vector3().copy(this.pos)
    this.nameSprite = makeNameSprite(def.name, def.title)
    this.nameSprite.position.y = 2.6
    this.root.add(this.nameSprite)
    game.scene.add(this.root)
    game.entities.push(this)
  }

  build() {
    const g = this.root
    const coat = mat(0x5a3b26, M.leather.map, 0.92)
    const coatDark = mat(0x3f291a, M.leather.map, 0.94)
    const body = rbox(0.72, 0.72, 1.75, 0.2, coat)
    body.position.y = 1.32
    g.add(body)
    const chest = sphere(0.42, coat, 1, 1.1, 0.85)
    chest.position.set(0, 1.38, 0.68)
    g.add(chest)
    const rump = sphere(0.4, coat, 1, 1, 0.9)
    rump.position.set(0, 1.32, -0.82)
    g.add(rump)
    const neck = new THREE.Group()
    neck.position.set(0, 1.6, 0.8)
    neck.rotation.x = -0.55
    g.add(neck)
    const neckMesh = rbox(0.3, 0.72, 0.42, 0.12, coat)
    neckMesh.position.y = 0.25
    neck.add(neckMesh)
    const head = new THREE.Group()
    head.position.set(0, 0.62, 0.12)
    neck.add(head)
    const headMesh = rbox(0.24, 0.28, 0.52, 0.1, coat)
    headMesh.position.z = 0.15
    head.add(headMesh)
    const muzzle = rbox(0.18, 0.18, 0.3, 0.08, coatDark)
    muzzle.position.set(0, -0.05, 0.42)
    head.add(muzzle)
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 5), coat)
      ear.position.set(s * 0.09, 0.2, -0.02)
      ear.rotation.z = s * 0.2
      head.add(ear)
      const eye = sphere(0.022, M.eyes, 1, 1, 0.5)
      eye.position.set(s * 0.12, 0.04, 0.12)
      head.add(eye)
    }
    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.16), coatDark)
    mane.position.set(0, 0.35, -0.05)
    neck.add(mane)
    const forelock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.05), coatDark)
    forelock.position.set(0, 0.2, 0.18)
    head.add(forelock)
    // saddle
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.9), M.clothRed)
    blanket.position.set(0, 1.71, 0.1)
    g.add(blanket)
    const saddle = rbox(0.55, 0.16, 0.6, 0.08, M.leather)
    saddle.position.set(0, 1.8, 0.1)
    g.add(saddle)
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.18, 6), M.leatherDark)
    horn.position.set(0, 1.92, 0.32)
    g.add(horn)
    // stirrups
    for (const s of [-1, 1]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.55, 0.04), M.leatherDark)
      strap.position.set(s * 0.4, 1.5, 0.1)
      g.add(strap)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 5, 8), M.ironDark)
      ring.position.set(s * 0.4, 1.2, 0.1)
      ring.rotation.y = Math.PI / 2
      g.add(ring)
    }
    // legs
    this.legs = []
    for (const [x, z] of [[-0.28, 0.62], [0.28, 0.62], [-0.28, -0.7], [0.28, -0.7]]) {
      const leg = new THREE.Group()
      leg.position.set(x, 1.05, z)
      g.add(leg)
      const upper = rbox(0.16, 0.55, 0.18, 0.05, coat)
      upper.position.y = -0.27
      leg.add(upper)
      const lower = new THREE.Group()
      lower.position.y = -0.55
      leg.add(lower)
      const shin = rbox(0.12, 0.48, 0.13, 0.04, coatDark)
      shin.position.y = -0.24
      lower.add(shin)
      const hoof = rbox(0.14, 0.12, 0.18, 0.03, mat(0x1d1814, null, 0.8))
      hoof.position.set(0, -0.48, 0.02)
      lower.add(hoof)
      this.legs.push(leg)
    }
    // tail
    const tail = new THREE.Group()
    tail.position.set(0, 1.5, -0.95)
    tail.rotation.x = 0.5
    g.add(tail)
    const tailMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, 0.8, 6), coatDark)
    tailMesh.position.y = -0.35
    tail.add(tailMesh)
    this.tail = tail
    // reins
    const rein = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.1, 0.7), new THREE.Vector3(0.25, 1.9, 1.2), new THREE.Vector3(0, 1.8, 1.45)
    ]), 8, 0.015, 4, false), M.leatherDark)
    g.add(rein)
  }

  update(dt, elapsed, playerPos) {
    this.phase += dt * 1.2
    this.tail.rotation.z = Math.sin(this.phase * 1.4) * 0.22
    if (this.mounted) return
    this.wanderTimer -= dt
    if (this.wanderTimer <= 0) {
      this.wanderTimer = 5 + Math.random() * 6
      const a = Math.random() * Math.PI * 2
      const r = Math.random() * 4
      this.target.set(this.home[0] + Math.cos(a) * r, 0, this.home[1] + Math.sin(a) * r)
    }
    const dx = this.target.x - this.pos.x
    const dz = this.target.z - this.pos.z
    const dist = Math.hypot(dx, dz)
    if (dist > 1) {
      const step = Math.min(dt * 0.8, dist)
      const nx = this.pos.x + (dx / dist) * step
      const nz = this.pos.z + (dz / dist) * step
      if (!this.game.world.collides(nx, nz, 0.55)) {
        this.pos.x = nx
        this.pos.z = nz
        this.pos.y = terrainHeight(nx, nz)
        this.root.rotation.y = dampAngle(this.root.rotation.y, Math.atan2(dx, dz), 3, dt)
        const swing = Math.sin(this.phase * 4) * 0.25
        this.legs.forEach((l, i) => (l.rotation.x = (i % 2 ? swing : -swing)))
      }
    }
    this.root.position.copy(this.pos)
    this.nameSprite.visible = this.pos.distanceTo(playerPos) < 16
  }

  getInteractData() {
    return { type: 'horse', label: 'Karabatak’a bin', id: 'horse', entity: this }
  }
}

export class Animal {
  constructor(game, kind, x, z, options = {}) {
    this.game = game
    this.kind = kind
    this.id = kind + '_' + Math.random().toString(36).slice(2, 7)
    this.root = new THREE.Group()
    this.health = options.health || (kind === 'deer' ? 34 : 18)
    this.maxHealth = this.health
    this.dead = false
    this.deathT = 0
    this.fleeing = false
    this.speed = kind === 'rabbit' ? 4.2 : kind === 'deer' ? 3.6 : 0.7
    this.phase = Math.random() * 10
    this.pos = new THREE.Vector3(x, terrainHeight(x, z), z)
    this.home = [x, z]
    this.target = new THREE.Vector3().copy(this.pos)
    this.wanderTimer = Math.random() * 4
    this.build(kind)
    this.root.position.copy(this.pos)
    game.scene.add(this.root)
    game.entities.push(this)
    this.name = kind === 'deer' ? 'Geyik' : kind === 'rabbit' ? 'Tavşan' : kind === 'cow' ? 'İnek' : kind === 'sheep' ? 'Koyun' : kind === 'dog' ? 'Çomar' : 'Tavuk'
  }

  build(kind) {
    const g = this.root
    if (kind === 'deer') {
      const coat = mat(0x6b4c30, M.leather.map, 0.95)
      const dark = mat(0x4a3421, M.leather.map, 0.95)
      const body = rbox(0.55, 0.55, 1.2, 0.18, coat)
      body.position.y = 1.05
      g.add(body)
      const chest = sphere(0.3, coat, 1, 1, 0.8)
      chest.position.set(0, 1.1, 0.5)
      g.add(chest)
      const neck = new THREE.Group()
      neck.position.set(0, 1.28, 0.55)
      neck.rotation.x = -0.45
      g.add(neck)
      const nm = rbox(0.22, 0.55, 0.3, 0.08, coat)
      nm.position.y = 0.2
      neck.add(nm)
      const head = new THREE.Group()
      head.position.set(0, 0.5, 0.1)
      neck.add(head)
      const hm = rbox(0.18, 0.2, 0.38, 0.07, coat)
      hm.position.z = 0.12
      head.add(hm)
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 5), coat)
        ear.position.set(s * 0.11, 0.14, -0.02)
        ear.rotation.z = s * 0.5
        head.add(ear)
        const eye = sphere(0.02, M.eyes, 1, 1, 0.5)
        eye.position.set(s * 0.09, 0.03, 0.12)
        head.add(eye)
        const antler = new THREE.Group()
        const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.4, 4), dark)
        a1.position.set(s * 0.06, 0.35, 0)
        a1.rotation.z = s * 0.3
        antler.add(a1)
        for (let i = 0; i < 3; i++) {
          const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.22, 4), dark)
          tine.position.set(s * (0.12 + i * 0.05), 0.42 + i * 0.08, 0)
          tine.rotation.z = s * (0.8 + i * 0.2)
          antler.add(tine)
        }
        head.add(antler)
      }
      this.legs = []
      for (const [x, z] of [[-0.2, 0.4], [0.2, 0.4], [-0.2, -0.42], [0.2, -0.42]]) {
        const leg = new THREE.Group()
        leg.position.set(x, 0.85, z)
        g.add(leg)
        const l = rbox(0.1, 0.8, 0.11, 0.03, dark)
        l.position.y = -0.4
        leg.add(l)
        this.legs.push(leg)
      }
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 5), M.cloth)
      tail.position.set(0, 1.15, -0.65)
      tail.rotation.x = 0.4
      g.add(tail)
      this.loot = [{ id: 'geyik_eti', qty: 2 }, { id: 'kurt_postu', qty: 1 }]
    } else if (kind === 'rabbit') {
      const coat = mat(0x8a7a62, M.leather.map, 0.95)
      const body = sphere(0.18, coat, 1, 0.9, 1.3)
      body.position.y = 0.18
      g.add(body)
      const head = sphere(0.11, coat, 1, 1, 0.9)
      head.position.set(0, 0.3, 0.18)
      g.add(head)
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.24, 5), coat)
        ear.position.set(s * 0.05, 0.46, 0.15)
        ear.rotation.z = s * 0.15
        g.add(ear)
      }
      this.loot = [{ id: 'geyik_eti', qty: 1 }]
    } else if (kind === 'cow') {
      const coat = mat(0x4a3626, M.leather.map, 0.96)
      const white = mat(0xc4b9a4, M.leather.map, 0.96)
      const body = rbox(0.85, 0.9, 1.7, 0.25, coat)
      body.position.y = 1.15
      g.add(body)
      const patch = sphere(0.35, white, 1.2, 0.7, 0.8)
      patch.position.set(0.25, 1.3, 0.2)
      g.add(patch)
      const head = rbox(0.32, 0.4, 0.5, 0.1, coat)
      head.position.set(0, 1.25, 1.05)
      g.add(head)
      const snout = rbox(0.25, 0.2, 0.2, 0.06, white)
      snout.position.set(0, 1.1, 1.3)
      g.add(snout)
      this.legs = []
      for (const [x, z] of [[-0.3, 0.55], [0.3, 0.55], [-0.3, -0.55], [0.3, -0.55]]) {
        const l = rbox(0.17, 0.8, 0.18, 0.04, coat)
        l.position.set(x, 0.4, z)
        g.add(l)
        this.legs.push(l)
      }
      this.loot = null
    } else if (kind === 'sheep') {
      const wool = mat(0xcfc6b2, M.cloth.map, 1)
      const body = sphere(0.42, wool, 1, 0.8, 1.3)
      body.position.y = 0.65
      g.add(body)
      const head = rbox(0.2, 0.24, 0.32, 0.06, mat(0x3a3028, M.leather.map, 0.95))
      head.position.set(0, 0.72, 0.55)
      g.add(head)
      this.legs = []
      for (const [x, z] of [[-0.18, 0.25], [0.18, 0.25], [-0.18, -0.25], [0.18, -0.25]]) {
        const l = rbox(0.08, 0.45, 0.08, 0.02, mat(0x2c251e, null, 0.9))
        l.position.set(x, 0.23, z)
        g.add(l)
        this.legs.push(l)
      }
      this.loot = null
    } else if (kind === 'dog') {
      const coat = mat(0x5a4632, M.leather.map, 0.96)
      const body = rbox(0.3, 0.3, 0.7, 0.1, coat)
      body.position.y = 0.42
      g.add(body)
      const head = rbox(0.22, 0.24, 0.3, 0.06, coat)
      head.position.set(0, 0.55, 0.42)
      g.add(head)
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 4), coat)
      ear.position.set(0.08, 0.72, 0.36)
      g.add(ear)
      this.legs = []
      for (const [x, z] of [[-0.1, 0.25], [0.1, 0.25], [-0.1, -0.25], [0.1, -0.25]]) {
        const l = rbox(0.06, 0.35, 0.06, 0.02, coat)
        l.position.set(x, 0.2, z)
        g.add(l)
        this.legs.push(l)
      }
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.3, 4), coat)
      tail.position.set(0, 0.52, -0.4)
      tail.rotation.x = -0.6
      g.add(tail)
      this.loot = null
    } else {
      const body = sphere(0.16, mat(0xc9bda3, M.cloth.map, 1), 1, 0.9, 1.2)
      body.position.y = 0.22
      g.add(body)
      const head = sphere(0.09, mat(0xcfc6b2, M.cloth.map, 1), 1, 1, 1)
      head.position.set(0, 0.38, 0.12)
      g.add(head)
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 4), M.gold)
      beak.rotation.x = Math.PI / 2
      beak.position.set(0, 0.38, 0.2)
      g.add(beak)
      this.loot = null
    }
  }

  update(dt, elapsed, hour, playerPos) {
    if (this.dead) {
      this.deathT += dt
      const t = Math.min(1, this.deathT / 0.6)
      this.root.rotation.z = t * Math.PI * 0.5
      this.root.position.y = this.pos.y - t * 0.3
      return
    }
    this.phase += dt * 1.5
    const dist = this.pos.distanceTo(playerPos)
    if ((this.kind === 'deer' || this.kind === 'rabbit') && dist < 13) {
      this.fleeing = true
    }
    if (this.fleeing) {
      const dx = this.pos.x - playerPos.x
      const dz = this.pos.z - playerPos.z
      const len = Math.hypot(dx, dz) || 1
      const nx = this.pos.x + (dx / len) * this.speed * dt
      const nz = this.pos.z + (dz / len) * this.speed * dt
      if (!this.game.world.collides(nx, nz, 0.3)) {
        this.pos.x = nx
        this.pos.z = nz
        this.pos.y = terrainHeight(nx, nz)
        this.root.rotation.y = Math.atan2(dx, dz)
        const sw = Math.sin(this.phase * 9) * 0.55
        this.legs?.forEach((l, i) => (l.rotation.x = i % 2 ? sw : -sw))
      }
      if (dist > 28) this.fleeing = false
    } else {
      this.wanderTimer -= dt
      if (this.wanderTimer <= 0) {
        this.wanderTimer = 3 + Math.random() * 6
        const a = Math.random() * Math.PI * 2
        const r = Math.random() * (this.kind === 'deer' ? 8 : 4)
        this.target.set(this.home[0] + Math.cos(a) * r, 0, this.home[1] + Math.sin(a) * r)
      }
      const dx = this.target.x - this.pos.x
      const dz = this.target.z - this.pos.z
      const d = Math.hypot(dx, dz)
      if (d > 0.7) {
        const step = Math.min(dt * this.speed * 0.35, d)
        const nx = this.pos.x + (dx / d) * step
        const nz = this.pos.z + (dz / d) * step
        if (!this.game.world.collides(nx, nz, 0.25)) {
          this.pos.x = nx
          this.pos.z = nz
          this.pos.y = terrainHeight(nx, nz)
          this.root.rotation.y = dampAngle(this.root.rotation.y, Math.atan2(dx, dz), 3, dt)
          const sw = Math.sin(this.phase * 5) * 0.3
          this.legs?.forEach((l, i) => (l.rotation.x = i % 2 ? sw : -sw))
        }
      }
    }
    this.root.position.copy(this.pos)
  }

  takeDamage(dmg) {
    if (this.dead) return
    this.health -= dmg
    this.fleeing = true
    this.game.spawnBlood(this.pos.clone().add(new THREE.Vector3(0, this.kind === 'deer' ? 1.0 : 0.3, 0)), 8)
    this.game.audio?.fleshHit()
    if (this.health <= 0) {
      this.dead = true
      this.game.onEntityDeath(this)
    }
  }

  getInteractData() {
    if (!this.dead || !this.loot) return null
    return { type: 'corpse', label: this.name + ' leşini yağmala', id: 'corpse_' + this.id, entity: this }
  }
}

export function createEntities(game, defs) {
  const npcs = []
  for (const def of defs) {
    if (def.enemy) {
      const npc = new NPC(game, def)
      npc.hostile = true
      npcs.push(npc)
    } else {
      npcs.push(new NPC(game, def))
    }
  }
  const horse = new Horse(game)
  const animals = []
  animals.push(new Animal(game, 'dog', -57, 51))
  animals.push(new Animal(game, 'cow', -12, 122))
  animals.push(new Animal(game, 'cow', -16, 118))
  animals.push(new Animal(game, 'sheep', -30, 114))
  animals.push(new Animal(game, 'sheep', -33, 116))
  animals.push(new Animal(game, 'sheep', -27, 118))
  animals.push(new Animal(game, 'chicken', -22, 132))
  animals.push(new Animal(game, 'chicken', -20, 134))
  animals.push(new Animal(game, 'chicken', -24, 130))
  for (let i = 0; i < 7; i++) {
    animals.push(new Animal(game, 'deer', -110 + rand(-30, 30), -20 + rand(-30, 30)))
  }
  for (let i = 0; i < 8; i++) {
    animals.push(new Animal(game, 'rabbit', -90 + rand(-40, 40), 20 + rand(-30, 30)))
  }
  return { npcs, horse, animals }
}
