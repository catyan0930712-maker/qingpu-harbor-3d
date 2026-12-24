# Qingpu Harbor 3D (`晴浦港 · 放課後の通り雨`)

> **A complete interactive 3D seaside fishing harbor diorama in under 1 MB of procedural JavaScript & Three.js — complete with layered translucent seawater, sunshower weather transitions, drifting fishing boats, and a harbor cat that hides from the rain.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0ea5e9?style=for-the-badge)](https://catyan0930712-maker.github.io/qingpu-harbor-3d/)
[![Three.js](https://img.shields.io/badge/Three.js-r160-111827?style=for-the-badge)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)

![Qingpu Harbor 3D Overview](docs/images/harbor-overview.jpg)

---

## Live Interactive Experience

**[Launch Qingpu Harbor 3D in Browser →](https://catyan0930712-maker.github.io/qingpu-harbor-3d/)**

No install, no build step, and zero external network assets required — every mesh, hand-painted procedural texture, shader, reflection, and animation is generated directly in the browser.

---

## Highlights

- **100% Procedural Diorama Architecture**: Modular Three.js codebase (`~96 KB` of scene code + bundled `three.min.js`) generating docks, fishermen's co-op warehouse, waiting room, breakwaters, lighthouse, mooring ropes, street props, and four distinct fishing vessels.
- **Layered Seawater & Underwater Cross-Section**: Custom water surface with planar reflections, floating wake trails, buoys, schooling fish, and a cutaway seabed showing submerged chains and kelp.
- **Dynamic Sunshower Storytelling**: A 60-second choreographed camera tour (`Space`) transitions from passing rain to sunlit clearing — seagulls take flight (~9s), the harbor cat steps out from beneath an overturned skiff (~15s), a faint rainbow appears, and a blue-roofed boat casts off around the lighthouse before returning to berth (~39s).
- **Deterministic Frame-by-Frame Capture API**: Exposes `window.videoExport` for reproducible 3 fps / 60 fps headless rendering and automated visual QA.

---

## Controls

| Input | Action |
| --- | --- |
| **Left Drag** | Orbit camera around the harbor |
| **Right Drag / Shift + Drag** | Pan view |
| **Mouse Wheel** | Zoom toward cursor |
| **Double Click / `Home` / `Esc`** | Reset to full diorama overview |
| **`Space`** | Start or exit the 60-second guided tour |
| **`P`** | Pause / resume simulation |
| **`1` – `8`** | Jump to curated camera & time-of-day presets |

**Camera Presets (`1`–`8`)**:
1. Berths & fishing boats · 2. Instrument case & clear umbrella · 3. Harbor cat after the rain · 4. Wheelhouse interior · 5. Co-op warehouse · 6. Waiting shelter · 7. Underwater cutaway · 8. Breakwater lighthouse

---

## Project Structure

```text
qingpu-harbor-3d/
├── index.html          # Standalone entry point (WebGL / Three.js r160)
├── three.min.js        # Bundled Three.js r160 runtime (MIT)
├── studio.js           # Geometry helpers, materials, procedural textures, lighting & static merging
├── town.js             # Diorama plinth, seawalls, buildings, interiors & quay props
├── boats.js            # Boat hulls, wheelhouses, mooring lines, buoys & navigation paths
├── sea.js              # Planar reflections, water shader, seabed cutaway, rain & schooling fish
├── life.js             # Harbor cat, seagulls & coastal mist
├── finish.js           # Wakes, silhouette outlines, micro-details & post-processing polish
├── tour.js             # Orbit controls, 60s choreographed tour, hotkeys & window.videoExport
└── docs/images/        # High-resolution renders
```

## Run Locally

Open `index.html` directly in a desktop Chromium/Edge browser with hardware acceleration enabled, or start a local static server:

```bash
python -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/
```

## Deterministic Video Export API

```js
window.videoExport.runs;                             // ["tour"]
await window.videoExport.begin("tour", { fps: 60 }); // { frames: 3600 }
await window.videoExport.frame(0);
// Capture canvas frame...
window.videoExport.end();
```

---

## Roadmap & AI Workflow

Built as an independent local entry inspired by the *AI Decathlon Challenge*. Next planned iterations include experimenting with **Grok Build** for shader refactoring / WebGL performance profiling and integrating **Grok API** to drive interactive natural-language camera direction and dynamic weather narration.

## License

- Scene source code: [MIT License](LICENSE)
- Bundled Three.js r160: [THREE-LICENSE.txt](THREE-LICENSE.txt) (MIT)
