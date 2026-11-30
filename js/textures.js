import * as THREE from '../vendor/three.module.js';
import { mulberry32 } from './utils.js';

const texCache = new Map();
const matCache = new Map();

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function makeTexture(key, w, h, draw, opts = {}) {
  if (texCache.has(key)) return texCache.get(key);
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h, mulberry32(opts.seed || 7));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(opts.repeat?.[0] || 1, opts.repeat?.[1] || 1);
  t.anisotropy = 8;
  texCache.set(key, t);
  return t;
}

// Yükseklik haritasından normal map üretir
function normalFrom(key, w, h, draw, seed = 3) {
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h, mulberry32(seed));
  const src = ctx.getImageData(0, 0, w, h).data;
  const out = ctx.createImageData(w, h);
  const lum = (x, y) => {
    x = (x + w) % w; y = (y + h) % h;
    const i = (y * w + x) * 4;
    return (src[i] * 0.3 + src[i + 1] * 0.59 + src[i + 2] * 0.11) / 255;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (lum(x + 1, y) - lum(x - 1, y)) * 3.2;
    const dy = (lum(x, y + 1) - lum(x, y - 1)) * 3.2;
    const len = Math.hypot(dx, dy, 1);
    const i = (y * w + x) * 4;
    out.data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
    out.data[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
    out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
    out.data[i + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}

function grain(ctx, w, h, rng, amount = 20, alpha = 0.14) {
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rng() - 0.5) * amount;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  if (alpha > 0) {
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(0,0,0,${alpha * rng()})`;
      ctx.fillRect(rng() * w, rng() * h, rng() * 6 + 1, rng() * 6 + 1);
    }
  }
}

// ---------- Arazi ve zemin ----------
const grassDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#4a5a30'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) {
    const g = 40 + rng() * 55;
    ctx.strokeStyle = `rgba(${40 + rng() * 30},${g + 20},${20 + rng() * 25},${0.25 + rng() * 0.5})`;
    ctx.lineWidth = 0.7 + rng() * 1.4;
    const x = rng() * w, y = rng() * h, l = 2 + rng() * 8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 3, y - l); ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(${110 + rng() * 40},${95 + rng() * 35},${50 + rng() * 20},${0.2 + rng() * 0.3})`;
    ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 3 + rng() * 9, 2 + rng() * 5, rng() * 6, 0, 7); ctx.fill();
  }
  grain(ctx, w, h, rng, 18, 0);
};
export const grassTex = () => makeTexture('grass', 256, 256, grassDraw, { repeat: [48, 48], seed: 11 });
export const grassNormal = () => normalFrom('grassN', 256, 256, grassDraw, 12);

const dirtDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#66513a'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) {
    const v = 60 + rng() * 70;
    ctx.fillStyle = `rgba(${v + 25},${v + 5},${v - 15},${0.25 + rng() * 0.4})`;
    ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 1 + rng() * 9, 1 + rng() * 4, rng() * 3, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(${90 + rng() * 50},${85 + rng() * 40},${70 + rng() * 30},0.8)`;
    ctx.beginPath(); ctx.arc(rng() * w, rng() * h, 0.5 + rng() * 2.2, 0, 7); ctx.fill();
  }
  grain(ctx, w, h, rng, 22, 0.05);
};
export const dirtTex = () => makeTexture('dirt', 256, 256, dirtDraw, { repeat: [26, 26], seed: 21 });
export const dirtNormal = () => normalFrom('dirtN', 256, 256, dirtDraw, 22);

const cobbleDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#3d3a35'; ctx.fillRect(0, 0, w, h);
  const s = 32;
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    const ox = x + (rng() - 0.5) * 6, oy = y + (rng() - 0.5) * 6;
    const v = 78 + rng() * 55;
    ctx.fillStyle = `rgb(${v},${v - 4},${v - 12})`;
    ctx.beginPath();
    const rr = 11 + rng() * 4;
    ctx.roundRect(ox + 2, oy + 2, s - 5, s - 6, rr);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,18,16,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.03 + rng() * 0.07})`;
    ctx.beginPath(); ctx.ellipse(ox + 10, oy + 9, 8, 4, -0.4, 0, 7); ctx.fill();
  }
  grain(ctx, w, h, rng, 16, 0.08);
};
export const cobbleTex = () => makeTexture('cobble', 256, 256, cobbleDraw, { repeat: [10, 10], seed: 31 });
export const cobbleNormal = () => normalFrom('cobbleN', 256, 256, cobbleDraw, 32);

