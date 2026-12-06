export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const invLerp = (a, b, v) => (v - a) / (b - a)
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a)
export const randInt = (a, b) => Math.floor(rand(a, b + 1))
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
export const chance = (p) => Math.random() < p
export const TAU = Math.PI * 2
export const deg = (d) => (d * Math.PI) / 180

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hash2 = (x, y) => {
  let h = x * 374761393 + y * 668265263
  h = (h ^ (h >> 13)) * 1274126177
  h = h ^ (h >> 16)
  return ((h >>> 0) % 100000) / 100000
}

export function valueNoise(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const a = hash2(xi, yi)
  const b = hash2(xi + 1, yi)
  const c = hash2(xi, yi + 1)
  const d = hash2(xi + 1, yi + 1)
  return lerp(lerp(a, b, u), lerp(c, d, u), v)
}

export function fbm(x, y, octaves = 4, lacunarity = 2, gain = 0.5) {
  let amp = 0.5
  let freq = 1
  let sum = 0
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq, y * freq) * amp
    norm += amp
    amp *= gain
    freq *= lacunarity
  }
  return sum / norm
}

export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt))
}

export function angleDelta(a, b) {
  let d = b - a
  while (d > Math.PI) d -= TAU
  while (d < -Math.PI) d += TAU
  return d
}

export function dampAngle(current, target, lambda, dt) {
  return current + angleDelta(current, target) * (1 - Math.exp(-lambda * dt))
}

export function formatCoin(n) {
  return new Intl.NumberFormat('tr-TR').format(Math.round(n))
}

export function formatTime(hour) {
  const h = Math.floor(hour) % 24
  const m = Math.floor((hour % 1) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function formatWeight(w) {
  return w.toFixed(1).replace('.', ',')
}

export function shuffle(arr, rng = Math.random) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pointInBox(px, pz, box, pad = 0) {
  const dx = px - box.x
  const dz = pz - box.z
  const c = Math.cos(-box.rot || 0)
  const s = Math.sin(-box.rot || 0)
  const lx = dx * c - dz * s
  const lz = dx * s + dz * c
  return Math.abs(lx) < box.hw + pad && Math.abs(lz) < box.hd + pad
}

export function resolveCircleBox(px, pz, radius, box) {
  const c = Math.cos(-(box.rot || 0))
  const s = Math.sin(-(box.rot || 0))
  let lx = (px - box.x) * c - (pz - box.z) * s
  let lz = (px - box.x) * s + (pz - box.z) * c
  const hw = box.hw + radius
  const hd = box.hd + radius
  if (Math.abs(lx) >= hw || Math.abs(lz) >= hd) return null
  const ox = hw - Math.abs(lx)
  const oz = hd - Math.abs(lz)
  if (ox < oz) lx = Math.sign(lx || 1) * hw
  else lz = Math.sign(lz || 1) * hd
  const cc = Math.cos(box.rot || 0)
  const ss = Math.sin(box.rot || 0)
  return { x: box.x + lx * cc - lz * ss, z: box.z + lx * ss + lz * cc }
}
