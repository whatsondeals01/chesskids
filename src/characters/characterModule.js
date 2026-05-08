import pokemonTheme from './themes/pokemon';
import classicTheme from './themes/classic';

const STORAGE_KEY = 'chesskids_themes';
const ACTIVE_THEME_KEY = 'chesskids_active_theme';

const builtInThemes = {
  pokemon: pokemonTheme,
  classic: classicTheme,
};

function loadCustomThemes() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveCustomThemes(themes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(themes));
}

export function getAllThemes() {
  const custom = loadCustomThemes();
  return { ...builtInThemes, ...custom };
}

export function getTheme(id) {
  const all = getAllThemes();
  return all[id] || builtInThemes.pokemon;
}

export function getActiveThemeId() {
  return localStorage.getItem(ACTIVE_THEME_KEY) || 'pokemon';
}

export function setActiveThemeId(id) {
  localStorage.setItem(ACTIVE_THEME_KEY, id);
}

export function saveCustomTheme(theme) {
  const custom = loadCustomThemes();
  custom[theme.id] = theme;
  saveCustomThemes(custom);
}

export function deleteCustomTheme(id) {
  if (builtInThemes[id]) return false; // can't delete built-in
  const custom = loadCustomThemes();
  delete custom[id];
  saveCustomThemes(custom);
  return true;
}

export function createEmptyTheme(id, name) {
  return {
    id,
    name,
    description: 'Custom theme',
    pieces: {
      w: {
        k: { name: 'King', emoji: '👑', image: null, color: '#FFD700' },
        q: { name: 'Queen', emoji: '👸', image: null, color: '#FF69B4' },
        r: { name: 'Rook', emoji: '🏰', image: null, color: '#87CEEB' },
        b: { name: 'Bishop', emoji: '🧙', image: null, color: '#9370DB' },
        n: { name: 'Knight', emoji: '🐎', image: null, color: '#FFA500' },
        p: { name: 'Pawn', emoji: '⭐', image: null, color: '#98FB98' },
      },
      b: {
        k: { name: 'King', emoji: '🤴', image: null, color: '#4B0082' },
        q: { name: 'Queen', emoji: '💜', image: null, color: '#800080' },
        r: { name: 'Rook', emoji: '🗼', image: null, color: '#708090' },
        b: { name: 'Bishop', emoji: '🔮', image: null, color: '#483D8B' },
        n: { name: 'Knight', emoji: '🦓', image: null, color: '#2F4F4F' },
        p: { name: 'Pawn', emoji: '🌟', image: null, color: '#556B2F' },
      },
    },
  };
}

export function getPieceDisplay(theme, color, pieceType) {
  const piece = theme.pieces[color]?.[pieceType];
  if (!piece) return { name: '?', emoji: '?', image: null, color: '#999' };
  return piece;
}
