const classicTheme = {
  id: 'classic',
  name: 'Classic Chess',
  description: 'Traditional chess pieces with standard symbols.',
  pieces: {
    w: {
      k: { name: 'King', emoji: '♔', image: null, color: '#FFFFFF' },
      q: { name: 'Queen', emoji: '♕', image: null, color: '#FFFFFF' },
      r: { name: 'Rook', emoji: '♖', image: null, color: '#FFFFFF' },
      b: { name: 'Bishop', emoji: '♗', image: null, color: '#FFFFFF' },
      n: { name: 'Knight', emoji: '♘', image: null, color: '#FFFFFF' },
      p: { name: 'Pawn', emoji: '♙', image: null, color: '#FFFFFF' },
    },
    b: {
      k: { name: 'King', emoji: '♚', image: null, color: '#333333' },
      q: { name: 'Queen', emoji: '♛', image: null, color: '#333333' },
      r: { name: 'Rook', emoji: '♜', image: null, color: '#333333' },
      b: { name: 'Bishop', emoji: '♝', image: null, color: '#333333' },
      n: { name: 'Knight', emoji: '♞', image: null, color: '#333333' },
      p: { name: 'Pawn', emoji: '♟', image: null, color: '#333333' },
    },
  },
};

export default classicTheme;
