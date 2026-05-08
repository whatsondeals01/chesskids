import { getPieceDisplay } from '../characters/characterModule';

const PROMOTION_PIECES = ['q', 'r', 'b', 'n'];

export default function PromotionModal({ color, theme, onSelect }) {
  return (
    <div className="modal-overlay">
      <div className="promotion-modal">
        <h3>Choose your evolution! 🌟</h3>
        <p>Your {color === 'w' ? 'white' : 'black'} pawn reached the end! Pick a new form:</p>
        <div className="promotion-options">
          {PROMOTION_PIECES.map((type) => {
            const display = getPieceDisplay(theme, color, type);
            return (
              <button
                key={type}
                className="promotion-btn"
                onClick={() => onSelect(type)}
              >
                <span className="promo-emoji">{display.emoji}</span>
                <span className="promo-name">{display.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
