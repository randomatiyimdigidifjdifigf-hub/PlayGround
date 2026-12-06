/*
 * Şah Mat — chess engine
 * Legal move generation, SAN, draw detection and a compact alpha-beta search.
 * Works in the browser, in a Web Worker and in Node.
 */
(function (global) {
  'use strict';

  var START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  var FILES = 'abcdefgh';
  var MATE = 100000;

  var KNIGHT_OFFSETS = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  var KING_OFFSETS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function rankOf(i) { return 8 - (i >> 3); }
  function fileOf(i) { return i & 7; }
  function sqName(i) { return FILES[i & 7] + rankOf(i); }
  function nameToSq(s) { return (8 - parseInt(s[1], 10)) * 8 + FILES.indexOf(s[0]); }
  function inBounds(r, f) { return r >= 1 && r <= 8 && f >= 0 && f < 8; }
  function idxOf(r, f) { return (8 - r) * 8 + f; }
  function colorOf(p) { return p ? (p === p.toUpperCase() ? 'w' : 'b') : null; }
  function typeOf(p) { return p ? p.toLowerCase() : null; }
  function other(c) { return c === 'w' ? 'b' : 'w'; }
  function pieceOf(c, t) { return c === 'w' ? t.toUpperCase() : t; }

  var VALUES = { p: 100, n: 320, b: 335, r: 500, q: 950, k: 0 };

  function table(rows) {
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var nums = rows[i].trim().split(/\s+/);
      for (var j = 0; j < nums.length; j++) out.push(parseInt(nums[j], 10));
    }
    return out;
  }

  var PST = {
    p: table([
      '0 0 0 0 0 0 0 0',
      '50 50 50 50 50 50 50 50',
      '10 10 20 30 30 20 10 10',
      '5 5 10 25 25 10 5 5',
      '0 0 0 20 20 0 0 0',
      '5 -5 -10 0 0 -10 -5 5',
      '5 10 10 -20 -20 10 10 5',
      '0 0 0 0 0 0 0 0'
    ]),
    n: table([
      '-50 -40 -30 -30 -30 -30 -40 -50',
      '-40 -20 0 0 0 0 -20 -40',
      '-30 0 10 15 15 10 0 -30',
      '-30 5 15 20 20 15 5 -30',
      '-30 0 15 20 20 15 0 -30',
      '-30 5 10 15 15 10 5 -30',
      '-40 -20 0 5 5 0 -20 -40',
      '-50 -40 -30 -30 -30 -30 -40 -50'
    ]),
    b: table([
      '-20 -10 -10 -10 -10 -10 -10 -20',
      '-10 0 0 0 0 0 0 -10',
      '-10 0 5 10 10 5 0 -10',
      '-10 5 5 10 10 5 5 -10',
      '-10 0 10 10 10 10 0 -10',
      '-10 10 10 10 10 10 10 -10',
      '-10 5 0 0 0 0 5 -10',
      '-20 -10 -10 -10 -10 -10 -10 -20'
    ]),
    r: table([
      '0 0 0 0 0 0 0 0',
      '5 10 10 10 10 10 10 5',
      '-5 0 0 0 0 0 0 -5',
      '-5 0 0 0 0 0 0 -5',
      '-5 0 0 0 0 0 0 -5',
      '-5 0 0 0 0 0 0 -5',
      '-5 0 0 0 0 0 0 -5',
      '0 0 0 5 5 0 0 0'
    ]),
    q: table([
      '-20 -10 -10 -5 -5 -10 -10 -20',
      '-10 0 0 0 0 0 0 -10',
      '-10 0 5 5 5 5 0 -10',
      '-5 0 5 5 5 5 0 -5',
      '0 0 5 5 5 5 0 -5',
      '-10 5 5 5 5 5 0 -10',
      '-10 0 5 0 0 0 0 -10',
      '-20 -10 -10 -5 -5 -10 -10 -20'
    ]),
    k: table([
      '-30 -40 -40 -50 -50 -40 -40 -30',
      '-30 -40 -40 -50 -50 -40 -40 -30',
      '-30 -40 -40 -50 -50 -40 -40 -30',
      '-30 -40 -40 -50 -50 -40 -40 -30',
      '-20 -30 -30 -40 -40 -30 -30 -20',
      '-10 -20 -20 -20 -20 -20 -20 -10',
      '20 20 0 0 0 0 20 20',
      '20 30 10 0 0 10 30 20'
    ]),
    ke: table([
      '-50 -40 -30 -20 -20 -30 -40 -50',
      '-30 -20 -10 0 0 -10 -20 -30',
      '-30 -10 20 30 30 20 -10 -30',
      '-30 -10 30 40 40 30 -10 -30',
      '-30 -10 30 40 40 30 -10 -30',
      '-30 -10 20 30 30 20 -10 -30',
      '-30 -30 0 0 0 0 -30 -30',
      '-50 -30 -30 -30 -30 -30 -30 -50'
    ])
  };

  /* ------------------------------------------------------------------ */
  /* Position parsing                                                    */
  /* ------------------------------------------------------------------ */

  function parseFen(fen) {
    var parts = String(fen).trim().split(/\s+/);
    var board = new Array(64).fill(0);
    var i = 0;
    for (var k = 0; k < parts[0].length; k++) {
      var ch = parts[0][k];
      if (ch === '/') continue;
      if (ch >= '1' && ch <= '8') i += parseInt(ch, 10);
      else board[i++] = ch;
    }
    var castling = { wK: false, wQ: false, bK: false, bQ: false };
    var c = parts[2] || '-';
    if (c.indexOf('K') >= 0) castling.wK = true;
    if (c.indexOf('Q') >= 0) castling.wQ = true;
    if (c.indexOf('k') >= 0) castling.bK = true;
    if (c.indexOf('q') >= 0) castling.bQ = true;
    return {
      board: board,
      turn: parts[1] === 'b' ? 'b' : 'w',
      castling: castling,
      ep: parts[3] && parts[3] !== '-' ? nameToSq(parts[3]) : -1,
      halfmove: parseInt(parts[4] || '0', 10) || 0,
      fullmove: parseInt(parts[5] || '1', 10) || 1
    };
  }

  function toFen(s) {
    var rows = [];
    for (var r = 0; r < 8; r++) {
      var row = '';
      var empty = 0;
      for (var f = 0; f < 8; f++) {
        var p = s.board[idxOf(8 - r, f)];
        if (!p) empty++;
        else {
          if (empty) { row += empty; empty = 0; }
          row += p;
        }
      }
      if (empty) row += empty;
      rows.push(row);
    }
    var c = (s.castling.wK ? 'K' : '') + (s.castling.wQ ? 'Q' : '') +
      (s.castling.bK ? 'k' : '') + (s.castling.bQ ? 'q' : '');
    return rows.join('/') + ' ' + s.turn + ' ' + (c || '-') + ' ' +
      (s.ep >= 0 ? sqName(s.ep) : '-') + ' ' + s.halfmove + ' ' + s.fullmove;
  }

  function positionKey(s) {
    var c = (s.castling.wK ? 'K' : '') + (s.castling.wQ ? 'Q' : '') +
      (s.castling.bK ? 'k' : '') + (s.castling.bQ ? 'q' : '');
    return s.board.join('') + '|' + s.turn + '|' + c + '|' + (s.ep >= 0 ? sqName(s.ep) : '-');
  }

  function cloneState(s) {
    return {
      board: s.board.slice(),
      turn: s.turn,
      castling: { wK: s.castling.wK, wQ: s.castling.wQ, bK: s.castling.bK, bQ: s.castling.bQ },
      ep: s.ep,
      halfmove: s.halfmove,
      fullmove: s.fullmove
    };
  }

  function findKing(board, color) {
    var king = pieceOf(color, 'k');
    for (var i = 0; i < 64; i++) if (board[i] === king) return i;
    return -1;
  }

  /* ------------------------------------------------------------------ */
  /* Attack detection                                                    */
  /* ------------------------------------------------------------------ */

  function isSquareAttacked(board, sq, by) {
    var f = fileOf(sq), r = rankOf(sq), dr, df, ar, af, p, t;

    // Pawns. White pawns attack upward (rank + 1), black downward.
    var pawnRank = by === 'w' ? r - 1 : r + 1;
    if (pawnRank >= 1 && pawnRank <= 8) {
      var pawn = by === 'w' ? 'P' : 'p';
      if (f > 0 && board[idxOf(pawnRank, f - 1)] === pawn) return true;
      if (f < 7 && board[idxOf(pawnRank, f + 1)] === pawn) return true;
    }

    var knight = by === 'w' ? 'N' : 'n';
    for (var i = 0; i < KNIGHT_OFFSETS.length; i++) {
      ar = r + KNIGHT_OFFSETS[i][0]; af = f + KNIGHT_OFFSETS[i][1];
      if (inBounds(ar, af) && board[idxOf(ar, af)] === knight) return true;
    }

    var king = by === 'w' ? 'K' : 'k';
    for (var j = 0; j < KING_OFFSETS.length; j++) {
      ar = r + KING_OFFSETS[j][0]; af = f + KING_OFFSETS[j][1];
      if (inBounds(ar, af) && board[idxOf(ar, af)] === king) return true;
    }

    for (var d = 0; d < BISHOP_DIRS.length; d++) {
      dr = BISHOP_DIRS[d][0]; df = BISHOP_DIRS[d][1];
      ar = r + dr; af = f + df;
      while (inBounds(ar, af)) {
        p = board[idxOf(ar, af)];
        if (p) {
          t = typeOf(p);
          if (colorOf(p) === by && (t === 'b' || t === 'q')) return true;
          break;
        }
        ar += dr; af += df;
      }
    }

    for (var e = 0; e < ROOK_DIRS.length; e++) {
      dr = ROOK_DIRS[e][0]; df = ROOK_DIRS[e][1];
      ar = r + dr; af = f + df;
      while (inBounds(ar, af)) {
        p = board[idxOf(ar, af)];
        if (p) {
          t = typeOf(p);
          if (colorOf(p) === by && (t === 'r' || t === 'q')) return true;
          break;
        }
        ar += dr; af += df;
      }
    }
    return false;
  }

  function inCheck(s, color) {
    var k = findKing(s.board, color);
    return k >= 0 && isSquareAttacked(s.board, k, other(color));
  }

  /* ------------------------------------------------------------------ */
  /* Move generation                                                     */
  /* ------------------------------------------------------------------ */

  function makeMove(s, m) {
    var b = s.board;
    var us = s.turn;
    var undo = {
      m: m,
      ep: s.ep,
      castling: { wK: s.castling.wK, wQ: s.castling.wQ, bK: s.castling.bK, bQ: s.castling.bQ },
      halfmove: s.halfmove,
      fullmove: s.fullmove,
      cap: m.cap || null,
      capSq: m.capSq != null ? m.capSq : -1
    };

    b[m.from] = 0;
    b[m.to] = m.promo ? pieceOf(us, m.promo) : m.piece;

    if (m.isEp) {
      var capSq = m.to + (us === 'w' ? 8 : -8);
      undo.capSq = capSq;
      undo.cap = b[capSq];
      b[capSq] = 0;
    }

    if (m.castle) {
      if (us === 'w') {
        if (m.castle === 'K') { b[63] = 0; b[61] = 'R'; }
        else { b[56] = 0; b[59] = 'R'; }
      } else {
        if (m.castle === 'K') { b[7] = 0; b[5] = 'r'; }
        else { b[0] = 0; b[3] = 'r'; }
      }
    }

    var c = s.castling;
    if (typeOf(m.piece) === 'k') {
      if (us === 'w') { c.wK = false; c.wQ = false; }
      else { c.bK = false; c.bQ = false; }
    }
    if (m.from === 63 || m.to === 63) c.wK = false;
    if (m.from === 56 || m.to === 56) c.wQ = false;
    if (m.from === 7 || m.to === 7) c.bK = false;
    if (m.from === 0 || m.to === 0) c.bQ = false;

    s.ep = -1;
    if (m.double) {
      var target = m.from + (us === 'w' ? -8 : 8);
      var tf = fileOf(target), destRank = rankOf(m.to);
      var enemyPawn = us === 'w' ? 'p' : 'P';
      var canCapture = false;
      if (tf > 0 && b[idxOf(destRank, tf - 1)] === enemyPawn) canCapture = true;
      if (tf < 7 && b[idxOf(destRank, tf + 1)] === enemyPawn) canCapture = true;
      if (canCapture) s.ep = target;
    }

    if (typeOf(m.piece) === 'p' || m.cap) s.halfmove = 0;
    else s.halfmove++;
    if (us === 'b') s.fullmove++;
    s.turn = other(us);
    return undo;
  }

  function unmakeMove(s, u) {
    var b = s.board;
    var m = u.m;
    var us = colorOf(m.piece);
    b[m.from] = m.piece;
    b[m.to] = u.cap || 0;
    if (m.isEp) {
      b[m.to] = 0;
      b[u.capSq] = u.cap;
    }
    if (m.castle) {
      if (us === 'w') {
        if (m.castle === 'K') { b[63] = 'R'; b[61] = 0; }
        else { b[56] = 'R'; b[59] = 0; }
      } else {
        if (m.castle === 'K') { b[7] = 'r'; b[5] = 0; }
        else { b[0] = 'r'; b[3] = 0; }
      }
    }
    s.ep = u.ep;
    s.castling = u.castling;
    s.halfmove = u.halfmove;
    s.fullmove = u.fullmove;
    s.turn = us;
  }

  function pseudoMoves(s, capturesOnly) {
    var b = s.board;
    var us = s.turn;
    var them = other(us);
    var moves = [];

    function push(from, to, extra) {
      var cap = b[to] || null;
      if (capturesOnly && !cap && !(extra && extra.promo)) return;
      var m = { from: from, to: to, piece: b[from], cap: cap };
      if (extra) for (var k in extra) m[k] = extra[k];
      moves.push(m);
    }

    function pushPromotions(from, to, isCapture, isEp) {
      var promos = ['q', 'r', 'b', 'n'];
      for (var i = 0; i < promos.length; i++) {
        var m = { from: from, to: to, piece: b[from], cap: b[to] || null, promo: promos[i] };
        if (isEp) { m.isEp = true; m.cap = us === 'w' ? 'p' : 'P'; m.capSq = to + (us === 'w' ? 8 : -8); }
        moves.push(m);
      }
    }

    for (var i = 0; i < 64; i++) {
      var p = b[i];
      if (!p || colorOf(p) !== us) continue;
      var t = typeOf(p);
      var r = rankOf(i), f = fileOf(i);

      if (t === 'p') {
        var dir = us === 'w' ? -1 : 1;
        var one = i + dir * 8;
        var promoRank = us === 'w' ? 8 : 1;
        var startRank = us === 'w' ? 2 : 7;

        if (one >= 0 && one < 64 && !b[one]) {
          if (rankOf(one) === promoRank) pushPromotions(i, one, false, false);
          else if (!capturesOnly) {
            push(i, one);
            if (r === startRank) {
              var two = one + dir * 8;
              if (!b[two]) push(i, two, { double: true });
            }
          }
        }

        for (var df = -1; df <= 1; df += 2) {
          var nf = f + df;
          if (nf < 0 || nf > 7) continue;
          var to = i + dir * 8 + df;
          if (to < 0 || to > 63) continue;
          if (b[to] && colorOf(b[to]) === them) {
            if (rankOf(to) === promoRank) pushPromotions(i, to, true, false);
            else push(i, to);
          } else if (to === s.ep && !b[to]) {
            var victim = to + (us === 'w' ? 8 : -8);
            var victimPiece = us === 'w' ? 'p' : 'P';
            if (b[victim] === victimPiece) {
              moves.push({ from: i, to: to, piece: p, cap: victimPiece, isEp: true, capSq: victim });
            }
          }
        }
      } else if (t === 'n') {
        for (var kn = 0; kn < KNIGHT_OFFSETS.length; kn++) {
          var nr = r + KNIGHT_OFFSETS[kn][0], nf2 = f + KNIGHT_OFFSETS[kn][1];
          if (!inBounds(nr, nf2)) continue;
          var nt = idxOf(nr, nf2);
          if (b[nt] && colorOf(b[nt]) === us) continue;
          push(i, nt);
        }
      } else if (t === 'k') {
        for (var kd = 0; kd < KING_OFFSETS.length; kd++) {
          var kr = r + KING_OFFSETS[kd][0], kf = f + KING_OFFSETS[kd][1];
          if (!inBounds(kr, kf)) continue;
          var kt = idxOf(kr, kf);
          if (b[kt] && colorOf(b[kt]) === us) continue;
          push(i, kt);
        }
        if (!capturesOnly) addCastles(s, moves);
      } else {
        var dirs = t === 'b' ? BISHOP_DIRS : t === 'r' ? ROOK_DIRS : BISHOP_DIRS.concat(ROOK_DIRS);
        for (var d = 0; d < dirs.length; d++) {
          var ar = r + dirs[d][0], af = f + dirs[d][1];
          while (inBounds(ar, af)) {
            var at = idxOf(ar, af);
            if (b[at]) {
              if (colorOf(b[at]) === them) push(i, at);
              break;
            }
            if (!capturesOnly) push(i, at);
            ar += dirs[d][0]; af += dirs[d][1];
          }
        }
      }
    }
    return moves;
  }

  function addCastles(s, moves) {
    var b = s.board, c = s.castling;
    if (s.turn === 'w' && b[60] === 'K') {
      if (c.wK && b[63] === 'R' && !b[61] && !b[62] &&
        !isSquareAttacked(b, 60, 'b') && !isSquareAttacked(b, 61, 'b') && !isSquareAttacked(b, 62, 'b')) {
        moves.push({ from: 60, to: 62, piece: 'K', cap: null, castle: 'K' });
      }
      if (c.wQ && b[56] === 'R' && !b[59] && !b[58] && !b[57] &&
        !isSquareAttacked(b, 60, 'b') && !isSquareAttacked(b, 59, 'b') && !isSquareAttacked(b, 58, 'b')) {
        moves.push({ from: 60, to: 58, piece: 'K', cap: null, castle: 'Q' });
      }
    } else if (s.turn === 'b' && b[4] === 'k') {
      if (c.bK && b[7] === 'r' && !b[5] && !b[6] &&
        !isSquareAttacked(b, 4, 'w') && !isSquareAttacked(b, 5, 'w') && !isSquareAttacked(b, 6, 'w')) {
        moves.push({ from: 4, to: 6, piece: 'k', cap: null, castle: 'K' });
      }
      if (c.bQ && b[0] === 'r' && !b[3] && !b[2] && !b[1] &&
        !isSquareAttacked(b, 4, 'w') && !isSquareAttacked(b, 3, 'w') && !isSquareAttacked(b, 2, 'w')) {
        moves.push({ from: 4, to: 2, piece: 'k', cap: null, castle: 'Q' });
      }
    }
  }

  function generateMoves(s, opts) {
    var capturesOnly = !!(opts && opts.capturesOnly);
    var pseudo = pseudoMoves(s, capturesOnly);
    var us = s.turn;
    var legal = [];
    for (var i = 0; i < pseudo.length; i++) {
      var u = makeMove(s, pseudo[i]);
      if (!inCheck(s, us)) legal.push(pseudo[i]);
      unmakeMove(s, u);
    }
    return legal;
  }

  function findMove(state, from, to, promo) {
    var legal = generateMoves(state);
    for (var i = 0; i < legal.length; i++) {
      var m = legal[i];
      if (m.from === from && m.to === to && (!promo || m.promo === promo)) return m;
    }
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* SAN, status and material                                            */
  /* ------------------------------------------------------------------ */

  function toSAN(state, move, legalMoves) {
    var legal = legalMoves || generateMoves(state);
    var base;
    if (move.castle) {
      base = move.castle === 'K' ? 'O-O' : 'O-O-O';
    } else {
      var t = typeOf(move.piece);
      var capture = !!move.cap || !!move.isEp;
      if (t === 'p') {
        base = (capture ? FILES[fileOf(move.from)] + 'x' : '') + sqName(move.to);
        if (move.promo) base += '=' + move.promo.toUpperCase();
      } else {
        var dis = '';
        var ambiguous = [];
        for (var i = 0; i < legal.length; i++) {
          var x = legal[i];
          var sameMove = x.from === move.from && x.to === move.to && (x.promo || null) === (move.promo || null);
          if (!sameMove && typeOf(x.piece) === t && x.to === move.to && colorOf(x.piece) === colorOf(move.piece)) {
            ambiguous.push(x);
          }
        }
        if (ambiguous.length) {
          var sameFile = false, sameRank = false;
          for (var j = 0; j < ambiguous.length; j++) {
            if (fileOf(ambiguous[j].from) === fileOf(move.from)) sameFile = true;
            if (rankOf(ambiguous[j].from) === rankOf(move.from)) sameRank = true;
          }
          if (!sameFile) dis = FILES[fileOf(move.from)];
          else if (!sameRank) dis = String(rankOf(move.from));
          else dis = sqName(move.from);
        }
        base = t.toUpperCase() + dis + (capture ? 'x' : '') + sqName(move.to);
      }
    }

    var u = makeMove(state, move);
    var opponentCheck = inCheck(state, state.turn);
    var opponentMoves = generateMoves(state);
    if (opponentCheck && !opponentMoves.length) base += '#';
    else if (opponentCheck) base += '+';
    unmakeMove(state, u);
    return base;
  }

  function insufficientMaterial(s) {
    var minors = { w: [], b: [] };
    for (var i = 0; i < 64; i++) {
      var p = s.board[i];
      if (!p) continue;
      var t = typeOf(p);
      if (t === 'p' || t === 'r' || t === 'q') return false;
      if (t === 'n' || t === 'b') minors[colorOf(p)].push({ t: t, i: i });
    }
    var w = minors.w, b = minors.b;
    if (!w.length && !b.length) return true;
    if (w.length + b.length === 1) return true;
    if (w.length === 1 && b.length === 1 && w[0].t === 'b' && b[0].t === 'b') {
      var wc = (fileOf(w[0].i) + rankOf(w[0].i)) & 1;
      var bc = (fileOf(b[0].i) + rankOf(b[0].i)) & 1;
      if (wc === bc) return true;
    }
    return false;
  }

  function status(state, repetitionCount) {
    var legal = generateMoves(state);
    var check = inCheck(state, state.turn);
    if (!legal.length) return check ? 'checkmate' : 'stalemate';
    if (state.halfmove >= 100) return 'fifty';
    if (repetitionCount >= 3) return 'threefold';
    if (insufficientMaterial(state)) return 'material';
    return check ? 'check' : 'ongoing';
  }

  function material(s) {
    var count = { w: {}, b: {} };
    var total = { w: 0, b: 0 };
    for (var i = 0; i < 64; i++) {
      var p = s.board[i];
      if (!p) continue;
      var t = typeOf(p), c = colorOf(p);
      if (t === 'k') continue;
      count[c][t] = (count[c][t] || 0) + 1;
      total[c] += VALUES[t];
    }
    return { count: count, total: total, diff: total.w - total.b };
  }

  /* ------------------------------------------------------------------ */
  /* Evaluation                                                          */
  /* ------------------------------------------------------------------ */

  function isEndgame(s) {
    var heavy = 0;
    for (var i = 0; i < 64; i++) {
      var t = typeOf(s.board[i]);
      if (t === 'q' || t === 'r') heavy += t === 'q' ? 9 : 5;
    }
    return heavy <= 6;
  }

  function evaluate(s) {
    var b = s.board;
    var endgame = isEndgame(s);
    var score = 0;
    var bishops = { w: 0, b: 0 };
    var pawnFiles = { w: [0, 0, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0, 0, 0] };
    var pawnPos = { w: [], b: [] };
    var rookFiles = { w: [], b: [] };
    var kingSq = { w: -1, b: -1 };
    var i, p, t, c, idx;

    for (i = 0; i < 64; i++) {
      p = b[i];
      if (!p) continue;
      t = typeOf(p); c = colorOf(p);
      if (t === 'p') { pawnFiles[c][fileOf(i)]++; pawnPos[c].push({ i: i, f: fileOf(i), r: rankOf(i) }); }
      if (t === 'b') bishops[c]++;
      if (t === 'r') rookFiles[c].push(fileOf(i));
      if (t === 'k') kingSq[c] = i;
    }

    for (i = 0; i < 64; i++) {
      p = b[i];
      if (!p) continue;
      t = typeOf(p); c = colorOf(p);
      idx = c === 'w' ? i : (i ^ 56);
      var v = t === 'k' ? (endgame ? PST.ke[idx] : PST.k[idx]) : (PST[t] ? PST[t][idx] : 0);
      score += c === 'w' ? v : -v;
    }

    if (bishops.w >= 2) score += 32;
    if (bishops.b >= 2) score -= 32;

    for (var color of ['w', 'b']) {
      var sign = color === 'w' ? 1 : -1;
      var enemy = other(color);
      var list = pawnPos[color];
      for (var j = 0; j < list.length; j++) {
        var pp = list[j];
        if (pawnFiles[color][pp.f] > 1) score -= sign * 12;
        var isolated = (pp.f === 0 || pawnFiles[color][pp.f - 1] === 0) &&
          (pp.f === 7 || pawnFiles[color][pp.f + 1] === 0);
        if (isolated) score -= sign * 14;

        var passed = true;
        for (var q = 0; q < pawnPos[enemy].length; q++) {
          var ep = pawnPos[enemy][q];
          if (Math.abs(ep.f - pp.f) > 1) continue;
          if (color === 'w' ? ep.r > pp.r : ep.r < pp.r) { passed = false; break; }
        }
        if (passed) {
          var advance = color === 'w' ? pp.r - 2 : 7 - pp.r;
          score += sign * [0, 4, 10, 22, 45, 78, 130][advance];
        }
      }

      var kings = kingSq[color];
      if (!endgame && kings >= 0) {
        var kf = fileOf(kings), kr = rankOf(kings);
        var shield = 0;
        for (var sf = Math.max(0, kf - 1); sf <= Math.min(7, kf + 1); sf++) {
          var pawnRank = color === 'w' ? kr + 1 : kr - 1;
          if (pawnRank >= 1 && pawnRank <= 8 && b[idxOf(pawnRank, sf)] === (color === 'w' ? 'P' : 'p')) shield++;
        }
        score += sign * shield * 8;
        if (kr >= (color === 'w' ? 7 : 2)) score -= sign * 12;
      }
    }

    for (var rf = 0; rf < rookFiles.w.length; rf++) {
      if (pawnFiles.w[rookFiles.w[rf]] === 0 && pawnFiles.b[rookFiles.w[rf]] === 0) score += 12;
    }
    for (var rb = 0; rb < rookFiles.b.length; rb++) {
      if (pawnFiles.b[rookFiles.b[rb]] === 0 && pawnFiles.w[rookFiles.b[rb]] === 0) score -= 12;
    }

    if (s.turn === 'b') score = -score;
    return score;
  }

  /* ------------------------------------------------------------------ */
  /* Search                                                              */
  /* ------------------------------------------------------------------ */

  var searchDeadline = 0;
  var searchNodes = 0;
  var searchAborted = false;
  var killers = [];

  function orderMoves(s, moves, ply) {
    var scores = new Array(moves.length);
    for (var i = 0; i < moves.length; i++) {
      var m = moves[i];
      var sc = 0;
      if (m.cap) sc += 1000 + VALUES[typeOf(m.cap)] * 10 - VALUES[typeOf(m.piece)];
      if (m.promo) sc += 800 + VALUES[m.promo];
      if (m.castle) sc += 35;
      if (killers[ply]) {
        if (killers[ply][0] && killers[ply][0].from === m.from && killers[ply][0].to === m.to) sc += 120;
        if (killers[ply][1] && killers[ply][1].from === m.from && killers[ply][1].to === m.to) sc += 80;
      }
      scores[i] = sc;
    }
    var order = [];
    for (var j = 0; j < moves.length; j++) order.push(j);
    order.sort(function (a, b) { return scores[b] - scores[a]; });
    var out = new Array(moves.length);
    for (var k = 0; k < order.length; k++) out[k] = moves[order[k]];
    return out;
  }

  function rememberKiller(ply, m) {
    if (!killers[ply]) killers[ply] = [null, null];
    if (!killers[ply][0] || killers[ply][0].from !== m.from || killers[ply][0].to !== m.to) {
      killers[ply][1] = killers[ply][0];
      killers[ply][0] = { from: m.from, to: m.to };
    }
  }

  function quiesce(s, alpha, beta, ply) {
    if ((searchNodes++ & 1023) === 0 && Date.now() > searchDeadline) {
      searchAborted = true;
      return 0;
    }
    var checked = inCheck(s, s.turn);
    var moves;
    if (checked) {
      moves = generateMoves(s);
      if (!moves.length) return -(MATE - ply);
    } else {
      var stand = evaluate(s);
      if (stand >= beta) return beta;
      if (stand > alpha) alpha = stand;
      moves = generateMoves(s, { capturesOnly: true });
    }

    var ordered = orderMoves(s, moves, ply);
    for (var i = 0; i < ordered.length; i++) {
      var m = ordered[i];
      if (!checked && !m.cap && !m.promo) continue;
      var u = makeMove(s, m);
      var score = -quiesce(s, -beta, -alpha, ply + 1);
      unmakeMove(s, u);
      if (searchAborted) return 0;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  function negamax(s, depth, alpha, beta, ply) {
    if ((searchNodes++ & 1023) === 0 && Date.now() > searchDeadline) {
      searchAborted = true;
      return 0;
    }
    if (s.halfmove >= 100) return 0;
    var checked = inCheck(s, s.turn);
    if (depth <= 0) return quiesce(s, alpha, beta, ply);

    var moves = generateMoves(s);
    if (!moves.length) return checked ? -(MATE - ply) : 0;

    var ordered = orderMoves(s, moves, ply);
    var best = -Infinity;
    for (var i = 0; i < ordered.length; i++) {
      var m = ordered[i];
      var u = makeMove(s, m);
      var score = -negamax(s, depth - 1, -beta, -alpha, ply + 1);
      unmakeMove(s, u);
      if (searchAborted) return 0;
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) {
        if (!m.cap && !m.promo) rememberKiller(ply, m);
        break;
      }
    }
    return best;
  }

  function randomOf(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function findBestMove(state, opts) {
    opts = opts || {};
    var maxDepth = opts.maxDepth || 3;
    var timeMs = opts.timeMs || 1000;
    var difficulty = opts.difficulty || 'medium';

    searchDeadline = Date.now() + timeMs;
    searchNodes = 0;
    searchAborted = false;
    killers = [];

    var rootMoves = generateMoves(state);
    if (!rootMoves.length) return null;

    if (difficulty === 'easy' && Math.random() < 0.22) {
      return { move: randomOf(rootMoves), score: 0, depth: 0, nodes: 0 };
    }

    var ordered = orderMoves(state, rootMoves, 0);
    var bestMove = ordered[0];
    var bestScore = 0;
    var completedDepth = 0;

    for (var depth = 1; depth <= maxDepth; depth++) {
      var alpha = -Infinity;
      var scored = [];
      var localBest = null;
      var localScore = -Infinity;

      for (var i = 0; i < ordered.length; i++) {
        var m = ordered[i];
        var u = makeMove(state, m);
        var sc = -negamax(state, depth - 1, -Infinity, Infinity, 1);
        unmakeMove(state, u);
        if (searchAborted) break;
        if (difficulty === 'easy') sc += Math.random() * 50 - 25;
        else if (difficulty === 'medium') sc += Math.random() * 12 - 6;
        scored.push({ m: m, sc: sc });
        if (sc > localScore) { localScore = sc; localBest = m; }
        if (sc > alpha) alpha = sc;
      }

      if (searchAborted || !scored.length) break;

      var tolerance = difficulty === 'easy' ? 60 : difficulty === 'medium' ? 15 : 0;
      var top = [];
      for (var j = 0; j < scored.length; j++) {
        if (scored[j].sc >= localScore - tolerance) top.push(scored[j]);
      }
      var pick = top[Math.floor(Math.random() * top.length)];
      bestMove = pick.m;
      bestScore = localScore;
      completedDepth = depth;

      scored.sort(function (a, b) { return b.sc - a.sc; });
      ordered = [];
      for (var k = 0; k < scored.length; k++) ordered.push(scored[k].m);

      if (Math.abs(bestScore) > MATE - 1000) break;
      if (Date.now() > searchDeadline) break;
    }

    return { move: bestMove, score: bestScore, depth: completedDepth, nodes: searchNodes };
  }

  var API = {
    START_FEN: START_FEN,
    MATE: MATE,
    parseFen: parseFen,
    toFen: toFen,
    positionKey: positionKey,
    cloneState: cloneState,
    findKing: findKing,
    isSquareAttacked: isSquareAttacked,
    inCheck: inCheck,
    generateMoves: generateMoves,
    findMove: findMove,
    makeMove: makeMove,
    unmakeMove: unmakeMove,
    toSAN: toSAN,
    status: status,
    insufficientMaterial: insufficientMaterial,
    material: material,
    evaluate: evaluate,
    findBestMove: findBestMove,
    rankOf: rankOf,
    fileOf: fileOf,
    sqName: sqName,
    nameToSq: nameToSq,
    colorOf: colorOf,
    typeOf: typeOf
  };

  global.ChessEngine = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
