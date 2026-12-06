import { ITEMS, QUESTS } from './data.js'
import { FAST_TRAVEL_POINTS } from './world/world.js'
import { formatCoin, formatTime, formatWeight } from './util.js'

const ICONS = {
  sword: '<path d="M14.5 3.5h6v6L10 20l-6-6L14.5 3.5Z"/><path d="m5 17 2 2M13 6l5 5"/>',
  dagger: '<path d="M15 4h5v5L9 20l-5-5L15 4Z"/><path d="m4 15 5 5"/>',
  axe: '<path d="M13 3v18"/><path d="M13 5c4 0 7 2 7 5s-3 5-7 5V5Z"/><path d="M13 8 6 3v18l7-5"/>',
  bow: '<path d="M5 3c8 4 12 9 12 18"/><path d="M5 3l1 18"/><path d="M5 12h14"/><path d="m17 9 3 3-3 3"/>',
  arrow: '<path d="M3 21 21 3"/><path d="M14 3h7v7"/><path d="m4 15 5 5"/>',
  armor: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="M9 9h6M12 6v6"/>',
  bread: '<path d="M4 12c0-4 3.5-7 8-7s8 3 8 7c0 3-2 4-2 6 0 2-2 3-6 3s-6-1-6-3c0-2-2-3-2-6Z"/><path d="m9 9 1 4M13 8l1 4"/>',
  cheese: '<path d="M3 19 17 5l4 4v10H3Z"/><circle cx="9" cy="15" r="1"/><circle cx="14" cy="12" r="1"/>',
  apple: '<path d="M12 7c-2-3-7-2-7 3 0 5 4 10 7 10s7-5 7-10c0-5-5-6-7-3Z"/><path d="M12 7V4c0-1 1-2 2-2"/>',
  bowl: '<path d="M3 11h18c0 5-4 9-9 9s-9-4-9-9Z"/><path d="M8 7c0-2 1-3 2-4M13 7c0-2 1-3 2-4"/>',
  mug: '<path d="M5 5h11v15H5z"/><path d="M16 8h3v6h-3"/><path d="M8 3v2M12 3v2"/>',
  bandage: '<rect x="4" y="9" width="16" height="6" rx="3"/><path d="m9 9 2 6M14 9l-2 6"/>',
  potion: '<path d="M9 3h6v3l3 5v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l3-5V3Z"/><path d="M7 14h10"/>',
  torch: '<path d="M10 22 8 9h8l-2 13"/><path d="M12 9c-3-2-2-6 0-7 1 3 4 3 3 7"/>',
  lockpick: '<path d="M4 20 14 10"/><path d="m13 9 3-3 3 3-3 3"/><path d="m7 17 3 3"/>',
  herb: '<path d="M12 22V9"/><path d="M12 14C7 14 4 11 4 6c5 0 8 3 8 8Z"/><path d="M12 10c5 0 8-3 8-8-5 0-8 3-8 8Z"/>',
  meat: '<path d="M8 16c-3 3-5 1-4-2 1-3 4-4 6-2l5-5c-1-3 2-5 5-4 3 1 3 4 1 6-2 2-5 2-6 1l-5 5c1 2 0 4-2 1Z"/>',
  pelt: '<path d="M6 3c4 2 8 2 12 0l-2 7 4 4-6 7H8l-4-7 4-4-2-7Z"/>',
  ring: '<circle cx="12" cy="14" r="6"/><path d="m9 6 3-3 3 3-3 3-3-3Z"/>',
  cup: '<path d="M6 4h12v5c0 4-2 7-6 7s-6-3-6-7V4Z"/><path d="M18 6h3v4h-3M9 20h6"/>',
  hammer: '<path d="m4 20 9-9"/><path d="M10 4h8l3 5-3 3-4-4-4 1V4Z"/>',
  letter: '<rect x="3" y="5" width="18" height="14"/><path d="m3 7 9 7 9-7"/>',
  cloth: '<path d="M4 6h16v5c-2 1-3 4-3 7H7c0-3-1-6-3-7V6Z"/><path d="M9 6v3M15 6v3"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M9 9h6M9 15h6M12 7v10"/>',
  weight: '<path d="M5 21h14l2-13H3l2 13Z"/><circle cx="12" cy="6" r="3"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  heart: '<path d="M12 21S3 15 3 9c0-4 5-6 9-2 4-4 9-2 9 2 0 6-9 12-9 12Z"/>',
  bolt: '<path d="m13 2-8 12h6l-1 8 8-12h-6l1-8Z"/>',
  quest: '<path d="M6 3h12v18l-6-4-6 4V3Z"/><path d="M9 8h6M9 12h4"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
  bag: '<path d="M5 8h14l2 13H3L5 8Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>',
  horse: '<path d="M5 21v-5l3-4 1-5 3-4 2 3 4 2 2 5-2 2v6"/><path d="M6 12h7"/><path d="M16 5h1"/>',
  skull: '<path d="M5 11a7 7 0 1 1 14 0c0 3-2 4-2 6H7c0-2-2-3-2-6Z"/><path d="M9 11h.01M15 11h.01M9 20v2M15 20v2"/>',
  hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V15c0 4-3 7-7 7s-6-3-6-7v-3a1.5 1.5 0 0 1 3 0v3"/>',
  fire: '<path d="M12 22c-4 0-7-3-7-7 0-5 5-7 4-12 4 2 7 6 7 10 0-1 1-3 2-4 1 2 2 4 2 6 0 4-3 7-8 7Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  save: '<path d="M4 4h13l3 3v13H4V4Z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>'
}

export function icon(name, cls = 'ico') {
  const body = ICONS[name] || ICONS.ring
  return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>'
}

const TYPE_LABEL = {
  weapon: 'Silah', bow: 'Yay', ammo: 'Cephane', armor: 'Zırh', food: 'Yiyecek',
  potion: 'İlaç', misc: 'Eşya', material: 'Malzeme', valuable: 'Değerli', quest: 'Görev'
}

const FACTIONS = [
  { id: 'village', name: 'Karaağaç Köyü', desc: 'Köylülerin sözü, ekmeğin tuzu kadar değerlidir.' },
  { id: 'city', name: 'Demirhisar', desc: 'Şehir meclisi ve tüccarlar arasındaki itibarın.' },
  { id: 'guard', name: 'Muhafızlar', desc: 'Kanunu temsil eden demir yumruk.' },
  { id: 'clergy', name: 'Kilise', desc: 'Peder Anton ve cemaatin gözündeki yerin.' },
  { id: 'bandit', name: 'Kara Pençe', desc: 'Haydutların arasında korkuyla karışık saygınlık.' }
]

