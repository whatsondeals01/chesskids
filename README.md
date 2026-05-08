# Chess Kids ♟️

A kid-friendly chess app where pieces are your favorite animation characters!

## Features

- **Full International Chess Rules** — exact standard chess powered by chess.js
- **Animation Character Pieces** — play with Pokémon characters or create your own themes
- **Character Editor** — define, remember, and edit character mappings for every piece
- **Kid-Friendly UI** — colorful, rounded, fun design with animations
- **Modular Theme System** — easily add new character themes
- **Responsive** — works on desktop, tablet, and mobile

## Default Theme: Pokémon

| Piece | White | Black |
|-------|-------|-------|
| King | ⚡ Pikachu | 👻 Gengar |
| Queen | 🔮 Mewtwo | 🌙 Gardevoir |
| Rook | 😴 Snorlax | 🪨 Onix |
| Bishop | 🔥 Charizard | 🥄 Alakazam |
| Knight | 🦄 Rapidash | 🐴 Ponyta |
| Pawn | 🐾 Eevee | 🐭 Rattata |

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Creating Custom Themes

1. Click the **🎨 Characters** button
2. Click **Create** at the bottom
3. Name your theme and customize each piece with:
   - Custom name
   - Emoji
   - Image URL (optional)
4. Click **Save & Use**

Your custom themes are saved in your browser and persist between sessions.

## Tech Stack

- React + Vite
- chess.js (game rules engine)
- Pure CSS (no UI framework — lightweight and fast)

## License

MIT