// ---------- Duvarlar ----------
const stoneDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#5b564c'; ctx.fillRect(0, 0, w, h);
  const rowH = 42;
  for (let y = 0, row = 0; y < h; y += rowH, row++) {
    const off = row % 2 ? 34 : 0;
    for (let x = -off; x < w; x += 68) {
      const v = 105 + rng() * 40;
      ctx.fillStyle = `rgb(${v},${v - 3},${v - 12})`;
      ctx.beginPath(); ctx.roundRect(x + 2, y + 2, 64, rowH - 4, 3); ctx.fill();
      ctx.strokeStyle = 'rgba(32,30,26,0.65)'; ctx.lineWidth = 2.4; ctx.stroke();
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = `rgba(60,55,48,${0.08 + rng() * 0.16})`;
        ctx.beginPath(); ctx.ellipse(x + 8 + rng() * 48, y + 8 + rng() * 24, 3 + rng() * 8, 2 + rng() * 5, rng() * 3, 0, 7); ctx.fill();
      }
    }
  }
  for (let i = 0; i < 10; i++) {
    ctx.strokeStyle = 'rgba(45,42,36,0.4)'; ctx.lineWidth = 1;
    let x = rng() * w, y = rng() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) { x += (rng() - 0.5) * 22; y += rng() * 14; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  grain(ctx, w, h, rng, 20, 0.05);
};
export const stoneTex = () => makeTexture('stone', 256, 256, stoneDraw, { repeat: [1, 1], seed: 41 });
export const stoneNormal = () => normalFrom('stoneN', 256, 256, stoneDraw, 42);

const plasterDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#cdbfa3'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = `rgba(${150 + rng() * 60},${140 + rng() * 50},${110 + rng() * 40},${0.1 + rng() * 0.2})`;
    ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 4 + rng() * 26, 3 + rng() * 16, rng() * 3, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 9; i++) {
    ctx.strokeStyle = `rgba(85,72,55,${0.25 + rng() * 0.3})`; ctx.lineWidth = 1;
    let x = rng() * w, y = rng() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rng() - 0.5) * 16; y += rng() * 18; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  // alt kısımda nem lekesi
  const grd = ctx.createLinearGradient(0, h * 0.6, 0, h);
  grd.addColorStop(0, 'rgba(60,55,40,0)'); grd.addColorStop(1, 'rgba(60,55,40,0.35)');
  ctx.fillStyle = grd; ctx.fillRect(0, h * 0.6, w, h * 0.4);
  grain(ctx, w, h, rng, 10, 0.04);
};
export const plasterTex = () => makeTexture('plaster', 256, 256, plasterDraw, { seed: 51 });
export const plasterNormal = () => normalFrom('plasterN', 256, 256, plasterDraw, 52);

// ---------- Ahşap ----------
const woodDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#4a3421'; ctx.fillRect(0, 0, w, h);
  const pw = 42;
  for (let x = 0; x < w; x += pw) {
    const v = 58 + rng() * 34;
    ctx.fillStyle = `rgb(${v + 18},${v - 4},${v - 24})`;
    ctx.fillRect(x + 1, 0, pw - 2, h);
    ctx.strokeStyle = 'rgba(24,16,10,0.8)'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, -2, pw - 2, h + 4);
    for (let i = 0; i < 26; i++) {
      const gx = x + 4 + rng() * (pw - 8);
      ctx.strokeStyle = `rgba(${30 + rng() * 30},${20 + rng() * 20},${12 + rng() * 12},${0.2 + rng() * 0.35})`;
      ctx.lineWidth = 0.6 + rng() * 1.2;
      ctx.beginPath(); ctx.moveTo(gx, 0);
      for (let y = 0; y < h; y += 18) ctx.lineTo(gx + Math.sin(y * 0.05 + rng() * 2) * 2.2, y);
      ctx.stroke();
    }
    if (rng() > 0.55) {
      const ky = rng() * h;
      ctx.strokeStyle = 'rgba(28,18,10,0.7)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(x + pw / 2, ky, 4, 7, 0, 0, 7); ctx.stroke();
    }
  }
  grain(ctx, w, h, rng, 12, 0);
};
export const woodTex = () => makeTexture('wood', 256, 256, woodDraw, { repeat: [2, 2], seed: 61 });
export const woodNormal = () => normalFrom('woodN', 256, 256, woodDraw, 62);

const darkWoodDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#2b1d12'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) {
    ctx.strokeStyle = `rgba(${20 + rng() * 30},${14 + rng() * 20},${8 + rng() * 12},${0.3 + rng() * 0.4})`;
    ctx.lineWidth = 0.5 + rng() * 1.6;
    const x = rng() * w;
    ctx.beginPath(); ctx.moveTo(x, 0);
    for (let y = 0; y < h; y += 16) ctx.lineTo(x + Math.sin(y * 0.04 + rng()) * 3, y);
    ctx.stroke();
  }
  grain(ctx, w, h, rng, 10, 0);
};
export const darkWoodTex = () => makeTexture('darkwood', 128, 128, darkWoodDraw, { repeat: [3, 3], seed: 63 });

// ---------- Çatı ----------
const thatchDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#6e5a30'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    const v = 90 + rng() * 70;
    ctx.strokeStyle = `rgba(${v + 25},${v - 5},${v - 55},${0.25 + rng() * 0.5})`;
    ctx.lineWidth = 0.8 + rng() * 1.4;
    const x = rng() * w, y = rng() * h, l = 6 + rng() * 18;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 5, y + l); ctx.stroke();
  }
  for (let y = 0; y < h; y += 26) {
    ctx.strokeStyle = 'rgba(40,30,15,0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + 3); ctx.stroke();
  }
  grain(ctx, w, h, rng, 12, 0);
};
export const thatchTex = () => makeTexture('thatch', 256, 256, thatchDraw, { repeat: [3, 2], seed: 71 });

const tileDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#5a2c1e'; ctx.fillRect(0, 0, w, h);
  const tw = 32, th = 22;
  for (let y = 0, row = 0; y < h; y += th, row++) {
    const off = row % 2 ? tw / 2 : 0;
    for (let x = -off; x < w; x += tw) {
      const v = 120 + rng() * 50;
      ctx.fillStyle = `rgb(${v},${v * 0.45},${v * 0.3})`;
      ctx.beginPath();
      ctx.moveTo(x + 1, y); ctx.lineTo(x + tw - 1, y);
      ctx.lineTo(x + tw - 3, y + th - 2); ctx.quadraticCurveTo(x + tw / 2, y + th + 4, x + 3, y + th - 2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(40,18,12,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = `rgba(255,220,180,${0.04 + rng() * 0.06})`;
      ctx.fillRect(x + 4, y + 2, tw - 8, 3);
    }
  }
  grain(ctx, w, h, rng, 14, 0.05);
};
export const tileTex = () => makeTexture('tile', 256, 256, tileDraw, { repeat: [4, 3], seed: 81 });

// ---------- Kumaş / deri / metal ----------
const clothDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#8b8578'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) {
    const v = 90 + rng() * 80;
    ctx.fillStyle = `rgba(${v},${v - 4},${v - 12},${0.2 + rng() * 0.3})`;
    ctx.fillRect(rng() * w, rng() * h, 1, 2 + rng() * 2);
  }
  for (let y = 0; y < h; y += 3) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(0, y, w, 1); }
  grain(ctx, w, h, rng, 14, 0);
};
export const clothTex = () => makeTexture('cloth', 128, 128, clothDraw, { repeat: [2, 2], seed: 91 });

const leatherDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#4a3020'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = `rgba(${50 + rng() * 50},${32 + rng() * 30},${18 + rng() * 20},${0.2 + rng() * 0.3})`;
    ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 2 + rng() * 14, 1 + rng() * 8, rng() * 3, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 20; i++) {
    ctx.strokeStyle = 'rgba(20,12,8,0.4)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(rng() * w, rng() * h); ctx.lineTo(rng() * w, rng() * h); ctx.stroke();
  }
  grain(ctx, w, h, rng, 12, 0);
};
export const leatherTex = () => makeTexture('leather', 128, 128, leatherDraw, { repeat: [2, 2], seed: 101 });

const metalDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#6d7075'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    const v = 75 + rng() * 80;
    ctx.strokeStyle = `rgba(${v},${v + 2},${v + 6},${0.1 + rng() * 0.3})`;
    ctx.lineWidth = 0.5 + rng() * 1.4;
    const x = rng() * w, y = rng() * h, l = 3 + rng() * 24;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + (rng() - 0.5) * 2); ctx.stroke();
  }
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = `rgba(${110 + rng() * 50},${60 + rng() * 30},${25 + rng() * 20},${0.12 + rng() * 0.3})`;
    ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 2 + rng() * 8, 1 + rng() * 4, rng() * 3, 0, 7); ctx.fill();
  }
  grain(ctx, w, h, rng, 8, 0);
};
export const metalTex = () => makeTexture('metal', 128, 128, metalDraw, { repeat: [2, 2], seed: 111 });

const mailDraw = (ctx, w, h, rng) => {
  ctx.fillStyle = '#3b3d40'; ctx.fillRect(0, 0, w, h);
  const s = 12;
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    const ox = (Math.floor(y / s) % 2) * s / 2;
    ctx.strokeStyle = `rgba(${120 + rng() * 50},${122 + rng() * 45},${128 + rng() * 40},0.75)`;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(x + ox, y + 6, 4.2, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(20,20,22,0.6)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(x + ox, y + 6, 4.2, 0.4, 2.2); ctx.stroke();
  }
  grain(ctx, w, h, rng, 10, 0);
};
export const mailTex = () => makeTexture('mail', 128, 128, mailDraw, { repeat: [3, 3], seed: 121 });

// ---------- Su ----------
export const waterNormalTex = () => {
  if (texCache.has('waterN')) return texCache.get('waterN');
  const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const nx = Math.sin(x * 0.09 + Math.sin(y * 0.05) * 2) * 0.5 + Math.sin(x * 0.21 + y * 0.13) * 0.2;
    const ny = Math.cos(y * 0.11 + Math.sin(x * 0.04) * 2) * 0.5 + Math.cos(y * 0.24 - x * 0.07) * 0.2;
    const l = Math.hypot(nx, ny, 1);
    img.data[i] = (nx / l * 0.5 + 0.5) * 255;
    img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
    img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(8, 8);
  texCache.set('waterN', t);
  return t;
};

