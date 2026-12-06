import * as THREE from 'three'
import { mulberry32, clamp } from './util.js'

const S = 512
let rng = mulberry32(7319)

function canvas(size = S) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  return c
}

function tex(c, { repeat = [1, 1], srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat[0], repeat[1])
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = aniso
  return t
}

function grain(ctx, size, amount = 12, alpha = 0.16) {
  const img = ctx.getImageData(0, 0, size, size)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount
    d[i] = clamp(d[i] + n, 0, 255)
    d[i + 1] = clamp(d[i + 1] + n, 0, 255)
    d[i + 2] = clamp(d[i + 2] + n, 0, 255)
  }
  ctx.putImageData(img, 0, 0)
}

function mottle(ctx, size, colors, count = 220, minR = 2, maxR = 26) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * size
    const y = Math.random() * size
    const r = minR + Math.random() * (maxR - minR)
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const c = colors[Math.floor(Math.random() * colors.length)]
    g.addColorStop(0, c)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
}

function normalMap(size, heightAt, strength = 2.2) {
  const c = canvas(size)
  const ctx = c.getContext('2d')
  const img = ctx.createImageData(size, size)
  const d = img.data
  const h = (x, y) => heightAt((x + size) % size, (y + size) % size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * strength
      const dy = (h(x, y + 1) - h(x, y - 1)) * strength
      let nx = -dx
      let ny = -dy
      let nz = 1
      const len = Math.hypot(nx, ny, nz)
      nx /= len
      ny /= len
      nz /= len
      const i = (y * size + x) * 4
      d[i] = (nx * 0.5 + 0.5) * 255
      d[i + 1] = (ny * 0.5 + 0.5) * 255
      d[i + 2] = (nz * 0.5 + 0.5) * 255
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return tex(c, { srgb: false })
}

export const TEX = {}
export const MAT = {}

export function initTextures(renderer) {
  const maxAniso = renderer.capabilities.getMaxAnisotropy()
  const aniso = Math.min(8, maxAniso)

  // ---- grass ------------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#55602f'
    ctx.fillRect(0, 0, size, size)
    mottle(ctx, size, ['#3d4a24', '#66723a', '#4c5a2b', '#76814a', '#3a4520'], 380, 4, 40)
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      const len = 2 + Math.random() * 9
      const a = Math.random() * Math.PI
      ctx.strokeStyle = ['#33401c', '#72804a', '#5d6b34', '#8a9659', '#465428'][Math.floor(Math.random() * 5)]
      ctx.globalAlpha = 0.25 + Math.random() * 0.55
      ctx.lineWidth = 0.6 + Math.random() * 1.2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * len, y - len)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    grain(ctx, size, 16, 0.1)
    TEX.grass = tex(c, { repeat: [26, 26], aniso })
  }

  // ---- dirt / road ------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#6c5b3f'
    ctx.fillRect(0, 0, size, size)
    mottle(ctx, size, ['#57472f', '#7b694a', '#4a3c29', '#867452', '#63533a'], 500, 3, 32)
    for (let i = 0; i < 1300; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      const r = 0.5 + Math.random() * 2.6
      ctx.fillStyle = ['#8f8062', '#3b3124', '#a0957a', '#594a35'][Math.floor(Math.random() * 4)]
      ctx.globalAlpha = 0.25 + Math.random() * 0.5
      ctx.beginPath()
      ctx.ellipse(x, y, r, r * (0.6 + Math.random() * 0.5), Math.random() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 14; i++) {
      const y = Math.random() * size
      ctx.strokeStyle = 'rgba(58,47,33,0.35)'
      ctx.lineWidth = 1 + Math.random() * 3
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(size * 0.3, y + 8, size * 0.7, y - 8, size, y + 3)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    grain(ctx, size, 18, 0.14)
    TEX.dirt = tex(c, { repeat: [12, 12], aniso })
  }

  // ---- plaster ----------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#c9bda1'
    ctx.fillRect(0, 0, size, size)
    mottle(ctx, size, ['#b8aa8c', '#d6cbb1', '#a99b7f', '#e0d6bd', '#9c8f75'], 420, 4, 44)
    // cracks
    ctx.strokeStyle = 'rgba(70,58,42,0.35)'
    for (let i = 0; i < 20; i++) {
      let x = Math.random() * size
      let y = Math.random() * size
      ctx.lineWidth = 0.6 + Math.random()
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 5; j++) {
        x += (Math.random() - 0.5) * 30
        y += Math.random() * 24
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    // patches where plaster fell away
    for (let i = 0; i < 9; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      ctx.fillStyle = 'rgba(108,88,62,0.55)'
      ctx.beginPath()
      ctx.ellipse(x, y, 6 + Math.random() * 16, 4 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    grain(ctx, size, 12, 0.12)
    TEX.plaster = tex(c, { repeat: [1.4, 1.4], aniso })
    TEX.plasterN = normalMap(
      256,
      (x, y) => Math.sin(x * 0.35) * 0.3 + Math.sin(y * 0.21) * 0.3 + Math.random() * 0.05,
      1.2
    )
  }

  // ---- wood -------------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#5c432a'
    ctx.fillRect(0, 0, size, size)
    const planks = 6
    const pw = size / planks
    for (let p = 0; p < planks; p++) {
      const x0 = p * pw
      const tone = ['#63482c', '#553d25', '#6c5132', '#4d3721', '#715635'][p % 5]
      ctx.fillStyle = tone
      ctx.fillRect(x0, 0, pw - 2, size)
      for (let i = 0; i < 38; i++) {
        const y = Math.random() * size
        ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(38,25,14,0.4)' : 'rgba(133,104,66,0.28)'
        ctx.lineWidth = 0.5 + Math.random() * 1.6
        ctx.beginPath()
        const wob = (Math.random() - 0.5) * 8
        ctx.moveTo(x0 + 2, y)
        ctx.bezierCurveTo(x0 + pw * 0.3, y + wob, x0 + pw * 0.7, y - wob, x0 + pw - 3, y + wob * 0.4)
        ctx.stroke()
      }
      // knots
      if (Math.random() > 0.4) {
        const kx = x0 + 6 + Math.random() * (pw - 12)
        const ky = Math.random() * size
        for (let r = 8; r > 1; r -= 2) {
          ctx.strokeStyle = `rgba(40,27,15,${0.25 + (8 - r) * 0.05})`
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.ellipse(kx, ky, r, r * 0.5, 0, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
      // nails
      ctx.fillStyle = 'rgba(35,32,28,0.8)'
      ctx.beginPath()
      ctx.arc(x0 + 4, 20 + Math.random() * 40, 1.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x0 + 4, size - 24, 1.6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = 'rgba(24,15,8,0.65)'
    ctx.lineWidth = 2
    for (let p = 1; p < planks; p++) {
      ctx.beginPath()
      ctx.moveTo(p * pw, 0)
      ctx.lineTo(p * pw, size)
      ctx.stroke()
    }
    grain(ctx, size, 14, 0.1)
    TEX.wood = tex(c, { repeat: [1, 1], aniso })
    TEX.woodN = normalMap(
      256,
      (x, y) => Math.sin(y * 0.07 + Math.sin(x * 0.02) * 3) * 0.5 + Math.sin(y * 0.6) * 0.08,
      1.5
    )
  }

  // ---- stone ------------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#5c584f'
    ctx.fillRect(0, 0, size, size)
    const rows = 7
    const rh = size / rows
    for (let r = 0; r < rows; r++) {
      const cols = 4 + (r % 2)
      const cw = size / cols
      for (let col = -1; col < cols + 1; col++) {
        const x = col * cw + (r % 2 ? cw * 0.5 : 0)
        const y = r * rh
        const base = 96 + Math.random() * 42
        ctx.fillStyle = `rgb(${base},${base - 4},${base - 12})`
        ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4)
        const g = ctx.createLinearGradient(x, y, x, y + rh)
        g.addColorStop(0, 'rgba(255,255,255,0.07)')
        g.addColorStop(0.5, 'rgba(0,0,0,0)')
        g.addColorStop(1, 'rgba(0,0,0,0.22)')
        ctx.fillStyle = g
        ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4)
        // pitting
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = `rgba(${40 + Math.random() * 40},${38 + Math.random() * 40},${30 + Math.random() * 30},0.3)`
          ctx.beginPath()
          ctx.arc(x + 4 + Math.random() * (cw - 8), y + 4 + Math.random() * (rh - 8), 0.6 + Math.random() * 2.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    grain(ctx, size, 16, 0.12)
    TEX.stone = tex(c, { repeat: [1.6, 1.6], aniso })
    TEX.stoneN = normalMap(
      256,
      (x, y) => (Math.sin(x * 0.12) + Math.sin(y * 0.16)) * 0.3 + Math.random() * 0.12,
      1.8
    )
  }

  // ---- stone floor ------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#57534a'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      const w = 24 + Math.random() * 70
      const h = 18 + Math.random() * 55
      const base = 88 + Math.random() * 40
      ctx.fillStyle = `rgb(${base},${base - 3},${base - 10})`
      ctx.beginPath()
      ctx.ellipse(x, y, w / 2, h / 2, Math.random() * 0.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(30,28,24,0.55)'
      ctx.lineWidth = 2
      ctx.stroke()
    }
    grain(ctx, size, 14, 0.12)
    TEX.stoneFloor = tex(c, { repeat: [5, 5], aniso })
  }

  // ---- thatch -----------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#8b7139'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      const len = 6 + Math.random() * 26
      ctx.strokeStyle = ['#a8894a', '#75602f', '#c0a05a', '#5f4c24', '#9b7f3e'][Math.floor(Math.random() * 5)]
      ctx.globalAlpha = 0.35 + Math.random() * 0.5
      ctx.lineWidth = 0.7 + Math.random() * 1.6
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (Math.random() - 0.5) * 5, y + len)
      ctx.stroke()
    }
    // horizontal courses
    for (let y = 0; y < size; y += 34) {
      ctx.globalAlpha = 0.5
      ctx.fillStyle = 'rgba(54,43,20,0.55)'
      ctx.fillRect(0, y, size, 2)
      ctx.fillStyle = 'rgba(210,180,110,0.18)'
      ctx.fillRect(0, y + 2, size, 5)
    }
    ctx.globalAlpha = 1
    grain(ctx, size, 16, 0.12)
    TEX.thatch = tex(c, { repeat: [2, 2], aniso })
  }

  // ---- shingles ---------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#4b3b30'
    ctx.fillRect(0, 0, size, size)
    const rows = 12
    const rh = size / rows
    for (let r = 0; r < rows; r++) {
      const cols = 9
      const cw = size / cols
      for (let col = -1; col < cols + 1; col++) {
        const x = col * cw + (r % 2 ? cw * 0.5 : 0)
        const y = r * rh
        const base = 74 + Math.random() * 38
        ctx.fillStyle = `rgb(${base + 10},${base - 2},${base - 12})`
        ctx.beginPath()
        ctx.moveTo(x + 1, y + 1)
        ctx.lineTo(x + cw - 1, y + 1)
        ctx.lineTo(x + cw - 1, y + rh - 3)
        ctx.quadraticCurveTo(x + cw * 0.5, y + rh + 3, x + 1, y + rh - 3)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = 'rgba(28,21,16,0.55)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
    }
    grain(ctx, size, 12, 0.1)
    TEX.shingle = tex(c, { repeat: [2, 2], aniso })
  }

  // ---- bark -------------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#4a3a29'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 1500; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      const len = 8 + Math.random() * 34
      ctx.strokeStyle = ['#33271a', '#5d4932', '#6b5439', '#2a2015'][Math.floor(Math.random() * 4)]
      ctx.globalAlpha = 0.3 + Math.random() * 0.5
      ctx.lineWidth = 0.8 + Math.random() * 2.4
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (Math.random() - 0.5) * 6, y + len)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    grain(ctx, size, 18, 0.14)
    TEX.bark = tex(c, { repeat: [2, 3], aniso })
  }

  // ---- metal ------------------------------------------------------------
  {
    const size = S
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#6b6e72'
    ctx.fillRect(0, 0, size, size)
    mottle(ctx, size, ['#565a5f', '#7d8287', '#4a4d51', '#8d9298'], 280, 4, 34)
    for (let i = 0; i < 500; i++) {
      const x = Math.random() * size
      const y = Math.random() * size
      ctx.strokeStyle = Math.random() > 0.4 ? 'rgba(220,225,230,0.22)' : 'rgba(30,30,32,0.35)'
      ctx.lineWidth = 0.5 + Math.random() * 1.2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (Math.random() - 0.5) * 40, y + (Math.random() - 0.5) * 8)
      ctx.stroke()
    }
    // rust patches
    mottle(ctx, size, ['rgba(122,64,30,0.5)', 'rgba(88,47,24,0.4)'], 24, 8, 30)
    grain(ctx, size, 10, 0.1)
    TEX.metal = tex(c, { repeat: [1, 1], aniso })
  }

  // ---- chainmail --------------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#3d4146'
    ctx.fillRect(0, 0, size, size)
    const r = 8
    for (let y = 0; y < size + r; y += r * 1.35) {
      for (let x = 0; x < size + r; x += r * 1.6) {
        const ox = (Math.floor(y / (r * 1.35)) % 2) * r * 0.8
        ctx.strokeStyle = '#8b9096'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.ellipse(x + ox, y, r * 0.7, r * 0.9, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.strokeStyle = 'rgba(20,22,24,0.8)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(x + ox, y + 1, r * 0.7, r * 0.9, 0, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    TEX.chain = tex(c, { repeat: [3, 3], aniso })
  }

  // ---- cloth ------------------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#b0a58f'
    ctx.fillRect(0, 0, size, size)
    for (let y = 0; y < size; y += 3) {
      ctx.strokeStyle = y % 6 === 0 ? 'rgba(70,62,48,0.16)' : 'rgba(255,255,255,0.06)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(size, y)
      ctx.stroke()
    }
    for (let x = 0; x < size; x += 3) {
      ctx.strokeStyle = x % 6 === 0 ? 'rgba(70,62,48,0.13)' : 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, size)
      ctx.stroke()
    }
    grain(ctx, size, 8, 0.06)
    TEX.cloth = tex(c, { repeat: [2, 2], aniso })
  }

  // ---- leather ----------------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#5a4128'
    ctx.fillRect(0, 0, size, size)
    mottle(ctx, size, ['#4a3420', '#6b4d2e', '#3c2a18', '#7a5a38'], 200, 3, 20)
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(30,20,10,${0.08 + Math.random() * 0.16})`
      ctx.beginPath()
      ctx.arc(Math.random() * size, Math.random() * size, 0.5 + Math.random() * 1.6, 0, Math.PI * 2)
      ctx.fill()
    }
    grain(ctx, size, 10, 0.1)
    TEX.leather = tex(c, { repeat: [2, 2], aniso })
  }

  // ---- banner -----------------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#7c1f21'
    ctx.fillRect(0, 0, size, size)
    const g = ctx.createLinearGradient(0, 0, 0, size)
    g.addColorStop(0, 'rgba(255,220,180,0.18)')
    g.addColorStop(1, 'rgba(0,0,0,0.35)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    // gold double-headed eagle-ish heraldry
    ctx.translate(size / 2, size / 2)
    ctx.fillStyle = '#c9a45c'
    ctx.beginPath()
    ctx.moveTo(0, -70)
    ctx.lineTo(16, -30)
    ctx.lineTo(58, -46)
    ctx.lineTo(40, -8)
    ctx.lineTo(66, 12)
    ctx.lineTo(30, 22)
    ctx.lineTo(24, 62)
    ctx.lineTo(0, 38)
    ctx.lineTo(-24, 62)
    ctx.lineTo(-30, 22)
    ctx.lineTo(-66, 12)
    ctx.lineTo(-40, -8)
    ctx.lineTo(-58, -46)
    ctx.lineTo(-16, -30)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#7c1f21'
    ctx.beginPath()
    ctx.arc(0, -8, 13, 0, Math.PI * 2)
    ctx.fill()
    // border stitching
    ctx.strokeStyle = '#c9a45c'
    ctx.lineWidth = 5
    ctx.strokeRect(-118, -118, 236, 236)
    TEX.banner = tex(c, { repeat: [1, 1], aniso })
  }

  // ---- flame sprite -----------------------------------------------------
  {
    const size = 128
    const c = canvas(size)
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(255,246,190,1)')
    g.addColorStop(0.25, 'rgba(255,190,70,0.95)')
    g.addColorStop(0.55, 'rgba(230,90,20,0.55)')
    g.addColorStop(1, 'rgba(80,20,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    TEX.flame = tex(c, { repeat: [1, 1], aniso })
  }

  // ---- smoke / cloud ----------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    for (let i = 0; i < 26; i++) {
      const x = size * 0.25 + Math.random() * size * 0.5
      const y = size * 0.3 + Math.random() * size * 0.45
      const r = 22 + Math.random() * 55
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(255,255,255,0.5)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    TEX.cloud = tex(c, { repeat: [1, 1], aniso })
  }

  // ---- grass blade sprite ----------------------------------------------
  {
    const size = 128
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, size, size)
    for (let i = 0; i < 26; i++) {
      const x = 18 + Math.random() * (size - 36)
      const h = 40 + Math.random() * 78
      const lean = (Math.random() - 0.5) * 26
      const g = ctx.createLinearGradient(x, size, x, size - h)
      g.addColorStop(0, 'rgba(44,54,24,0.95)')
      g.addColorStop(1, 'rgba(120,132,66,0.9)')
      ctx.strokeStyle = g
      ctx.lineWidth = 1.5 + Math.random() * 2.5
      ctx.beginPath()
      ctx.moveTo(x, size)
      ctx.quadraticCurveTo(x + lean * 0.4, size - h * 0.55, x + lean, size - h)
      ctx.stroke()
    }
    TEX.grassBlade = tex(c, { repeat: [1, 1], aniso })
    TEX.grassBlade.wrapS = TEX.grassBlade.wrapT = THREE.ClampToEdgeWrapping
  }

  // ---- blood splatter ---------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, size, size)
    const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, 80)
    g.addColorStop(0, 'rgba(90,10,8,0.95)')
    g.addColorStop(0.6, 'rgba(70,6,5,0.7)')
    g.addColorStop(1, 'rgba(50,4,3,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2
      const d = 30 + Math.random() * 90
      const r = 1 + Math.random() * 7
      ctx.fillStyle = `rgba(${60 + Math.random() * 40},${4 + Math.random() * 10},${3 + Math.random() * 8},${0.4 + Math.random() * 0.5})`
      ctx.beginPath()
      ctx.ellipse(size / 2 + Math.cos(a) * d, size / 2 + Math.sin(a) * d, r, r * (0.5 + Math.random()), a, 0, Math.PI * 2)
      ctx.fill()
    }
    TEX.blood = tex(c, { repeat: [1, 1], aniso })
    TEX.blood.wrapS = TEX.blood.wrapT = THREE.ClampToEdgeWrapping
  }

  // ---- smoke particle ---------------------------------------------------
  {
    const size = 128
    const c = canvas(size)
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(190,190,190,0.55)')
    g.addColorStop(0.5, 'rgba(120,120,120,0.25)')
    g.addColorStop(1, 'rgba(80,80,80,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    TEX.smoke = tex(c, { repeat: [1, 1], aniso })
  }

  // ---- water ------------------------------------------------------------
  {
    const size = 256
    const c = canvas(size)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#2d4b48'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 90; i++) {
      const y = Math.random() * size
      const x = Math.random() * size
      const w = 10 + Math.random() * 70
      ctx.strokeStyle = `rgba(160,190,180,${0.05 + Math.random() * 0.16})`
      ctx.lineWidth = 1 + Math.random() * 2
      ctx.beginPath()
      ctx.ellipse(x, y, w, 2 + Math.random() * 5, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = 'rgba(10,20,20,0.18)'
      ctx.lineWidth = 2
      const y = Math.random() * size
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(size * 0.3, y + 12, size * 0.7, y - 12, size, y + 4)
      ctx.stroke()
    }
    TEX.water = tex(c, { repeat: [4, 4], aniso })
  }

  // ---- normal maps for terrain-ish surfaces -----------------------------
  TEX.grassN = normalMap(
    256,
    (x, y) => Math.sin(x * 0.7) * 0.2 + Math.sin(y * 0.9) * 0.2 + Math.sin((x + y) * 0.25) * 0.3,
    1.0
  )
  TEX.dirtN = normalMap(
    256,
    (x, y) => Math.sin(x * 0.3) * 0.3 + Math.sin(y * 0.4) * 0.3 + Math.sin((x * 0.13 + y * 0.17)) * 0.5,
    1.4
  )
  TEX.woodN.wrapS = TEX.woodN.wrapT = THREE.RepeatWrapping
  TEX.stoneN.wrapS = TEX.stoneN.wrapT = THREE.RepeatWrapping
  TEX.plasterN.wrapS = TEX.plasterN.wrapT = THREE.RepeatWrapping
}
