import './style.css'
import { Game } from './game-core.js'
import { worldMixin } from './game-world.js'
import { dialogueMixin } from './game-dialogue.js'

Object.assign(Game.prototype, worldMixin, dialogueMixin)

const game = new Game()
window.__bilal = game

game.boot().catch((err) => {
  console.error('Kefaret Vadisi başlatılamadı:', err)
  const app = document.getElementById('app')
  if (app) {
    app.innerHTML = '<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;background:#0c0a07;color:#d9c6a3;font-family:Georgia,serif;text-align:center;padding:24px">' +
      '<div style="font-size:12px;letter-spacing:.4em;color:#c9a45c">KEFARET VADİSİ</div>' +
      '<div style="font-size:28px">Vadi yüklenemedi</div>' +
      '<div style="font-size:14px;color:#a89472;max-width:560px;line-height:1.5">Tarayıcı WebGL sahnesini oluşturamadı. Sayfayı yenileyip tekrar dene. Hata konsolda görüntülenebilir.</div>' +
      '<button onclick="location.reload()" style="margin-top:8px;padding:10px 22px;background:rgba(201,164,92,.18);border:1px solid #c9a45c;color:#f0dfb4;cursor:pointer">Yeniden Dene</button></div>'
  }
})
