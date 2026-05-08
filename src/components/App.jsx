import { useState, useCallback } from 'react';
import { createGame } from '../engine/chessEngine';
import { getTheme, getActiveThemeId } from '../characters/characterModule';
import Board from './Board';
import GameStatus from './GameStatus';
import MoveHistory from './MoveHistory';
import CharacterEditor from './CharacterEditor';

export default function App() {
  const [game] = useState(() => createGame());
  const [, setMoveCount] = useState(0); // force re-render on moves
  const [activeThemeId, setActiveThemeId] = useState(getActiveThemeId);
  const [showEditor, setShowEditor] = useState(false);
  const theme = getTheme(activeThemeId);

  const forceUpdate = useCallback(() => {
    setMoveCount((c) => c + 1);
  }, []);

  function handleMove() {
    forceUpdate();
  }

  function handleUndo() {
    game.undo();
    forceUpdate();
  }

  function handleNewGame() {
    game.reset();
    forceUpdate();
  }

  function handleThemeChange(id) {
    setActiveThemeId(id);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>♟️ Chess Kids</h1>
        <p className="subtitle">Play chess with your favorite characters!</p>
      </header>

      <div className="app-content">
        <div className="left-panel">
          <GameStatus game={game} theme={theme} />
          <div className="controls">
            <button className="btn btn-primary" onClick={handleNewGame}>
              🆕 New Game
            </button>
            <button className="btn btn-secondary" onClick={handleUndo} disabled={game.history().length === 0}>
              ↩️ Undo
            </button>
            <button className="btn btn-accent" onClick={() => setShowEditor(true)}>
              🎨 Characters
            </button>
          </div>
          <div className="theme-badge">
            Playing with: <strong>{theme.name}</strong>
          </div>
        </div>

        <div className="center-panel">
          <Board game={game} theme={theme} onMove={handleMove} />
        </div>

        <div className="right-panel">
          <MoveHistory game={game} theme={theme} />
        </div>
      </div>

      {showEditor && (
        <CharacterEditor
          activeThemeId={activeThemeId}
          onThemeChange={handleThemeChange}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  );
}
