import * as THREE from 'three'
import { M } from './materials.js'
import { TEX } from '../textures.js'
import { clamp, lerp, smoothstep, formatTime } from '../util.js'

const KEYS = [
  { h: 0, top: 0x02040a, bottom: 0x0a1220, sun: 0x1a2740, sunI: 0, hemiSky: 0x1a2740, hemiGround: 0x070706, hemiI: 0.22, fog: 0x0a1119, fogD: 0.0052, night: 1, exposure: 0.86 },
  { h: 4.4, top: 0x040814, bottom: 0x101a2a, sun: 0x243454, sunI: 0, hemiSky: 0x1b2840, hemiGround: 0x090806, hemiI: 0.24, fog: 0x0c141e, fogD: 0.005, night: 0.92, exposure: 0.88 },
  { h: 5.7, top: 0x1c2b45, bottom: 0xb06a48, sun: 0xff9a5a, sunI: 0.55, hemiSky: 0x53637a, hemiGround: 0x2b2118, hemiI: 0.5, fog: 0x6d5b52, fogD: 0.0043, night: 0.35, exposure: 0.95 },
  { h: 7.0, top: 0x4d78aa, bottom: 0xd5c8ae, sun: 0xffd6a0, sunI: 1.9, hemiSky: 0x9db4cc, hemiGround: 0x4b432f, hemiI: 0.8, fog: 0xb8b4a4, fogD: 0.0036, night: 0.04, exposure: 1.02 },
  { h: 12.0, top: 0x3f72b2, bottom: 0xd4e2e6, sun: 0xfff1cf, sunI: 2.9, hemiSky: 0xb6cfe2, hemiGround: 0x5c5338, hemiI: 0.95, fog: 0xc3d1d4, fogD: 0.0031, night: 0, exposure: 1.05 },
  { h: 16.3, top: 0x4a77ac, bottom: 0xd7c9a9, sun: 0xffdfae, sunI: 2.4, hemiSky: 0xb0c1cb, hemiGround: 0x5b4c35, hemiI: 0.85, fog: 0xc2c0aa, fogD: 0.0034, night: 0.02, exposure: 1.04 },
  { h: 18.3, top: 0x3d5077, bottom: 0xd3824e, sun: 0xff9a50, sunI: 1.35, hemiSky: 0x7e8590, hemiGround: 0x4c3824, hemiI: 0.62, fog: 0xa98062, fogD: 0.0039, night: 0.18, exposure: 1.0 },
  { h: 19.6, top: 0x1e2b45, bottom: 0x8d563e, sun: 0xff7038, sunI: 0.35, hemiSky: 0x4d5468, hemiGround: 0x2a2018, hemiI: 0.4, fog: 0x6b5044, fogD: 0.0044, night: 0.6, exposure: 0.94 },
  { h: 21.0, top: 0x080d1a, bottom: 0x162134, sun: 0x243352, sunI: 0.0, hemiSky: 0x1c2942, hemiGround: 0x080706, hemiI: 0.26, fog: 0x101a25, fogD: 0.0049, night: 0.9, exposure: 0.88 },
  { h: 24.0, top: 0x02040a, bottom: 0x0a1220, sun: 0x1a2740, sunI: 0, hemiSky: 0x1a2740, hemiGround: 0x070706, hemiI: 0.22, fog: 0x0a1119, fogD: 0.0052, night: 1, exposure: 0.86 }
]

function lerpColor(target, a, b, t) {
  target.setHex(a).lerp(new THREE.Color(b), t)
  return target
}