export class UI {
  constructor(game) {
    this.game = game
    this.el = {}
    this.selectedItem = null
    this.pauseTab = 'inventory'
    this.compassHeading = 0
    this.toastTimers = []
    this.build()
    this.bind()
    this.buildCompass()
  }

  build() {
    const app = document.getElementById('app')
    app.innerHTML = `
      <div id="loading">
        <div class="loading-mark">Bilal'in Krallığı</div>
        <div class="loading-title">Kefaret Vadisi</div>
        <div class="loading-sub">Tarih, toprak ve kan üzerine kurulmuş bir dünya</div>
        <div class="loading-bar"><i id="loading-fill"></i></div>
        <div class="loading-tip" id="loading-tip">Vadi uyanıyor; ocaklar yakılıyor, kılıçlar bileniyor...</div>
      </div>

      <div id="start-screen" class="hidden">
        <div class="start-vignette"></div>
        <div class="start-top">Anno Domini MCCCLXXXVI · Kefaret Vadisi</div>
        <div class="start-main">
          <div class="start-eyebrow">Birinci Şahıs Ortaçağ Aksiyon-RPG</div>
          <h1 class="start-title">Bilal'in<span>Krallığı</span><span class="small">Kefaret Vadisi</span></h1>
          <div class="ornament"><i></i></div>
          <div class="start-menu">
            <button class="menu-btn" id="btn-new">Yeni Oyun<span class="hint">Kaderi yeniden yaz</span></button>
            <button class="menu-btn" id="btn-continue">Devam Et<span class="hint">Son kayda dön</span></button>
            <button class="menu-btn" id="btn-help">Yardım ve Kontroller</button>
            <button class="menu-btn" id="btn-start-settings">Ayarlar</button>
          </div>
        </div>
        <div class="start-footer">Toprak kanla, ekmek terle, itibar sözle kazanılır. <b>Bilal'in Krallığı</b> · tarayıcıda oynanır</div>
      </div>

      <div id="hud" class="hidden">
        <div class="hud-top-left">
          <div class="hud-name">Bilal · Kefaret Vadisi</div>
          <div class="stat">
            <div class="stat-row"><span>Can</span><span id="health-text">100</span></div>
            <div class="stat-bar health"><i id="health-bar"></i></div>
          </div>
          <div class="stat">
            <div class="stat-row"><span>Nefes</span><span id="stamina-text">100</span></div>
            <div class="stat-bar stamina"><i id="stamina-bar"></i></div>
          </div>
          <div class="stat" id="bleed-stat" style="display:none">
            <div class="stat-row"><span>Kanama</span><span id="bleed-text">0</span></div>
            <div class="stat-bar bleed"><i id="bleed-bar"></i></div>
          </div>
        </div>
        <div class="hud-top-right">
          <div class="hud-clock" id="hud-clock">09:00</div>
          <div class="hud-location" id="hud-location">Karaağaç Köyü</div>
          <div class="hud-line">${icon('coin')}<span id="hud-gold">24</span> akçe</div>
          <div class="hud-line">${icon('weight')}<span id="hud-weight">0 / 34</span></div>
          <div class="wanted hidden" id="hud-wanted">ARANIYOR · <span id="hud-bounty">0</span></div>
        </div>
        <div class="compass">
          <div class="compass-inner" id="compass-inner"></div>
          <div class="compass-center"></div>
        </div>
        <div class="quest-tracker hidden" id="quest-tracker">
          <div class="q-label">Görev</div>
          <div class="q-title" id="q-title"></div>
          <div class="q-obj" id="q-obj"></div>
          <div class="q-hint" id="q-hint"></div>
        </div>
        <div class="interact-prompt" id="interact-prompt">
          <span class="interact-key" id="interact-key">E</span>
          <span id="interact-label">Konuş</span>
        </div>
        <div class="crosshair" id="crosshair"></div>
        <div class="stealth-eye" id="stealth-eye">${icon('eye')} GİZLİ</div>
        <div class="toast-stack" id="toast-stack"></div>
        <div class="quest-banner" id="quest-banner">
          <div class="qb-kicker" id="qb-kicker">Yeni Görev</div>
          <div class="qb-title" id="qb-title"></div>
          <div class="qb-obj" id="qb-obj"></div>
        </div>
        <div class="damage-vignette" id="damage-vignette"></div>
        <div class="hit-flash" id="hit-flash"></div>
        <div class="hit-marker" id="hit-marker"></div>
        <div class="controls-hint" id="controls-hint">
          <b>WASD</b> yürü · <b>Shift</b> koş · <b>Sol tık</b> vur · <b>Sağ tık</b> savun · <b>Boşluk</b> atıl ·
          <b>E</b> etkileşim · <b>C</b> çömel · <b>Q</b> yay · <b>F</b> meşale · <b>Tab</b> envanter · <b>M</b> harita · <b>J</b> günlük
        </div>
        <button class="menu-btn-hud" id="btn-hud-menu" style="pointer-events:auto">Menü</button>
      </div>

      <div id="dialogue" class="hidden">
        <div class="dialogue-panel">
          <button class="dialogue-close" id="dialogue-close" aria-label="Kapat">×</button>
          <div class="dialogue-head">
            <div class="portrait" id="dialogue-portrait">?</div>
            <div>
              <div class="dialogue-name" id="dialogue-name"></div>
              <div class="dialogue-title" id="dialogue-title"></div>
            </div>
          </div>
          <div class="dialogue-text" id="dialogue-text"></div>
          <div class="dialogue-options" id="dialogue-options"></div>
        </div>
      </div>

      <div id="pause" class="overlay hidden">
        <div class="overlay-panel">
          <div class="panel-head">
            <div>
              <div class="panel-title" id="panel-title">Duraklatıldı</div>
              <div class="panel-sub" id="panel-sub">Kefaret Vadisi · Bilal'in Krallığı</div>
            </div>
            <button class="panel-close" id="btn-pause-close" aria-label="Kapat">×</button>
          </div>
          <div class="pause-body">
            <nav class="pause-nav">
              <button class="nav-btn active" data-tab="inventory">Envanter</button>
              <button class="nav-btn" data-tab="map">Harita</button>
              <button class="nav-btn" data-tab="journal">Günlük</button>
              <button class="nav-btn" data-tab="reputation">Ün ve Kanun</button>
              <button class="nav-btn" data-tab="settings">Ayarlar</button>
              <div class="spacer"></div>
              <button class="nav-btn small-btn" id="btn-save">Oyunu Kaydet</button>
              <button class="nav-btn small-btn" id="btn-load">Kaydı Yükle</button>
              <button class="nav-btn small-btn" id="btn-quit">Ana Menü</button>
            </nav>
            <div class="pause-content" id="pause-content"></div>
          </div>
        </div>
      </div>

      <div id="modal" class="overlay hidden">
        <div class="overlay-panel modal-panel">
          <div class="panel-head">
            <div>
              <div class="panel-title" id="modal-title">Sandık</div>
              <div class="panel-sub" id="modal-sub"></div>
            </div>
            <button class="panel-close" id="modal-close" aria-label="Kapat">×</button>
          </div>
          <div id="modal-content" style="padding:18px 24px 22px;overflow:auto"></div>
        </div>
      </div>

      <div id="death-screen" class="hidden">
        <div class="death-inner">
          <div class="death-kicker">KEFARET SENİ BULDU</div>
          <div class="death-title">ÖLDÜN</div>
          <div class="death-text" id="death-text">Kefaret Vadisi acımasızdır. Toprağa karışan her hikâye, bir başkasının borcudur.</div>
          <div class="death-actions">
            <button class="btn primary" id="btn-respawn">Köyde Uyan</button>
            <button class="btn" id="btn-death-load">Son Kayda Dön</button>
          </div>
        </div>
      </div>

      <div id="ending-screen" class="hidden">
        <div class="ending-inner">
          <div class="ending-kicker">KARA AĞACIN KÜLLERİ</div>
          <div class="ending-title">Kefaret Ödendi</div>
          <div class="ending-text" id="ending-text"></div>
          <div class="ending-stats" id="ending-stats"></div>
          <div class="death-actions">
            <button class="btn primary" id="btn-ending-continue">Krallıkta Kal</button>
            <button class="btn" id="btn-ending-new">Yeni Oyun</button>
          </div>
        </div>
      </div>

      <div id="mobile-controls">
        <div class="joystick" id="joystick"><div class="joystick-knob" id="joystick-knob"></div></div>
        <div class="look-zone" id="look-zone"></div>
        <div class="mobile-buttons">
          <button class="mbtn attack" data-act="attack">${icon('sword')}<span>VUR</span></button>
          <button class="mbtn heavy" data-act="heavy">${icon('axe')}<span>AĞIR</span></button>
          <button class="mbtn block" data-act="block">${icon('shield')}<span>TUT</span></button>
          <button class="mbtn dodge" data-act="dodge">${icon('bolt')}<span>ATIL</span></button>
          <button class="mbtn interact" data-act="interact">${icon('hand')}<span>E</span></button>
          <button class="mbtn crouch" data-act="crouch">${icon('eye')}<span>ÇÖM</span></button>
          <button class="mbtn bow" data-act="bow">${icon('bow')}<span>YAY</span></button>
          <button class="mbtn bag" data-act="bag">${icon('bag')}<span>ÇANTA</span></button>
          <button class="mbtn map" data-act="map">${icon('map')}<span>HARİTA</span></button>
          <button class="mbtn menu" data-act="menu">${icon('menu')}</button>
        </div>
        <div class="mobile-hint">SOL: YÜRÜ · SAĞ: BAK</div>
      </div>

      <div id="sr-live" class="sr-only" aria-live="polite"></div>
    `
    const ids = ['loading', 'loading-fill', 'loading-tip', 'start-screen', 'hud', 'health-bar', 'health-text',
      'stamina-bar', 'stamina-text', 'bleed-stat', 'bleed-bar', 'bleed-text', 'hud-clock', 'hud-location',
      'hud-gold', 'hud-weight', 'hud-wanted', 'hud-bounty', 'compass-inner', 'quest-tracker', 'q-title',
      'q-obj', 'q-hint', 'interact-prompt', 'interact-key', 'interact-label', 'crosshair', 'stealth-eye',
      'toast-stack', 'quest-banner', 'qb-kicker', 'qb-title', 'qb-obj', 'damage-vignette', 'hit-flash',
      'hit-marker', 'controls-hint', 'dialogue', 'dialogue-close', 'dialogue-portrait', 'dialogue-name',
      'dialogue-title', 'dialogue-text', 'dialogue-options', 'pause', 'panel-title', 'panel-sub',
      'pause-content', 'modal', 'modal-title', 'modal-sub', 'modal-content', 'modal-close',
      'death-screen', 'death-text', 'ending-screen', 'ending-text', 'ending-stats',
      'mobile-controls', 'joystick', 'joystick-knob', 'look-zone', 'sr-live']
    for (const id of ids) this.el[id] = document.getElementById(id)
    this.el.startNew = document.getElementById('btn-new')
    this.el.startContinue = document.getElementById('btn-continue')
    this.el.startHelp = document.getElementById('btn-help')
    this.el.startSettings = document.getElementById('btn-start-settings')
    this.el.hudMenu = document.getElementById('btn-hud-menu')
    this.el.pauseClose = document.getElementById('btn-pause-close')
    this.el.dialogueClose = document.getElementById('dialogue-close')
    this.el.modalClose = document.getElementById('modal-close')
    this.el.pauseContent = document.getElementById('pause-content')
    this.el.modalContent = document.getElementById('modal-content')
    this.el.save = document.getElementById('btn-save')
    this.el.load = document.getElementById('btn-load')
    this.el.quit = document.getElementById('btn-quit')
    this.el.respawn = document.getElementById('btn-respawn')
    this.el.deathLoad = document.getElementById('btn-death-load')
    this.el.endingContinue = document.getElementById('btn-ending-continue')
    this.el.endingNew = document.getElementById('btn-ending-new')
    this.el.nav = [...document.querySelectorAll('.nav-btn[data-tab]')]
  }

