# Star Wars Battleship — Galactic Naval Command

A sci-fi Star Wars–themed **Battleship** web game built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. Features an event-driven architecture separating game logic from the DOM, a smart target-hunting AI opponent, real-time tactical HUD panels, audio feedback, and Jest unit tests.

🔗 **[Live Demo](https://pontificust.github.io/battleship/)**

![Star Wars Battleship — Desktop Gameplay](![alt text](image.png))

---

## Features

- **Pre-Game Fleet Setup:** Randomize your fleet layout as many times as you want before starting battle. Ship placement enforces full 8-direction spacing (no overlapping or touching ships, including diagonally).
- **Smart Tactical AI:** After scoring a hit, the computer opponent switches from random search to targeted hunting along valid adjacent axes until the ship is sunk.
- **Two Firing Modes:** Attack manually by clicking grid coordinates (`A–J`, `1–10`) or trigger **`Auto Fire`** for quick automated shots.
- **Real-Time Tactical HUD:**
  - **Combat Log:** Timestamped battle history with hit/miss icons, coordinate tracking, and log clearing.
  - **Fleet Health:** Live per-ship integrity bars and percentages with dynamic color shifts (`hue-rotate`) as ships take damage.
  - **Bottom Console:** Connection/ping telemetry, current target holo-preview, overall shield integrity meter, and game state controls (`Randomize` / `Start` → `Restart` / `Auto Fire` / `Audio`).
- **Sound & Voice Feedback:** Tactical SFX and audio toggle (mute/unmute).
- **Responsive Design:** Adapts from desktop widescreen command view down to a streamlined mobile layout without horizontal overflow.

---

## Fleet Classes

| Ship Class | Size |
| :--- | :---: |
| Imperial Star Destroyer | 5 cells |
| Victory-Class Frigate | 4 cells |
| Interdictor Cruiser | 3 cells |
| TIE Defender Squadron | 3 cells |
| Lambda-Class Shuttle | 2 cells |

---

## Screenshots

### End-of-Game State
![Victory / End Game Screen](![alt text](image-1.png))

### Mobile Layout
![Mobile Responsive View](![alt text](image-2.png))

---

## Architecture & Technical Highlights

- **Decoupled Game Logic (`EventTarget` / `CustomEvent`):** `Gameboard`, `Ship`, and `Player` contain zero DOM references. State changes (`placeShip`, `fleetIsReady`, `hit`, `miss`, `sunk`) are dispatched as custom events and handled by `GameController` and `Render`.
- **Clean Grid Overlay System:** Ship SVG holograms are layered in a dedicated 10×10 CSS Grid track (`grid-area: cells`) over the clickable board cells, scaling fluidly via `--cell-size` and CSS `clamp()`.
- **Sci-Fi CSS UI:** Chamfered HUD panels built purely in CSS using `clip-path: polygon(...)`, custom properties, and `filter: hue-rotate()` for dynamic health indicators.
- **Tested with Jest:** Core logic (`Ship`, `Gameboard`, `Player`, including randomized 50-run placement stress tests) is covered by unit tests.

---

## Built With

- **JavaScript (ES6+ Modules)**
- **HTML5 & CSS3** (CSS Grid, Flexbox, `clamp()`, `clip-path`, custom fonts)
- **Jest** (Unit Testing)
- **Webpack & Babel** (Bundling & Dev Server)
- **ESLint & Prettier** (Code Quality & Formatting)

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/pontificust/battleship.git
cd battleship

# 2. Install dependencies
npm install

# 3. Run development server
npm start

# 4. Run unit tests
npm test

# 5. Build for production
npm run build
```

---

## Credits & Acknowledgments

- Built for **The Odin Project** — *Project: Battleship*.
- Fonts: **Audiowide** & **Share Tech Mono**.
- Audio SFX & ambient assets: Kenney (CC0) / custom AI-assisted audio & UI concept art.