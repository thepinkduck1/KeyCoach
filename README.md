# KeyCoach

A touch-typing tutor built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## MVP (v1) Features

- **Structured 3-Row Course (17 lessons)** covering all 26 US QWERTY letters (`a–z`) + Spacebar:
  - **Home Row**: `F & J` → `D & K` → `S & L` → `G & H` → `A` (with `J` rhythm anchor) → **Home Row Review**
  - **Top Row**: `R & U` → `E & I` → `W & O` → `Q & P` → `T & Y` → **Top Row Review**
  - **Bottom Row**: `V & M` → `B & N` → `C & X` → `Z` (with `M` rhythm anchor) → **Bottom Row Review**
- **Stop-on-Error Typing Engine**: Cursor waits until the expected key is pressed, with live WPM, accuracy, progress, and post-session per-key breakdown.
- **Interactive On-Screen Keyboard**: Color-coded finger zones, tactile home bumps on `F` and `J`, next-key highlight with finger coaching prompt, and wrong-key error flash.
- **Dynamic Weakness Coach**: Tracks per-key accuracy and reaction time across every session in `localStorage`, maps all 26 letters on a weakness heatmap, and generates weighted drills targeting your weakest keys (or manually pinned keys).

## Running Locally

```bash
npm install
npm run dev
```

## Testing & Building

```bash
npm test
npm run build
```
