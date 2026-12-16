# Language of Love

3D WebGL typography particle animation forming a blooming rose out of **22,186** instances of *"I love you"* across **117** world languages using React, Vite, Three.js, and custom GLSL shaders.

## Features
- **117 Languages Atlas** (`src/data/languageData.json` + `src/utils/textAtlas.js`) rendered cleanly on an offscreen `4096 × 2048` Canvas2D texture atlas.
- **Parametric 3D Rose & Stem** (`src/utils/petalCoordinates.js`) with `19,500` spiral petal words and `2,686` emerald/mint stem, calyx, and leaf words in a single `THREE.InstancedMesh` draw call.
- **Custom GLSL Shaders** (`src/shaders/wordShaders.js`) for nebula swirl convergence, petal unfurling, stem cascade, tangential quad alignment, and front/back UV readability.
- **25s Choreographed Timeline & Controls** (`src/components/FlowerScene.jsx` + `src/App.jsx`):
  - `bud` (0s–5s) → `stem` (5s–9s) → `bloom` with Czech *"Miluji tě"* macro close-up (9s–22s) → `quote` (22s–25s).
  - Interactive timeline scrubber, phase shortcuts, *"Miluji tě"* focus shortcut, and `OrbitControls` toggle.

## Local Development

```bash
npm install
npm run dev
```

Or on Windows, double-click `Start_Language_of_Love.bat`.
