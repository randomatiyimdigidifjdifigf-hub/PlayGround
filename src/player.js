import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { terrainHeight } from './world/terrain.js'
import { M } from './world/materials.js'
import { clamp, lerp, damp, rand } from './util.js'
import { ITEMS } from './data.js'

function vmBox(w, h, d, mat, r = 0.02) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)), mat)
  m.castShadow = false
  m.receiveShadow = false
  return m
}

export class Player {
  constructor(game, camera) {
    this.game = game
    this.camera = camera
    camera.rotation.order = 'YXZ'
    this.position = new THREE.Vector3(-56.5, terrainHeight(-56.5, 51), 51)
    this.yaw = 2.55
    this.pitch = -0.04
    this.velocity = new THREE.Vector3()
    this.radius = 0.38
    this.eyeHeight = 1.68
    this.health = 100
    this.maxHealth = 100
    this.stamina = 100
    this.maxStamina = 100
    this.bleed = 0
    this.staminaDelay = 0
    this.crouched = false
    this.mounted = false
    this.blocking = false
    this.blockTimer = 0
    this.invulnerable = 0
    this.dodgeTime = 0
    this.dodgeDir = new THREE.Vector3()
    this.attackTimer = 0
    this.attackType = null
    this.attackDidHit = false
    this.combo = 0
    this.comboTimer = 0
    this.bowMode = false
    this.drawing = false
    this.drawTime = 0
    this.torchOn = false
    this.walkPhase = 0
    this.stepTimer = 0
    this.bob = 0
    this.roll = 0
    this.shake = 0
    this.equipped = { weapon: 'eski_pala', armor: 'yolcu_yelegi', bow: 'yolcu_yayi' }
    this.vmScene = new THREE.Scene()
    this.vmCamera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.01, 10)
    this.vmRoot = new THREE.Group()
    this.vmScene.add(this.vmRoot)
    this.buildViewmodel()
    this.mountedView = this.buildMountedView()
    this.mountedView.visible = false
    this.vmRoot.add(this.mountedView)
    this.aimFov = 68
    this.game.timeScale = 1
    this.updateCamera(0)
  }

  buildViewmodel() {
    const skin = M.skin.clone()
    skin.color.setHex(0xb98663)
    const sleeve = new THREE.MeshStandardMaterial({ map: M.cloth.map, color: 0x8f7a5c, roughness: 0.96 })
    const sleeveDark = new THREE.MeshStandardMaterial({ map: M.cloth.map, color: 0x5b4a38, roughness: 0.96 })
    const leather = M.leather.clone()
    leather.color.setHex(0x6a4a2e)
    const metal = M.metal.clone()
    metal.color.setHex(0xb8bdc2)
    metal.roughness = 0.32
    this.vmMats = { skin, sleeve, sleeveDark, leather, metal }

    // right arm
    const right = new THREE.Group()
    right.position.set(0.34, -0.36, -0.22)
    this.vmRoot.add(right)
    const rUpper = vmBox(0.13, 0.13, 0.34, sleeve, 0.04)
    rUpper.position.set(-0.02, 0.03, -0.17)
    rUpper.rotation.x = 0.1
    right.add(rUpper)
    const rBracer = vmBox(0.12, 0.12, 0.2, leather, 0.03)
    rBracer.position.set(-0.035, 0.01, -0.4)
    right.add(rBracer)
    const rHand = vmBox(0.105, 0.1, 0.14, skin, 0.03)
    rHand.position.set(-0.04, -0.01, -0.55)
    right.add(rHand)
    for (let i = 0; i < 4; i++) {
      const finger = vmBox(0.022, 0.028, 0.08, skin, 0.008)
      finger.position.set(-0.07 + i * 0.022, -0.015, -0.63)
      right.add(finger)
    }
    const thumb = vmBox(0.028, 0.035, 0.07, skin, 0.01)
    thumb.position.set(0.005, -0.01, -0.58)
    thumb.rotation.y = -0.4
    right.add(thumb)

    // sword in right hand
    const sword = new THREE.Group()
    sword.position.set(-0.04, 0, -0.57)
    sword.rotation.set(-0.25, 0.1, -0.2)
    right.add(sword)
    const blade = vmBox(0.055, 0.92, 0.014, metal, 0.006)
    blade.position.y = 0.52
    sword.add(blade)
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 4), metal)
    tip.position.y = 1.04
    sword.add(tip)
    const fuller = vmBox(0.012, 0.78, 0.017, new THREE.MeshStandardMaterial({ color: 0x8d9399, roughness: 0.35, metalness: 0.8 }), 0.003)
    fuller.position.set(0, 0.5, 0.002)
    sword.add(fuller)
    const guard = vmBox(0.26, 0.045, 0.045, M.ironDark, 0.01)
    guard.position.y = 0.04
    sword.add(guard)
    const grip = vmBox(0.045, 0.22, 0.05, leather, 0.012)
    grip.position.y = -0.09
    sword.add(grip)
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), M.gold)
    pommel.position.y = -0.22
    sword.add(pommel)
    this.vmSword = sword

    // left arm
    const left = new THREE.Group()
    left.position.set(-0.34, -0.4, -0.2)
    this.vmRoot.add(left)
    const lUpper = vmBox(0.13, 0.13, 0.34, sleeve, 0.04)
    lUpper.position.set(0.02, 0.02, -0.17)
    left.add(lUpper)
    const lBracer = vmBox(0.12, 0.12, 0.2, leather, 0.03)
    lBracer.position.set(0.035, 0.01, -0.4)
    left.add(lBracer)
    const lHand = vmBox(0.105, 0.1, 0.14, skin, 0.03)
    lHand.position.set(0.04, -0.01, -0.55)
    left.add(lHand)
    for (let i = 0; i < 4; i++) {
      const finger = vmBox(0.022, 0.028, 0.08, skin, 0.008)
      finger.position.set(0.02 + i * 0.022, -0.015, -0.63)
      left.add(finger)
    }
    const thumb2 = vmBox(0.028, 0.035, 0.07, skin, 0.01)
    thumb2.position.set(-0.005, -0.01, -0.58)
    thumb2.rotation.y = 0.4
    left.add(thumb2)
    this.vmLeft = left

    // torch
    const torch = new THREE.Group()
    torch.position.set(0.04, 0.05, -0.6)
    left.add(torch)
    const stick = vmBox(0.045, 0.62, 0.045, M.woodDark, 0.01)
    stick.position.y = 0.12
    torch.add(stick)
    const rag = vmBox(0.11, 0.14, 0.11, M.cloth, 0.02)
    rag.position.y = 0.46
    torch.add(rag)
    const flame = new THREE.Sprite(M.flame.clone())
    flame.scale.set(0.34, 0.5, 1)
    flame.position.y = 0.6
    torch.add(flame)
    const torchLight = new THREE.PointLight(0xffa04a, 4.5, 8, 2)
    torchLight.position.set(0, 0.6, 0)
    torch.add(torchLight)
    torch.visible = false
    this.vmTorch = torch
    this.vmTorchLight = torchLight

    // bow
    const bow = new THREE.Group()
    bow.position.set(0.04, 0.04, -0.62)
    bow.rotation.z = 0.1
    left.add(bow)
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(-0.15, 0.2, 0.02), new THREE.Vector3(-0.18, -0.1, 0.02), new THREE.Vector3(-0.1, -0.42, 0), new THREE.Vector3(0.02, -0.6, 0)
    ])
    const bowMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.018, 5, false), M.woodDark)
    bow.add(bowMesh)
    const stringGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(0, -0.6, 0)])
    const string = new THREE.Line(stringGeo, new THREE.LineBasicMaterial({ color: 0xd8d0b8, transparent: true, opacity: 0.9 }))
    bow.add(string)
    bow.visible = false
    this.vmBow = bow
    this.vmBowString = string

    // arrow in right hand when drawing
    const arrow = new THREE.Group()
    arrow.position.set(-0.04, -0.01, -0.56)
    right.add(arrow)
    const shaft = vmBox(0.014, 0.014, 0.72, M.wood, 0.004)
    shaft.position.z = -0.2
    arrow.add(shaft)
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.1, 4), metal)
    head.rotation.x = -Math.PI / 2
    head.position.z = -0.58
    arrow.add(head)
    const fletch = vmBox(0.07, 0.01, 0.12, M.clothRed, 0.003)
    fletch.position.z = 0.1
    arrow.add(fletch)
    arrow.visible = false
    this.vmArrow = arrow

    // pickpocket hands pose extra (reuse arms)

    this.vmRoot.position.set(0, 0, 0)
    this.vmBase = { right: right.position.clone(), left: left.position.clone() }
    this.vmRight = right
    this.vmSwordBase = sword.rotation.clone()

    // lights
    const hemi = new THREE.HemisphereLight(0xfff2d8, 0x3a3024, 1.1)
    this.vmScene.add(hemi)
    const dir = new THREE.DirectionalLight(0xffe6bf, 1.7)
    dir.position.set(0.6, 1.2, 0.8)
    this.vmScene.add(dir)
    const fill = new THREE.DirectionalLight(0x8fa4c0, 0.5)
    fill.position.set(-1, 0.2, 0.4)
    this.vmScene.add(fill)
  }

  buildMountedView() {
    const g = new THREE.Group()
    const coat = new THREE.MeshStandardMaterial({ map: M.leather.map, color: 0x5a3b26, roughness: 0.92 })
    const dark = new THREE.MeshStandardMaterial({ map: M.leather.map, color: 0x35241a, roughness: 0.94 })
    const neck = new THREE.Group()
    neck.position.set(0, -0.62, -0.55)
    neck.rotation.x = -0.65
    g.add(neck)
    const nm = vmBox(0.38, 0.7, 0.5, coat, 0.12)
    nm.position.set(0, 0.25, -0.3)
    neck.add(nm)
    const head = new THREE.Group()
    head.position.set(0, 0.55, -0.58)
    neck.add(head)
    const hm = vmBox(0.28, 0.32, 0.55, coat, 0.1)
    hm.position.z = -0.16
    head.add(hm)
    const muzzle = vmBox(0.2, 0.22, 0.34, dark, 0.08)
    muzzle.position.set(0, -0.06, -0.5)
    head.add(muzzle)
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 5), coat)
      ear.position.set(s * 0.1, 0.23, 0.02)
      ear.rotation.z = s * 0.18
      head.add(ear)
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), M.eyes)
      eye.position.set(s * 0.14, 0.02, -0.12)
      head.add(eye)
    }
    const mane = vmBox(0.08, 0.7, 0.18, dark, 0.03)
    mane.position.set(0, 0.38, 0.08)
    neck.add(mane)
    // reins and hands
    const reinMat = M.leatherDark
    for (const s of [-1, 1]) {
      const rein = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.16, 0.05, -0.5), new THREE.Vector3(s * 0.3, -0.45, -0.1), new THREE.Vector3(s * 0.42, -0.62, 0.3)
      ]), 8, 0.015, 4, false), reinMat)
      g.add(rein)
      const hand = vmBox(0.11, 0.1, 0.15, this.vmMats.leather, 0.03)
      hand.position.set(s * 0.42, -0.62, 0.3)
      g.add(hand)
    }
    return g
  }

  updateCamera(dt) {
    const y = terrainHeight(this.position.x, this.position.z)
    let eye = this.mounted ? 2.42 : this.crouched ? 1.06 : 1.68
    const moving = Math.hypot(this.velocity.x, this.velocity.z)
    if (moving > 0.5) {
      this.walkPhase += dt * (this.mounted ? 7 : this.crouched ? 6 : 9)
      this.bob = Math.sin(this.walkPhase) * (this.mounted ? 0.045 : this.crouched ? 0.02 : 0.035)
    } else {
      this.bob = damp(this.bob, 0, 6, dt)
      this.walkPhase += dt * 1.2
    }
    const lowStam = this.stamina < 25 ? Math.sin(performance.now() * 0.012) * 0.008 : 0
    const shake = this.shake > 0 ? (Math.random() - 0.5) * this.shake : 0
    this.shake = Math.max(0, this.shake - dt * 2.2)
    this.camera.position.set(this.position.x, y + eye + this.bob, this.position.z)
    this.camera.rotation.set(this.pitch + lowStam + shake * 0.25, this.yaw + shake * 0.2, this.roll + lowStam, 'YXZ')
  }

  updateViewmodel(dt, elapsed) {
    const moving = Math.hypot(this.velocity.x, this.velocity.z)
    const swayX = Math.sin(this.walkPhase * 0.5) * (moving > 0.5 ? 0.012 : 0.003)
    const swayY = Math.abs(Math.cos(this.walkPhase)) * (moving > 0.5 ? 0.012 : 0.002)
    this.vmRoot.position.x = damp(this.vmRoot.position.x, swayX, 8, dt)
    this.vmRoot.position.y = damp(this.vmRoot.position.y, -swayY, 8, dt)
    this.vmRoot.rotation.z = damp(this.vmRoot.rotation.z, swayX * 0.6, 8, dt)
    this.vmRoot.rotation.x = damp(this.vmRoot.rotation.x, this.pitch * 0.12, 8, dt)

    this.mountedView.visible = this.mounted
    this.vmSword.visible = !this.bowMode && !this.mounted
    this.vmBow.visible = this.bowMode && !this.mounted
    this.vmTorch.visible = this.torchOn && !this.bowMode && !this.mounted
    this.vmArrow.visible = this.bowMode && this.drawing && !this.mounted

    if (this.mounted) {
      this.mountedView.position.y = Math.sin(this.walkPhase) * 0.02
      this.mountedView.rotation.x = -0.02 + Math.sin(this.walkPhase) * 0.01
      return
    }

    // combat pose
    const right = this.vmRight
    const left = this.vmLeft
    let rx = 0, ry = 0, rz = 0, lx = 0, ly = 0, lz = 0
    if (this.bowMode) {
      lx = -0.12
      ly = 0.2
      lz = 0.05
      const draw = this.drawing ? Math.min(1, this.drawTime / 0.8) : 0
      rx = -0.05 + draw * 0.15
      ry = 0.3 + draw * 0.25
      rz = -0.1
    } else if (this.blocking) {
      rx = -0.55
      ry = -0.55
      rz = 0.65
      lx = -0.15
      ly = 0.35
      lz = -0.35
    } else if (this.attackTimer > 0 && this.attackType) {
      const total = this.attackType === 'heavy' ? 0.7 : 0.42
      const t = 1 - this.attackTimer / total
      if (this.attackType === 'light') {
        if (t < 0.35) {
          const k = t / 0.35
          rx = -0.15 - k * 0.9
          ry = -0.2 - k * 0.9
          rz = -0.2 - k * 0.6
        } else {
          const k = (t - 0.35) / 0.65
          rx = -1.05 + k * 1.25
          ry = -1.1 + k * 1.35
          rz = -0.8 + k * 1.15
        }
      } else {
        if (t < 0.5) {
          const k = t / 0.5
          rx = -0.2 - k * 1.5
          ry = -k * 0.7
          rz = -k * 0.5
        } else {
          const k = (t - 0.5) / 0.5
          rx = -1.7 + k * 2.1
          ry = -0.7 + k * 0.8
          rz = -0.5 + k * 0.8
        }
      }
    } else if (this.dodgeTime > 0) {
      rz = 0.2
      rx = 0.1
    } else {
      // idle breathing
      const br = Math.sin(elapsed * 1.5) * 0.012
      rx = -0.05 + br
      ry = 0.06
      rz = -0.04
      lx = 0.03 - br
      ly = -0.05
      lz = 0.02
    }
    right.rotation.x = damp(right.rotation.x, rx, 14, dt)
    right.rotation.y = damp(right.rotation.y, ry, 14, dt)
    right.rotation.z = damp(right.rotation.z, rz, 14, dt)
    left.rotation.x = damp(left.rotation.x, lx, 12, dt)
    left.rotation.y = damp(left.rotation.y, ly, 12, dt)
    left.rotation.z = damp(left.rotation.z, lz, 12, dt)

    // sword follows block/attack
    const swordTarget = this.blocking ? new THREE.Euler(-0.2, 0.2, -1.35) : this.vmSwordBase
    this.vmSword.rotation.x = damp(this.vmSword.rotation.x, swordTarget.x, 12, dt)
    this.vmSword.rotation.y = damp(this.vmSword.rotation.y, swordTarget.y, 12, dt)
    this.vmSword.rotation.z = damp(this.vmSword.rotation.z, swordTarget.z, 12, dt)

    // torch flame
    if (this.vmTorch.visible) {
      this.vmTorchLight.intensity = 3.5 + Math.random() * 1.5
    }

    // bow string draw
    if (this.bowMode && this.drawing) {
      const draw = Math.min(1, this.drawTime / 0.8)
      this.vmBowString.position.z = -draw * 0.14
      this.vmArrow.position.z = -0.56 + draw * 0.06
    }
  }

  update(dt, input, elapsed) {
    if (this.game.isPaused || this.game.dialogueOpen) {
      this.updateCamera(dt)
      this.updateViewmodel(dt, elapsed)
      return
    }
    const sens = (this.game.settings.sensitivity || 1) * 0.0022
    this.yaw -= input.lookDX * sens
    this.pitch -= input.lookDY * sens
    this.pitch = clamp(this.pitch, -1.35, 1.2)
    this.invulnerable = Math.max(0, this.invulnerable - dt)
    this.staminaDelay = Math.max(0, this.staminaDelay - dt)
    this.shake = Math.max(0, this.shake - dt * 2.5)
    this.comboTimer = Math.max(0, this.comboTimer - dt)
    if (this.comboTimer <= 0) this.combo = 0

    // stamina
    if (this.staminaDelay <= 0) {
      this.stamina = Math.min(this.maxStamina, this.stamina + (this.crouched ? 22 : 16) * dt)
    }
    if (this.blocking) {
      this.stamina = Math.max(0, this.stamina - 3.5 * dt)
      if (this.stamina <= 0) {
        this.blocking = false
        this.game.ui.toast('Nefesin tükendi, savunman düştü.', 'warn')
      }
    }
    if (this.bleed > 0) {
      this.bleed = Math.max(0, this.bleed - dt * 0.55)
      this.health = Math.max(0.5, this.health - this.bleed * dt)
      if (this.health <= 0.6) this.game.onPlayerDeath()
    }

    // movement
    const speedBase = this.mounted ? 8.4 : this.crouched ? 1.9 : 3.7
    const sprint = input.sprint && !this.crouched && !this.mounted && this.stamina > 8 && input.moveMag > 0.1
    const speed = speedBase * (sprint ? 1.65 : 1) * (this.game.inventoryWeight() > this.game.weightLimit ? 0.62 : 1)
    if (sprint) {
      this.stamina = Math.max(0, this.stamina - 13 * dt)
      this.staminaDelay = 0.8
    }
    let mx = input.moveX
    let mz = input.moveZ
    const mag = Math.hypot(mx, mz)
    if (mag > 1) {
      mx /= mag
      mz /= mag
    }
    const sin = Math.sin(this.yaw)
    const cos = Math.cos(this.yaw)
    const forwardX = -sin
    const forwardZ = -cos
    const rightX = cos
    const rightZ = -sin
    const wishX = (rightX * mx - forwardX * mz) * speed
    const wishZ = (rightZ * mx - forwardZ * mz) * speed
    const accel = this.mounted ? 4 : 12
    this.velocity.x = damp(this.velocity.x, wishX, accel, dt)
    this.velocity.z = damp(this.velocity.z, wishZ, accel, dt)
    if (this.dodgeTime > 0) {
      this.dodgeTime -= dt
      this.velocity.x += this.dodgeDir.x * 8 * dt * 4
      this.velocity.z += this.dodgeDir.z * 8 * dt * 4
    }
    const nx = this.position.x + this.velocity.x * dt
    const nz = this.position.z + this.velocity.z * dt
    const world = this.game.world
    if (!world.collides(nx, nz, this.radius)) {
      this.position.x = nx
      this.position.z = nz
    } else if (!world.collides(nx, this.position.z, this.radius)) {
      this.position.x = nx
      this.velocity.z *= 0.2
    } else if (!world.collides(this.position.x, nz, this.radius)) {
      this.position.z = nz
      this.velocity.x *= 0.2
    } else {
      this.velocity.x *= 0.1
      this.velocity.z *= 0.1
    }
    this.position.y = terrainHeight(this.position.x, this.position.z)

    // footsteps
    const moving = Math.hypot(this.velocity.x, this.velocity.z)
    if (moving > 1.2) {
      this.stepTimer -= dt * (sprint ? 1.8 : this.mounted ? 2.6 : 1)
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.48
        this.game.audio?.footstep(this.mounted, this.crouched)
      }
    }

    // attack timers
    if (this.attackTimer > 0) {
      this.attackTimer -= dt
      if (!this.attackDidHit && this.attackTimer <= (this.attackType === 'heavy' ? 0.34 : 0.2)) {
        this.attackDidHit = true
        this.game.playerAttack(this.attackType)
      }
      if (this.attackTimer <= 0) {
        this.attackType = null
        this.attackDidHit = false
      }
    }
    if (this.drawing) {
      this.drawTime = Math.min(1.2, this.drawTime + dt)
    }
    if (this.blocking) this.blockTimer += dt
    else this.blockTimer = 0

    this.updateCamera(dt)
    this.updateViewmodel(dt, elapsed)
    this.aimFov = damp(this.aimFov, this.bowMode && this.drawing ? 58 : 68, 8, dt)
    if (Math.abs(this.camera.fov - this.aimFov) > 0.05) {
      this.camera.fov = this.aimFov
      this.camera.updateProjectionMatrix()
    }
  }

  lightAttack() {
    if (this.game.dialogueOpen || this.game.isPaused || this.mounted) return
    if (this.bowMode) {
      this.startDraw()
      return
    }
    if (this.attackTimer > 0 || this.stamina < 10) {
      if (this.stamina < 10) this.game.ui.toast('Nefesin yetmiyor.', 'warn')
      return
    }
    this.attackTimer = 0.42
    this.attackType = 'light'
    this.attackDidHit = false
    this.stamina -= 10
    this.staminaDelay = 0.55
    this.combo = (this.combo + 1) % 3
    this.comboTimer = 1.2
    this.game.audio?.whoosh(0.25, 0.7)
  }

  heavyAttack() {
    if (this.game.dialogueOpen || this.game.isPaused || this.mounted || this.bowMode) return
    if (this.attackTimer > 0 || this.stamina < 22) {
      if (this.stamina < 22) this.game.ui.toast('Ağır vuruş için nefesin yetmiyor.', 'warn')
      return
    }
    this.attackTimer = 0.7
    this.attackType = 'heavy'
    this.attackDidHit = false
    this.stamina -= 22
    this.staminaDelay = 0.8
    this.game.audio?.whoosh(0.4, 0.5)
  }

  startBlock() {
    if (this.bowMode || this.mounted) return
    this.blocking = true
    this.blockTimer = 0
  }

  stopBlock() {
    this.blocking = false
  }

  dodge() {
    if (this.game.dialogueOpen || this.game.isPaused || this.mounted) return
    if (this.stamina < 16 || this.dodgeTime > 0) return
    this.stamina -= 16
    this.staminaDelay = 0.7
    this.dodgeTime = 0.3
    this.invulnerable = 0.36
    const yaw = this.yaw
    const input = this.game.input
    let dx = -Math.sin(yaw) * -input.moveZ + Math.cos(yaw) * input.moveX
    let dz = -Math.cos(yaw) * -input.moveZ - Math.sin(yaw) * input.moveX
    if (Math.hypot(dx, dz) < 0.1) {
      dx = Math.sin(yaw)
      dz = Math.cos(yaw)
    }
    const len = Math.hypot(dx, dz)
    this.dodgeDir.set(dx / len, 0, dz / len)
    this.game.audio?.whoosh(0.2, 1.5)
  }

  toggleCrouch() {
    if (this.mounted) return
    this.crouched = !this.crouched
    this.game.ui.setCrouch(this.crouched)
  }

  toggleTorch() {
    if (!this.game.hasItem('mesale') && !this.torchOn) {
      this.game.ui.toast('Elinde meşale yok.', 'warn')
      return
    }
    this.torchOn = !this.torchOn
    if (this.torchOn) {
      this.game.removeItem('mesale', 1, true)
      if (this.game.hasItem('mesale') === false) this.torchOn = true
    }
    this.game.audio?.torch()
  }

  toggleBow() {
    this.bowMode = !this.bowMode
    if (this.bowMode) {
      this.torchOn = false
      this.blocking = false
      this.game.ui.toast('Yay kuşandın. Basılı tut, çek ve bırak.', 'info')
    }
    this.game.ui.setWeaponMode(this.bowMode ? 'bow' : 'melee')
  }

  startDraw() {
    if (!this.bowMode) return
    if (!this.game.hasItem('ok')) {
      this.game.ui.toast('Okun kalmadı.', 'warn')
      return
    }
    this.drawing = true
    this.drawTime = 0
    this.staminaDelay = 0.4
  }

  releaseDraw() {
    if (!this.drawing) return
    const power = clamp(this.drawTime / 0.8, 0.2, 1)
    this.drawing = false
    this.drawTime = 0
    this.stamina = Math.max(0, this.stamina - 6)
    this.game.playerShoot(power)
  }

  takeDamage(amount, source) {
    if (this.invulnerable > 0 || this.game.godMode) return
    let dmg = amount
    let blocked = false
    if (this.blocking) {
      const dirX = source?.pos ? source.pos.x - this.position.x : 0
      const dirZ = source?.pos ? source.pos.z - this.position.z : 0
      const facingX = -Math.sin(this.yaw)
      const facingZ = -Math.cos(this.yaw)
      const len = Math.hypot(dirX, dirZ) || 1
      const dot = (dirX / len) * facingX + (dirZ / len) * facingZ
      if (dot > -0.1) {
        blocked = true
        if (this.blockTimer < 0.3 && this.stamina > 8) {
          dmg = 0
          this.stamina = Math.max(0, this.stamina - 8)
          if (source && source.stagger !== undefined) source.stagger = 1.1
          this.game.ui.toast('Mükemmel savuşturma!', 'good')
          this.game.audio?.parry()
          this.game.camShake(0.12)
          return
        }
        dmg *= 0.25
        this.stamina = Math.max(0, this.stamina - 12)
        this.game.audio?.block()
      }
    }
    const armor = ITEMS[this.equipped.armor]
    const defense = armor?.defense || 0
    dmg = Math.max(1, dmg - defense * 0.55)
    this.health -= dmg
    if (dmg > 13 && !blocked) this.bleed = Math.min(6, this.bleed + 1.2)
    this.shake = Math.min(0.5, 0.18 + dmg * 0.012)
    this.game.ui.damageFlash(dmg, blocked)
    this.game.audio?.hurt()
    if (this.health <= 0) {
      this.health = 0
      this.game.onPlayerDeath()
    }
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount)
  }

  staminaCost(n) {
    this.stamina = Math.max(0, this.stamina - n)
    this.staminaDelay = 0.5
  }
}