  bind() {
    const g = this.game
    this.el.startNew.addEventListener('click', () => g.startNewGame())
    this.el.startContinue.addEventListener('click', () => g.continueGame())
    this.el.startHelp.addEventListener('click', () => this.showHelp())
    this.el.startSettings.addEventListener('click', () => g.openStartSettings())
    this.el.hudMenu.addEventListener('click', () => g.openPause('inventory'))
    this.el.pauseClose.addEventListener('click', () => g.closePause())
    this.el.save.addEventListener('click', () => g.saveGame(true))
    this.el.load.addEventListener('click', () => g.loadGame())
    this.el.quit.addEventListener('click', () => g.quitToMenu())
    this.el.dialogueClose.addEventListener('click', () => g.closeDialogue())
    this.el.modalClose.addEventListener('click', () => this.closeModal())
    this.el.respawn.addEventListener('click', () => g.respawn())
    this.el.deathLoad.addEventListener('click', () => g.loadGame())
    this.el.endingContinue.addEventListener('click', () => this.hideEnding())
    this.el.endingNew.addEventListener('click', () => g.startNewGame())
    for (const btn of this.el.nav) {
      btn.addEventListener('click', () => {
        this.pauseTab = btn.dataset.tab
        for (const b of this.el.nav) b.classList.toggle('active', b === btn)
        this.refreshPause()
      })
    }
    this.el.pauseContent.addEventListener('click', (e) => {
      const b = e.target.closest('[data-action]')
      if (!b) return
      g.uiAction(b.dataset.action, b.dataset.id, b.dataset.arg)
    })
    this.el.pauseContent.addEventListener('input', (e) => {
      const s = e.target.closest('[data-setting]')
      if (!s) return
      g.changeSetting(s.dataset.setting, s.type === 'range' ? parseFloat(s.value) : s.checked)
      const v = s.parentElement.querySelector('.val')
      if (v && s.type === 'range') v.textContent = s.dataset.suffix === '%' ? Math.round(s.value * 100) + '%' : parseFloat(s.value).toFixed(2)
    })
    this.el.modalContent.addEventListener('click', (e) => {
      const b = e.target.closest('[data-action]')
      if (!b) return
      g.uiAction(b.dataset.action, b.dataset.id, b.dataset.arg)
    })
    this.el.modalContent.addEventListener('input', (e) => {
      const s = e.target.closest('[data-setting]')
      if (!s) return
      g.changeSetting(s.dataset.setting, s.type === 'range' ? parseFloat(s.value) : s.checked)
      const v = s.parentElement.querySelector('.val')
      if (v && s.type === 'range') v.textContent = s.dataset.suffix === '%' ? Math.round(s.value * 100) + '%' : parseFloat(s.value).toFixed(2)
    })
    document.addEventListener('keydown', (e) => {
      if (g.dialogueOpen && /^[1-9]$/.test(e.key)) this.selectDialogueOption(parseInt(e.key, 10) - 1)
      if (g.dialogueOpen && e.key === 'Escape') g.closeDialogue()
    })
  }

