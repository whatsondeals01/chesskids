import { useState } from 'react';
import Piece from './Piece';
import PromotionModal from './PromotionModal';

export default function Board({ game, theme, onMove }) {
  const [selected, setSelected] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const [pendingPromotion, setPendingPromotion] = useState(null);

  const board = game.getBoard();
  const turn = game.getTurn();
  const isGameOver = game.isGameOver();

  function handleSquareClick(row, col) {
    if (isGameOver) return;

    const square = toSquare(row, col);
    const piece = board[row][col];

    if (pendingPromotion) return;

    if (selected) {
      // Check if this move is a promotion
      const move = legalMoves.find((m) => m.to === square);
      if (move) {
        if (move.promotion) {
          // need to ask for promotion choice
          setPendingPromotion({ from: selected, to: square });
          return;
        }
        const result = game.move(selected, square);
        if (result) {
          setLastMove({ from: selected, to: square });
          onMove(result);
        }
      }
      setSelected(null);
      setLegalMoves([]);
    } else if (piece && piece.color === turn) {
      setSelected(square);
      const moves = game.getLegalMoves(square);
      setLegalMoves(moves);
    }
  }

  function handlePromotion(promotionPiece) {
    const result = game.move(pendingPromotion.from, pendingPromotion.to, promotionPiece);
    if (result) {
      setLastMove({ from: pendingPromotion.from, to: pendingPromotion.to });
      onMove(result);
    }
    setPendingPromotion(null);
    setSelected(null);
    setLegalMoves([]);
  }

  function toSquare(row, col) {
    return String.fromCharCode(97 + col) + (8 - row);
  }

  function isLegalTarget(row, col) {
    const sq = toSquare(row, col);
    return legalMoves.some((m) => m.to === sq);
  }

  function isLastMoveSquare(row, col) {
    const sq = toSquare(row, col);
    return lastMove && (lastMove.from === sq || lastMove.to === sq);
  }

  return (
    <div className="board-wrapper">
      <div className="board">
        {board.map((rowData, row) => (
          <div key={row} className="board-row">
            <span className="rank-label">{8 - row}</span>
            {rowData.map((piece, col) => {
              const sq = toSquare(row, col);
              const isLight = (row + col) % 2 === 0;
              const isSelected = selected === sq;
              const isLegal = isLegalTarget(row, col);
              const isLast = isLastMoveSquare(row, col);
              const isCapture = isLegal && piece !== null;

              return (
                <div
                  key={col}
                  className={[
                    'square',
                    isLight ? 'square-light' : 'square-dark',
                    isSelected ? 'square-selected' : '',
                    isLast ? 'square-last-move' : '',
                  ].join(' ')}
                  onClick={() => handleSquareClick(row, col)}
                >
                  {isLegal && !isCapture && <div className="legal-dot" />}
                  {isCapture && <div className="capture-ring" />}
                  <Piece piece={piece} theme={theme} />
                </div>
              );
            })}
          </div>
        ))}
        <div className="file-labels">
          <span className="spacer" />
          {'abcdefgh'.split('').map((f) => (
            <span key={f} className="file-label">{f}</span>
          ))}
        </div>
      </div>
      {pendingPromotion && (
        <PromotionModal
          color={turn}
          theme={theme}
          onSelect={handlePromotion}
        />
      )}
    </div>
  );
}
