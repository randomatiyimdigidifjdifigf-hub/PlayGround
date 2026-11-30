import { Game } from './game.js';

function showFatal(message) {
  const text = document.getElementById('loadText');
  if (text) text.textContent = message;
  const screen = document.getElementById('loadingScreen');
  if (screen) screen.classList.remove('hidden');
  const start = document.getElementById('startScreen');
  if (start) start.classList.add('hidden');
}

try {
  const game = new Game();
  window.game = game;
  window.__bilalGame = game;
} catch (err) {
  console.error(err);
  showFatal('Dünya kurulurken bir çatlak oluştu: ' + (err && err.message ? err.message : 'bilinmeyen hata'));
}