  buildCompass() {
    const inner = this.el['compass-inner']
    const dirs = [
      [0, 'K', true], [45, 'KD', false], [90, 'D', true], [135, 'GD', false],
      [180, 'G', true], [225, 'GB', false], [270, 'B', true], [315, 'KB', false]
    ]
    let html = ''
    for (let a = 0; a < 360; a += 15) {
      const major = a % 45 === 0
      html += '<span class="compass-tick' + (major ? ' major' : '') + '" style="left:' + (a * 2) + 'px"></span>'
    }
    for (const [a, label, major] of dirs) {
      html += '<span class="compass-label' + (major ? '' : ' minor') + '" style="left:' + (a * 2) + 'px">' + label + '</span>'
    }
    inner.innerHTML = html
    inner.style.width = '720px'
  }

  setProgress(pct, tip) {
    if (this.el['loading-fill']) this.el['loading-fill'].style.width = pct + '%'
    if (tip && this.el['loading-tip']) this.el['loading-tip'].textContent = tip
  }

  hideLoading() {
    this.el.loading.classList.add('done')
    setTimeout(() => this.el.loading.classList.add('hidden'), 800)
  }

  showStart(hasSave) {
    this.el['start-screen'].classList.remove('hidden')
    this.el['start-screen'].classList.remove('fade')
    this.el.startContinue.disabled = !hasSave
    this.el.startContinue.querySelector('.hint').textContent = hasSave ? 'Son kayda dön' : 'Kayıt bulunamadı'
  }

  hideStart() {
    this.el['start-screen'].classList.add('fade')
    setTimeout(() => this.el['start-screen'].classList.add('hidden'), 800)
  }

  showHUD() {
    this.el.hud.classList.remove('hidden')
    if (this.game.isTouch || window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 820) {
      this.el['mobile-controls'].classList.add('show')
    }
    this.el['controls-hint'].style.display = this.game.settings.hints ? '' : 'none'
  }

  hideHUD() {
    this.el.hud.classList.add('hidden')
    this.el['mobile-controls'].classList.remove('show')
  }

  toast(msg, type = 'info', dur = 3400) {
    if (!msg) return
    const stack = this.el['toast-stack']
    if (!stack) return
    while (stack.children.length >= 5) stack.firstElementChild.remove()
    const div = document.createElement('div')
    div.className = 'toast ' + type
    div.textContent = msg
    stack.appendChild(div)
    this.el['sr-live'].textContent = msg
    const t = setTimeout(() => {
      div.classList.add('out')
      setTimeout(() => div.remove(), 420)
    }, dur)
    this.toastTimers.push(t)
  }

  questBanner(kicker, title, obj) {
    const b = this.el['quest-banner']
    this.el['qb-kicker'].textContent = kicker
    this.el['qb-title'].textContent = title
    this.el['qb-obj'].textContent = obj || ''
    b.classList.add('show')
    clearTimeout(this.bannerTimer)
    this.bannerTimer = setTimeout(() => b.classList.remove('show'), 5200)
  }

  damageFlash(dmg, blocked) {
    const f = this.el['hit-flash']
    f.classList.remove('flash')
    void f.offsetWidth
    f.classList.add('flash')
    const v = this.el['damage-vignette']
    v.classList.remove('low')
    v.style.opacity = blocked ? '0.3' : Math.min(0.95, 0.35 + dmg / 90)
    clearTimeout(this.vignetteTimer)
    this.vignetteTimer = setTimeout(() => {
      v.style.opacity = ''
      if (this.game.player && this.game.player.health < 32) v.classList.add('low')
    }, 420)
  }

  hitMarker() {
    const m = this.el['hit-marker']
    m.classList.remove('show')
    void m.offsetWidth
    m.classList.add('show')
  }

  setCrouch(on) {
    this.el['stealth-eye'].classList.toggle('show', !!on)
    this.el.crosshair.style.transform = on ? 'scale(0.8)' : ''
  }

