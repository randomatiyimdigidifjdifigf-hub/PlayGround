import * as THREE from '../vendor/three.module.js';

let seed = 92341;
export function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
export function rr(a, b) { return a + (b - a) * rand(); }
export function ri(a, b) { return Math.floor(rr(a, b + 1)); }
export function pick(a) { return a[Math.floor(rand() * a.length)]; }

function canvas(size = 256) { const c = document.createElement('canvas'); c.width = c.height = size; return c; }
function tex(c, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function greyTex(c, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  return t;
}
function noiseFill(ctx, w, h, base, spread, density = 1) {
  const img = ctx.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    const n = (rand() - 0.5) * spread * (rand() < density ? 1 : 0.2);
    img.data[i * 4] = Math.max(0, Math.min(255, base[0] + n));
    img.data[i * 4 + 1] = Math.max(0, Math.min(255, base[1] + n));
    img.data[i * 4 + 2] = Math.max(0, Math.min(255, base[2] + n));
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}
function grain(ctx, w, h, amount = 18, alpha = 0.08) {
  ctx.save(); ctx.globalAlpha = alpha;
  for (let i = 0; i < w * h * 0.09; i++) {
    const v = ri(0, 255); ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * w, rand() * h, 1, 1);
  }
  ctx.restore();
}
function cracks(ctx, w, h, n, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 1;
  for (let i = 0; i < n; i++) {
    let x = rand() * w, y = rand() * h; ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < ri(3, 8); j++) { x += rr(-14, 14); y += rr(-12, 12); ctx.lineTo(x, y); }
    ctx.stroke();
  }
}

export function stoneTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [104, 98, 87], 44);
  const bh = 34;
  for (let row = 0; row < size / bh + 1; row++) {
    let offset = (row % 2) * 26;
    for (let col = -1; col < 7; col++) {
      const bx = col * 58 + offset + rr(-3, 3), by = row * bh + rr(-2, 2);
      x.fillStyle = `rgba(${ri(85, 132)},${ri(80, 124)},${ri(70, 108)},.5)`;
      x.fillRect(bx, by, 56, bh - 3);
      x.strokeStyle = 'rgba(32,28,23,.55)'; x.lineWidth = 2; x.strokeRect(bx, by, 56, bh - 3);
      x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(bx + 2, by + 2, 52, 2);
    }
  }
  cracks(x, size, size, 12, 'rgba(38,34,28,.55)');
  x.fillStyle = 'rgba(63,86,48,.18)';
  for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(rand() * size, rand() * size, rr(2, 9), 0, 7); x.fill(); }
  grain(x, size, size, 20, 0.11);
  return tex(c, 3);
}

export function plasterTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [188, 172, 143], 30);
  for (let i = 0; i < 90; i++) {
    x.fillStyle = `rgba(${ri(120, 175)},${ri(105, 155)},${ri(82, 125)},${rr(.02, .1)})`;
    x.beginPath(); x.ellipse(rand() * size, rand() * size, rr(5, 35), rr(3, 20), rand() * 6, 0, 7); x.fill();
  }
  cracks(x, size, size, 7, 'rgba(105,92,72,.4)');
  grain(x, size, size, 16, .08);
  return tex(c, 2.5);
}

export function woodTexture(size = 256, dark = false) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, dark ? [55, 38, 25] : [102, 75, 48], dark ? 22 : 32);
  for (let i = 0; i < 18; i++) {
    const y = rand() * size;
    x.strokeStyle = `rgba(${dark ? ri(18, 38) : ri(45, 80)},${dark ? ri(12, 28) : ri(30, 58)},${dark ? ri(8, 20) : ri(16, 38)},${rr(.15, .4)})`;
    x.lineWidth = rr(.6, 2.5); x.beginPath();
    for (let px = 0; px <= size; px += 8) { x.lineTo(px, y + Math.sin(px * .035 + i) * rr(1, 4) + rr(-1, 1)); }
    x.stroke();
  }
  for (let i = 0; i < 5; i++) {
    x.strokeStyle = 'rgba(25,16,9,.45)'; x.lineWidth = 1.5;
    x.beginPath(); x.ellipse(rand() * size, rand() * size, rr(3, 9), rr(1.5, 4), 0, 0, 7); x.stroke();
  }
  grain(x, size, size, 12, .1);
  return tex(c, 2);
}

