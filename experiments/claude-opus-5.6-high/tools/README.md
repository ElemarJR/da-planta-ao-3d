# Tools

All of these were written for this project. Python needs `numpy scipy shapely mapbox_earcut opencv-python-headless pillow scikit-image playwright`; C++ needs `g++`; the light baker also needs Embree 4 and Open Image Denoise 2 extracted under `/opt/rt` (or `RT=...`).

| Tool | Language | What it does | Run |
|---|---|---|---|
| `verify/measure_scale.py` | Python | Measures the floor-tile pitch in the plan and derives the scale | `python3 tools/verify/measure_scale.py` |
| `canonical/refine_trace.py` | Python | Sub-pixel search for every traced wall face | `python3 tools/canonical/refine_trace.py` |
| `canonical/plan_trace.py` | Python | The traced plan in pixels: walls, doors, windows, rooms, drawn furniture | imported by the next one |
| `canonical/build_model.py` | Python | Builds and checks `model/apartment.json` (gaps, overlaps, unreachable rooms) | `python3 tools/canonical/build_model.py` |
| `whitebox/whitebox.cpp` | C++ | Small software renderer for the low-fidelity model: top view, sections, isometrics, interiors | `sh tools/whitebox/build_and_run.sh` |
| `scene/textures.py`, `pack_textures.py` | Python | Procedural material textures | `python3 tools/scene/textures.py && python3 tools/scene/pack_textures.py` |
| `scene/export.py` | Python | Architecture, openings and furniture meshes, lightmap charts, browser binaries | `LMRES=2048 python3 tools/scene/export.py` |
| `baker/baker.cpp` | C++ | Path-traced indirect light, one layer per light group (sky, sun hours, lamps) | `sh tools/baker/build.sh && build/baker build/scene.bin build/bake 56 64 f` |
| `baker/pack.py` | Python | Compresses the baked layers for the browser | `python3 tools/baker/pack.py` |
| `build.mjs` | Node | Bundles the application into `dist` (`--code` = code only, `--dev` = readable) | `node tools/build.mjs` |
| `viewfinder/viewfinder.cpp` | C++ | Finds camera positions for the gallery by ray casting small depth and material images in every room | see the header of the file |
| `verify/fidelity.py`, `fidelity_report.py` | Python | Wall offsets, dimensions, overlays and the fidelity report | `python3 tools/verify/fidelity.py` |
| `verify/reach.mjs` | Node | Flood fill on the real collision model: every navigable room must be reachable | `node tools/verify/reach.mjs` |
| `verify/interactions.py` | Python | Drives the application in Chrome and checks every feature by its effect on the scene state | `python3 tools/verify/interactions.py` |
| `verify/gallery.py`, `shoot.py`, `views.py` | Python | Fixed camera poses and image gallery from the running application | `python3 tools/verify/gallery.py out 2560x1440 photo,cine,model 10,20` |
| `verify/video.py` | Python | Films the application by stepping its clock | `python3 tools/verify/video.py tour out.mp4 1920x1080 30` |
| `verify/optical_read.py` | Python | Reads raw benchmark data from a screenshot of the benchmark page (used when the page is sandboxed and cannot save files) | `python3 tools/verify/optical_read.py out.json shot.jpg` |

Full rebuild: `build_model.py`, `export.py`, `baker` (about one hour on two cores), `pack.py`, `build.mjs`.