function makeGlowTexture(color = '#fff4d0') {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64)
  g.addColorStop(0, color)
  g.addColorStop(0.18, color)
  g.addColorStop(0.45, 'rgba(255,220,160,0.35)')
  g.addColorStop(1, 'rgba(255,180,80,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function createSky(scene, renderer) {
  const uniforms = {
    topColor: { value: new THREE.Color(0x3f72b2) },
    bottomColor: { value: new THREE.Color(0xd4e2e6) },
    sunColor: { value: new THREE.Color(0xfff1cf) },
    sunDir: { value: new THREE.Vector3(0, 1, 0) },
    moonDir: { value: new THREE.Vector3(0, -1, 0) },
    night: { value: 0 }
  }
  const skyMat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      uniform vec3 moonDir;
      uniform float night;
      varying vec3 vWorld;
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(bottomColor, topColor, pow(h, 0.72));
        float sunDot = max(dot(dir, normalize(sunDir)), 0.0);
        float sunDisc = pow(sunDot, 1400.0);
        float sunGlow = pow(sunDot, 14.0) * 0.24;
        col += sunColor * (sunDisc * 2.2 + sunGlow) * (1.0 - night * 0.75);
        float moonDot = max(dot(dir, normalize(moonDir)), 0.0);
        col += vec3(0.75, 0.82, 1.0) * pow(moonDot, 1800.0) * night * 2.0;
        col += vec3(0.5, 0.6, 0.9) * pow(moonDot, 30.0) * night * 0.06;
        float horizon = smoothstep(0.13, -0.06, dir.y);
        col = mix(col, bottomColor * 1.03, horizon * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(780, 32, 20), skyMat)
  sky.renderOrder = -20
  sky.frustumCulled = false
  scene.add(sky)

  const glowTex = makeGlowTexture('#fff7dd')
  const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfff0c0, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false }))
  sunSprite.scale.set(130, 130, 1)
  sunSprite.renderOrder = -10
  scene.add(sunSprite)
  const moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xcfd9f0, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false }))
  moonSprite.scale.set(54, 54, 1)
  moonSprite.renderOrder = -10
  scene.add(moonSprite)

  const starGeo = new THREE.BufferGeometry()
  const starPos = []
  for (let i = 0; i < 1500; i++) {
    const a = Math.random() * Math.PI * 2
    const y = Math.random() * 0.9 + 0.05
    const r = Math.sqrt(1 - y * y)
    starPos.push(Math.cos(a) * r * 720, y * 720, Math.sin(a) * r * 720)
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe8eeff, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }))
  stars.frustumCulled = false
  scene.add(stars)

  const clouds = []
  for (let i = 0; i < 16; i++) {
    const mat = M.cloud.clone()
    mat.opacity = 0.3 + Math.random() * 0.25
    const sp = new THREE.Sprite(mat)
    const a = Math.random() * Math.PI * 2
    const r = 130 + Math.random() * 260
    sp.position.set(Math.cos(a) * r, 75 + Math.random() * 65, Math.sin(a) * r)
    const s = 70 + Math.random() * 110
    sp.scale.set(s, s * (0.35 + Math.random() * 0.2), 1)
    sp.userData.speed = 0.6 + Math.random() * 1.2
    scene.add(sp)
    clouds.push(sp)
  }

  const hemi = new THREE.HemisphereLight(0xb6cfe2, 0x5c5338, 0.95)
  scene.add(hemi)
  const ambient = new THREE.AmbientLight(0xffffff, 0.06)
  scene.add(ambient)
  const sun = new THREE.DirectionalLight(0xfff1cf, 2.9)
  sun.castShadow = true
  sun.shadow.mapSize.set(window.innerWidth < 800 ? 1024 : 2048, window.innerWidth < 800 ? 1024 : 2048)
  sun.shadow.camera.left = -72
  sun.shadow.camera.right = 72
  sun.shadow.camera.top = 72
  sun.shadow.camera.bottom = -72
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 280
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.025
  scene.add(sun)
  scene.add(sun.target)
  const moon = new THREE.DirectionalLight(0x9db4dc, 0.35)
  scene.add(moon)
  scene.add(moon.target)

  scene.fog = new THREE.FogExp2(0xc3d1d4, 0.0032)

  const state = { uniforms, hemi, sun, moon, ambient, stars, clouds, sunSprite, moonSprite, sky, night: 0, hour: 9, sunDir: new THREE.Vector3() }

  const tmpA = new THREE.Color()
  const tmpB = new THREE.Color()
  const target = new THREE.Vector3()

  function update(hour, elapsed, playerPos, camera) {
    hour = ((hour % 24) + 24) % 24
    state.hour = hour
    let i = 0
    while (i < KEYS.length - 2 && hour > KEYS[i + 1].h) i++
    const a = KEYS[i]
    const b = KEYS[i + 1]
    const t = clamp((hour - a.h) / (b.h - a.h), 0, 1)
    const night = lerp(a.night, b.night, t)
    state.night = night

    lerpColor(uniforms.topColor.value, a.top, b.top, t)
    lerpColor(uniforms.bottomColor.value, a.bottom, b.bottom, t)
    lerpColor(uniforms.sunColor.value, a.sun, b.sun, t)
    uniforms.night.value = night
    lerpColor(hemi.color, a.hemiSky, b.hemiSky, t)
    lerpColor(hemi.groundColor, a.hemiGround, b.hemiGround, t)
    hemi.intensity = lerp(a.hemiI, b.hemiI, t)
    lerpColor(sun.color, a.sun, b.sun, t)
    sun.intensity = lerp(a.sunI, b.sunI, t)
    lerpColor(scene.fog.color, a.fog, b.fog, t)
    scene.fog.density = lerp(a.fogD, b.fogD, t)
    renderer.toneMappingExposure = lerp(a.exposure, b.exposure, t)
    M.windowLit.emissiveIntensity = 0.12 + night * 1.9
    M.windowLit.emissive.setHex(0xff9d3d)

    const angle = ((hour - 6) / 12) * Math.PI
    const sunDir = new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0.26).normalize()
    state.sunDir.copy(sunDir)
    uniforms.sunDir.value.copy(sunDir)
    uniforms.moonDir.value.copy(sunDir).multiplyScalar(-1)

    const pp = playerPos || new THREE.Vector3()
    const sunAbove = sunDir.y > 0.02
    if (sunAbove) {
      sun.position.copy(pp).addScaledVector(sunDir, 120)
      sun.target.position.copy(pp)
      sun.position.y = Math.max(sun.position.y, pp.y + 16)
    } else {
      sun.position.copy(pp).add(new THREE.Vector3(0, 80, 20))
      sun.target.position.copy(pp)
    }
    sun.castShadow = sunAbove && sun.intensity > 0.12
    sun.target.updateMatrixWorld()

    const moonDir = sunDir.clone().multiplyScalar(-1)
    moon.position.copy(pp).addScaledVector(moonDir, 100)
    moon.target.position.copy(pp)
    moon.intensity = 0.35 * night
    moon.target.updateMatrixWorld()

    if (camera) {
      sky.position.copy(camera.position)
      sunSprite.position.copy(camera.position).addScaledVector(sunDir, 680)
      moonSprite.position.copy(camera.position).addScaledVector(moonDir, 680)
      const sunVis = smoothstep(-0.08, 0.05, sunDir.y)
      sunSprite.material.opacity = 0.9 * sunVis
      sunSprite.scale.setScalar(120 + 30 * (1 - clamp(Math.abs(sunDir.y), 0, 1)))
      moonSprite.material.opacity = night * 0.9
      stars.position.copy(camera.position)
      stars.rotation.y = elapsed * 0.003
    }
    stars.material.opacity = night * 0.95

    for (const c of clouds) {
      c.position.x += c.userData.speed * 0.015
      if (c.position.x > 380) c.position.x = -380
      const cc = c.material.color
      cc.copy(uniforms.bottomColor.value).lerp(new THREE.Color(0xffffff), 0.55)
      cc.multiplyScalar(0.75 + (1 - night) * 0.35)
      c.material.opacity = 0.18 + (1 - night) * 0.3
    }
    return state
  }

  return { state, update, uniforms, sun, moon, hemi }
}
