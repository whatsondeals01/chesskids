import { getPieceDisplay } from '../characters/characterModule';

export default function MoveHistory({ game, theme }) {
  const history = game.history();

  if (history.length === 0) {
    return (
      <div className="move-history">
        <h3>📜 Move History</h3>
        <p className="no-moves">No moves yet — make the first move!</p>
      </div>
    );
  }

  const pairs = [];
  for (let i = 0; i < history.length; i += 2) {
    pairs.push({
      number: Math.floor(i / 2) + 1,
      white: history[i],
      black: history[i + 1] || null,
    });
  }

  function renderMove(move) {
    if (!move) return <span className="move-cell empty" />;
    const display = getPieceDisplay(theme, move.color, move.piece);
    return (
      <span className="move-cell" title={`${display.name}: ${move.from} → ${move.to}`}>
        {display.emoji} {move.from}→{move.to}
        {move.captured && ' 💥'}
        {move.promotion && ' ⬆️'}
      </span>
    );
  }

  return (
    <div className="move-history">
      <h3>📜 Move History</h3>
      <div className="moves-list">
        {pairs.map((pair) => (
          <div key={pair.number} className="move-pair">
            <span className="move-number">{pair.number}.</span>
            {renderMove(pair.white)}
            {renderMove(pair.black)}
          </div>
        ))}
      </div>
    </div>
  );
}
