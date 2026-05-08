import { useState } from 'react';
import {
  getAllThemes,
  getActiveThemeId,
  setActiveThemeId,
  saveCustomTheme,
  deleteCustomTheme,
  createEmptyTheme,
} from '../characters/characterModule';

const PIECE_TYPES = ['k', 'q', 'r', 'b', 'n', 'p'];
const PIECE_LABELS = { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn' };

export default function CharacterEditor({ activeThemeId, onThemeChange, onClose }) {
  const allThemes = getAllThemes();
  const [editingTheme, setEditingTheme] = useState(null);
  const [newThemeName, setNewThemeName] = useState('');

  function handleSelectTheme(id) {
    setActiveThemeId(id);
    onThemeChange(id);
  }

  function handleCreateTheme() {
    const name = newThemeName.trim();
    if (!name) return;
    const id = 'custom_' + Date.now();
    const theme = createEmptyTheme(id, name);
    saveCustomTheme(theme);
    setEditingTheme(structuredClone(theme));
    setNewThemeName('');
  }

  function handleEditTheme(theme) {
    setEditingTheme(structuredClone(theme));
  }

  function handleDeleteTheme(id) {
    if (deleteCustomTheme(id)) {
      if (activeThemeId === id) {
        setActiveThemeId('pokemon');
        onThemeChange('pokemon');
      }
    }
  }

  function handlePieceChange(color, type, field, value) {
    setEditingTheme((prev) => {
      const updated = structuredClone(prev);
      updated.pieces[color][type][field] = value;
      return updated;
    });
  }

  function handleSaveEdit() {
    if (editingTheme) {
      saveCustomTheme(editingTheme);
      setActiveThemeId(editingTheme.id);
      onThemeChange(editingTheme.id);
      setEditingTheme(null);
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="character-editor">
        <div className="editor-header">
          <h2>🎨 Character Editor</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {!editingTheme ? (
          <>
            <div className="theme-list">
              <h3>Available Themes</h3>
              {Object.values(allThemes).map((theme) => (
                <div
                  key={theme.id}
                  className={`theme-card ${activeThemeId === theme.id ? 'active' : ''}`}
                >
                  <div className="theme-info">
                    <strong>{theme.name}</strong>
                    <p>{theme.description}</p>
                    <div className="theme-preview">
                      {PIECE_TYPES.map((type) => (
                        <span key={type} title={theme.pieces.w[type].name}>
                          {theme.pieces.w[type].emoji}
                        </span>
                      ))}
                      <span className="vs">vs</span>
                      {PIECE_TYPES.map((type) => (
                        <span key={type} title={theme.pieces.b[type].name}>
                          {theme.pieces.b[type].emoji}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="theme-actions">
                    {activeThemeId !== theme.id && (
                      <button className="btn btn-primary" onClick={() => handleSelectTheme(theme.id)}>
                        Use
                      </button>
                    )}
                    {activeThemeId === theme.id && (
                      <span className="active-badge">✓ Active</span>
                    )}
                    <button className="btn btn-secondary" onClick={() => handleEditTheme(theme)}>
                      Edit
                    </button>
                    {!['pokemon', 'classic'].includes(theme.id) && (
                      <button className="btn btn-danger" onClick={() => handleDeleteTheme(theme.id)}>
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="create-theme">
              <h3>Create New Theme</h3>
              <div className="create-form">
                <input
                  type="text"
                  placeholder="Theme name (e.g., My Heroes)"
                  value={newThemeName}
                  onChange={(e) => setNewThemeName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateTheme()}
                  maxLength={30}
                />
                <button className="btn btn-primary" onClick={handleCreateTheme} disabled={!newThemeName.trim()}>
                  Create ✨
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="theme-editor">
            <h3>Editing: {editingTheme.name}</h3>
            <div className="edit-meta">
              <label>
                Theme Name:
                <input
                  type="text"
                  value={editingTheme.name}
                  onChange={(e) => setEditingTheme({ ...editingTheme, name: e.target.value })}
                  maxLength={30}
                />
              </label>
              <label>
                Description:
                <input
                  type="text"
                  value={editingTheme.description}
                  onChange={(e) => setEditingTheme({ ...editingTheme, description: e.target.value })}
                  maxLength={80}
                />
              </label>
            </div>

            {['w', 'b'].map((color) => (
              <div key={color} className="color-section">
                <h4>{color === 'w' ? '⬜ White Pieces' : '⬛ Black Pieces'}</h4>
                <div className="pieces-grid">
                  {PIECE_TYPES.map((type) => {
                    const piece = editingTheme.pieces[color][type];
                    return (
                      <div key={type} className="piece-edit-card">
                        <span className="piece-type-label">{PIECE_LABELS[type]}</span>
                        <div className="piece-edit-preview">{piece.emoji}</div>
                        <label>
                          Name:
                          <input
                            type="text"
                            value={piece.name}
                            onChange={(e) => handlePieceChange(color, type, 'name', e.target.value)}
                            maxLength={20}
                          />
                        </label>
                        <label>
                          Emoji:
                          <input
                            type="text"
                            value={piece.emoji}
                            onChange={(e) => handlePieceChange(color, type, 'emoji', e.target.value)}
                            maxLength={4}
                          />
                        </label>
                        <label>
                          Image URL:
                          <input
                            type="url"
                            value={piece.image || ''}
                            placeholder="https://..."
                            onChange={(e) => handlePieceChange(color, type, 'image', e.target.value || null)}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="editor-actions">
              <button className="btn btn-primary" onClick={handleSaveEdit}>Save & Use 💾</button>
              <button className="btn btn-secondary" onClick={() => setEditingTheme(null)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
