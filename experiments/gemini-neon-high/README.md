# Vera Mendes Residence — Interactive Real-Time 3D Architectural Experience

A fully navigable, offline-ready real-time 3D architectural visualization of the **Vera Mendes 4-Suite Full-Floor Luxury Residence** (`234.26 m²` net navigable interior + terrace across **24 distinct rooms**), deterministically generated from a single rendering-independent canonical architectural model (`canonical/apartment.canonical.json`).

---

## Integração com o site

[Abrir a demo](https://elemarjr.github.io/da-planta-ao-3d/#gemini) · [Fontes](src/) · [Relatório](docs/final-mission-report.md)

O site abre a distribuição original de `apartment-3d-viz-complete.zip` em `dist/`. O arquivo `src/index.html` preserva o link anterior. A entrada de desenvolvimento continua sendo `template.html`.

Para reproduzir o empacotamento com WebP, use Python com Pillow e suporte a WebP. Se necessário, indique o executável com a variável `PYTHON`. As ferramentas auxiliares usam caminhos relativos ao projeto. Para reprocessar fotos externas, defina `GEMINI_ASSET_DIR` com a pasta dos originais. As texturas prontas já estão em `public/`.

## Prerequisites
- **Node.js** `>= 20` (tested on Node v25.2.1) and `npm`
- Modern WebGL 2 browser (**Google Chrome** recommended; tested on Chrome 159 on macOS Apple Silicon)
- Optional (for regenerating canonical geometry / C++ whitebox / procedural textures / videos):
  - `clang++` (C++20), `python3` with `numpy`, `Pillow`, `opencv-python`, `shapely`, and `ffmpeg`

---

## Instant Launch — Just Double-Click `dist/index.html` (No `npm`, No Server!)

The production bundle inside `dist/` (about `32 MB`, 4 self-contained files) embeds the canonical architectural JSON and all 66 WebP/JPEG PBR textures, lightmaps, artworks, and floor plans as local Data URIs inside a classic non-module IIFE bundle:

1. Open `dist/` in macOS Finder (or any file explorer).
2. **Double-click `dist/index.html`** — opens directly over `file://` in Google Chrome or Safari at 60 FPS with **zero `npm`**, **zero terminal**, **zero local HTTP server**, **zero CORS errors**, and **zero internet connectivity**.

*(To verify `file://` execution automatically: `node tools/verify_file_protocol.mjs`.)*

---

## Development Build & Optional Local Server

```bash
# 1. Install dependencies (development/build only; dist/ runs with zero internet)
npm install

# 2. Typecheck, build IIFE bundle, and pack standalone file:// assets into dist/
npm run build

# 3. Optional: launch via local HTTP server instead of double-clicking dist/index.html
npm run preview
# Open http://127.0.0.1:4173 in Google Chrome
```

For hot-reload development:
```bash
npm run dev
```

---

## Navigation Controls

| Mode | Shortcut | Controls |
|---|---|---|
| **First-Person Walkthrough** | `F1` | `WASD` / `Arrow Keys` move · `Shift` sprint · `Drag` look · `Double-Click` pointer lock (`ESC` release) · `Trackpad Scroll` glide · `Click` open/close doors |
| **Free 3D Camera** | `F2` | `WASD` horizontal move · `Q` / `E` vertical down/up · `Shift` sprint · `Drag` / `Double-Click` look |
| **Interactive 3D Model (Orbit)** | `F3` | `Left-Drag` orbit · `Right-Drag` pan · `Scroll / Pinch` zoom · `Isometric` / `Top-Down` / `Enter Room` presets |

---

## Visualization Modes & Global Shortcuts

| Feature | Shortcut / Control | Description |
|---|---|---|
| **Photorealistic Mode** | `1` | Full PBR materials (Calacatta marble, brushed oak, organic walnut grain, travertine, bouclé), dynamic sun/sky panorama, crisp shadows & corner AO |
| **Cinematic Mode** | `2` | Dramatic golden-hour raking light, illuminated dusk city skyline, filmic split-tone color grade, subtle high-threshold bloom & vignette |
| **Architectural Model Mode** | `3` | Bespoke museum-grade alabaster plaster, basswood timber & graphite core maquette on a drafting plinth with crisp architectural edge lines & cutaway support |
| **Automated Cinematic Tour** | `T` or `▶ Tour` | Smooth, collision-free 60-second architectural walkthrough visiting all major wings (with Pause/Resume/Stop bar) |
| **Floor Plan Comparison Mode** | `C` or `Plan Overlay` | Top-down 1:1 unoccluded original floor plan cross-fade slider (`0–100%`) over the live 3D apartment |
| **Environment & Architecture Drawer** | `M` or `Controls` | Time of Day (`00:00–24:00`), Furnished/Unfurnished, Dimensions, Ceiling toggle, Hardware Cutaway Walls, Curtains/Blinds, Selective Facade Visibility, 14 individual Light Fixtures, individual Doors, Render Quality, Restore Default Scene |
| **Reset View / Fullscreen / Hide UI** | `R` / `F` / `H` | Resets camera to Living Room (stops active tour) · Toggles fullscreen · Clean HUD-free presentation mode |

---

## Reproducing Automated Verification & Benchmarks

```bash
# Gate 1: Rebuild canonical model, compile & run C++20 validator/whitebox & Python overlay audit
python3 tools/python/build_canonical.py
clang++ -O3 -std=c++20 tools/cpp/canonical_engine.cpp -o tools/cpp/canonical_engine
./tools/cpp/canonical_engine canonical/apartment.canonical.json verification/gate1
python3 tools/python/verify_gate1_overlay.py

# Gate 3: Run automated UX, keyboard, collision, 24-room reachability & walkthrough clearance tests
npm run ux-test

# Gate 4: Run deterministic 60-second x 3 modes benchmarks (1920x1080 + Retina 1.5x + 3-cycle GC soak)
npm run benchmark

# Optional: Regenerate 40 high-resolution 2560x1440 gallery renders & 1080p MP4 videos
npm run gallery
npm run videos
```
*(Set `CHROME_PATH=/path/to/chrome` if Chrome is installed in a non-default location.)*

---

## Project Structure

```
apartment-3d-viz/
├── dist/                        # Self-contained offline browser bundle (entry: dist/index.html)
├── canonical/                   # Single-source-of-truth canonical JSON model (v1.1.0)
├── assets/floorplan/            # Authoritative input floor plan (original_floorplan.jpg)
├── public/                      # Bundled offline textures (44 PBR/art/skyline PNGs), JSON & plans
├── src/                         # TypeScript + Three.js modular browser application
│   ├── architecture/            # Canonical 3D geometry builder, hardware cutaway & 3D plan overlay
│   ├── furniture/               # Bespoke interior furniture & fixtures across all 24 rooms
│   ├── materials/               # PBR + Maquette MaterialLibrary & PMREM environment generator
│   ├── navigation/              # 2D collision solver, 3-mode NavigationController & Walkthrough
│   ├── rendering/               # Dynamic LightingRig, PostProcessing & VisualizationModes
│   ├── perf/                    # Presented/CPU/GPU timer query PerformanceMonitor
│   ├── ui/                      # Interactive 2D FloorPlanWidget
│   └── utils/                   # Static geometry BatchMerger
├── tools/
│   ├── cpp/canonical_engine.cpp # Native C++20 validator, ortho/section & Z-buffered whitebox renderer
│   ├── cpp/lightmap_baker.cpp   # Native 16-thread C++20 Monte Carlo Path-Traced 2D/3D GI Lightmap Baker
│   ├── python/                  # Canonical builder, Gate 1 verifier & photographic PBR/skyline processor
│   └── capture_and_verify.mjs   # Portable Playwright + Chrome test, gallery, video & benchmark runner
├── gallery/                     # 40 high-resolution 2560x1440 rendered gallery images
├── videos/                      # 1080p H.264 MP4 walkthrough & interactive features demo videos
├── benchmarks/                  # Raw JSON performance measurements & Performance Report
├── verification/                # Preserved independent audit reports for Gates 1, 2, 3, and 4
└── docs/                        # Execution plan, assumptions register, interior design, asset inventory, RTM, final report
```

---

## Known Limitations
- **Target Hardware Benchmark:** All measured performance runs were executed on an **Apple MacBook Pro with Apple M3 Max** (the available execution host). Exact verification on an **Apple M3 Pro** remains marked as pending target-hardware execution via `npm run benchmark`.
- **Rendering API:** Uses **WebGL 2** via Three.js rather than WebGPU to guarantee rock-solid, zero-artifact offline stability across Chrome builds.
- **Scale Calibration:** Because the supplied floor plan contains no printed numeric dimensions, absolute metric dimensions are calibrated at `43.0 px/m` across five independent standard furniture/fixture references (documented in `docs/architectural-assumptions.md`).