export function thatchTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [120, 96, 55], 28);
  for (let i = 0; i < 1300; i++) {
    const px = rand() * size, py = rand() * size;
    x.strokeStyle = `rgba(${ri(85, 160)},${ri(65, 125)},${ri(32, 70)},${rr(.15, .5)})`;
    x.lineWidth = rr(.5, 1.4); x.beginPath(); x.moveTo(px, py); x.lineTo(px + rr(-6, 6), py + rr(4, 18)); x.stroke();
  }
  grain(x, size, size, 16, .1);
  return tex(c, 3);
}

export function clothTexture(size = 256, base = [105, 92, 70]) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, base, 20);
  x.globalAlpha = .12;
  for (let i = 0; i < size; i += 2) {
    x.fillStyle = i % 4 ? '#000' : '#fff'; x.fillRect(i, 0, 1, size); x.fillRect(0, i, size, 1);
  }
  x.globalAlpha = 1;
  for (let i = 0; i < 24; i++) {
    x.strokeStyle = 'rgba(30,24,17,.14)'; x.lineWidth = rr(.5, 1.2);
    x.beginPath(); x.moveTo(rand() * size, 0); x.lineTo(rand() * size, size); x.stroke();
  }
  grain(x, size, size, 12, .06);
  return tex(c, 2);
}

export function leatherTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [75, 48, 30], 28);
  for (let i = 0; i < 260; i++) {
    x.strokeStyle = `rgba(${ri(38, 85)},${ri(24, 55)},${ri(12, 33)},${rr(.1, .35)})`;
    x.lineWidth = rr(.4, 1.1); x.beginPath(); x.arc(rand() * size, rand() * size, rr(2, 12), 0, 7); x.stroke();
  }
  grain(x, size, size, 16, .1);
  return tex(c, 2);
}

export function metalTexture(size = 256, tint = [92, 95, 99]) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, tint, 28);
  for (let i = 0; i < 70; i++) {
    x.strokeStyle = `rgba(${ri(150, 220)},${ri(150, 220)},${ri(150, 225)},${rr(.04, .16)})`;
    x.lineWidth = rr(.3, 1); x.beginPath(); x.moveTo(rand() * size, rand() * size); x.lineTo(rand() * size, rand() * size); x.stroke();
  }
  for (let i = 0; i < 22; i++) {
    x.fillStyle = `rgba(${ri(85, 130)},${ri(40, 70)},${ri(18, 36)},${rr(.08, .3)})`;
    x.beginPath(); x.ellipse(rand() * size, rand() * size, rr(2, 10), rr(1, 5), rand() * 3, 0, 7); x.fill();
  }
  grain(x, size, size, 12, .1);
  return tex(c, 2);
}

export function skinTexture(size = 256, tone = [198, 151, 118]) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, tone, 14);
  x.globalAlpha = .07;
  for (let i = 0; i < 800; i++) {
    x.fillStyle = rand() > .5 ? '#5c2c1d' : '#f0c4a4'; x.beginPath(); x.arc(rand() * size, rand() * size, rr(.4, 1.2), 0, 7); x.fill();
  }
  x.globalAlpha = 1;
  for (let i = 0; i < 22; i++) {
    x.strokeStyle = 'rgba(120,70,50,.1)'; x.lineWidth = .6;
    x.beginPath(); x.moveTo(rand() * size, rand() * size); x.lineTo(rand() * size, rand() * size); x.stroke();
  }
  return tex(c, 1);
}

export function mudTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [68, 52, 35], 40);
  for (let i = 0; i < 130; i++) {
    x.fillStyle = `rgba(${ri(35, 80)},${ri(25, 62)},${ri(15, 42)},${rr(.15, .5)})`;
    x.beginPath(); x.ellipse(rand() * size, rand() * size, rr(3, 22), rr(2, 12), rand() * 3, 0, 7); x.fill();
  }
  for (let i = 0; i < 18; i++) {
    x.strokeStyle = 'rgba(120,100,72,.18)'; x.lineWidth = rr(2, 7);
    x.beginPath(); x.arc(rand() * size, rand() * size, rr(8, 30), 0, 7); x.stroke();
  }
  grain(x, size, size, 20, .16);
  return tex(c, 2);
}

