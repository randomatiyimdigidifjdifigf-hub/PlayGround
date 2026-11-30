import * as THREE from '../vendor/three.module.js';
import { ITEMS, itemDef, itemName, itemIcon, itemWeight, itemValue, SHOP_DATA } from './items.js';
import { drawPortrait } from './characters.js';
import { ITEM_LORE } from './data.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PHASES = [[5, 'GECE'], [8, 'ŞAFAK'], [12, 'SABAH'], [18, 'GÜNDÜZ'], [21, 'AKŞAM'], [24, 'ALACAKARANLIK']];
function phaseOf(h) { for (const [t, p] of PHASES) if (h < t) return p; return 'GECE'; }

export class UI {
  constructor(game) {
    this.game = game;
    this.mapCache = null;
    this.bubbleEls = new Map();
    this.pick = null;
    this.pickRaf = 0;
    this.lastHud = 0;
    this.activeTab = 'map';
    this.filter = 'all';
    this.selectedItem = null;
    this.bind();
  }
  bind() {
    $('#btn-start').addEventListener('click', () => this.game.startNew());
    $('#btn-continue').addEventListener('click', () => this.game.loadGame());
    $('#btn-title-help').addEventListener('click', () => this.showHelp());
    $('#btn-resume').addEventListener('click', () => this.game.resume());
    $('#btn-help').addEventListener('click', () => this.showHelp());
    $('#help-close').addEventListener('click', () => this.hideHelp());
    $('#shop-close').addEventListener('click', () => this.game.closeShop());
    $('#loot-close').addEventListener('click', () => this.game.closeLoot());
    $('#dlg-close').addEventListener('click', () => this.game.endDialogue());
    $('#btn-save').addEventListener('click', () => this.game.saveGame(true));
    $('#btn-title').addEventListener('click', () => this.game.toTitle());
    $('#btn-respawn').addEventListener('click', () => this.game.respawn());
    $('#btn-ending').addEventListener('click', () => this.game.restart());
    $('#cine-next').addEventListener('click', () => this.game.cineNext());
    $('#cine-skip').addEventListener('click', () => this.game.cineSkip());
    $('#pick-try').addEventListener('click', () => this.stopPick());
    $('#pick-cancel').addEventListener('click', () => this.game.cancelPick());
    $('#set-music').addEventListener('input', e => { $('#set-music-v').textContent = e.target.value; this.game.audio.setVolumes(e.target.value / 100, $('#set-sfx').value / 100); });
    $('#set-sfx').addEventListener('input', e => { $('#set-sfx-v').textContent = e.target.value; this.game.audio.setVolumes($('#set-music').value / 100, e.target.value / 100); });
    $('#set-quality').addEventListener('change', e => this.game.setQuality(e.target.value));
    $$('.menu-tabs button').forEach(b => b.addEventListener('click', () => this.openTab(b.dataset.tab)));
    $$('.record-tabs button').forEach(b => b.addEventListener('click', () => { $$('.record-tabs button').forEach(x => x.classList.remove('active')); b.classList.add('active'); this.recordTab = b.dataset.rec; this.renderRecords(); }));
    $$('.bag-filter button').forEach(b => b.addEventListener('click', () => { this.filter = b.dataset.filter; $$('.bag-filter button').forEach(x => x.classList.toggle('active', x === b)); this.renderInventory(); }));
    $$('.slot').forEach(b => b.addEventListener('click', () => this.game.useQuick(+b.dataset.slot - 1)));
    $$('.tbtn').forEach(b => {
      const act = b.dataset.action;
      const down = e => { e.preventDefault(); this.game.touchAction(act, true); };
      const up = e => { e.preventDefault(); this.game.touchAction(act, false); };
      b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    });
    $$('.touch-menu button').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.menu;
      if (m === 'pause') this.game.pause();
      if (m === 'map') this.game.openMenu('map');
      if (m === 'inventory') this.game.openMenu('inventory');
      if (m === 'records') this.game.openMenu('records');
    }));
    $('#map-canvas').addEventListener('click', e => {
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * 900, y = (e.clientY - r.top) / r.height * 620;
      const pt = this.mapToWorld(x, y);
      const ft = this.game.world.fastTravel.find(f => f.discovered && Math.hypot(f.x - pt.x, f.z - pt.z) < 5);
      if (ft) this.game.fastTravel(ft.id);
    });
    $('#map-canvas').addEventListener('mousemove', e => {
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * 900, y = (e.clientY - r.top) / r.height * 620;
      const pt = this.mapToWorld(x, y);
      const ft = this.game.world.fastTravel.find(f => f.discovered && Math.hypot(f.x - pt.x, f.z - pt.z) < 5);
      const tip = $('#map-tooltip');
      if (ft) { tip.textContent = ft.name; tip.classList.remove('hidden'); tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px'; }
      else tip.classList.add('hidden');
    });
    // joystick
    this.joy = { active: false, x: 0, y: 0, id: null };
    const joy = $('#joystick'), knob = $('#joystick-knob');
    const jstart = e => { this.joy.active = true; this.joy.id = e.pointerId; joy.setPointerCapture(e.pointerId); jmove(e); };
    const jmove = e => {
      if (!this.joy.active) return;
      const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy), max = r.width * .34;
      if (d > max) { dx *= max / d; dy *= max / d; }
      knob.style.transform = `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;
      this.joy.x = dx / max; this.joy.y = dy / max; this.game.setJoystick(this.joy.x, this.joy.y);
    };
    const jend = e => { this.joy.active = false; knob.style.transform = 'translate(-50%,-50%)'; this.joy.x = this.joy.y = 0; this.game.setJoystick(0, 0); };
    joy.addEventListener('pointerdown', jstart); joy.addEventListener('pointermove', jmove); joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
  }

  show(id) { const e = typeof id === 'string' ? $(id) : id; if (e) e.classList.remove('hidden'); }
  hide(id) { const e = typeof id === 'string' ? $(id) : id; if (e) e.classList.add('hidden'); }
  toggle(id, on) { const e = typeof id === 'string' ? $(id) : id; if (e) e.classList.toggle('hidden', !on); }

  title(show) { this.toggle('#title-screen', show); if (show) this.hide('#hud'); }
  hud(show) { this.toggle('#hud', show); }

  setHud(s) {
    const now = performance.now(); if (now - this.lastHud < 80) return; this.lastHud = now;
    const p = s.player;
    $('#bar-health').style.width = Math.max(0, p.health) + '%';
    $('#bar-stamina').style.width = Math.max(0, p.stamina) + '%';
    $('#health-num').textContent = Math.round(p.health);
    $('#stamina-num').textContent = Math.round(p.stamina);
    const chips = [];
    if (p.bleed > 0) chips.push(`<span class="chip danger">KANAMA ${p.bleed}</span>`);
    if (p.wounds.leg) chips.push('<span class="chip danger">BACAK YARASI</span>');
    if (p.wounds.arm) chips.push('<span class="chip danger">KOL YARASI</span>');
    if (p.stamina < 22) chips.push('<span class="chip danger">NEFES TÜKENDİ</span>');
    if (s.sneak) chips.push('<span class="chip">ÇÖMELMİŞ</span>');
    if (s.mounted) chips.push('<span class="chip">AT ÜSTÜNDE</span>');
    if (s.torchOn) chips.push('<span class="chip">MEŞALE</span>');
    $('#status-chips').innerHTML = chips.join('');
    const hh = Math.floor(s.time), mm = Math.floor((s.time - hh) * 60);
    $('#time-label').textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    $('#phase-label').textContent = phaseOf(s.time);
    $('#day-label').textContent = 'GÜN ' + s.day;
    $('#weather-label').textContent = s.weatherLabel;
    $('#clock-sun').style.left = (s.time / 24 * 100) + '%';
    $('#coin-label').textContent = s.coins;
    $('#weight-label').textContent = p.weight.toFixed(1);
    $('#standing-label').textContent = s.standing;
    $('#act-label').textContent = 'BÖLÜM ' + ['I', 'II', 'III', 'IV', 'V'][Math.max(0, s.act - 1)];
    $('#objective-title').textContent = s.questTitle || '';
    $('#objective-text').textContent = s.objective || '';
    $('#objective-progress').style.width = (s.objectiveProgress || 0) + '%';
    const ang = ((-s.yaw * 180 / Math.PI) % 360 + 360) % 360;
    const dirs = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
    $('#compass-dir').textContent = dirs[Math.round(ang / 45) % 8];
    const marks = s.compass || [];
    $('#compass-markers').innerHTML = marks.map(m => { let d = ((m.angle - ang + 540) % 360) - 180; if (Math.abs(d) > 70) return ''; return `<i class="cmark ${m.quest ? 'quest' : ''}" style="left:${50 + d / 70 * 48}%"></i>`; }).join('');
    if (s.stealth != null && (s.sneak || s.stealth > 10)) {
      this.show('#stealth-indicator');
      $('#stealth-fill').style.width = Math.min(100, s.stealth) + '%';
      $('#stealth-label').textContent = s.stealth > 72 ? 'GÖRÜLDÜN' : s.stealth > 40 ? 'ŞÜPHELİ' : 'GİZLİ';
    } else this.hide('#stealth-indicator');
    this.updateHotbar(s.quick);
  }
  updateHotbar(q) {
    $$('.slot').forEach((el, i) => {
      const it = q[i]; const d = it && itemDef(it);
      el.querySelector('.slot-ico').textContent = d ? d.icon : '—';
      el.querySelector('.slot-count').textContent = it ? (it.count > 1 ? it.count : '') : '';
      el.classList.toggle('active', !!it);
    });
  }
  prompt(text, key = 'E') {
    if (!text) { this.hide('#prompt'); return; }
    this.show('#prompt'); $('#prompt-key').textContent = key; $('#prompt-text').textContent = text;
  }
  setCrosshair(hit) { $('#crosshair').classList.toggle('hit', !!hit); }
  blood(on) { $('#blood-overlay').classList.toggle('on', on); }
  flash() { const f = $('#damage-flash'); f.classList.add('hit'); setTimeout(() => f.classList.remove('hit'), 150); }
  fade(on) { $('#fade').classList.toggle('on', on); }
  toast(title, text, kind = '') {
    const el = document.createElement('div'); el.className = 'toast ' + kind;
    el.innerHTML = `<b>${esc(title)}</b>${esc(text)}`;
    $('#toast-stack').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .4s'; setTimeout(() => el.remove(), 450); }, 3400);
  }

  bubbles(list, camera, renderer) {
    const seen = new Set();
    for (const b of list) {
      if (!b || !b.npc) continue;
      const id = b.npc.id; seen.add(id);
      let el = this.bubbleEls.get(id);
      if (!el) { el = document.createElement('div'); el.className = 'bubble'; $('#bubbles').appendChild(el); this.bubbleEls.set(id, el); }
      const p = b.npc.api.group.position.clone(); p.y += b.npc.api.opts?.scale ? 2.25 * b.npc.api.opts.scale : 2.2;
      p.project(camera);
      if (p.z > 1 || p.z < -1) { el.style.display = 'none'; continue; }
      const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
      el.style.display = 'block';
      el.style.left = ((p.x * .5 + .5) * w) + 'px'; el.style.top = ((-p.y * .5 + .5) * h) + 'px';
      el.innerHTML = `<b>${esc(b.npc.name)}</b>${esc(b.text)}`;
    }
    for (const [id, el] of this.bubbleEls) { if (!seen.has(id)) { el.remove(); this.bubbleEls.delete(id); } }
  }

  openTab(tab) {
    this.activeTab = tab;
    $$('.menu-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.menu-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
    if (tab === 'map') this.renderMap();
    if (tab === 'inventory') this.renderInventory();
    if (tab === 'reputation') this.renderReputation();
    if (tab === 'records') this.renderRecords();
  }
  openPause(tab = 'map') {
    this.show('#pause-screen'); this.openTab(tab);
  }
  closePause() { this.hide('#pause-screen'); }

  mapToWorld(mx, my) {
    const minX = -60, maxX = 245, minZ = -105, maxZ = 115;
    return { x: minX + mx / 900 * (maxX - minX), z: minZ + my / 620 * (maxZ - minZ) };
  }
  worldToMap(x, z) {
    const minX = -60, maxX = 245, minZ = -105, maxZ = 115;
    return { x: (x - minX) / (maxX - minX) * 900, y: (z - minZ) / (maxZ - minZ) * 620 };
  }
  renderMap() {
    const c = $('#map-canvas'), x = c.getContext('2d');
    const g = this.game;
    x.clearRect(0, 0, 900, 620);
    // parchment
    const bg = x.createLinearGradient(0, 0, 900, 620); bg.addColorStop(0, '#d8c59d'); bg.addColorStop(.5, '#c9b58b'); bg.addColorStop(1, '#bda77e');
    x.fillStyle = bg; x.fillRect(0, 0, 900, 620);
    x.globalAlpha = .12;
    for (let i = 0; i < 1500; i++) { x.fillStyle = Math.random() > .5 ? '#5c4b30' : '#f3e5c2'; x.fillRect(Math.random() * 900, Math.random() * 620, Math.random() * 3 + 1, Math.random() * 2 + 1); }
    x.globalAlpha = 1;
    // forest
    x.fillStyle = 'rgba(82,102,60,.28)';
    for (const [fx, fz, r] of [[65, 65, 46], [35, 75, 32], [-40, 55, 28], [105, 60, 24], [55, -60, 28]]) { const p = this.worldToMap(fx, fz); x.beginPath(); x.ellipse(p.x, p.y, r * 3.2, r * 2.5, 0, 0, 7); x.fill(); }
    // roads
    const roads = [[[0, 0], [25, 4], [52, -2], [80, -14], [105, -27], [117, -30]], [[117, -30], [148, -30], [192, -30]], [[14, 7], [21, 14], [26, 18]]];
    x.strokeStyle = 'rgba(95,75,48,.65)'; x.lineWidth = 7; x.lineCap = 'round';
    for (const r of roads) { x.beginPath(); r.forEach((p, i) => { const q = this.worldToMap(p[0], p[1]); i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); }); x.stroke(); }
    // river hint
    x.strokeStyle = 'rgba(72,104,115,.45)'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 300); x.bezierCurveTo(200, 260, 260, 360, 480, 330); x.stroke();
    // city wall
    const w1 = this.worldToMap(117, -73), w2 = this.worldToMap(203, 13);
    x.strokeStyle = '#5a4a33'; x.lineWidth = 5; x.strokeRect(w1.x, w1.y, w2.x - w1.x, w2.y - w1.y);
    x.fillStyle = 'rgba(120,100,70,.18)'; x.fillRect(w1.x, w1.y, w2.x - w1.x, w2.y - w1.y);
    // village buildings
    const rects = [[-12, -9, 7, 8], [14, 8, 8, 9], [-21, 12, 6, 7], [8, -14, 6, 6], [-25, -4, 5, 6], [24, -7, 6, 7], [-8, 20, 5, 6], [29, 18, 6, 7]];
    x.fillStyle = 'rgba(78,60,38,.65)';
    for (const [bx, bz, bw, bd] of rects) { const p = this.worldToMap(bx, bz); x.fillRect(p.x - bw * 1.8, p.y - bd * 1.8, bw * 3.6, bd * 3.6); }
    // city buildings
    const cbs = [[132, -14, 7, 8], [145, -48, 7, 7], [163, -52, 8, 8], [180, -14, 8, 7], [127, -55, 7, 7], [158, -8, 6, 7], [170, -31, 12, 10], [192, -30, 26, 22]];
    for (const [bx, bz, bw, bd] of cbs) { const p = this.worldToMap(bx, bz); x.fillRect(p.x - bw * 1.7, p.y - bd * 1.7, bw * 3.4, bd * 3.4); }
    // keep / gate markers
    const gate = this.worldToMap(117, -30); x.fillStyle = '#4b3824'; x.fillRect(gate.x - 6, gate.y - 10, 12, 20);
    // labels
    x.fillStyle = '#3f321f'; x.font = '600 13px Georgia'; x.textAlign = 'center';
    const lab = (t, wx, wz, size = 13) => { const p = this.worldToMap(wx, wz); x.font = `600 ${size}px Georgia`; x.fillText(t, p.x, p.y); };
    lab('KARAAĞAÇ KÖYÜ', 0, -24, 15); lab('Veysel’in Ocağı', -12, -18, 11); lab('Kanlı Kupa', 14, 25, 11); lab('Muhtar', -21, 23, 10);
    lab('DEMİRHAN', 160, -84, 17); lab('Pazar', 148, -19, 11); lab('Lonca', 170, -44, 11); lab('İç Kale', 192, -52, 12);
    lab('Kuzey Burcu', 117, -65, 9); lab('Mahzen', 192, -22, 9);
    // markers
    for (const ft of g.world.fastTravel) {
      if (!ft.discovered) continue;
      const p = this.worldToMap(ft.x, ft.z);
      x.fillStyle = ft.id === 'vault' ? '#5b4a68' : '#4e6b45'; x.beginPath(); x.arc(p.x, p.y, 5, 0, 7); x.fill();
      x.strokeStyle = '#e7d3a2'; x.lineWidth = 1.2; x.stroke();
    }
    if (g.questMarker) {
      const p = this.worldToMap(g.questMarker.x, g.questMarker.z);
      x.strokeStyle = '#8a5c1c'; x.lineWidth = 2; x.beginPath(); x.arc(p.x, p.y, 10 + Math.sin(performance.now() / 300) * 2, 0, 7); x.stroke();
      x.fillStyle = '#8a5c1c'; x.beginPath(); x.moveTo(p.x, p.y - 7); x.lineTo(p.x + 5, p.y); x.lineTo(p.x, p.y + 7); x.lineTo(p.x - 5, p.y); x.fill();
    }
    // player
    const pp = this.worldToMap(g.player.pos.x, g.player.pos.z);
    x.save(); x.translate(pp.x, pp.y); x.rotate(-g.player.yaw + Math.PI);
    x.fillStyle = '#f1e3bf'; x.strokeStyle = '#2c2418'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, -9); x.lineTo(6, 7); x.lineTo(0, 3); x.lineTo(-6, 7); x.closePath(); x.fill(); x.stroke(); x.restore();
    // compass rose
    x.save(); x.translate(820, 80); x.strokeStyle = 'rgba(63,50,31,.55)'; x.fillStyle = 'rgba(63,50,31,.7)'; x.lineWidth = 1.4;
    x.beginPath(); x.arc(0, 0, 34, 0, 7); x.stroke(); x.font = '600 12px Georgia'; x.textAlign = 'center'; x.fillText('K', 0, -42); x.fillText('G', 0, 50); x.fillText('D', 46, 4); x.fillText('B', -46, 4);
    x.beginPath(); x.moveTo(0, -25); x.lineTo(5, 0); x.lineTo(0, 25); x.lineTo(-5, 0); x.closePath(); x.fill(); x.restore();
    // fast travel list
    const list = $('#fast-travel-list'); list.innerHTML = '';
    for (const ft of g.world.fastTravel) {
      const b = document.createElement('button'); b.className = 'ft-btn' + (ft.discovered ? '' : ' locked');
      b.innerHTML = `<span>${esc(ft.name)}</span><small>${ft.discovered ? 'SEYAHAT' : 'KEŞFEDİLMEDİ'}</small>`;
      if (ft.discovered) b.addEventListener('click', () => g.fastTravel(ft.id)); else b.disabled = true;
      list.appendChild(b);
    }
  }

  renderInventory() {
    const s = this.game.state;
    $('#eq-weapon').textContent = s.equipment.weapon ? itemName(s.equipment.weapon) : '—';
    $('#eq-secondary').textContent = s.equipment.secondary ? itemName(s.equipment.secondary) : '—';
    $('#eq-armor').textContent = s.equipment.armor ? itemName(s.equipment.armor) : '—';
    $('#eq-hands').textContent = s.equipment.hands ? itemName(s.equipment.hands) : '—';
    $('#eq-horse').textContent = s.mounted ? 'At üstünde' : (s.horseName || '—');
    $('#inv-coins').textContent = s.coins;
    $('#inv-weight').textContent = s.player.weight.toFixed(1) + ' / 24 kg';
    $('#inv-condition').textContent = s.player.health > 70 ? 'Sağlam' : s.player.health > 35 ? 'Yaralı' : 'Ağır yaralı';
    $('#quick-assign').innerHTML = s.quick.map((it, i) => `<div class="qslot"><small>${i + 1}</small>${it ? itemIcon(it) : '—'}</div>`).join('');
    const grid = $('#bag-grid'); grid.innerHTML = '';
    const inv = s.inventory.filter(it => this.filter === 'all' || (this.filter === 'use' ? ['use', 'ammo', 'trade'].includes(itemDef(it)?.type) : itemDef(it)?.type === this.filter));
    if (!inv.length) grid.innerHTML = '<p class="rec-empty">Çantada bu türden eşya yok.</p>';
    for (const it of inv) {
      const d = itemDef(it); if (!d) continue;
      const b = document.createElement('button'); b.className = 'bag-item' + (this.selectedItem === it.uid ? ' selected' : '');
      b.innerHTML = `<span class="ico">${d.icon}</span><span class="nm">${esc(d.name)}</span>${it.count > 1 ? `<span class="ct">${it.count}</span>` : ''}${it.stolen ? '<span class="stolen"></span>' : ''}`;
      b.addEventListener('click', () => { this.selectedItem = it.uid; this.renderInventory(); this.itemDetail(it); });
      grid.appendChild(b);
    }
    if (this.selectedItem) { const it = s.inventory.find(i => i.uid === this.selectedItem) || Object.values(s.equipment).find(i => i && i.uid === this.selectedItem); if (it) this.itemDetail(it); }
    else $('#item-detail').innerHTML = '<p class="muted">Bir eşya seç. Sağ tık ya da dokun; ağırlık ve keskinlik her şeyi değiştirir.</p>';
  }
  itemDetail(it) {
    const d = itemDef(it); if (!d) return;
    const el = $('#item-detail');
    const tags = [d.type === 'weapon' ? 'SİLAH' : d.type === 'armor' ? 'ZIRH' : d.type === 'quest' ? 'GÖREV' : d.type === 'use' ? 'SARF' : d.type.toUpperCase()];
    if (d.damage) tags.push('HASAR ' + d.damage); if (d.armor) tags.push('ZIRH ' + d.armor); if (d.reach) tags.push('MENZİL ' + d.reach);
    el.innerHTML = `<h4>${esc(d.name)}</h4><p>${esc(d.desc)}</p><div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}<span class="tag">${d.weight} kg</span><span class="tag">${itemValue(it)} akçe</span><span class="tag">DURUM ${Math.round(it.condition ?? 100)}%</span></div>
      <div class="detail-actions">${this.actionsFor(it)}</div>`;
    el.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => this.game.itemAction(it, b.dataset.act)));
  }
  actionsFor(it) {
    const d = itemDef(it); let a = '';
    if (['weapon', 'secondary', 'armor', 'hands'].includes(d.type)) a += '<button data-act="equip">KUŞAN</button>';
    if (['use', 'ammo'].includes(d.type)) a += '<button data-act="use">KULLAN</button>';
    a += '<button data-act="quick">HIZLI KUŞAĞA</button><button data-act="drop">BIRAK</button>';
    return a;
  }
  renderReputation() {
    const s = this.game.state;
    $('#rep-standing').innerHTML = `<div class="big">${esc(s.standing)}</div><p>${s.standing === 'Saygın' ? 'İnsanlar adını iyi anıyor. Kapılar daha kolay açılıyor.' : s.standing === 'Şüpheli' ? 'Bazı gözler üzerinde. Muhafızlar daha dikkatli bakıyor.' : s.standing === 'Aranıyor' ? 'Şehirde adına ödül var. Gölgede kal.' : 'Henüz kimse seni tanımıyor. Bu bir şans, aynı zamanda bir tehlike.'}</p>`;
    const bars = [['Köy', s.reputation.village], ['Şehir Halkı', s.reputation.city], ['Muhafızlar', s.reputation.watch], ['Gölge Çevreleri', s.reputation.shadow]];
    $('#rep-bars').innerHTML = bars.map(([n, v]) => `<div class="rep-bar-row"><span>${n}<b>${v > 0 ? '+' : ''}${Math.round(v)}</b></span><div class="rep-track"><i style="width:${Math.max(0, Math.min(100, (v + 100) / 2))}%"></i><span class="center"></span></div></div>`).join('');
    const crimes = s.crimes.filter(c => !c.expired).slice(-6);
    $('#rep-crime').innerHTML = crimes.length ? `<ul>${crimes.map(c => `<li><b style="color:#c7a87a">${esc(c.title)}</b> — ${esc(c.severity)} / ${esc(c.status)}<br><span class="muted">${esc(c.place)} • ${esc(c.note)}</span></li>`).join('')}</ul>` : '<p>Kayıtlı suç yok. Şimdilik.</p>';
    const habits = [];
    if (s.stats.kills) habits.push(`${s.stats.kills} kişiyi öldürdün.`);
    if (s.stats.steals) habits.push(`${s.stats.steals} kez bir şey çaldın.`);
    if (s.stats.pickpockets) habits.push(`${s.stats.pickpockets} kez yankesicilik yaptın.`);
    if (s.stats.loots) habits.push(`${s.stats.loots} ceset yağmaladın.`);
    if (s.stats.bribes) habits.push(`${s.stats.bribes} kez rüşvet verdin.`);
    $('#rep-habits').innerHTML = habits.length ? `<ul>${habits.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : '<p>Henüz kayda değer bir iz bırakmadın.</p>';
  }
  renderRecords() {
    const s = this.game.state;
    const tab = this.recordTab || 'quest';
    const body = $('#record-body'); body.innerHTML = '';
    if (tab === 'quest') {
      body.innerHTML = `<div class="rec-card"><h4>${esc(s.questTitle)}</h4><p>${esc(s.objective)}</p><div class="rec-progress"><i style="width:${s.objectiveProgress || 0}%"></i></div><div class="meta">BÖLÜM ${s.act} • ${esc(s.phase)}</div></div>` + s.records.quests.map(r => `<div class="rec-card"><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p><div class="meta">${esc(r.time)}</div></div>`).join('');
    } else if (tab === 'crime') {
      if (!s.crimes.length) body.innerHTML = '<p class="rec-empty">Henüz bir suç kaydı yok. Temiz bir sayfa, ya da henüz kimse görmedi.</p>';
      else body.innerHTML = s.crimes.map(c => `<div class="rec-card ${c.severityKey}"><h4>${esc(c.title)}</h4><p>${esc(c.note)}</p><div class="meta">${esc(c.place)} • ${esc(c.severity)} • ${esc(c.status)}${c.expired ? ' • UNUTULDU' : ''}</div><div class="rec-progress"><i style="width:${Math.max(0, 100 - c.decay)}%"></i></div></div>`).join('');
    } else if (tab === 'people') {
      body.innerHTML = `<div class="rec-card"><h4>Bilal</h4><p>Karaağaç Köyü’nün demirci çırağı. Keskin gözlü, inatçı, duygularını saklar. Korkuyu ve yalanı okur; ama kendi korkusunu henüz yenemedi.</p><div class="meta">SEN</div></div>` + s.dossiers.map(d => `<div class="rec-card"><h4>${esc(d.name)}</h4><p>${esc(d.text)}</p><div class="meta">${esc(d.role)} • ${esc(d.status)}</div></div>`).join('');
    } else {
      body.innerHTML = s.records.world.map(r => `<div class="rec-card"><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p><div class="meta">${esc(r.time)}</div></div>`).join('') + `<div class="rec-card"><h4>Dünya Notları</h4><p>Karaağaç Köyü, Veysel’in Ocağı, Kanlı Kupa, Demirhan Surları, Pazar Meydanı, Lonca Salonu, İç Kale ve Mahzen.</p><div class="meta">KEŞİF</div></div>`;
    }
  }

  openDialogue(npc, node, tree) {
    this.show('#dialogue');
    const img = $('#dlg-img'), cv = $('#dlg-canvas');
    if (npc.id === 'bilal') { img.src = './assets/bilal-reference.jpg'; img.style.display = 'block'; cv.style.display = 'none'; }
    else {
      img.style.display = 'none'; cv.style.display = 'block';
      const ctx = cv.getContext('2d'); drawPortrait(ctx, npc.api?.opts || npc);
    }
    $('#dlg-name').textContent = npc.name; $('#dlg-role').textContent = npc.role || '';
    const text = typeof node.text === 'function' ? node.text(npc, this.game.state) : node.text;
    $('#dlg-text').textContent = text;
    const ch = $('#dlg-choices'); ch.innerHTML = '';
    (node.choices || []).forEach((c, i) => {
      const b = document.createElement('button'); b.className = 'dlg-choice';
      b.innerHTML = `<b>${i + 1}</b>${esc(typeof c.label === 'function' ? c.label() : c.label)}`;
      b.addEventListener('click', () => this.game.dialogueChoice(npc, c, node, tree));
      ch.appendChild(b);
    });
    this.dialogueOpen = true;
  }
  closeDialogue() { this.hide('#dialogue'); this.dialogueOpen = false; }

  openShop(shopId, npc, prices) {
    const d = SHOP_DATA[shopId]; if (!d) return;
    this.show('#shop-screen');
    $('#shop-kicker').textContent = d.owner.toUpperCase();
    $('#shop-title').textContent = d.name;
    $('#shop-owner').textContent = d.owner;
    $('#shop-desc').textContent = d.desc;
    $('#shop-coins').textContent = this.game.state.coins;
    $('#shop-mood').textContent = this.game.shopMood(shopId);
    const buy = $('#shop-buy'); buy.innerHTML = '';
    for (const id of d.goods) {
      const it = { id, count: 1, condition: 100 }; const def = ITEMS[id]; if (!def) continue;
      const price = prices.buy[id] ?? def.value;
      const b = document.createElement('button'); b.className = 'shop-item';
      b.innerHTML = `<span><span class="ico">${def.icon}</span> ${esc(def.name)}<small>${esc(def.desc.slice(0, 62))}…</small></span><span class="price">${price} akçe</span>`;
      b.addEventListener('click', () => this.game.buyItem(id, price));
      buy.appendChild(b);
    }
    const sell = $('#shop-sell'); sell.innerHTML = '';
    for (const it of this.game.state.inventory) {
      const def = itemDef(it); if (!def || def.type === 'quest') continue;
      const price = prices.sell[it.uid] ?? Math.max(1, Math.round(itemValue(it) * d.sellMul));
      const b = document.createElement('button'); b.className = 'shop-item';
      b.innerHTML = `<span><span class="ico">${def.icon}</span> ${esc(def.name)}${it.count > 1 ? ' x' + it.count : ''}<small>DURUM ${Math.round(it.condition ?? 100)}%</small></span><span class="price">${price} akçe</span>`;
      b.addEventListener('click', () => this.game.sellItem(it, price));
      sell.appendChild(b);
    }
  }
  closeShop() { this.hide('#shop-screen'); }

  openLoot(container) {
    this.show('#loot-screen');
    $('#loot-title').textContent = container.title || 'Ceset';
    const list = $('#loot-list'); list.innerHTML = '';
    if (!container.loot.length) list.innerHTML = '<p class="rec-empty">Boş. Kimse bir şey bırakmamış.</p>';
    container.loot.forEach((it, i) => {
      const d = itemDef(it); if (!d) return;
      const b = document.createElement('button'); b.className = 'loot-item';
      b.innerHTML = `<span>${d.icon} ${esc(d.name)}${it.count > 1 ? ' x' + it.count : ''}</span><span>${it.count > 1 ? it.count + ' adet' : ''}</span>`;
      b.addEventListener('click', () => this.game.takeLoot(container, i));
      list.appendChild(b);
    });
  }
  closeLoot() { this.hide('#loot-screen'); }

  showCutscene(line, index, total) {
    this.show('#cutscene');
    $('#cine-caption').innerHTML = `<b>${esc(line.who)}</b><p>${esc(line.text)}</p>`;
    $('#cine-next').textContent = index >= total - 1 ? 'Bitir ▸' : 'Devam ▸';
  }
  hideCutscene() { this.hide('#cutscene'); }

  showPickpocket(npc, zone, onStop) {
    this.show('#pickpocket');
    $('#pick-name').textContent = npc.name;
    $('#pick-result').textContent = '';
    $('#pick-zone').style.left = (zone.center - zone.width / 2) * 100 + '%';
    $('#pick-zone').style.width = zone.width * 100 + '%';
    this.pick = { pos: 0, dir: 1, speed: zone.speed, active: true, onStop };
    const needle = $('#pick-needle');
    const step = () => {
      if (!this.pick || !this.pick.active) return;
      this.pick.pos += this.pick.dir * this.pick.speed;
      if (this.pick.pos > 1) { this.pick.pos = 1; this.pick.dir = -1; }
      if (this.pick.pos < 0) { this.pick.pos = 0; this.pick.dir = 1; }
      needle.style.left = this.pick.pos * 100 + '%';
      this.pickRaf = requestAnimationFrame(step);
    };
    cancelAnimationFrame(this.pickRaf); this.pickRaf = requestAnimationFrame(step);
    this.pickKey = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.stopPick(); } };
    window.addEventListener('keydown', this.pickKey);
  }
  stopPick() {
    if (!this.pick || !this.pick.active) return;
    this.pick.active = false; cancelAnimationFrame(this.pickRaf);
    window.removeEventListener('keydown', this.pickKey);
    this.pick.onStop(this.pick.pos);
  }
  pickResult(text, ok) { $('#pick-result').textContent = text; $('#pick-result').style.color = ok ? '#a9c48b' : '#d98c7e'; }
  closePick() { this.hide('#pickpocket'); this.pick = null; cancelAnimationFrame(this.pickRaf); if (this.pickKey) window.removeEventListener('keydown', this.pickKey); }

  showHelp() { this.show('#help-screen'); }
  hideHelp() { this.hide('#help-screen'); }
  showDeath(text) { $('#death-text').textContent = text; this.show('#death-screen'); }
  hideDeath() { this.hide('#death-screen'); }
  showEnding(text, stats) {
    this.show('#ending-screen'); $('#ending-text').textContent = text;
    $('#ending-stats').innerHTML = stats.map(([k, v]) => `<div>${esc(k)}<b>${esc(v)}</b></div>`).join('');
  }
  hideEnding() { this.hide('#ending-screen'); }
  rotateHint(on) { this.toggle('#rotate-hint', on); }
}
