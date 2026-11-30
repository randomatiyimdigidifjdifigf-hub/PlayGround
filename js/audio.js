// Prosedürel Ortaçağ ses motoru — WebAudio
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.musicMode = 'menu';
    this.ambienceMode = 'village';
    this.musicVol = 0.34;
    this.sfxVol = 0.6;
    this.ambVol = 0.3;
    this.enabled = true;
    this.beat = 0;
    this.nextNote = 0;
    this.timer = null;
    this.birdTimer = 0;
    this.melodySeed = Math.random() * 1000;
  }

  init() {
    if (this.ready) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16; this.comp.ratio.value = 4;
    this.master.connect(this.comp); this.comp.connect(ctx.destination);
    this.music = ctx.createGain(); this.music.gain.value = this.musicVol; this.music.connect(this.master);
    this.sfxGain = ctx.createGain(); this.sfxGain.gain.value = this.sfxVol; this.sfxGain.connect(this.master);
    this.amb = ctx.createGain(); this.amb.gain.value = this.ambVol; this.amb.connect(this.master);
    this.noiseBuf = this.makeNoise(2.0);
    this.ready = true;
    this.startAmbience();
    this.nextNote = ctx.currentTime + 0.2;
    this.timer = setInterval(() => this.schedule(), 180);
    this.schedule();
  }

  makeNoise(seconds) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      d[i] = last * 3.5;
    }
    return buf;
  }

  setVolumes(music, sfx, amb) {
    if (music !== undefined) { this.musicVol = music; if (this.music) this.music.gain.value = music; }
    if (sfx !== undefined) { this.sfxVol = sfx; if (this.sfxGain) this.sfxGain.gain.value = sfx; }
    if (amb !== undefined) { this.ambVol = amb; if (this.amb) this.amb.gain.value = amb; }
  }

  // ---------- Müzik ----------
  setMusic(mode) {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    this.beat = 0;
    if (this.ctx) this.nextNote = this.ctx.currentTime + 0.1;
  }

  setAmbience(mode) {
    this.ambienceMode = mode;
    if (this.windFilter) {
      const f = mode === 'interior' ? 280 : mode === 'city' ? 700 : 450;
      this.windFilter.frequency.setTargetAtTime(f, this.ctx.currentTime, 1.2);
      this.windGain.gain.setTargetAtTime(mode === 'interior' ? 0.06 : 0.22, this.ctx.currentTime, 1.2);
    }
  }

  track() {
    switch (this.musicMode) {
      case 'menu': return { tempo: 54, root: 146.83, scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [0, 3, 7]], mel: [0, 3, 2, 5, 3, 7, 5, 3], drone: true };
      case 'combat': return { tempo: 92, root: 110, scale: [0, 1, 3, 5, 6, 8, 10], chords: [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]], mel: [0, 3, 5, 3, 6, 5, 3, 1], drone: true, drums: true };
      case 'siege': return { tempo: 108, root: 98, scale: [0, 1, 3, 5, 6, 8, 10], chords: [[0, 3, 7], [0, 1, 5], [-2, 3, 6], [0, 5, 7]], mel: [0, 1, 3, 1, 6, 5, 3, 1], drone: true, drums: true, horn: true };
      case 'city': return { tempo: 66, root: 164.81, scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [0, 3, 7]], mel: [0, 2, 3, 5, 7, 5, 3, 2], drone: true };
      case 'night': return { tempo: 44, root: 130.81, scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 3, 7], [-4, 0, 3], [-5, -2, 2], [0, 3, 7]], mel: [0, 3, 2, 0, 5, 3, 2, 0], drone: true };
      default: return { tempo: 62, root: 146.83, scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [0, 3, 7]], mel: [0, 3, 5, 3, 2, 0, 3, 5], drone: true };
    }
  }

  schedule() {
    if (!this.ready || !this.enabled) return;
    const ctx = this.ctx;
    const t = this.track();
    const step = 60 / t.tempo / 2;
    while (this.nextNote < ctx.currentTime + 0.5) {
      const beat = this.beat;
      const time = this.nextNote;
      const bar = Math.floor(beat / 8) % 4;
      const chord = t.chords[bar];
      if (beat % 8 === 0) {
        this.drone(t.root / 2, time, step * 8.2, 0.055);
        if (this.musicMode !== 'menu' || beat % 16 === 0) this.pluck(t.root / 2 * Math.pow(2, chord[0] / 12), time, 0.09, 1.8);
      }
      if (beat % 8 === 4) {
        for (const c of chord) this.pluck(t.root / 2 * Math.pow(2, c / 12), time + 0.01, 0.035, 2.2);
      }
      const melIdx = (beat + Math.floor(this.melodySeed)) % t.mel.length;
      const note = t.mel[melIdx];
      const octave = (beat % 16 < 8) ? 1 : 2;
      if (beat % 2 === 0 || (t.drums && beat % 4 === 2)) {
        const f = t.root * octave * Math.pow(2, note / 12);
        if (this.musicMode === 'combat' || this.musicMode === 'siege') {
          this.pluck(f, time, 0.06, 0.55);
        } else {
          this.flute(f, time, step * 1.7, 0.045);
        }
      }
      if (t.drums) {
        if (beat % 8 === 0) this.drum(time, 'low', 0.22);
        if (beat % 4 === 2) this.drum(time, 'high', 0.1);
        if (this.musicMode === 'siege' && beat % 8 === 6) this.drum(time, 'low', 0.15);
      }
      if (t.horn && beat % 32 === 16) this.horn(t.root * 0.5, time, 2.6, 0.06);
      this.beat++;
      this.nextNote += step;
    }
  }

  drone(freq, time, dur, vol) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = 320; f.Q.value = 2;
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.5);
    g.gain.setValueAtTime(vol, time + dur - 0.8);
    g.gain.linearRampToValueAtTime(0, time + dur);
    o.connect(f); f.connect(g); g.connect(this.music);
    o.start(time); o.stop(time + dur + 0.1);
  }

  pluck(freq, time, vol, dur = 1.2) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = freq;
    o2.type = 'sawtooth'; o2.frequency.value = freq * 1.002;
    f.type = 'lowpass'; f.frequency.setValueAtTime(2400, time); f.frequency.exponentialRampToValueAtTime(600, time + dur);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(this.music);
    o.start(time); o2.start(time); o.stop(time + dur); o2.stop(time + dur);
  }

  flute(freq, time, dur, vol) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    lfo.frequency.value = 5.1; lg.gain.value = 3.2;
    lfo.connect(lg); lg.connect(o.frequency);
    f.type = 'lowpass'; f.frequency.value = 1800;
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.08);
    g.gain.setValueAtTime(vol, time + dur - 0.15);
    g.gain.linearRampToValueAtTime(0, time + dur);
    o.connect(f); f.connect(g); g.connect(this.music);
    lfo.start(time); o.start(time); o.stop(time + dur + 0.05); lfo.stop(time + dur + 0.05);
  }

  horn(freq, time, dur, vol) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, time); o.frequency.linearRampToValueAtTime(freq * 1.01, time + dur);
    f.type = 'lowpass'; f.frequency.value = 700;
    g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(vol, time + 0.3); g.gain.setValueAtTime(vol, time + dur - 0.5); g.gain.linearRampToValueAtTime(0, time + dur);
    o.connect(f); f.connect(g); g.connect(this.music);
    o.start(time); o.stop(time + dur + 0.1);
  }

  drum(time, kind, vol) {
    const ctx = this.ctx;
    if (kind === 'low') {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(110, time); o.frequency.exponentialRampToValueAtTime(42, time + 0.3);
      g.gain.setValueAtTime(vol, time); g.gain.exponentialRampToValueAtTime(0.0001, time + 0.45);
      o.connect(g); g.connect(this.music); o.start(time); o.stop(time + 0.5);
    } else {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, time); g.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
      src.connect(f); f.connect(g); g.connect(this.music);
      src.start(time, Math.random()); src.stop(time + 0.15);
    }
  }

  // ---------- Ambiyans ----------
  startAmbience() {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf; src.loop = true;
    const f = this.windFilter = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 450; f.Q.value = 0.7;
    const g = this.windGain = ctx.createGain(); g.gain.value = 0.22;
    src.connect(f); f.connect(g); g.connect(this.amb);
    src.start();
    // yaprak hışırtısı
    const src2 = ctx.createBufferSource(); src2.buffer = this.noiseBuf; src2.loop = true; src2.playbackRate.value = 1.7;
    const f2 = ctx.createBiquadFilter(); f2.type = 'highpass'; f2.frequency.value = 900;
    const g2 = ctx.createGain(); g2.gain.value = 0.05;
    src2.connect(f2); f2.connect(g2); g2.connect(this.amb); src2.start();
    this.ambienceTimer = setInterval(() => this.ambientTick(), 2600);
  }

  ambientTick() {
    if (!this.ready) return;
    const ctx = this.ctx;
    if (this.ambienceMode === 'interior') return;
    // kuşlar / karga / uzak köpek
    const r = Math.random();
    const t = ctx.currentTime + Math.random() * 0.4;
    if (r < 0.55) {
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(2100 + Math.random() * 1300, t + i * 0.11);
        o.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 900, t + i * 0.11 + 0.07);
        g.gain.setValueAtTime(0, t + i * 0.11); g.gain.linearRampToValueAtTime(0.025, t + i * 0.11 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.09);
        o.connect(g); g.connect(this.amb); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.12);
      }
    } else if (r < 0.72) {
      // karga
      for (let i = 0; i < 2; i++) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t + i * 0.28); o.frequency.linearRampToValueAtTime(300, t + i * 0.28 + 0.2);
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2;
        g.gain.setValueAtTime(0.04, t + i * 0.28); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.28 + 0.24);
        o.connect(f); f.connect(g); g.connect(this.amb); o.start(t + i * 0.28); o.stop(t + i * 0.28 + 0.3);
      }
    } else if (r < 0.82) {
      // uzak köpek
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(160, t + 0.5);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
      g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(f); f.connect(g); g.connect(this.amb); o.start(t); o.stop(t + 0.65);
    } else if (this.ambienceMode === 'city') {
      // kalabalık uğultusu
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.8;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.03, t + 0.8); g.gain.linearRampToValueAtTime(0, t + 2.5);
      src.connect(f); f.connect(g); g.connect(this.amb); src.start(t); src.stop(t + 2.6);
    }
  }

  // ---------- SFX ----------
  noiseBurst(dur, freq, q, vol, type = 'bandpass', when = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  tone(freq, dur, vol, type = 'sine', slide = 0, when = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.sfxGain); o.start(t); o.stop(t + dur + 0.02);
  }

  sfx(name, arg) {
    if (!this.ready || !this.enabled) return;
    switch (name) {
      case 'step': this.noiseBurst(0.09, arg === 'wood' ? 700 : arg === 'cobble' ? 1100 : 350, 1.4, 0.09); break;
      case 'swing': this.noiseBurst(0.2, 1500, 1.1, 0.13); break;
      case 'swingHeavy': this.noiseBurst(0.34, 900, 0.8, 0.18); break;
      case 'hitFlesh': this.noiseBurst(0.14, 280, 1.5, 0.3); this.tone(90, 0.18, 0.18, 'sine', -40); break;
      case 'hitMetal': this.noiseBurst(0.22, 3200, 3.5, 0.18); this.tone(1200, 0.3, 0.08, 'square', -600); this.tone(1750, 0.22, 0.05, 'sine', -400); break;
      case 'block': this.tone(420, 0.18, 0.12, 'square', -160); this.noiseBurst(0.12, 2600, 2.5, 0.12); break;
      case 'coin': this.tone(1900, 0.12, 0.07, 'triangle'); this.tone(2500, 0.16, 0.05, 'triangle', 300, 0.05); break;
      case 'pickup': this.tone(520, 0.1, 0.05, 'triangle'); this.tone(780, 0.12, 0.04, 'sine', 0, 0.07); break;
      case 'click': this.noiseBurst(0.04, 2200, 2, 0.06); break;
      case 'open': this.noiseBurst(0.3, 500, 0.8, 0.12, 'lowpass'); break;
      case 'lockpick': for (let i = 0; i < 3; i++) this.noiseBurst(0.05, 3000 + i * 400, 3, 0.07, 'bandpass', i * 0.13); break;
      case 'bow': this.tone(260, 0.16, 0.08, 'triangle', -120); this.noiseBurst(0.14, 1800, 2, 0.09); break;
      case 'arrowHit': this.noiseBurst(0.12, 500, 2, 0.16); break;
      case 'horse': this.tone(180, 0.5, 0.05, 'sawtooth', -50); break;
      case 'pain': this.tone(240, 0.28, 0.1, 'sawtooth', -90); break;
      case 'death': this.tone(160, 0.9, 0.12, 'sawtooth', -110); break;
      case 'quest': [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.5, 0.05, 'triangle', 0, i * 0.12)); break;
      case 'crime': [392, 349, 311].forEach((f, i) => this.tone(f, 0.6, 0.07, 'sawtooth', 0, i * 0.16)); break;
      case 'eat': this.noiseBurst(0.18, 400, 1.2, 0.09); break;
      case 'drink': this.tone(300, 0.2, 0.05, 'sine', -100); this.noiseBurst(0.2, 500, 1, 0.05); break;
      case 'door': this.noiseBurst(0.4, 300, 0.7, 0.14, 'lowpass'); break;
      case 'horseStep': this.noiseBurst(0.08, 220, 1.2, 0.11); break;
      case 'catapult': this.tone(70, 0.7, 0.2, 'sine', -35); this.noiseBurst(0.6, 300, 0.6, 0.2, 'lowpass'); break;
      case 'explosion': this.noiseBurst(0.8, 180, 0.4, 0.4, 'lowpass'); this.tone(55, 0.8, 0.3, 'sine', -20); break;
      case 'levelup': [392, 523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.7, 0.05, 'triangle', 0, i * 0.1)); break;
      case 'ambush': [220, 196, 174].forEach((f, i) => this.tone(f, 0.7, 0.1, 'sawtooth', 0, i * 0.2)); break;
    }
  }

  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
}