  setWeaponMode(mode) {
    this.el.crosshair.classList.toggle('bow', mode === 'bow')
  }

  showInteract(label, key = 'E') {
    this.el['interact-label'].textContent = label
    this.el['interact-key'].textContent = key
    this.el['interact-prompt'].classList.add('show')
  }

  hideInteract() {
    this.el['interact-prompt'].classList.remove('show')
  }

  updateHUD() {
    const g = this.game
    const p = g.player
    if (!p) return
    const hp = Math.max(0, p.health / p.maxHealth)
    const st = Math.max(0, p.stamina / p.maxStamina)
    this.el['health-bar'].style.width = (hp * 100).toFixed(1) + '%'
    this.el['stamina-bar'].style.width = (st * 100).toFixed(1) + '%'
    this.el['health-text'].textContent = Math.ceil(p.health)
    this.el['stamina-text'].textContent = Math.ceil(p.stamina)
    const bleed = p.bleed || 0
    this.el['bleed-stat'].style.display = bleed > 0.02 ? '' : 'none'
    if (bleed > 0.02) {
      this.el['bleed-bar'].style.width = Math.min(100, bleed * 16) + '%'
      this.el['bleed-text'].textContent = bleed.toFixed(1)
    }
    const loc = g.world.getLocation(p.position.x, p.position.z)
    this.el['hud-clock'].textContent = formatTime(g.world.time) + (g.stats.days > 1 ? ' · ' + g.stats.days + '. gün' : '')
    this.el['hud-location'].textContent = loc ? loc.name : 'Kefaret Vadisi'
    this.el['hud-gold'].textContent = formatCoin(g.gold)
    const weight = g.inventoryWeight()
    this.el['hud-weight'].textContent = formatWeight(weight) + ' / ' + g.weightLimit
    this.el['hud-weight'].style.color = weight > g.weightLimit ? '#d99a8c' : ''
    const wanted = g.crime.bounty > 0.5
    this.el['hud-wanted'].classList.toggle('hidden', !wanted)
    if (wanted) this.el['hud-bounty'].textContent = formatCoin(g.crime.bounty)
    const heading = ((-p.yaw * 180) / Math.PI % 360 + 360) % 360
    this.el['compass-inner'].style.transform = 'translateX(' + (-heading * 2) + 'px)'
    const active = g.activeQuestInfo()
    if (active) {
      this.el['quest-tracker'].classList.remove('hidden')
      this.el['q-title'].textContent = active.title
      this.el['q-obj'].textContent = active.obj
      this.el['q-hint'].textContent = active.hint || ''
    } else {
      this.el['quest-tracker'].classList.add('hidden')
    }
    this.el['damage-vignette'].classList.toggle('low', p.health < 32)
    this.el['controls-hint'].style.display = g.settings.hints ? '' : 'none'
  }

  openDialogue(npc, text, options) {
    const g = this.game
    g.dialogueOpen = true
    this.el.dialogue.classList.remove('hidden')
    this.el['dialogue-portrait'].textContent = (npc.name || '?').charAt(0).toUpperCase()
    this.el['dialogue-name'].textContent = npc.name || 'Bilinmeyen'
    this.el['dialogue-title'].textContent = npc.title || ''
    this.el['dialogue-text'].textContent = text
    const box = this.el['dialogue-options']
    box.innerHTML = ''
    const opts = options && options.length ? options : [{ label: 'Hoşça kal.', action: () => g.closeDialogue() }]
    opts.forEach((opt, i) => {
      const b = document.createElement('button')
      b.className = 'dialogue-option' + (opt.disabled ? ' disabled' : '')
      b.innerHTML = '<span class="num">' + (i + 1) + '</span>' + opt.label + (opt.req ? '<span class="req">' + opt.req + '</span>' : '')
      if (!opt.disabled) {
        b.addEventListener('click', () => {
          g.audio?.uiClick()
          opt.action()
        })
      }
      box.appendChild(b)
    })
    this.dialogueOptions = opts
  }

  selectDialogueOption(i) {
    const opt = this.dialogueOptions?.[i]
    if (!opt || opt.disabled) return
    this.game.audio?.uiClick()
    opt.action()
  }

  closeDialogue() {
    this.game.dialogueOpen = false
    this.el.dialogue.classList.add('hidden')
    this.dialogueOptions = null
    this.game.requestLock()
  }

  openPause(tab = 'inventory') {
    const g = this.game
    if (g.dialogueOpen) g.closeDialogue()
    g.isPaused = true
    g.exitLock()
    this.pauseTab = tab
    for (const b of this.el.nav) b.classList.toggle('active', b.dataset.tab === tab)
    this.el.pause.classList.remove('hidden')
    this.refreshPause()
  }

  closePause() {
    this.game.isPaused = false
    this.el.pause.classList.add('hidden')
    this.game.requestLock()
  }

  refreshPause() {
    const g = this.game
    if (!this.el.pause.classList.contains('hidden')) {
      const titles = { inventory: 'Envanter ve Kuşam', map: 'Kefaret Vadisi Haritası', journal: 'Günlük ve Görevler', reputation: 'Ün, İtibar ve Kanun', settings: 'Ayarlar' }
      this.el['panel-title'].textContent = titles[this.pauseTab] || 'Duraklatıldı'
      this.el['panel-sub'].textContent = formatTime(g.world.time) + ' · ' + g.world.getLocation(g.player.position.x, g.player.position.z).name + ' · ' + formatCoin(g.gold) + ' akçe'
    }
    if (this.pauseTab === 'inventory') this.el['pause-content'].innerHTML = this.inventoryHTML()
    else if (this.pauseTab === 'map') this.el['pause-content'].innerHTML = this.mapHTML()
    else if (this.pauseTab === 'journal') this.el['pause-content'].innerHTML = this.journalHTML()
    else if (this.pauseTab === 'reputation') this.el['pause-content'].innerHTML = this.reputationHTML()
    else if (this.pauseTab === 'settings') this.el['pause-content'].innerHTML = this.settingsHTML()
  }

  itemMeta(id) {
    const item = ITEMS[id]
    const inv = this.game.inventory[id]
    return { item, inv }
  }

