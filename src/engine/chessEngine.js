import { Chess } from 'chess.js';

export function createGame() {
  const chess = new Chess();

  return {
    getBoard() {
      return chess.board();
    },

    getTurn() {
      return chess.turn(); // 'w' or 'b'
    },

    isCheck() {
      return chess.isCheck();
    },

    isCheckmate() {
      return chess.isCheckmate();
    },

    isDraw() {
      return chess.isDraw();
    },

    isStalemate() {
      return chess.isStalemate();
    },

    isThreefoldRepetition() {
      return chess.isThreefoldRepetition();
    },

    isInsufficientMaterial() {
      return chess.isInsufficientMaterial();
    },

    isGameOver() {
      return chess.isGameOver();
    },

    getLegalMoves(square) {
      return chess.moves({ square, verbose: true });
    },

    getAllLegalMoves() {
      return chess.moves({ verbose: true });
    },

    move(from, to, promotion) {
      try {
        const moveObj = { from, to };
        if (promotion) moveObj.promotion = promotion;
        return chess.move(moveObj);
      } catch {
        return null;
      }
    },

    undo() {
      return chess.undo();
    },

    reset() {
      chess.reset();
    },

    getFen() {
      return chess.fen();
    },

    loadFen(fen) {
      return chess.load(fen);
    },

    history() {
      return chess.history({ verbose: true });
    },

    getCapturedPieces() {
      const hist = chess.history({ verbose: true });
      const captured = { w: [], b: [] };
      for (const move of hist) {
        if (move.captured) {
          // captured piece belongs to opponent of the mover
          const capturedColor = move.color === 'w' ? 'b' : 'w';
          captured[capturedColor].push(move.captured);
        }
      }
      return captured;
    },

    getPgn() {
      return chess.pgn();
    },
  };
}