export function cobbleTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  x.fillStyle = '#413d36'; x.fillRect(0, 0, size, size);
  for (let row = 0; row < 9; row++) for (let col = 0; col < 9; col++) {
    const px = col * 29 + (row % 2) * 14 + rr(-2, 2), py = row * 29 + rr(-2, 2);
    x.fillStyle = `rgb(${ri(74, 112)},${ri(70, 104)},${ri(63, 94)})`;
    x.beginPath(); x.ellipse(px + 13, py + 13, rr(11, 15), rr(9, 13), rand() * 3, 0, 7); x.fill();
    x.strokeStyle = 'rgba(25,23,20,.7)'; x.lineWidth = 2; x.stroke();
  }
  cracks(x, size, size, 8, 'rgba(25,23,20,.5)');
  grain(x, size, size, 18, .1);
  return tex(c, 3);
}

export function grassTexture(size = 256) {
  const c = canvas(size), x = c.getContext('2d');
  noiseFill(x, size, size, [71, 83, 48], 36);
  for (let i = 0; i < 400; i++) {
    x.strokeStyle = `rgba(${ri(45, 105)},${ri(65, 125)},${ri(28, 70)},${rr(.1, .4)})`;
    x.lineWidth = rr(.4, 1.3); const px = rand() * size, py = rand() * size;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + rr(-4, 4), py - rr(2, 9)); x.stroke();
  }
  grain(x, size, size, 14, .1);
  return tex(c, 5);
}

