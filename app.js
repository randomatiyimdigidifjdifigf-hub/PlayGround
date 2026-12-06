/* Şah Mat — application layer */
(function () {
  'use strict';

  var E = window.ChessEngine;
  var FILES = 'abcdefgh';
  var PIECE_NAMES = { p: 'piyon', n: 'at', b: 'fil', r: 'kale', q: 'vezir', k: 'şah' };
  var LEVELS = {
    easy: { label: 'Kolay', depth: 2, time: 260 },
    medium: { label: 'Orta', depth: 4, time: 750 },
    hard: { label: 'Zor', depth: 6, time: 1600 },
    master: { label: 'Usta', depth: 8, time: 3200 }
  };
  var INITIAL_COUNT = { p: 8, n: 2, b: 2, r: 2, q: 1 };

  var $ = function (id) { return document.getElementById(id); };
  var boardEl = $('board');
  var promoLayer = $('promoLayer');
  var promoChoices = $('promoChoices');
  var toastEl = $('toast');
  var setupModal = $('setupModal');
  var overModal = $('overModal');

  var settings = loadSettings();

  var G = {
    state: E.parseFen(E.START_FEN),
    mode: settings.mode,
    playerColor: settings.color,
    difficulty: settings.level,
    baseTime: settings.time,
    sound: settings.sound,
    orientation: 'w',
    history: [],
    keys: [],
    clocks: { w: settings.time, b: settings.time },
    clockRunning: false,
    clockLast: 0,
    over: false,
    result: null,
    statusKind: 'ongoing',
    legalMoves: [],
    selected: null,
    legalSelected: [],
    lastMove: null,
    reviewPly: null,
    aiThinking: false,
    hint: null,
    pendingPromo: null,
    reqId: 0,
    overTimer: null
  };

  /* ------------------------------- utilities ------------------------------- */

  function other(c) { return c === 'w' ? 'b' : 'w'; }
  function sideName(c) { return c === 'w' ? 'Beyaz' : 'Siyah'; }
  function colorName(c) { return c === 'w' ? 'beyaz' : 'siyah'; }

  function loadSettings() {
    var def = { mode: 'ai', color: 'w', level: 'medium', time: 600, sound: true };
    try {
      var raw = localStorage.getItem('sahmat-settings-v1');
      if (!raw) return def;
      var s = JSON.parse(raw);
      if (s.mode === 'pvp' || s.mode === 'ai') def.mode = s.mode;
      if (s.color === 'w' || s.color === 'b') def.color = s.color;
      if (LEVELS[s.level]) def.level = s.level;
      if ([0, 180, 300, 600, 900].indexOf(Number(s.time)) >= 0) def.time = Number(s.time);
      if (typeof s.sound === 'boolean') def.sound = s.sound;
    } catch (err) { /* ignore */ }
    return def;
  }

  function saveSettings() {
    try {
      localStorage.setItem('sahmat-settings-v1', JSON.stringify({
        mode: G.mode, color: G.playerColor, level: G.difficulty, time: G.baseTime, sound: G.sound
      }));
    } catch (err) { /* ignore */ }
  }

  function pieceSvg(piece, extraClass) {
    if (!piece) return '';
    var t = E.typeOf(piece), c = E.colorOf(piece);
    return '<svg class="piece ' + c + ' ' + (extraClass || '') + '" viewBox="0 0 100 100" aria-hidden="true"><use href="#pc-' + t + '"></use></svg>';
  }

  function pieceSvgType(color, type) {
    return '<svg class="piece ' + color + '" viewBox="0 0 100 100" aria-hidden="true"><use href="#pc-' + type + '"></use></svg>';
  }

  function currentView() {
    if (G.reviewPly != null && G.history[G.reviewPly]) return E.parseFen(G.history[G.reviewPly].fen);
    return G.state;
  }

  function isHumanTurn() {
    return G.mode === 'pvp' || G.state.turn === G.playerColor;
  }

  function canInteract() {
    return !G.over && !G.aiThinking && G.reviewPly == null && isHumanTurn();
  }

  function repetitionCount() {
    var key = E.positionKey(G.state);
    var n = 0;
    for (var i = 0; i < G.keys.length; i++) if (G.keys[i] === key) n++;
    return n;
  }

  function formatClock(sec) {
    if (!isFinite(sec)) sec = 0;
    sec = Math.max(0, sec);
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function formatEval(cp) {
    if (Math.abs(cp) > E.MATE - 1000) return cp > 0 ? '+Mat' : '-Mat';
    var v = cp / 100;
    var txt = Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1);
    return (v > 0 ? '+' : v < 0 ? '−' : '') + txt.replace('.', ',');
  }

  function formatMaterial(cp) {
    var v = Math.abs(cp) / 100;
    return (cp > 0 ? '+' : '−') + (Number.isInteger(v) ? v : v.toFixed(1).replace('.', ','));
  }

  /* --------------------------------- render -------------------------------- */

  function renderBoard() {
    var view = currentView();
    var orientation = G.orientation;
    var last = null;
    if (G.reviewPly != null) {
      var h = G.history[G.reviewPly];
      if (h) last = { from: h.from, to: h.to };
    } else {
      last = G.lastMove;
    }
    var selected = G.reviewPly == null ? G.selected : null;
    var targets = Object.create(null);
    if (selected != null) {
      for (var k = 0; k < G.legalSelected.length; k++) targets[G.legalSelected[k].to] = true;
    }
    var checkSq = E.inCheck(view, view.turn) ? E.findKing(view.board, view.turn) : -1;
    var hint = G.reviewPly == null ? G.hint : null;
    var html = '';

    for (var row = 0; row < 8; row++) {
      for (var col = 0; col < 8; col++) {
        var rank = orientation === 'w' ? 8 - row : row + 1;
        var file = orientation === 'w' ? col : 7 - col;
        var idx = (8 - rank) * 8 + file;
        var piece = view.board[idx];
        var light = (rank + file) % 2 === 0;
        var cls = 'square ' + (light ? 'light' : 'dark');
        if (last && (idx === last.from || idx === last.to)) cls += ' last';
        if (selected === idx) cls += ' selected';
        if (targets[idx]) cls += ' legal' + (piece || (G.legalSelected.some(function (m) { return m.to === idx && (m.cap || m.isEp); })) ? ' capture' : '');
        if (idx === checkSq) cls += ' check';
        if (hint && idx === hint.from) cls += ' hint-from';
        if (hint && idx === hint.to) cls += ' hint-to';
        var label = E.sqName(idx) + (piece ? ' ' + PIECE_NAMES[E.typeOf(piece)] : '');
        html += '<button type="button" class="' + cls + '" data-idx="' + idx + '" role="gridcell" aria-label="' + label + '">';
        if (piece) html += pieceSvg(piece);
        if (row === 7) html += '<span class="coord file">' + FILES[file] + '</span>';
        if (col === 0) html += '<span class="coord rank">' + rank + '</span>';
        html += '</button>';
      }
    }
    boardEl.innerHTML = html;
    boardEl.classList.toggle('playable', canInteract());
    boardEl.classList.toggle('reviewing', G.reviewPly != null);
  }

  function capturedFor(capturer, upto) {
    var list = [];
    var max = upto == null ? G.history.length : upto + 1;
    for (var i = 0; i < max && i < G.history.length; i++) {
      var h = G.history[i];
      if (h.color === capturer && h.cap) list.push(h.cap);
    }
    list.sort(function (a, b) { return ['q', 'r', 'b', 'n', 'p'].indexOf(E.typeOf(a)) - ['q', 'r', 'b', 'n', 'p'].indexOf(E.typeOf(b)); });
    return list;
  }

  function renderPlayers() {
    var view = currentView();
    var bottomColor = G.orientation;
    var topColor = other(bottomColor);
    var mat = E.material(view);
    var upto = G.reviewPly;
    var thinkingColor = G.aiThinking ? (G.mode === 'pvp' ? null : other(G.playerColor)) : null;

    fillPlayer('top', topColor, mat, upto, thinkingColor);
    fillPlayer('bottom', bottomColor, mat, upto, thinkingColor);
  }

  function fillPlayer(pos, color, mat, upto, thinkingColor) {
    var isAI = G.mode === 'ai' && color !== G.playerColor;
    var name, badge;
    if (G.mode === 'pvp') {
      name = sideName(color);
      badge = color === 'w' ? 'Oyuncu 1' : 'Oyuncu 2';
    } else {
      name = isAI ? 'Bilgisayar' : 'Sen';
      badge = isAI ? LEVELS[G.difficulty].label : sideName(color);
    }
    $((pos === 'top' ? 'top' : 'bottom') + 'Name').textContent = name;
    $((pos === 'top' ? 'top' : 'bottom') + 'Badge').textContent = badge;

    var avatar = $((pos === 'top' ? 'top' : 'bottom') + 'Avatar');
    avatar.className = 'avatar' + (color === 'b' ? ' black' : '');

    var captured = capturedFor(color, upto);
    var capHtml = '';
    var shown = 0;
    for (var i = 0; i < captured.length && shown < 10; i++) {
      capHtml += pieceSvg(captured[i], 'small');
      shown++;
    }
    $((pos === 'top' ? 'top' : 'bottom') + 'Captured').innerHTML = capHtml;

    var diff = mat.diff;
    var adv = color === 'w' ? diff : -diff;
    $((pos === 'top' ? 'top' : 'bottom') + 'Material').textContent = adv > 0 ? formatMaterial(adv) : '';

    var clockEl = $((pos === 'top' ? 'top' : 'bottom') + 'Clock');
    if (!G.baseTime) {
      clockEl.textContent = '—';
      clockEl.className = 'clock off';
    } else {
      clockEl.textContent = formatClock(G.clocks[color]);
      clockEl.className = 'clock' +
        (G.state.turn === color && !G.over && G.reviewPly == null ? ' active' : '') +
        (G.clocks[color] < 30 ? ' low' : '');
    }

    var thinking = $('topThinking');
    if (thinking) {
      thinking.hidden = !(thinkingColor === color && pos === 'top');
    }
  }

  function renderStatus() {
    var title = $('statusTitle');
    var sub = $('statusSub');
    var dot = $('turnDot');
    var live = $('liveBtn');
    var view = currentView();
    var side = view.turn;
    dot.className = 'turn-dot';
    title.classList.remove('danger');
    live.hidden = G.reviewPly == null;

    if (G.reviewPly != null) {
      var moveNo = Math.floor(G.reviewPly / 2) + 1;
      var sideMoved = G.history[G.reviewPly] && G.history[G.reviewPly].color === 'w' ? 'Beyaz' : 'Siyah';
      title.textContent = 'İnceleme';
      sub.textContent = moveNo + '. hamle · ' + sideMoved + ' oynadı';
      dot.classList.add(side === 'b' ? 'black' : 'white');
      return;
    }

    if (G.over && G.result) {
      dot.classList.add('over');
      if (G.result.kind === 'checkmate' && G.result.winner !== G.playerColor && G.mode === 'ai') {
        title.classList.add('danger');
      }
      var res = resultCopy(G.result);
      title.textContent = res.title;
      sub.textContent = res.sub;
      return;
    }

    if (G.aiThinking) {
      dot.classList.add('thinking');
      title.textContent = 'Bilgisayar düşünüyor';
      sub.textContent = 'En iyi hamle hesaplanıyor…';
      return;
    }

    if (G.statusKind === 'check') {
      title.textContent = 'Şah!';
      title.classList.add('danger');
      sub.textContent = sideName(side) + ' şahta — savunma bul';
      dot.classList.add(side === 'b' ? 'black' : 'white');
      return;
    }

    dot.classList.add(side === 'b' ? 'black' : 'white');
    if (G.mode === 'pvp') {
      title.textContent = 'Sıra ' + (side === 'w' ? 'Beyaz' : 'Siyah') + '\'da';
      sub.textContent = 'İki oyuncu modu';
    } else if (side === G.playerColor) {
      title.textContent = 'Sıra sende';
      sub.textContent = sideName(side) + ' hamlesi';
    } else {
      title.textContent = 'Sıra bilgisayarda';
      sub.textContent = sideName(side) + ' oynayacak';
    }
  }

  function resultCopy(result) {
    var w = result.winner;
    var who = w ? sideName(w) : null;
    switch (result.kind) {
      case 'checkmate':
        return { title: 'Şah Mat', sub: who + ' kazandı' };
      case 'stalemate':
        return { title: 'Pat', sub: 'Hamle yok — berabere' };
      case 'fifty':
        return { title: 'Berabere', sub: '50 hamle kuralı' };
      case 'threefold':
        return { title: 'Berabere', sub: 'Üç kez tekrar' };
      case 'material':
        return { title: 'Berabere', sub: 'Yetersiz materyal' };
      case 'timeout':
        return { title: 'Süre Bitti', sub: (w ? sideName(w) : '') + ' kazandı' };
      case 'resign':
        return { title: 'Terk', sub: (w ? sideName(w) : '') + ' kazandı' };
      default:
        return { title: 'Oyun Bitti', sub: who ? who + ' kazandı' : 'Berabere' };
    }
  }

  function renderMoves() {
    var list = $('moveList');
    var empty = $('movesEmpty');
    empty.hidden = G.history.length > 0;
    var html = '';
    for (var i = 0; i < G.history.length; i += 2) {
      var n = i / 2 + 1;
      var w = G.history[i];
      var b = G.history[i + 1];
      html += '<div class="move-row"><span class="move-num">' + n + '.</span>';
      html += sanButton(w, i);
      html += b ? sanButton(b, i + 1) : '<span class="san"></span>';
      html += '</div>';
    }
    list.innerHTML = html;

    var active = G.reviewPly != null ? G.reviewPly : G.history.length - 1;
    var el = list.querySelector('[data-ply="' + active + '"]');
    if (el && G.reviewPly == null) el.classList.add('current');
    if (el && G.reviewPly != null) el.classList.add('reviewing');

    if (G.reviewPly == null) {
      var scroller = $('movesScroll');
      scroller.scrollTop = scroller.scrollHeight;
    }
  }

  function sanButton(h, idx) {
    return '<button type="button" class="san" data-ply="' + idx + '">' + h.san + '</button>';
  }

  function renderEval() {
    var view = currentView();
    var score = E.evaluate(view);
    if (view.turn === 'b') score = -score;
    var pct = 100 / (1 + Math.exp(-score / 350));
    pct = Math.max(5, Math.min(95, pct));
    $('evalFill').style.width = pct.toFixed(1) + '%';
    $('evalNum').textContent = formatEval(score);
  }

  function renderControls() {
    var human = isHumanTurn();
    $('undoBtn').disabled = G.history.length === 0 && !G.over;
    $('hintBtn').disabled = G.over || G.aiThinking || G.reviewPly != null || !human;
    $('pgnBtn').disabled = G.history.length === 0;
    $('resignBtn').disabled = G.over;
  }

  function updateAll() {
    renderBoard();
    renderPlayers();
    renderStatus();
    renderMoves();
    renderEval();
    renderControls();
  }

  /* ---------------------------------- sound -------------------------------- */

  var audioCtx = null;
  function ensureAudio() {
    if (!G.sound) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (err) { return null; }
  }

  function tone(ctx, freq, dur, type, vol, delay, endFreq) {
    var t0 = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playSound(kind) {
    if (!G.sound) return;
    var ctx = ensureAudio();
    if (!ctx) return;
    switch (kind) {
      case 'move':
        tone(ctx, 330, 0.055, 'triangle', 0.045, 0, 240);
        tone(ctx, 170, 0.07, 'sine', 0.035, 0.01);
        break;
      case 'capture':
        tone(ctx, 190, 0.09, 'square', 0.035, 0, 110);
        tone(ctx, 95, 0.12, 'sine', 0.06, 0.01);
        break;
      case 'castle':
        tone(ctx, 300, 0.06, 'triangle', 0.04);
        tone(ctx, 260, 0.07, 'triangle', 0.04, 0.08);
        break;
      case 'promote':
        tone(ctx, 523, 0.12, 'sine', 0.04);
        tone(ctx, 659, 0.12, 'sine', 0.04, 0.08);
        tone(ctx, 784, 0.2, 'sine', 0.045, 0.16);
        break;
      case 'check':
        tone(ctx, 660, 0.12, 'sine', 0.045);
        tone(ctx, 880, 0.18, 'sine', 0.04, 0.1);
        break;
      case 'end':
        tone(ctx, 392, 0.35, 'sine', 0.04);
        tone(ctx, 494, 0.35, 'sine', 0.035, 0.02);
        tone(ctx, 587, 0.5, 'sine', 0.035, 0.04);
        break;
      case 'hint':
        tone(ctx, 740, 0.08, 'sine', 0.035);
        break;
      default:
        break;
    }
  }

  /* -------------------------------- AI worker ------------------------------ */

  var worker = null;
  var workerReady = false;
  var workerReq = 0;
  var pending = new Map();

  function ensureWorker() {
    if (workerReady) return true;
    if (worker) return false;
    try {
      worker = new Worker('chess-worker.js');
      worker.onmessage = function (event) {
        var data = event.data || {};
        var job = pending.get(data.id);
        if (!job) return;
        pending.delete(data.id);
        clearTimeout(job.timer);
        job.resolve(data.ok ? data : null);
      };
      worker.onerror = function () {
        workerReady = false;
        pending.forEach(function (job) {
          clearTimeout(job.timer);
          job.resolve(null);
        });
        pending.clear();
        try { worker.terminate(); } catch (err) { /* ignore */ }
        worker = null;
      };
      workerReady = true;
      return true;
    } catch (err) {
      worker = null;
      workerReady = false;
      return false;
    }
  }

  function askEngine(opts) {
    return new Promise(function (resolve) {
      if (!ensureWorker()) {
        setTimeout(function () {
          try {
            var st = E.parseFen(opts.fen);
            var res = E.findBestMove(st, {
              maxDepth: opts.maxDepth || 4,
              timeMs: opts.timeMs || 700,
              difficulty: opts.difficulty || 'medium'
            });
            resolve(res ? { ok: true, move: res.move ? { from: res.move.from, to: res.move.to, promo: res.move.promo || null } : null } : null);
          } catch (err) { resolve(null); }
        }, 30);
        return;
      }
      var id = ++workerReq;
      var timer = setTimeout(function () {
        pending.delete(id);
        resolve(null);
      }, 15000);
      pending.set(id, { resolve: resolve, timer: timer });
      worker.postMessage({
        id: id,
        fen: opts.fen,
        difficulty: opts.difficulty,
        maxDepth: opts.maxDepth,
        timeMs: opts.timeMs
      });
    });
  }

  /* -------------------------------- game flow ------------------------------- */

  function computeStatus() {
    var legal = E.generateMoves(G.state);
    var check = E.inCheck(G.state, G.state.turn);
    G.legalMoves = legal;
    var kind;
    if (!legal.length) kind = check ? 'checkmate' : 'stalemate';
    else if (G.state.halfmove >= 100) kind = 'fifty';
    else if (repetitionCount() >= 3) kind = 'threefold';
    else if (E.insufficientMaterial(G.state)) kind = 'material';
    else kind = check ? 'check' : 'ongoing';
    G.statusKind = kind;
    return { kind: kind, check: check, legal: legal };
  }

  function doMove(move, options) {
    options = options || {};
    if (G.over) return;
    if (G.reviewPly != null) setReview(null);
    var before = G.state;
    var san = E.toSAN(before, move);
    var captureSq = move.isEp ? move.capSq : (move.cap ? move.to : null);
    var ghost = null;

    if (captureSq != null) {
      var capEl = boardEl.querySelector('.square[data-idx="' + captureSq + '"] .piece');
      if (capEl) {
        var r = capEl.getBoundingClientRect();
        ghost = capEl.cloneNode(true);
        ghost.classList.add('capture-ghost');
        ghost.style.left = r.left + 'px';
        ghost.style.top = r.top + 'px';
        ghost.style.width = r.width + 'px';
        ghost.style.height = r.height + 'px';
        document.body.appendChild(ghost);
      }
    }

    var next = E.cloneState(before);
    E.makeMove(next, move);
    G.state = next;
    G.keys.push(E.positionKey(next));
    G.lastMove = { from: move.from, to: move.to };
    G.selected = null;
    G.legalSelected = [];
    G.hint = null;
    G.pendingPromo = null;
    promoLayer.hidden = true;

    if (!G.clockRunning && G.baseTime > 0) {
      G.clockRunning = true;
      G.clockLast = Date.now();
    }

    G.history.push({
      san: san,
      from: move.from,
      to: move.to,
      piece: move.piece,
      cap: move.cap || null,
      promo: move.promo || null,
      color: E.colorOf(move.piece),
      fen: E.toFen(next),
      clocks: { w: G.clocks.w, b: G.clocks.b }
    });

    var status = computeStatus();
    updateAll();
    animateMove(move.from, move.to, move.castle, E.colorOf(move.piece));
    if (ghost) {
      requestAnimationFrame(function () { ghost.classList.add('gone'); });
      setTimeout(function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 340);
    }

    if (status.kind === 'checkmate') {
      playSound('end');
      finish('checkmate', other(G.state.turn));
      return;
    }
    if (status.kind === 'stalemate' || status.kind === 'fifty' || status.kind === 'threefold' || status.kind === 'material') {
      playSound('end');
      finish(status.kind, null);
      return;
    }
    if (move.promo) playSound('promote');
    else if (move.castle) playSound('castle');
    else if (move.cap) playSound('capture');
    else playSound('move');
    if (status.kind === 'check') playSound('check');

    if (G.mode === 'ai' && G.state.turn !== G.playerColor) {
      scheduleAI();
    }
  }

  function animateMove(from, to, castle, color) {
    var fromEl = boardEl.querySelector('.square[data-idx="' + from + '"]');
    var toEl = boardEl.querySelector('.square[data-idx="' + to + '"]');
    if (!fromEl || !toEl) return;
    var a = fromEl.getBoundingClientRect();
    var b = toEl.getBoundingClientRect();
    var pieceEl = toEl.querySelector('.piece');
    if (pieceEl) {
      var dx = a.left - b.left, dy = a.top - b.top;
      pieceEl.style.transition = 'none';
      pieceEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      void pieceEl.getBoundingClientRect();
      requestAnimationFrame(function () {
        pieceEl.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1)';
        pieceEl.style.transform = 'translate(0,0)';
        setTimeout(function () {
          pieceEl.style.transition = '';
          pieceEl.style.transform = '';
        }, 300);
      });
    }
    if (castle) {
      var rf = color === 'w' ? (castle === 'K' ? 63 : 56) : (castle === 'K' ? 7 : 0);
      var rt = color === 'w' ? (castle === 'K' ? 61 : 59) : (castle === 'K' ? 5 : 3);
      animateRook(rf, rt);
    }
  }

  function animateRook(from, to) {
    var fromEl = boardEl.querySelector('.square[data-idx="' + from + '"]');
    var toEl = boardEl.querySelector('.square[data-idx="' + to + '"]');
    if (!fromEl || !toEl) return;
    var a = fromEl.getBoundingClientRect();
    var b = toEl.getBoundingClientRect();
    var el = toEl.querySelector('.piece');
    if (!el) return;
    el.style.transition = 'none';
    el.style.transform = 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)';
    void el.getBoundingClientRect();
    requestAnimationFrame(function () {
      el.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1)';
      el.style.transform = 'translate(0,0)';
      setTimeout(function () { el.style.transition = ''; el.style.transform = ''; }, 300);
    });
  }

  function finish(kind, winner) {
    if (G.over) return;
    G.over = true;
    G.result = { kind: kind, winner: winner };
    G.clockRunning = false;
    G.aiThinking = false;
    G.selected = null;
    G.legalSelected = [];
    G.pendingPromo = null;
    G.reqId++;
    G.hint = null;
    promoLayer.hidden = true;
    updateAll();
    if (G.overTimer) clearTimeout(G.overTimer);
    G.overTimer = setTimeout(showOverModal, 620);
  }

  function scheduleAI() {
    if (G.mode !== 'ai' || G.over || G.reviewPly != null) return;
    if (G.state.turn === G.playerColor) return;
    if (G.aiThinking) return;
    G.aiThinking = true;
    var myReq = ++G.reqId;
    var started = performance.now();
    var cfg = LEVELS[G.difficulty] || LEVELS.medium;
    renderPlayers();
    renderStatus();
    renderControls();

    askEngine({
      fen: E.toFen(G.state),
      difficulty: G.difficulty,
      maxDepth: cfg.depth,
      timeMs: cfg.time
    }).then(function (res) {
      if (myReq !== G.reqId || G.over) return;
      var wait = Math.max(0, 380 - (performance.now() - started));
      setTimeout(function () {
        if (myReq !== G.reqId || G.over) return;
        G.aiThinking = false;
        var move = null;
        if (res && res.move) move = E.findMove(G.state, res.move.from, res.move.to, res.move.promo);
        if (!move) {
          var legal = E.generateMoves(G.state);
          if (legal.length) move = legal[Math.floor(Math.random() * legal.length)];
        }
        if (move) doMove(move, { ai: true });
        else updateAll();
      }, wait);
    });
  }

  /* --------------------------------- clocks -------------------------------- */

  function tickClock() {
    if (!G.clockRunning || !G.baseTime || G.over || G.reviewPly != null || document.hidden) {
      G.clockLast = Date.now();
      return;
    }
    var now = Date.now();
    var dt = (now - G.clockLast) / 1000;
    if (dt <= 0) return;
    G.clockLast = now;
    var side = G.state.turn;
    G.clocks[side] = Math.max(0, G.clocks[side] - dt);
    updateClockEls();
    if (G.clocks[side] <= 0) {
      G.clocks[side] = 0;
      updateClockEls();
      finish('timeout', other(side));
      playSound('end');
    }
  }

  function updateClockEls() {
    ['top', 'bottom'].forEach(function (pos) {
      var color = pos === 'top' ? other(G.orientation) : G.orientation;
      var el = $(pos + 'Clock');
      if (!G.baseTime) {
        el.textContent = '—';
        el.className = 'clock off';
        return;
      }
      el.textContent = formatClock(G.clocks[color]);
      el.className = 'clock' +
        (G.state.turn === color && !G.over && G.reviewPly == null ? ' active' : '') +
        (G.clocks[color] < 30 ? ' low' : '');
    });
  }

  /* -------------------------------- game over ------------------------------ */

  function showOverModal() {
    if (!G.over || !G.result) return;
    var res = resultCopy(G.result);
    $('overTitle').textContent = res.title;
    $('overText').textContent = res.sub + (G.result.kind === 'checkmate' ? '.' : ' · Yeni bir oyun?');
    $('overEyebrow').textContent = G.result.kind === 'checkmate' ? 'OYUN BİTTİ · ŞAH MAT' : 'OYUN BİTTİ';
    var emblem = $('overEmblem');
    var lost = G.mode === 'ai' && G.result.winner && G.result.winner !== G.playerColor;
    emblem.className = 'over-emblem' + (lost ? ' lose' : '');
    var code = G.result.winner === 'w' ? '1 – 0' : G.result.winner === 'b' ? '0 – 1' : '½ – ½';
    $('overStats').innerHTML =
      '<div class="over-stat"><b>' + Math.ceil(G.history.length / 2) + '</b><span>Hamle</span></div>' +
      '<div class="over-stat"><b>' + code + '</b><span>Sonuç</span></div>' +
      '<div class="over-stat"><b>' + (G.mode === 'ai' ? LEVELS[G.difficulty].label : '2 Kişi') + '</b><span>Mod</span></div>';
    overModal.hidden = false;
  }

  function hideOverModal() {
    overModal.hidden = true;
    if (G.overTimer) { clearTimeout(G.overTimer); G.overTimer = null; }
  }

  /* ------------------------------- new game -------------------------------- */

  function startNewGame(options) {
    options = options || {};
    if (options.mode) G.mode = options.mode;
    if (options.color) G.playerColor = options.color;
    if (options.level) G.difficulty = options.level;
    if (options.time != null) G.baseTime = Number(options.time);

    G.reqId++;
    G.aiThinking = false;
    G.state = E.parseFen(E.START_FEN);
    G.history = [];
    G.keys = [E.positionKey(G.state)];
    G.clocks = { w: G.baseTime, b: G.baseTime };
    G.clockRunning = false;
    G.clockLast = Date.now();
    G.over = false;
    G.result = null;
    G.selected = null;
    G.legalSelected = [];
    G.lastMove = null;
    G.reviewPly = null;
    G.aiThinking = false;
    G.hint = null;
    G.pendingPromo = null;
    G.orientation = G.mode === 'pvp' ? 'w' : G.playerColor;
    promoLayer.hidden = true;
    hideOverModal();
    closeSetup();
    computeStatus();
    updateAll();
    saveSettings();
    if (G.mode === 'ai' && G.state.turn !== G.playerColor) {
      setTimeout(function () {
        if (!G.over && G.reviewPly == null) scheduleAI();
      }, 480);
    }
  }

  function openSetup() {
    setSeg('modeSeg', G.mode);
    setSeg('sideSeg', G.playerColor);
    setSeg('levelSeg', G.difficulty);
    setSeg('timeSeg', String(G.baseTime));
    $('sideGroup').hidden = G.mode === 'pvp';
    $('levelGroup').hidden = G.mode === 'pvp';
    hideOverModal();
    setupModal.hidden = false;
  }

  function closeSetup() { setupModal.hidden = true; }

  function setSeg(id, value) {
    var seg = $(id);
    for (var i = 0; i < seg.children.length; i++) {
      var b = seg.children[i];
      if (!b.dataset || !b.dataset.value) continue;
      b.classList.toggle('active', b.dataset.value === String(value));
    }
  }

  function segValue(id) {
    var b = $(id).querySelector('button.active');
    return b ? b.dataset.value : null;
  }

  function applySetup() {
    var mode = segValue('modeSeg') || 'ai';
    var color = segValue('sideSeg') || 'w';
    var level = segValue('levelSeg') || 'medium';
    var time = Number(segValue('timeSeg'));
    if (!isFinite(time)) time = 600;
    startNewGame({ mode: mode, color: color, level: level, time: time });
  }

  /* ---------------------------------- undo --------------------------------- */

  function popOne() {
    if (!G.history.length) return false;
    G.history.pop();
    G.keys.pop();
    var last = G.history[G.history.length - 1];
    G.state = last ? E.parseFen(last.fen) : E.parseFen(E.START_FEN);
    G.clocks = last && last.clocks ? { w: last.clocks.w, b: last.clocks.b } : { w: G.baseTime, b: G.baseTime };
    G.lastMove = last ? { from: last.from, to: last.to } : null;
    G.clockRunning = G.history.length > 0 && G.baseTime > 0;
    G.clockLast = Date.now();
    return true;
  }

  function undo() {
    if (!G.history.length && !G.over) { toast('Geri alınacak hamle yok'); return; }
    G.reqId++;
    G.aiThinking = false;
    G.reviewPly = null;
    G.selected = null;
    G.legalSelected = [];
    G.hint = null;
    if (G.over) {
      G.over = false;
      G.result = null;
      hideOverModal();
    }
    var guard = 0;
    popOne();
    while (G.mode === 'ai' && G.history.length && G.state.turn !== G.playerColor && guard++ < 8) {
      popOne();
    }
    computeStatus();
    updateAll();
    playSound('move');
    if (G.mode === 'ai' && G.state.turn !== G.playerColor) {
      scheduleAI();
    }
  }

  /* ---------------------------------- hint --------------------------------- */

  var hintSeq = 0;
  var hintTimer = null;

  function requestHint() {
    if (G.over || G.aiThinking || G.reviewPly != null || !isHumanTurn()) return;
    if (!G.legalMoves.length) return;
    var seq = ++hintSeq;
    var fen = E.toFen(G.state);
    toast('En iyi hamle aranıyor…');
    askEngine({ fen: fen, difficulty: 'hard', maxDepth: 5, timeMs: 800 }).then(function (res) {
      if (seq !== hintSeq || G.over || G.reviewPly != null || E.toFen(G.state) !== fen) return;
      var move = null;
      if (res && res.move) move = E.findMove(G.state, res.move.from, res.move.to, res.move.promo);
      if (!move) {
        var best = E.findBestMove(E.cloneState(G.state), { maxDepth: 3, timeMs: 500, difficulty: 'medium' });
        move = best && best.move;
      }
      if (!move) { toast('İpucu bulunamadı'); return; }
      G.hint = { from: move.from, to: move.to };
      G.selected = null;
      G.legalSelected = [];
      renderBoard();
      playSound('hint');
      toast('İpucu: ' + E.sqName(move.from) + ' → ' + E.sqName(move.to));
      if (hintTimer) clearTimeout(hintTimer);
      hintTimer = setTimeout(function () {
        if (G.hint && G.hint.from === move.from && G.hint.to === move.to) {
          G.hint = null;
          renderBoard();
        }
      }, 3200);
    });
  }

  /* --------------------------------- review -------------------------------- */

  function setReview(ply) {
    if (ply != null && (!G.history[ply] || ply < 0)) return;
    if (ply != null) {
      G.reqId++;
      G.aiThinking = false;
      G.selected = null;
      G.legalSelected = [];
      G.hint = null;
      G.reviewPly = ply;
    } else {
      G.reviewPly = null;
    }
    updateAll();
    if (G.reviewPly == null && !G.over && G.mode === 'ai' && G.state.turn !== G.playerColor) {
      scheduleAI();
    }
  }

  /* ---------------------------------- PGN ---------------------------------- */

  function pgnText() {
    var d = new Date();
    var date = d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2);
    var white, black;
    if (G.mode === 'pvp') { white = 'Beyaz'; black = 'Siyah'; }
    else {
      white = G.playerColor === 'w' ? 'Oyuncu' : 'Bilgisayar (' + LEVELS[G.difficulty].label + ')';
      black = G.playerColor === 'b' ? 'Oyuncu' : 'Bilgisayar (' + LEVELS[G.difficulty].label + ')';
    }
    var result = '*';
    if (G.result) result = G.result.winner === 'w' ? '1-0' : G.result.winner === 'b' ? '0-1' : '1/2-1/2';
    var out = '[Event "Şah Mat"]\n[Site "Tarayıcı"]\n[Date "' + date + '"]\n[Round "-"]\n' +
      '[White "' + white + '"]\n[Black "' + black + '"]\n[Result "' + result + '"]\n\n';
    var body = [];
    for (var i = 0; i < G.history.length; i += 2) {
      body.push((i / 2 + 1) + '. ' + G.history[i].san + (G.history[i + 1] ? ' ' + G.history[i + 1].san : ''));
    }
    out += body.join(' ') + (body.length ? ' ' : '') + result;
    return out;
  }

  function copyPGN() {
    var text = pgnText();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('PGN panoya kopyalandı'); }
      catch (err) { toast('PGN kopyalanamadı'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('PGN panoya kopyalandı'); }, fallback);
    } else fallback();
  }

  /* ------------------------------- promotion ------------------------------- */

  function openPromotion(from, to, piece) {
    G.pendingPromo = { from: from, to: to };
    var color = E.colorOf(piece);
    var html = '';
    ['q', 'r', 'b', 'n'].forEach(function (t) {
      html += '<button type="button" class="' + (color === 'b' ? 'black' : '') + '" data-promo="' + t + '" title="' +
        (t === 'q' ? 'Vezir' : t === 'r' ? 'Kale' : t === 'b' ? 'Fil' : 'At') + '">' + pieceSvgType(color, t) + '</button>';
    });
    promoChoices.innerHTML = html;
    promoLayer.hidden = false;
  }

  function choosePromotion(type) {
    if (!G.pendingPromo) return;
    var p = G.pendingPromo;
    var move = null;
    for (var i = 0; i < G.legalMoves.length; i++) {
      var m = G.legalMoves[i];
      if (m.from === p.from && m.to === p.to && m.promo === type) { move = m; break; }
    }
    promoLayer.hidden = true;
    G.pendingPromo = null;
    if (move) doMove(move);
  }

  /* ------------------------------- selection ------------------------------- */

  function selectSquare(idx) {
    G.selected = idx;
    G.legalSelected = [];
    for (var i = 0; i < G.legalMoves.length; i++) {
      if (G.legalMoves[i].from === idx) G.legalSelected.push(G.legalMoves[i]);
    }
    G.hint = null;
    renderBoard();
  }

  function clearSelection() {
    G.selected = null;
    G.legalSelected = [];
    renderBoard();
  }

  function onSquareClick(idx) {
    if (suppressClick) return;
    ensureAudio();
    if (G.reviewPly != null) {
      toast('İnceleme modu — canlıya dönmek için üstteki düğmeyi kullan');
      return;
    }
    if (G.over) { toast('Oyun bitti — yeni oyun başlatabilirsin'); return; }
    if (G.aiThinking || !isHumanTurn()) return;
    var piece = G.state.board[idx];

    if (G.selected != null) {
      if (idx === G.selected) { clearSelection(); return; }
      var matches = [];
      for (var i = 0; i < G.legalMoves.length; i++) {
        var m = G.legalMoves[i];
        if (m.from === G.selected && m.to === idx) matches.push(m);
      }
      if (matches.length) {
        if (matches[0].promo) openPromotion(G.selected, idx, matches[0].piece);
        else doMove(matches[0]);
        return;
      }
    }

    if (piece && E.colorOf(piece) === G.state.turn) {
      selectSquare(idx);
    } else if (G.selected != null) {
      clearSelection();
    }
  }

  /* ------------------------------- drag & drop ------------------------------ */

  var drag = null;
  var suppressClick = false;
  var resignArmed = false;
  var resignTimer = null;

  function squareFromPoint(x, y) {
    var el = document.elementFromPoint(x, y);
    return el ? el.closest('.square') : null;
  }

  function onPointerDown(event) {
    if (event.button != null && event.button !== 0) return;
    ensureAudio();
    if (!canInteract()) {
      if (G.reviewPly != null) toast('İnceleme modu — canlıya dönmek için üstteki düğmeyi kullan');
      return;
    }
    var sq = event.target.closest('.square');
    if (!sq) return;
    var idx = Number(sq.dataset.idx);
    var piece = G.state.board[idx];
    if (!piece || E.colorOf(piece) !== G.state.turn) return;
    drag = {
      from: idx,
      startX: event.clientX,
      startY: event.clientY,
      ghost: null,
      started: false,
      src: null,
      pointerId: event.pointerId
    };
    try { boardEl.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
  }

  function onPointerMove(event) {
    if (!drag) return;
    var dx = event.clientX - drag.startX;
    var dy = event.clientY - drag.startY;
    if (!drag.started && Math.sqrt(dx * dx + dy * dy) < 7) return;

    if (!drag.started) {
      drag.started = true;
      selectSquare(drag.from);
      var src = boardEl.querySelector('.square[data-idx="' + drag.from + '"] .piece');
      if (src) {
        var r = src.getBoundingClientRect();
        drag.ghost = src.cloneNode(true);
        drag.ghost.classList.add('drag-ghost');
        drag.ghost.style.width = r.width + 'px';
        drag.ghost.style.height = r.height + 'px';
        drag.ghost.style.left = event.clientX + 'px';
        drag.ghost.style.top = event.clientY + 'px';
        document.body.appendChild(drag.ghost);
        drag.src = src;
        src.style.opacity = '.24';
      }
    }
    if (drag.ghost) {
      drag.ghost.style.left = event.clientX + 'px';
      drag.ghost.style.top = event.clientY + 'px';
    }
    var over = squareFromPoint(event.clientX, event.clientY);
    var prev = boardEl.querySelector('.square.drop-target');
    if (prev) prev.classList.remove('drop-target');
    if (over && Number(over.dataset.idx) !== drag.from) over.classList.add('drop-target');
  }

  function endDrag(event) {
    if (!drag) return;
    var d = drag;
    drag = null;
    try { boardEl.releasePointerCapture(d.pointerId); } catch (err) { /* ignore */ }
    var prev = boardEl.querySelector('.square.drop-target');
    if (prev) prev.classList.remove('drop-target');
    if (d.ghost) d.ghost.remove();
    if (d.src) d.src.style.opacity = '';

    if (!d.started) return;
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 60);

    var target = squareFromPoint(event.clientX, event.clientY);
    if (!target) return;
    var to = Number(target.dataset.idx);
    if (to === d.from) return;
    var match = null;
    for (var i = 0; i < G.legalMoves.length; i++) {
      var m = G.legalMoves[i];
      if (m.from === d.from && m.to === to) { match = m; break; }
    }
    if (!match) return;
    if (match.promo) { openPromotion(d.from, to, match.piece); return; }
    doMove(match);
  }

  /* --------------------------------- toast --------------------------------- */

  var toastTimer = null;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2500);
  }

  /* --------------------------------- sound UI ------------------------------- */

  function renderSound() {
    var btn = $('soundBtn');
    btn.querySelector('.ic-on').style.display = G.sound ? '' : 'none';
    btn.querySelector('.ic-off').style.display = G.sound ? 'none' : '';
    btn.classList.toggle('muted', !G.sound);
    btn.setAttribute('aria-label', G.sound ? 'Sesi kapat' : 'Sesi aç');
    btn.setAttribute('title', G.sound ? 'Ses açık' : 'Ses kapalı');
  }

  /* --------------------------------- resign -------------------------------- */

  function resetResignButton() {
    resignArmed = false;
    if (resignTimer) { clearTimeout(resignTimer); resignTimer = null; }
    var span = $('resignBtn').querySelector('span');
    if (span) span.textContent = 'Terk Et';
  }

  function onResign() {
    if (G.over) return;
    var span = $('resignBtn').querySelector('span');
    if (!resignArmed) {
      resignArmed = true;
      if (span) span.textContent = 'Emin misin?';
      if (resignTimer) clearTimeout(resignTimer);
      resignTimer = setTimeout(resetResignButton, 2800);
      return;
    }
    resetResignButton();
    var loser = G.mode === 'ai' ? G.playerColor : G.state.turn;
    finish('resign', other(loser));
    playSound('end');
  }

  /* ------------------------------ event wiring ------------------------------ */

  function wireEvents() {
    $('soundBtn').addEventListener('click', function () {
      G.sound = !G.sound;
      if (G.sound) { ensureAudio(); playSound('move'); }
      renderSound();
      saveSettings();
    });

    $('newBtn').addEventListener('click', openSetup);
    $('setupClose').addEventListener('click', closeSetup);
    $('startBtn').addEventListener('click', applySetup);

    setupModal.addEventListener('click', function (event) {
      if (event.target === setupModal) closeSetup();
    });

    $('modeSeg').addEventListener('click', function (event) {
      var b = event.target.closest('button[data-value]');
      if (!b) return;
      setSeg('modeSeg', b.dataset.value);
      $('sideGroup').hidden = b.dataset.value === 'pvp';
      $('levelGroup').hidden = b.dataset.value === 'pvp';
    });

    ['sideSeg', 'levelSeg', 'timeSeg'].forEach(function (id) {
      $(id).addEventListener('click', function (event) {
        var b = event.target.closest('button[data-value]');
        if (b) setSeg(id, b.dataset.value);
      });
    });

    $('undoBtn').addEventListener('click', function () { ensureAudio(); undo(); });
    $('hintBtn').addEventListener('click', function () { ensureAudio(); requestHint(); });
    $('flipBtn').addEventListener('click', function () {
      G.orientation = other(G.orientation);
      updateAll();
      playSound('move');
    });
    $('resignBtn').addEventListener('click', onResign);
    $('pgnBtn').addEventListener('click', copyPGN);
    $('liveBtn').addEventListener('click', function () { setReview(null); });

    $('moveList').addEventListener('click', function (event) {
      var b = event.target.closest('.san[data-ply]');
      if (!b) return;
      var ply = Number(b.dataset.ply);
      if (G.reviewPly === ply) setReview(null);
      else setReview(ply);
    });

    boardEl.addEventListener('click', function (event) {
      var sq = event.target.closest('.square');
      if (sq) onSquareClick(Number(sq.dataset.idx));
    });
    boardEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', function (event) {
      if (!drag) return;
      var d = drag;
      drag = null;
      if (d.ghost) d.ghost.remove();
      if (d.src) d.src.style.opacity = '';
      var prev = boardEl.querySelector('.square.drop-target');
      if (prev) prev.classList.remove('drop-target');
    });

    promoChoices.addEventListener('click', function (event) {
      var b = event.target.closest('[data-promo]');
      if (b) choosePromotion(b.dataset.promo);
    });
    promoLayer.addEventListener('click', function (event) {
      if (event.target === promoLayer) {
        promoLayer.hidden = true;
        G.pendingPromo = null;
        clearSelection();
      }
    });

    $('rematchBtn').addEventListener('click', function () {
      hideOverModal();
      startNewGame();
    });
    $('inspectBtn').addEventListener('click', hideOverModal);
    overModal.addEventListener('click', function (event) {
      if (event.target === overModal) hideOverModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (!promoLayer.hidden) {
        promoLayer.hidden = true;
        G.pendingPromo = null;
        clearSelection();
      } else if (!overModal.hidden) {
        hideOverModal();
      } else if (!setupModal.hidden) {
        closeSetup();
      } else if (G.reviewPly != null) {
        setReview(null);
      } else if (G.selected != null) {
        clearSelection();
      }
    });

    document.addEventListener('pointerdown', function () {
      if (G.sound) ensureAudio();
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      G.clockLast = Date.now();
    });

    setInterval(tickClock, 200);
  }

  /* ---------------------------------- init --------------------------------- */

  function init() {
    renderSound();
    wireEvents();
    startNewGame();
  }

  init();
})();
