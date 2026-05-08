import { getPieceDisplay } from '../characters/characterModule';

export default function Piece({ piece, theme, isAnimating }) {
  if (!piece) return null;

  const display = getPieceDisplay(theme, piece.color, piece.type);

  return (
    <div
      className={`piece ${isAnimating ? 'piece-animate' : ''}`}
      title={`${display.name} (${piece.color === 'w' ? 'White' : 'Black'})`}
    >
      {display.image ? (
        <img
          src={display.image}
          alt={display.name}
          className="piece-image"
          draggable={false}
        />
      ) : (
        <span className="piece-emoji" style={{ filter: `drop-shadow(0 2px 3px rgba(0,0,0,0.3))` }}>
          {display.emoji}
        </span>
      )}
      <span className="piece-label">{display.name}</span>
    </div>
  );
}