export function grassBladeTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  for (let i = 0; i < 34; i++) {
    const px = 8 + rand() * 48;
    x.strokeStyle = `rgba(${ri(55, 105)},${ri(75, 130)},${ri(30, 65)},${rr(.5, .95)})`;
    x.lineWidth = rr(1, 2.2); x.beginPath(); x.moveTo(px, 64); x.quadraticCurveTo(px + rr(-8, 8), rr(30, 48), px + rr(-14, 14), rr(4, 24)); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function bloodTexture(size = 128) {
  const c = canvas(size), x = c.getContext('2d');
  x.clearRect(0, 0, size, size);
  for (let i = 0; i < 22; i++) {
    x.fillStyle = `rgba(${ri(72, 145)},${ri(4, 20)},${ri(4, 18)},${rr(.5, .95)})`;
    x.beginPath(); x.arc(rand() * size, rand() * size, rr(2, 15), 0, 7); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function smokeTexture(size = 128) {
  const c = canvas(size), x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(210,205,190,.7)'); g.addColorStop(.4, 'rgba(170,165,150,.28)'); g.addColorStop(1, 'rgba(120,115,100,0)');
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function fireTexture(size = 128) {
  const c = canvas(size), x = c.getContext('2d');
  x.clearRect(0, 0, size, size);
  const g = x.createRadialGradient(size / 2, size * .62, 2, size / 2, size * .6, size * .52);
  g.addColorStop(0, 'rgba(255,245,190,1)'); g.addColorStop(.25, 'rgba(255,170,55,.95)'); g.addColorStop(.55, 'rgba(210,62,16,.55)'); g.addColorStop(1, 'rgba(80,10,0,0)');
  x.fillStyle = g; x.beginPath(); x.ellipse(size / 2, size * .62, size * .3, size * .48, 0, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function labelTexture(title, sub = '', bg = 'rgba(28,20,12,.94)', fg = '#d9c18b') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 192; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 512, 192);
  x.strokeStyle = 'rgba(201,164,92,.65)'; x.lineWidth = 6; x.strokeRect(10, 10, 492, 172);
  x.strokeStyle = 'rgba(201,164,92,.25)'; x.lineWidth = 2; x.strokeRect(22, 22, 468, 148);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '600 44px Georgia, serif';
  x.fillText(title, 256, sub ? 78 : 96);
  if (sub) { x.font = 'italic 24px Georgia, serif'; x.fillStyle = 'rgba(217,193,139,.7)'; x.fillText(sub, 256, 130); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function crestTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128); x.strokeStyle = '#c9a45c'; x.fillStyle = '#c9a45c'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(64, 8); x.lineTo(112, 28); x.lineTo(112, 62); x.quadraticCurveTo(112, 104, 64, 120); x.quadraticCurveTo(16, 104, 16, 62); x.lineTo(16, 28); x.closePath(); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(64, 34); x.lineTo(64, 94); x.moveTo(42, 52); x.lineTo(86, 52); x.moveTo(45, 76); x.lineTo(83, 76); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function textureSet() {
  return {
    stone: stoneTexture(), plaster: plasterTexture(), wood: woodTexture(), darkWood: woodTexture(256, true),
    thatch: thatchTexture(), cloth: clothTexture(), leather: leatherTexture(), metal: metalTexture(),
    skin: skinTexture(), mud: mudTexture(), cobble: cobbleTexture(), grass: grassTexture(),
    blood: bloodTexture(), smoke: smokeTexture(), fire: fireTexture(), grassBlade: grassBladeTexture()
  };
}

export const MAT = {};
export function initMaterials(T) {
  const m = (o) => new THREE.MeshStandardMaterial(o);
  MAT.stone = m({ map: T.stone, bumpMap: T.stone, bumpScale: .06, roughness: .94, color: 0xb6ad9d });
  MAT.stoneDark = m({ map: T.stone, bumpMap: T.stone, bumpScale: .05, roughness: .96, color: 0x746b5e });
  MAT.plaster = m({ map: T.plaster, bumpMap: T.plaster, bumpScale: .03, roughness: .96, color: 0xd8c8a9 });
  MAT.wood = m({ map: T.wood, bumpMap: T.wood, bumpScale: .03, roughness: .82, color: 0x9b744a });
  MAT.darkWood = m({ map: T.darkWood, bumpMap: T.darkWood, bumpScale: .04, roughness: .8, color: 0x6f4e30 });
  MAT.beam = m({ map: T.darkWood, bumpMap: T.darkWood, bumpScale: .05, roughness: .76, color: 0x4e3521 });
  MAT.thatch = m({ map: T.thatch, bumpMap: T.thatch, bumpScale: .1, roughness: 1, color: 0x9c804c });
  MAT.cloth = m({ map: T.cloth, bumpMap: T.cloth, bumpScale: .02, roughness: .95, color: 0xb3a184 });
  MAT.clothDark = m({ map: T.cloth, bumpMap: T.cloth, bumpScale: .02, roughness: .96, color: 0x5d5442 });
  MAT.leather = m({ map: T.leather, bumpMap: T.leather, bumpScale: .03, roughness: .72, color: 0x7d5434 });
  MAT.leatherDark = m({ map: T.leather, bumpMap: T.leather, bumpScale: .03, roughness: .7, color: 0x4d3320 });
  MAT.metal = m({ map: T.metal, bumpMap: T.metal, bumpScale: .015, roughness: .36, metalness: .82, color: 0xb8bcc2 });
  MAT.iron = m({ map: T.metal, bumpMap: T.metal, bumpScale: .02, roughness: .58, metalness: .7, color: 0x777b80 });
  MAT.rust = m({ map: T.metal, bumpMap: T.metal, bumpScale: .03, roughness: .9, metalness: .35, color: 0x8b5a35 });
  MAT.skin = m({ map: T.skin, bumpMap: T.skin, bumpScale: .01, roughness: .72, color: 0xd4a482 });
  MAT.skinDark = m({ map: T.skin, bumpMap: T.skin, bumpScale: .01, roughness: .75, color: 0xa97757 });
  MAT.mud = m({ map: T.mud, bumpMap: T.mud, bumpScale: .06, roughness: 1, color: 0x8b7355 });
  MAT.cobble = m({ map: T.cobble, bumpMap: T.cobble, bumpScale: .05, roughness: .92, color: 0x9a958a });
  MAT.grass = m({ map: T.grass, bumpMap: T.grass, bumpScale: .04, roughness: 1, color: 0x87935d });
  MAT.gold = m({ color: 0xc9a45c, roughness: .3, metalness: .9 });
  MAT.blood = new THREE.MeshBasicMaterial({ map: T.blood, transparent: true, opacity: .85, depthWrite: false });
  MAT.water = m({ color: 0x273e42, roughness: .08, metalness: .15, transparent: true, opacity: .78 });
  MAT.fire = new THREE.MeshBasicMaterial({ map: T.fire, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  MAT.smoke = new THREE.MeshBasicMaterial({ map: T.smoke, transparent: true, opacity: .3, depthWrite: false });
}
