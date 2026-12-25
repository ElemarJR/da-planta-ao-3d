# Residence, 4 suites: floor plan to real-time 3D

A fully navigable apartment generated from one floor-plan image. Runs in a browser, offline, with no installation.

## Launch
1. **Simplest:** open `dist/index.html` in Google Chrome (double click). Everything is packed in local script files, so no server is needed.
2. **With a local server** (recommended for benchmarks): from the project root run `python3 -m http.server 8080 --directory dist` and open http://localhost:8080. On macOS, `start.command` does this.

Prerequisites: a browser with WebGL 2 (Chrome 113+, Edge, Safari 17+, Firefox 115+). About 1.2 GB of free graphics memory at default quality.

## Controls
| Input | Action |
|---|---|
| W A S D or arrows | move |
| drag, or double-click to capture the mouse (Esc releases) | look |
| Shift | faster |
| Q / E | down / up in Fly |
| click or F | open or close doors, sliding windows, curtains, blinds; switch a lamp |
| 1 2 3 | Photoreal, Cinematic, Architectural model |
| V | Walk, Fly, Orbit |
| T, Space | cinematic tour, pause |
| C | compare with the supplied plan |
| M, N | floor plan card, dimensions |
| R, H, P | reset camera, hide interface, save image |
| G, Shift+G | performance meter, cost of each render pass |
| Orbit | drag rotates, right-drag or Shift-drag pans, wheel zooms, double-click a room to enter |

The panel on the right has time of day, individual lamps, each curtain and blind, furnished or unfurnished, ceilings, section height, wall visibility, 3D plan overlay and quality (Adaptive, High, Maximum). `?lang=pt` or `?lang=en` forces the language.

## Build from source
```
npm install                                   # esbuild and the UI font
pip install numpy scipy opencv-python shapely mapbox_earcut playwright
sh tools/baker/build.sh                       # needs Embree 4.3 and Open Image Denoise 2.3 in $RT (default /opt/rt)
python3 tools/canonical/build_model.py        # plan_trace.py -> model/apartment.json
python3 tools/scene/textures.py && python3 tools/scene/pack_textures.py
LMRES=2048 python3 tools/scene/export.py      # meshes, light slots, probes
./build/baker build/scene.bin build/bake 64 128 f && ./build/baker build/scene.bin build/bake 64 8 u
python3 tools/baker/pack.py && node tools/build.mjs
```
Only code changed: `node tools/build.mjs --code`.

## Structure
| Path | Content |
|---|---|
| `dist/` | the application |
| `model/apartment.json` | canonical model: single source of truth for geometry |
| `tools/canonical/` | plan trace in pixels, sub-pixel refinement, model builder with self-checks |
| `tools/whitebox/` | C++ low-fidelity renderer: orthographic plan, sections, isometrics |
| `tools/scene/` | procedural geometry, furniture, textures, exporter |
| `tools/baker/` | C++ global-illumination baker and packer |
| `tools/verify/` | fidelity, reachability, interaction, image, video and benchmark scripts |
| `src/` | renderer, navigation, lighting, interface |
| `docs/`, `evidence/` | documents, reports, measurements, images |

## Benchmark
Open the application with `?bench=1` (or `#bench-1`): it warms up, then runs a 60-second scripted path with interactions in each visual mode at 1920 x 1080 and shows the results. `?bench=full` adds repeated runs for memory growth. Keep the tab visible.

## Reproduce the verification
```
python3 tools/verify/measure_scale.py; sh tools/whitebox/build_and_run.sh; python3 tools/verify/fidelity.py
node tools/verify/reach.mjs                   # every room reachable on foot
python3 tools/verify/interactions.py          # interaction tests
python3 tools/verify/gallery.py               # image gallery
python3 tools/verify/video.py tour out.mp4 1280x720 24   # walkthrough recording (not yet run)
```

## Known limitations
See `docs/MISSION_REPORT.md`. In short: indirect light is precomputed for doors open; closing a door scales the light coming through it instead of recomputing bounces. Closing curtains scales daylight per room. Mirrors other than the nearest visible one show an approximate reflection.