  inventoryHTML() {
    const g = this.game
    const p = g.player
    const eq = p.equipped
    const slot = (key, label) => {
      const id = eq[key]
      const item = id ? ITEMS[id] : null
      return '<div class="equip-slot"><div class="slot-ico">' + icon(item ? item.icon : 'hand') + '</div>' +
        '<div class="slot-name">' + (item ? item.name : 'Boş') + '</div>' +
        '<div class="slot-stat">' + label + (item ? ' · ' + (item.damage ? 'Hasar ' + item.damage : item.defense ? 'Savunma ' + item.defense : '') : '') + '</div></div>'
    }
    let rows = ''
    const ids = Object.keys(g.inventory).filter((id) => g.inventory[id] && g.inventory[id].qty > 0)
    ids.sort((a, b) => {
      const ta = ITEMS[a]?.type || 'zz'
      const tb = ITEMS[b]?.type || 'zz'
      if (ta !== tb) return ta.localeCompare(tb)
      return (ITEMS[a]?.name || a).localeCompare(ITEMS[b]?.name || b, 'tr')
    })
    for (const id of ids) {
      const item = ITEMS[id]
      const inv = g.inventory[id]
      if (!item) continue
      const selected = this.game.selectedItem === id ? ' selected' : ''
      const stolen = inv.stolen ? '<span class="stolen-tag">Çalıntı</span>' : ''
      rows += '<button class="inv-item' + selected + '" data-action="select" data-id="' + id + '">' +
        '<span class="inv-ico">' + icon(item.icon) + '</span>' +
        '<span class="inv-meta"><span class="inv-name">' + item.name + '</span>' +
        '<span class="inv-sub">' + (TYPE_LABEL[item.type] || 'Eşya') + ' · ' + formatWeight(item.weight * inv.qty) + ' okka ' + stolen + '</span></span>' +
        '<span class="inv-qty">' + (inv.qty > 1 ? '×' + inv.qty : '') + '</span></button>'
    }
    if (!rows) rows = '<div class="settings-note">Çantan boş. Köylülerden, sandıklardan ya da cesetlerden eşya topla.</div>'
    const sel = this.game.selectedItem && ITEMS[this.game.selectedItem] ? this.game.selectedItem : ids[0]
    let detail = ''
    if (sel && ITEMS[sel]) {
      const item = ITEMS[sel]
      const inv = g.inventory[sel]
      const equipped = eq.weapon === sel || eq.armor === sel || eq.bow === sel
      const stats = []
      if (item.damage) stats.push('Hasar ' + item.damage)
      if (item.defense) stats.push('Savunma ' + item.defense)
      if (item.heal) stats.push('İyileşme ' + item.heal)
      if (item.durability) stats.push('Dayanıklılık ' + (inv?.durability ?? item.durability) + '/' + item.durability)
      stats.push('Değer ' + item.value + ' akçe')
      let actions = ''
      if (['weapon', 'armor', 'bow'].includes(item.type)) actions += '<button class="btn" data-action="equip" data-id="' + sel + '">' + (equipped ? 'Kuşanıldı' : 'Kuşan') + '</button>'
      if (['food', 'potion'].includes(item.type)) actions += '<button class="btn primary" data-action="use" data-id="' + sel + '">Kullan</button>'
      actions += '<button class="btn danger" data-action="drop" data-id="' + sel + '">Bırak</button>'
      detail = '<div class="inv-detail"><div class="inv-ico">' + icon(item.icon) + '</div><div class="detail-body">' +
        '<div class="detail-name">' + item.name + ' <span class="inv-qty">×' + (inv?.qty || 0) + '</span></div>' +
        '<div class="detail-desc">' + item.desc + '</div>' +
        '<div class="detail-stats">' + stats.map((s) => '<span>' + s + '</span>').join('') + '</div>' +
        '<div class="inv-actions">' + actions + '</div></div></div>'
    }
    return '<div class="inv-top"><div class="equip-grid">' + slot('weapon', 'Sağ el') + slot('armor', 'Gövde') + slot('bow', 'Sırt') + '</div>' +
      '<div class="inv-summary"><div class="big">' + formatCoin(g.gold) + ' akçe</div><div class="row">' + icon('weight') + ' ' + formatWeight(g.inventoryWeight()) + ' / ' + g.weightLimit + ' okka</div>' +
      '<div class="row">' + icon('quest') + ' ' + g.activeQuestCount() + ' aktif görev</div><div class="row">' + icon('skull') + ' ' + g.stats.kills + ' düşman</div></div></div>' +
      '<div class="section-title">Çanta</div><div class="inv-list">' + rows + '</div>' + detail
  }

