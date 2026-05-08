import { getPieceDisplay } from '../characters/characterModule';

export default function GameStatus({ game, theme }) {
  const turn = game.getTurn();
  const isCheck = game.isCheck();
  const isCheckmate = game.isCheckmate();
  const isStalemate = game.isStalemate();
  const isDraw = game.isDraw();
  const captured = game.getCapturedPieces();

  const turnKing = getPieceDisplay(theme, turn, 'k');
  const otherColor = turn === 'w' ? 'b' : 'w';
  const winnerKing = getPieceDisplay(theme, otherColor, 'k');

  function renderCaptured(color) {
    const pieces = captured[color];
    if (pieces.length === 0) return <span className="no-captures">None yet</span>;
    return pieces.map((type, i) => {
      const display = getPieceDisplay(theme, color, type);
      return (
        <span key={i} className="captured-piece" title={display.name}>
          {display.emoji}
        </span>
      );
    });
  }

  return (
    <div className="game-status">
      {isCheckmate && (
        <div className="status-banner checkmate">
          🎉 Checkmate! {winnerKing.emoji} {winnerKing.name} wins! 🏆
        </div>
      )}
      {isStalemate && (
        <div className="status-banner stalemate">
          🤝 Stalemate! It's a draw!
        </div>
      )}
      {isDraw && !isStalemate && (
        <div className="status-banner draw">
          🤝 It's a draw!
        </div>
      )}
      {!game.isGameOver() && (
        <div className={`turn-indicator ${isCheck ? 'in-check' : ''}`}>
          {turnKing.emoji} {turnKing.name}'s turn
          {isCheck && <span className="check-warning"> ⚠️ CHECK!</span>}
        </div>
      )}
      <div className="captured-section">
        <div className="captured-group">
          <span className="captured-label">Captured by White:</span>
          <div className="captured-pieces">{renderCaptured('b')}</div>
        </div>
        <div className="captured-group">
          <span className="captured-label">Captured by Black:</span>
          <div className="captured-pieces">{renderCaptured('w')}</div>
        </div>
      </div>
    </div>
  );
}
