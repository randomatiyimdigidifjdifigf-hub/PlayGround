// Procedural medieval score + foley. No external audio assets.
export class AudioEngine {
  constructor() {
    this.ctx = null; this.started = false; this.scene = 'title'; this.musicVol = .55; this.sfxVol = .8;
    this.nextBeat = 0; this.beat = 0; this.timer = null; this.rainGain = null; this.windGain = null;
    this.lastFoot = 0;
  }
  init() {
    if (this.started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = .9; this.master.connect(this.ctx.destination);
    this.music = this.ctx.createGain(); this.music.gain.value = this.musicVol; this.music.connect(this.master);
    this.sfx = this.ctx.createGain(); this.sfx.gain.value = this.sfxVol; this.sfx.connect(this.master);
    this.ambient = this.ctx.createGain(); this.ambient.gain.value = .4; this.ambient.connect(this.master);
    this.noiseBuf = this.makeNoise(2.0);
    this.startAmbient();
    this.started = true;
    this.nextBeat = this.ctx.currentTime + .2;
    this.timer = setInterval(() => this.schedule(), 180);
    this.setScene(this.scene);
  }
  makeNoise(sec) {
    const b = this.ctx.createBuffer(1, this.ctx.sampleRate * sec, this.ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  setVolumes(music, sfx) {
    this.musicVol = music; this.sfxVol = sfx;
    if (this.music) this.music.gain.setTargetAtTime(music, this.ctx.currentTime, .1);
    if (this.sfx) this.sfx.gain.setTargetAtTime(sfx, this.ctx.currentTime, .1);
  }
  setScene(name) {
    if (!this.ctx) { this.scene = name; return; }
    if (this.scene === name) return;
    this.scene = name;
    // transition drones by fading current music bus and restarting pattern
    this.music.gain.cancelScheduledValues(this.ctx.currentTime);
    this.music.gain.setValueAtTime(this.musicVol * .25, this.ctx.currentTime);
    this.music.gain.linearRampToValueAtTime(this.musicVol, this.ctx.currentTime + 1.8);
    this.beat = 0;
    this.nextBeat = this.ctx.currentTime + .25;
  }
  startAmbient() {
    // rain
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = .6;
    this.rainGain = this.ctx.createGain(); this.rainGain.gain.value = 0;
    src.connect(bp); bp.connect(this.rainGain); this.rainGain.connect(this.ambient); src.start();
    // wind
    const src2 = this.ctx.createBufferSource(); src2.buffer = this.noiseBuf; src2.loop = true;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 360; lp.Q.value = .4;
    this.windGain = this.ctx.createGain(); this.windGain.gain.value = .055;
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = .09; const lg = this.ctx.createGain(); lg.gain.value = .03;
    lfo.connect(lg); lg.connect(this.windGain.gain); lfo.start();
    src2.connect(lp); lp.connect(this.windGain); this.windGain.connect(this.ambient); src2.start();
  }
  setRain(v) { if (this.rainGain) this.rainGain.gain.setTargetAtTime(v * .22, this.ctx.currentTime, 1.2); }
  note(freq, t, dur, type = 'sine', gain = .1, cutoff = 2200, attack = .01, release = .18, detune = 0) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    o.type = type; o.frequency.value = freq; o.detune.value = detune;
    f.type = 'lowpass'; f.frequency.value = cutoff; f.Q.value = .5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(this.music);
    o.start(t); o.stop(t + dur + .05);
  }
  pluck(freq, t, dur = 1.2, gain = .075, type = 'triangle') {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = 2600;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur + .05);
  }
  noise(t, dur, gain, type = 'highpass', freq = 1200, q = .7, bus = null) {
    if (!this.ctx) return;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(bus || this.sfx); src.start(t); src.stop(t + dur + .05);
  }
  drum(t, gain = .3, freq = 52, dur = .55) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(freq * 2.2, t); o.frequency.exponentialRampToValueAtTime(freq, t + .1);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur + .05);
    this.noise(t, .09, gain * .5, 'lowpass', 400, .6, this.music);
  }
  schedule() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.nextBeat < now) this.nextBeat = now + .05;
    while (this.nextBeat < now + .5) {
      this.playBeat(this.beat, this.nextBeat);
      this.beat++;
      const bpm = this.bpm();
      this.nextBeat += 60 / bpm / 2;
    }
  }
  bpm() {
    return { title: 54, village: 60, city: 86, stealth: 64, siege: 128, aftermath: 48, vault: 70, tavern: 76 }[this.scene] || 64;
  }
  playBeat(b, t) {
    const D3 = 146.83, F3 = 174.61, G3 = 196, A3 = 220, Bb3 = 233.08, C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392, A4 = 440, Bb4 = 466.16, C5 = 523.25, D5 = 587.33;
    const scene = this.scene;
    if (scene === 'title' || scene === 'village' || scene === 'aftermath') {
      const root = scene === 'aftermath' ? 130.81 : 146.83;
      if (b % 8 === 0) { this.note(root / 2, t, 7, 'sawtooth', .045, 420, .8, .5, -4); this.note(root / 2 * 1.5, t + .1, 7, 'sine', .028, 500, 1.2, .8, 5); }
      if (b % 4 === 0) this.pluck(root * (b % 16 === 0 ? 1 : 1.5), t + .05, 2.2, .055);
      if (b % 2 === 0) {
        const mel = [D4, F4, G4, A4, C5, A4, G4, F4, E4, D4, C4, D4];
        const f = mel[(b / 2) % mel.length | 0];
        this.pluck(f, t, 1.4, .038, 'sawtooth');
      }
      if (scene === 'village' && b % 6 === 0) this.note(D3, t, 2.4, 'sine', .02, 600, .4, .6);
      if (scene === 'aftermath' && b % 8 === 0) this.note(G3, t, 5, 'sawtooth', .035, 800, .8, .5);
    } else if (scene === 'city') {
      if (b % 8 === 0) { this.note(D3 / 2, t, 6, 'sawtooth', .04, 380, .6, .4); }
      if (b % 2 === 0) this.pluck([D4, F4, A4, G4, F4, E4, D4, C4][(b / 2) % 8 | 0], t, .7, .04);
      if (b % 4 === 0) this.pluck(D3 * 1.5, t + .12, 1.2, .028, 'square');
      if (b % 8 === 4) this.drum(t, .08, 62, .3);
    } else if (scene === 'stealth' || scene === 'vault') {
      if (b % 8 === 0) this.note(D3 / 2, t, 8, 'sawtooth', .04, 240, 1.2, .6, -6);
      if (b % 4 === 2) this.note(D3 * 1.06, t, 3, 'sine', .018, 500, .6, .8);
      if (b % 8 === 6) this.noise(t, .12, .02, 'highpass', 4200, .4, this.music);
      if (scene === 'vault' && b % 8 === 0) this.drum(t, .06, 42, .5);
    } else if (scene === 'siege') {
      if (b % 2 === 0) this.drum(t, .26, 46, .5);
      if (b % 8 === 4) this.drum(t, .18, 70, .3);
      if (b % 4 === 0) this.note(D3 / 2, t, 2.4, 'sawtooth', .05, 300, .1, .3, -3);
      if (b % 2 === 1) {
        const seq = [D4, F4, G4, A4, Bb4, A4, G4, F4];
        this.note(seq[(b / 2) % 8 | 0], t, .3, 'sawtooth', .035, 1800, .02, .2, 4);
      }
      if (b % 16 === 0) { this.note(D3, t, 4, 'sawtooth', .05, 900, .2, .6); this.note(F3, t, 4, 'sawtooth', .035, 900, .2, .6); }
      if (b % 32 === 20) this.noise(t, .6, .06, 'lowpass', 500, .5, this.music);
    } else if (scene === 'tavern') {
      if (b % 4 === 0) this.pluck(D4, t, .5, .05);
      if (b % 4 === 1) this.pluck(A4, t, .5, .04);
      if (b % 4 === 2) this.pluck(F4, t, .5, .045);
      if (b % 4 === 3) this.pluck(G4, t, .5, .04);
      if (b % 8 === 0) this.note(D3 / 2, t, 3, 'sawtooth', .03, 500, .4, .5);
    }
  }
  play(name, opts = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const v = opts.volume ?? 1;
    switch (name) {
      case 'ui': this.noise(t, .05, .04 * v, 'highpass', 3200, .7); this.note(880, t, .08, 'sine', .02 * v); break;
      case 'swing': this.noise(t, .18, .12 * v, 'bandpass', 900, 1.3); this.note(180, t, .12, 'sine', .04 * v, 600); break;
      case 'heavy': this.noise(t, .28, .17 * v, 'bandpass', 600, 1.2); this.note(110, t, .2, 'sine', .07 * v, 400); break;
      case 'flesh': this.noise(t, .16, .2 * v, 'lowpass', 700, .6); this.note(90, t, .18, 'sine', .12 * v, 220); break;
      case 'metal': for (let i = 0; i < 4; i++) this.note([1240, 1870, 2630, 3410][i], t + i * .006, .5 - i * .08, 'sine', .045 * v, 6000); this.noise(t, .1, .08 * v, 'highpass', 2200); break;
      case 'block': this.noise(t, .09, .14 * v, 'bandpass', 500, 2); this.note(160, t, .12, 'square', .05 * v, 500); break;
      case 'parry': this.note(1300, t, .5, 'triangle', .09 * v, 6000); this.note(2100, t + .02, .35, 'sine', .05 * v); this.noise(t, .12, .1 * v, 'highpass', 3000); break;
      case 'bow': this.noise(t, .22, .07 * v, 'highpass', 1800); this.note(320, t, .18, 'triangle', .05 * v, 1200); break;
      case 'crossbow': this.noise(t, .08, .18 * v, 'lowpass', 900); this.note(120, t, .25, 'square', .08 * v, 500); break;
      case 'reload': this.noise(t, .08, .08 * v, 'bandpass', 1500, 3); this.noise(t + .18, .06, .06 * v, 'bandpass', 2200, 3); break;
      case 'foot': {
        const surf = opts.surface || 'mud';
        const f = { mud: 420, stone: 1100, grass: 1600, wood: 700 }[surf] || 800;
        this.noise(t, .1, .055 * v, 'lowpass', f, .7); this.note(70, t, .08, 'sine', .035 * v, 200);
        break;
      }
      case 'coin': for (let i = 0; i < 3; i++) this.note(1600 + i * 430, t + i * .045, .25, 'sine', .035 * v); break;
      case 'pickup': this.note(660, t, .18, 'triangle', .04 * v); this.note(990, t + .06, .22, 'sine', .03 * v); break;
      case 'loot': this.noise(t, .25, .05 * v, 'bandpass', 1200, .8); break;
      case 'dog': for (let i = 0; i < 2; i++) { this.note(240 - i * 30, t + i * .16, .12, 'sawtooth', .06 * v, 900); } break;
      case 'horse': { const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(180, t + .55); o.frequency.exponentialRampToValueAtTime(320, t + .9); f.type = 'bandpass'; f.frequency.value = 1000; g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.06 * v, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + 1); o.connect(f); f.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 1); break; }
      case 'bird': this.note(2200, t, .1, 'sine', .025 * v); this.note(2800, t + .08, .08, 'sine', .02 * v); break;
      case 'thunder': this.noise(t, 1.8, .22 * v, 'lowpass', 220, .5); this.note(48, t, 1.5, 'sine', .1 * v, 120); break;
      case 'heal': this.note(523, t, .4, 'sine', .04 * v); this.note(784, t + .12, .5, 'sine', .035 * v); break;
      case 'drink': this.noise(t, .3, .03 * v, 'bandpass', 800, 1.2); break;
      case 'death': this.note(110, t, 2.2, 'sawtooth', .08 * v, 300); this.noise(t, 1.2, .1 * v, 'lowpass', 300); break;
      case 'heart': this.note(52, t, .18, 'sine', .12 * v, 100); this.note(46, t + .18, .22, 'sine', .09 * v, 100); break;
      case 'success': [523, 659, 784, 1046].forEach((f, i) => this.note(f, t + i * .11, .5, 'triangle', .04 * v)); break;
      case 'fail': this.note(196, t, .4, 'sawtooth', .05 * v, 500); this.note(146, t + .18, .6, 'sawtooth', .04 * v, 400); break;
      case 'door': this.noise(t, .4, .06 * v, 'bandpass', 300, 2); this.note(80, t, .35, 'sine', .05 * v, 200); break;
      case 'lock': this.noise(t, .06, .08 * v, 'highpass', 2400); this.note(1500, t, .06, 'square', .02 * v); break;
      case 'pour': this.noise(t, 1.4, .09 * v, 'bandpass', 700, .5); break;
      case 'fire': this.noise(t, .08, .035 * v, 'bandpass', 1800, 1.5); break;
      case 'hurt': this.noise(t, .15, .09 * v, 'lowpass', 500); this.note(140, t, .2, 'sawtooth', .05 * v, 400); break;
      case 'alert': this.note(740, t, .18, 'square', .05 * v, 2000); this.note(740, t + .22, .18, 'square', .05 * v, 2000); break;
    }
  }
}