  mapHTML() {
    const g = this.game
    const p = g.player
    const px = ((p.position.x + 180) / 350) * 100
    const pz = ((p.position.z + 165) / 320) * 100
    const heading = ((-p.yaw * 180) / Math.PI % 360 + 360) % 360
    let markers = ''
    for (const pt of FAST_TRAVEL_POINTS) {
      const known = g.discovered.has(pt.id)
      const current = Math.hypot(p.position.x - pt.x, p.position.z - pt.z) < 14
      const left = ((pt.x + 180) / 350) * 100
      const top = ((pt.z + 165) / 320) * 100
      markers += '<button class="map-marker ' + (known ? 'discovered' : 'undiscovered') + (current ? ' current' : '') + '" style="left:' + left + '%;top:' + top + '%" data-action="travel" data-id="' + pt.id + '">' +
        '<span class="pin"></span><span class="label">' + (known ? pt.name : 'Bilinmeyen Yer') + '</span></button>'
    }
    const svg = '<svg class="map-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><radialGradient id="mg" cx="45%" cy="42%" r="70%"><stop offset="0" stop-color="#3b3020"/><stop offset="1" stop-color="#1a140e"/></radialGradient>' +
      '<linearGradient id="river" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f5860"/><stop offset="1" stop-color="#273b43"/></linearGradient></defs>' +
      '<rect width="1000" height="700" fill="url(#mg)"/>' +
      '<path d="M120 40 C 170 160, 90 260, 150 370 C 205 470, 130 590, 180 690" stroke="url(#river)" stroke-width="34" fill="none" opacity="0.75"/>' +
      '<path d="M120 40 C 170 160, 90 260, 150 370 C 205 470, 130 590, 180 690" stroke="#6d858a" stroke-width="2" fill="none" opacity="0.35"/>' +
      '<ellipse cx="235" cy="430" rx="70" ry="38" fill="#2c4a4a" opacity="0.7" stroke="#5f7c78" stroke-width="1.5"/>' +
      '<path d="M640 660 C 620 540, 720 500, 760 420 C 800 330, 750 270, 820 180" stroke="#5c4a30" stroke-width="15" fill="none" opacity="0.9"/>' +
      '<path d="M270 390 C 390 320, 500 290, 610 300 C 720 310, 790 260, 830 200" stroke="#6b5638" stroke-width="10" fill="none" opacity="0.85"/>' +
      '<path d="M280 395 C 280 470, 300 540, 330 610" stroke="#5c4a30" stroke-width="7" fill="none" opacity="0.7"/>' +
      '<path d="M280 395 C 230 360, 200 310, 205 265" stroke="#5c4a30" stroke-width="6" fill="none" opacity="0.7"/>' +
      '<g opacity="0.55" fill="#26331f">' +
      '<circle cx="185" cy="150" r="16"/><circle cx="225" cy="180" r="20"/><circle cx="170" cy="210" r="14"/><circle cx="250" cy="140" r="12"/>' +
      '<circle cx="120" cy="300" r="18"/><circle cx="170" cy="330" r="15"/><circle cx="105" cy="360" r="12"/><circle cx="145" cy="265" r="11"/>' +
      '<circle cx="230" cy="540" r="19"/><circle cx="270" cy="570" r="13"/><circle cx="195" cy="600" r="15"/><circle cx="255" cy="620" r="10"/>' +
      '</g>' +
      '<g opacity="0.7" fill="#4a3a26" stroke="#2a2015" stroke-width="1.5">' +
      '<rect x="292" y="345" width="26" height="20"/><rect x="330" y="360" width="30" height="22"/><rect x="300" y="385" width="22" height="18"/>' +
      '<rect x="345" y="330" width="20" height="18"/><rect x="270" y="365" width="18" height="22"/></g>' +
      '<g opacity="0.8" fill="#3f3324" stroke="#241b11" stroke-width="2">' +
      '<rect x="760" y="200" width="95" height="85"/><rect x="775" y="215" width="25" height="22"/><rect x="815" y="220" width="22" height="20"/>' +
      '<rect x="785" y="252" width="20" height="18"/><rect x="825" y="248" width="18" height="24"/></g>' +
      '<path d="M748 190 L 812 150 L 870 190" stroke="#4a3a26" stroke-width="6" fill="none"/>' +
      '<g opacity="0.65" fill="#5b4a2c" stroke="#2d2316" stroke-width="1.5">' +
      '<rect x="292" y="575" width="34" height="24"/><rect x="338" y="590" width="26" height="20"/><rect x="315" y="608" width="30" height="18"/></g>' +
      '<text x="640" y="640" fill="#c9a45c" opacity="0.35" font-family="Georgia" font-size="20" letter-spacing="6">KARAAĞAÇ ORMANI</text>' +
      '<text x="770" y="150" fill="#c9a45c" opacity="0.35" font-family="Georgia" font-size="18" letter-spacing="4">DEMİRHİSAR</text>' +
      '<text x="210" y="680" fill="#c9a45c" opacity="0.3" font-family="Georgia" font-size="16" letter-spacing="4">HAYAT ÇİFTLİĞİ</text>' +
      '<text x="80" y="420" fill="#c9a45c" opacity="0.3" font-family="Georgia" font-size="15" letter-spacing="3">SAZLI GÖL</text>' +
      '</svg>'
    return '<div class="map-wrap">' + svg + markers +
      '<div class="map-player" style="left:' + px + '%;top:' + pz + '%;transform:rotate(' + heading + 'deg)"></div></div>' +
      '<div class="map-legend"><span><i></i> Keşfedilmiş</span><span><i class="red"></i> Bilinmeyen</span><span><i class="green"></i> Buradasın</span></div>' +
      '<div class="map-travel-note">Altın işaretli yerlere tıklayarak hızlı seyahat edebilirsin. Yol, birkaç saatini alır; yaralıyken ve çatışma sırasında seyahat edemezsin.</div>'
  }

  journalHTML() {
    const g = this.game
    let cards = ''
    for (const id of Object.keys(QUESTS)) {
      const q = QUESTS[id]
      const st = g.questState[id]
      if (!st || (!st.active && !st.done)) continue
      const stage = q.stages[Math.min(st.stage, q.stages.length - 1)]
      cards += '<div class="quest-card ' + (st.done ? 'done' : 'active') + '"><div class="qc-title">' + q.title + (st.done ? ' · Tamamlandı' : '') + '</div>' +
        '<div class="qc-giver">' + q.giver + ' · ' + (st.done ? 'Kefaret ödendi' : 'Aşama ' + Math.min(st.stage + 1, q.stages.length) + '/' + q.stages.length) + '</div>' +
        '<div class="qc-obj">' + (st.done ? 'Bu hikâye kapandı.' : stage.obj) + '</div>' +
        '<div class="qc-hint">' + (st.done ? '' : stage.hint) + '</div></div>'
    }
    if (!cards) cards = '<div class="settings-note">Henüz bir görev üstlenmedin. Köylülerle konuş; herkesin bir derdi var.</div>'
    const stats = [
      ['Düşman', g.stats.kills], ['Çalınan eşya', g.stats.stolen], ['Ödenen kefaret', formatCoin(g.stats.fines || 0)],
      ['Yürünen yol', Math.round(g.stats.distance) + ' adım'], ['Geçen gün', g.stats.days], ['Kazanılan akçe', formatCoin(g.stats.earned || 0)]
    ]
    return '<div class="section-title">Görevler</div><div class="journal-list">' + cards + '</div>' +
      '<div class="section-title">Kayıtlar</div>' + stats.map(([k, v]) => '<div class="record-row"><span>' + k + '</span><span>' + v + '</span></div>').join('') +
      '<div class="settings-note" style="margin-top:12px">İpucu: Görevler günlüğünde ilerler. Bir görev sahibiyle konuşmadan önce çevreyi araştır.</div>'
  }