// ---------- Sancak ----------
export const bannerTex = (color = '#7a1d1d', emblem = '⚔') => makeTexture('banner' + color + emblem, 256, 512, (ctx, w, h, rng) => {
  ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(218,180,90,0.9)'; ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = 'rgba(226,190,110,0.95)';
  ctx.font = '120px Georgia';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(emblem, w / 2, h * 0.36);
  ctx.font = 'bold 26px Georgia';
  ctx.fillText('TÜRKBEL', w / 2, h * 0.58);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.03 + rng() * 0.07})`;
    ctx.fillRect(rng() * w, rng() * h, rng() * 10, rng() * 3);
  }
  // yırtık alt kenar
  ctx.globalCompositeOperation = 'destination-out';
  for (let x = 0; x < w; x += 12) {
    ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 6, h - 10 - rng() * 18); ctx.lineTo(x + 12, h); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}, { seed: 131 });

// ---------- Malzemeler ----------
const std = (opts) => new THREE.MeshStandardMaterial(opts);

export function materials() {
  if (matCache.size) return Object.fromEntries(matCache);
  const add = (k, m) => matCache.set(k, m);
  add('grass', std({ map: grassTex(), normalMap: grassNormal(), normalScale: new THREE.Vector2(0.55, 0.55), roughness: 1, color: 0xa8b48a }));
  add('dirt', std({ map: dirtTex(), normalMap: dirtNormal(), normalScale: new THREE.Vector2(0.7, 0.7), roughness: 1, color: 0xb8a98e }));
  add('road', std({ map: dirtTex(), normalMap: dirtNormal(), normalScale: new THREE.Vector2(0.5, 0.5), roughness: 1, color: 0x9c8d74 }));
  add('cobble', std({ map: cobbleTex(), normalMap: cobbleNormal(), normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.95, color: 0xb9b4a8 }));
  add('stone', std({ map: stoneTex(), normalMap: stoneNormal(), normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.94, color: 0xc3bcae }));
  add('stoneDark', std({ map: stoneTex(), normalMap: stoneNormal(), normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.96, color: 0x8a857b }));
  add('plaster', std({ map: plasterTex(), normalMap: plasterNormal(), normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.98, color: 0xd8cdb8 }));
  add('wood', std({ map: woodTex(), normalMap: woodNormal(), normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.86, color: 0xb29a7c }));
  add('darkWood', std({ map: darkWoodTex(), roughness: 0.8, color: 0x8a7358 }));
  add('thatch', std({ map: thatchTex(), roughness: 1, color: 0xcdb887 }));
  add('tile', std({ map: tileTex(), roughness: 0.92, color: 0xbd8b78 }));
  add('cloth', std({ map: clothTex(), roughness: 1, color: 0xc8bfae }));
  add('leather', std({ map: leatherTex(), roughness: 0.82, color: 0xa98566 }));
  add('metal', std({ map: metalTex(), roughness: 0.42, metalness: 0.72, color: 0xc9ccd2 }));
  add('iron', std({ map: metalTex(), roughness: 0.6, metalness: 0.55, color: 0x777b80 }));
  add('mail', std({ map: mailTex(), roughness: 0.5, metalness: 0.6, color: 0xb9bcc2 }));
  add('gold', std({ color: 0xc9a24a, roughness: 0.35, metalness: 0.85 }));
  add('skin', std({ color: 0xb98a68, roughness: 0.82 }));
  add('skinPale', std({ color: 0xc99b78, roughness: 0.85 }));
  add('hair', std({ color: 0x2e2118, roughness: 1 }));
  add('hairBrown', std({ color: 0x5a3d24, roughness: 1 }));
  add('hairGrey', std({ color: 0x8f8b82, roughness: 1 }));
  add('eye', std({ color: 0x191410, roughness: 0.3 }));
  add('red', std({ color: 0x7c2222, roughness: 0.9 }));
  add('green', std({ color: 0x41563a, roughness: 0.95 }));
  add('blue', std({ color: 0x35465c, roughness: 0.95 }));
  add('ochre', std({ color: 0x9b7132, roughness: 0.95 }));
  add('black', std({ color: 0x1d1b18, roughness: 0.9 }));
  add('white', std({ color: 0xd8d2c2, roughness: 0.9 }));
  add('water', std({ color: 0x2b4a4d, roughness: 0.12, metalness: 0.35, normalMap: waterNormalTex(), normalScale: new THREE.Vector2(0.6, 0.6), transparent: true, opacity: 0.9 }));
  add('flame', new THREE.MeshBasicMaterial({ color: 0xffa93a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  add('window', std({ color: 0x161c1d, roughness: 0.2, metalness: 0.1, emissive: 0x1a1207, emissiveIntensity: 0.4 }));
  add('glassLit', new THREE.MeshStandardMaterial({ color: 0x5c4520, emissive: 0xffa64d, emissiveIntensity: 1.6, roughness: 0.3 }));
  add('blood', std({ color: 0x4d0d0d, roughness: 0.35, metalness: 0.05 }));
  add('straw', std({ color: 0xb99a55, roughness: 1 }));
  add('hay', std({ color: 0x9d7f3f, roughness: 1 }));
  add('bread', std({ color: 0x8a5a2b, roughness: 0.9 }));
  return Object.fromEntries(matCache);
}

export function makeMat(color, opts = {}) {
  const key = `c${color}_${JSON.stringify(opts)}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, ...opts });
  matCache.set(key, m);
  return m;
}
