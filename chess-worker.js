/* Web Worker wrapper around the chess engine. */
importScripts('engine.js');

self.onmessage = function (event) {
  var data = event.data || {};
  var id = data.id;
  try {
    var state = ChessEngine.parseFen(data.fen);
    var result = ChessEngine.findBestMove(state, {
      maxDepth: data.maxDepth || 6,
      timeMs: data.timeMs || 1200,
      difficulty: data.difficulty || 'medium'
    });
    self.postMessage({
      id: id,
      ok: true,
      move: result && result.move ? {
        from: result.move.from,
        to: result.move.to,
        promo: result.move.promo || null
      } : null,
      score: result ? result.score : 0,
      depth: result ? result.depth : 0
    });
  } catch (error) {
    self.postMessage({ id: id, ok: false, error: String(error && error.message || error) });
  }
};
