import { clamp, rand, pick } from './util.js'

export class AudioEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.musicBus = null
    this.sfxBus = null
    this.ambientBus = null
    this.delay = null
    this.enabled = true
    this.musicVolume = 0.55
    this.sfxVolume = 0.8
    this.musicTimer = 2
    this.birdTimer = 4
    this.cricketTimer = 3
    this.night = 0
    this.combat = false
    this.phrase = 0
    this.windGain = null
    this.ready = false
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume()
      return
    }
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    this.ctx = new Ctx()
    this.master = this.ctx.createGain()
    this.master.gain.value = 0.75
    this.master.connect(this.ctx.destination)
    this.musicBus = this.ctx.createGain()
    this.musicBus.gain.value = this.musicVolume * 0.35
    this.musicBus.connect(this.master)
    this.sfxBus = this.ctx.createGain()
    this.sfxBus.gain.value = this.sfxVolume
    this.sfxBus.connect(this.master)
    this.ambientBus = this.ctx.createGain()
    this.ambientBus.gain.value = 0.5
    this.ambientBus.connect(this.master)
    this.delay = this.ctx.createDelay(2)
    this.delay.delayTime.value = 0.34
    const fb = this.ctx.createGain()
    fb.gain.value = 0.28
    const wet = this.ctx.createGain()
    wet.gain.value = 0.35
    this.delay.connect(fb)
    fb.connect(this.delay)
    this.delay.connect(wet)
    wet.connect(this.musicBus)
    this.ready = true
    this.startWind()
    this.startMusic()
    if (this.ctx.state === 'suspended') this.ctx.resume()
  }

  noiseBuffer(seconds = 2) {
    const len = Math.floor(this.ctx.sampleRate * seconds)
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
    return buffer
  }

  startWind() {
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer(4)
    src.loop = true
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 380
    filter.Q.value = 0.6
    const gain = this.ctx.createGain()
    gain.gain.value = 0.05
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.ambientBus)
    src.start()
    this.windGain = gain
    this.windFilter = filter
  }

  startMusic() {
    this.musicTimer = 1.2
  }

  tone(freq, dur, { type = 'sine', gain = 0.1, attack = 0.01, release = 0.2, slide = 0, bus = this.sfxBus, when = 0, detune = 0 } = {}) {
    if (!this.ctx) return
    const t = this.ctx.currentTime + when
    const osc = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur)
    osc.detune.value = detune
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release)
    osc.connect(g)
    g.connect(bus)
    osc.start(t)
    osc.stop(t + dur + release + 0.05)
  }

  noise(dur, { gain = 0.1, freq = 800, q = 1, type = 'bandpass', slide = 0, bus = this.sfxBus, when = 0, attack = 0.005 } = {}) {
    if (!this.ctx) return
    const t = this.ctx.currentTime + when
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer(Math.max(0.15, dur + 0.1))
    const filter = this.ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.setValueAtTime(freq, t)
    if (slide) filter.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur)
    filter.Q.value = q
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(filter)
    filter.connect(g)
    g.connect(bus)
    src.start(t)
    src.stop(t + dur + 0.12)
  }

  pluck(freq, when = 0, gain = 0.07, dur = 0.7) {
    this.tone(freq, dur, { type: 'triangle', gain, attack: 0.005, release: 0.5, bus: this.musicBus, when })
    this.tone(freq * 2, dur * 0.5, { type: 'sine', gain: gain * 0.35, attack: 0.005, release: 0.3, bus: this.musicBus, when })
  }

  pad(freqs, when = 0, dur = 5, gain = 0.035) {
    for (const f of freqs) {
      this.tone(f, dur, { type: 'sine', gain, attack: 1.4, release: 2.2, bus: this.musicBus, when, detune: rand(-6, 6) })
      this.tone(f * 1.005, dur, { type: 'triangle', gain: gain * 0.35, attack: 1.8, release: 2.4, bus: this.musicBus, when })
    }
  }

  scheduleMusic() {
    const scales = [
      [146.83, 174.61, 196.0, 220.0, 246.94, 293.66, 329.63],
      [130.81, 155.56, 174.61, 196.0, 220.0, 261.63, 293.66],
      [164.81, 196.0, 220.0, 246.94, 293.66, 329.63, 392.0]
    ]
    const scale = scales[this.phrase % scales.length]
    const root = scale[0]
    if (this.night > 0.6) {
      this.pad([root / 2, root * 0.75, root * 1.5], 0, 7, 0.03)
      if (Math.random() < 0.75) this.pluck(pick(scale) / 2, 0.6 + Math.random() * 2, 0.035, 1.4)
    } else if (this.combat) {
      this.pad([root, root * 1.2, root * 1.5], 0, 3, 0.03)
      for (let i = 0; i < 6; i++) {
        this.tone(60, 0.18, { type: 'sine', gain: 0.16, slide: -25, when: i * 0.38 })
        this.noise(0.08, { gain: 0.05, freq: 220, when: i * 0.38 })
      }
    } else {
      this.pad([root, root * 1.5, root * 2], 0, 6.5, 0.032)
      const notes = Math.random() < 0.4 ? 3 : 2
      for (let i = 0; i < notes; i++) {
        this.pluck(pick(scale) * (Math.random() < 0.3 ? 2 : 1), 0.8 + i * 1.3 + Math.random() * 0.5, 0.05, 1.1)
      }
      if (this.phrase % 3 === 0) this.tone(root * 4, 0.4, { type: 'sine', gain: 0.02, attack: 0.05, release: 1.2, bus: this.musicBus, when: 2.2 })
    }
    this.phrase++
    this.musicTimer = this.night > 0.6 ? 11 : 7.5
  }

  update(dt, { night = 0, combat = false, paused = false } = {}) {
    if (!this.ctx) return
    this.night = night
    this.combat = combat
    if (paused) {
      this.musicBus.gain.value += (this.musicVolume * 0.12 - this.musicBus.gain.value) * 0.05
      return
    }
    this.musicBus.gain.value += (this.musicVolume * 0.35 - this.musicBus.gain.value) * 0.02
    if (this.windGain) this.windGain.gain.value = 0.035 + Math.sin(performance.now() * 0.0004) * 0.02
    this.musicTimer -= dt
    if (this.musicTimer <= 0) this.scheduleMusic()
    this.birdTimer -= dt
    if (this.birdTimer <= 0) {
      this.birdTimer = this.night > 0.5 ? 14 : 3 + Math.random() * 7
      if (this.night < 0.5) this.bird()
    }
    this.cricketTimer -= dt
    if (this.cricketTimer <= 0) {
      this.cricketTimer = 1.2 + Math.random() * 2.5
      if (this.night > 0.4) this.cricket()
    }
  }

  bird() {
    const base = 1800 + Math.random() * 1400
    const n = 2 + Math.floor(Math.random() * 3)
    for (let i = 0; i < n; i++) {
      this.tone(base + Math.random() * 400, 0.05, { type: 'sine', gain: 0.02, slide: rand(-300, 400), when: i * 0.11, attack: 0.005, release: 0.08 })
    }
  }

  cricket() {
    const f = 4200 + Math.random() * 800
    for (let i = 0; i < 3; i++) this.tone(f, 0.03, { type: 'sine', gain: 0.008, when: i * 0.07, attack: 0.003, release: 0.04 })
  }

  footstep(horse = false, crouch = false) {
    if (horse) {
      this.tone(95, 0.08, { type: 'sine', gain: 0.11, slide: -30 })
      this.noise(0.08, { gain: 0.05, freq: 500 })
      return
    }
    this.noise(crouch ? 0.07 : 0.1, { gain: crouch ? 0.02 : 0.045, freq: 600 + Math.random() * 500, q: 0.8 })
    this.tone(110 + Math.random() * 30, 0.05, { type: 'sine', gain: 0.03, slide: -30 })
  }

  whoosh(gain = 0.2, pitch = 1) {
    this.noise(0.18, { gain, freq: 500 * pitch, q: 1.2, slide: 1600 * pitch })
  }

  fleshHit() {
    this.tone(90, 0.12, { type: 'sine', gain: 0.18, slide: -40 })
    this.noise(0.12, { gain: 0.14, freq: 900, q: 0.8, type: 'lowpass' })
  }

  hurt() {
    this.tone(160, 0.16, { type: 'sawtooth', gain: 0.06, slide: -50 })
    this.noise(0.1, { gain: 0.06, freq: 500 })
  }

  block() {
    this.tone(720, 0.12, { type: 'square', gain: 0.05, slide: -120 })
    this.noise(0.08, { gain: 0.08, freq: 2500, q: 2 })
  }

  parry() {
    this.tone(1300, 0.2, { type: 'sine', gain: 0.09, slide: -200 })
    this.tone(1900, 0.16, { type: 'sine', gain: 0.05, slide: -300 })
    this.noise(0.1, { gain: 0.05, freq: 3500, q: 3 })
  }

  coin() {
    this.tone(1200, 0.06, { type: 'sine', gain: 0.07 })
    this.tone(1700, 0.08, { type: 'sine', gain: 0.05, when: 0.06 })
  }

  pickup() {
    this.tone(600, 0.08, { type: 'sine', gain: 0.05 })
    this.tone(900, 0.1, { type: 'sine', gain: 0.04, when: 0.07 })
  }

  quest() {
    this.tone(523.25, 0.3, { type: 'sine', gain: 0.06, attack: 0.02, release: 0.5 })
    this.tone(659.25, 0.3, { type: 'sine', gain: 0.05, when: 0.12, release: 0.5 })
    this.tone(783.99, 0.5, { type: 'sine', gain: 0.05, when: 0.24, release: 0.8 })
  }

  uiClick() {
    this.tone(320, 0.05, { type: 'sine', gain: 0.03 })
  }

  door() {
    this.noise(0.5, { gain: 0.06, freq: 240, q: 2, slide: -80 })
    this.tone(80, 0.3, { type: 'sine', gain: 0.05, slide: -20 })
  }

  bow() {
    this.tone(240, 0.18, { type: 'triangle', gain: 0.06, slide: -120 })
    this.noise(0.12, { gain: 0.05, freq: 1200, slide: 800 })
  }

  arrow() {
    this.noise(0.22, { gain: 0.04, freq: 1800, q: 2, slide: -1000 })
  }

  horse() {
    this.tone(95, 0.08, { type: 'sine', gain: 0.1, slide: -30 })
    this.noise(0.08, { gain: 0.05, freq: 400 })
  }

  drink() {
    this.noise(0.25, { gain: 0.04, freq: 600, q: 1.5 })
    this.tone(200, 0.15, { type: 'sine', gain: 0.04, slide: 80 })
  }

  eat() {
    this.noise(0.18, { gain: 0.05, freq: 1000, q: 1.2 })
    this.noise(0.12, { gain: 0.03, freq: 500, q: 1.2 })
  }

  torch() {
    this.noise(0.35, { gain: 0.05, freq: 900, q: 0.8, slide: -300 })
  }

  enemyTelegraph() {
    this.noise(0.28, { gain: 0.03, freq: 700, q: 2, slide: 500 })
    this.tone(130, 0.3, { type: 'sawtooth', gain: 0.025, slide: 40 })
  }

  death() {
    this.tone(110, 1.2, { type: 'sine', gain: 0.08, slide: -50 })
    this.tone(146.83, 1.4, { type: 'sine', gain: 0.05, slide: -40 })
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((n, i) => this.tone(n, 0.4, { type: 'sine', gain: 0.05, when: i * 0.1, release: 0.6 }))
  }

  setVolumes(music, sfx) {
    this.musicVolume = music
    this.sfxVolume = sfx
    if (this.musicBus) this.musicBus.gain.value = music * 0.35
    if (this.sfxBus) this.sfxBus.gain.value = sfx
  }
}