  reputationHTML() {
    const g = this.game
    let cards = ''
    for (const f of FACTIONS) {
      const v = g.reputation[f.id] || 0
      const pct = Math.max(0, Math.min(100, (v + 100) / 2))
      const label = v >= 45 ? 'Saygın' : v >= 12 ? 'Tanınıyor' : v > -12 ? 'Nötr' : v > -45 ? 'Şüpheli' : 'Düşman'
      cards += '<div class="rep-card"><div class="rc-name"><span>' + f.name + '</span><span class="rc-value">' + v + ' · ' + label + '</span></div>' +
        '<div class="rep-bar' + (v < 0 ? ' negative' : '') + '"><i style="width:' + pct + '%"></i></div>' +
        '<div class="rc-desc">' + f.desc + '</div></div>'
    }
    const bounty = g.crime.bounty
    return '<div class="rep-grid">' + cards + '</div>' +
      '<div class="bounty-box"><div class="bb-title">KANUN VE KEFARET</div><div class="bb-amount">' + formatCoin(bounty) + ' akçe</div>' +
      '<div class="bb-desc">' + (bounty > 0.5
        ? 'Muhafızlar seni arıyor. Bir muhafızla konuşup cezanı ödeyebilir ya da şehirden uzak durarak izini kaybettirebilirsin.'
        : 'Üzerinde açık bir suç yok. Yine de karanlıkta yaptığın her şey bir gün ortaya çıkar.') + '</div></div>' +
      '<div class="section-title">Son Olaylar</div>' +
      (g.crime.log.length ? g.crime.log.slice(-6).reverse().map((l) => '<div class="record-row"><span>' + l.text + '</span><span class="sev">' + l.sev + '</span></div>').join('') : '<div class="settings-note">Temiz bir sicil. Şimdilik.</div>')
  }

  settingsHTML() {
    const s = this.game.settings
    const range = (key, label, value, suffix = '') => '<div class="setting-row"><span>' + label + '</span><span style="display:flex;align-items:center;gap:10px"><input type="range" min="0" max="1" step="0.05" value="' + value + '" data-setting="' + key + '" data-suffix="' + suffix + '"><span class="val">' + (suffix === '%' ? Math.round(value * 100) + '%' : value.toFixed(2)) + '</span></span></div>'
    const toggle = (key, label, value) => '<div class="setting-row"><span>' + label + '</span><button class="toggle ' + (value ? 'on' : '') + '" data-action="toggle" data-id="' + key + '"><i></i></button></div>'
    return '<div class="settings-grid">' +
      range('sensitivity', 'Fare hassasiyeti', s.sensitivity) +
      range('music', 'Müzik sesi', s.music, '%') +
      range('sfx', 'Efekt sesi', s.sfx, '%') +
      toggle('invertY', 'Dikey ekseni ters çevir', s.invertY) +
      toggle('hints', 'Kontrol ipuçlarını göster', s.hints) +
      toggle('autoSave', 'Yatakta otomatik kaydet', s.autoSave) +
      toggle('godMode', 'Ölümsüzlük (test)', this.game.godMode) +
      '<div class="setting-row"><span>Grafik kalitesi</span><span style="display:flex;gap:6px">' +
      ['low', 'medium', 'high'].map((q) => '<button class="btn ' + (s.quality === q ? 'primary' : '') + '" data-action="quality" data-id="' + q + '">' + ({ low: 'Düşük', medium: 'Orta', high: 'Yüksek' })[q] + '</button>').join('') +
      '</span></div>' +
      '<div class="settings-actions"><button class="btn primary" data-action="save" data-id="settings">Ayarları Kaydet</button>' +
      '<button class="btn" data-action="resetSettings" data-id="settings">Varsayılana Dön</button></div>' +
      '<div class="settings-note">Ayarlar bu tarayıcıda saklanır. Düşük kalite, zayıf cihazlarda gölgeleri ve çözünürlüğü azaltır.</div></div>'
  }

  showHelp() {
    this.openModal('Yardım ve Kontroller', 'Kefaret Vadisi seni bekliyor', `
      <div class="settings-grid">
        <div class="section-title" style="margin-top:0">Masaüstü</div>
        <div class="record-row"><span>Yürüme</span><span>W A S D</span></div>
        <div class="record-row"><span>Koşma</span><span>Shift</span></div>
        <div class="record-row"><span>Hafif / ağır saldırı</span><span>Sol tık / Sol tık basılı</span></div>
        <div class="record-row"><span>Savunma / savuşturma</span><span>Sağ tık</span></div>
        <div class="record-row"><span>Atılma</span><span>Boşluk</span></div>
        <div class="record-row"><span>Çömelme / gizlilik</span><span>C</span></div>
        <div class="record-row"><span>Etkileşim</span><span>E</span></div>
        <div class="record-row"><span>Yay / meşale</span><span>Q / F</span></div>
        <div class="record-row"><span>Envanter / harita / günlük</span><span>Tab / M / J</span></div>
        <div class="record-row"><span>Duraklat</span><span>Esc</span></div>
        <div class="section-title">Mobil</div>
        <div class="record-row"><span>Yürüme</span><span>Sol joystick</span></div>
        <div class="record-row"><span>Bakma</span><span>Sağ ekranı sürükle</span></div>
        <div class="record-row"><span>Saldırı / savunma</span><span>Sağ alt düğmeler</span></div>
        <div class="section-title">Hayatta Kalma</div>
        <div class="settings-note">Nefesin tükenirse vuramaz ve savunamazsın. Yemek ve ilaç canını yeniler; yatakta uyumak yaralarını sarar ve oyunu kaydeder. Suç işlersen muhafızlar peşine düşer, itibarın düşer. Herkesin bir görevi, her görevin bir bedeli var.</div>
      </div>
      <div class="settings-actions" style="margin-top:14px"><button class="btn primary" data-action="closeModal">Anladım</button></div>`)
  }

  openModal(title, sub, html) {
    this.game.isPaused = true
    this.game.exitLock()
    this.el.modal.style.zIndex = '85'
    this.el.modal.classList.remove('hidden')
    this.el['modal-title'].textContent = title
    this.el['modal-sub'].textContent = sub || ''
    this.el['modal-content'].innerHTML = html
  }

  closeModal() {
    this.el.modal.classList.add('hidden')
    this.game.isPaused = false
    this.game.requestLock()
  }

  showDeath(text) {
    this.game.exitLock()
    this.el['death-text'].textContent = text
    this.el['death-screen'].classList.remove('hidden')
  }

  hideDeath() {
    this.el['death-screen'].classList.add('hidden')
  }

  showEnding(text, stats) {
    this.game.exitLock()
    this.el['ending-text'].textContent = text
    this.el['ending-stats'].innerHTML = stats.map(([k, v]) => '<div><b>' + v + '</b>' + k + '</div>').join('')
    this.el['ending-screen'].classList.remove('hidden')
  }

  hideEnding() {
    this.el['ending-screen'].classList.add('hidden')
    this.game.isPaused = false
    this.game.requestLock()
  }
}
