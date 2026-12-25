# Asset register

| Asset | Origin | Distribution and changes |
|---|---|---|
| plan.png | User attachment, 736 × 1094 | Original pixels embedded as base64. Used for comparison and tracing. Original attribution remains visible. No independent third-party redistribution permission established. Obtain appropriate rights before public release. |
| Three.js 0.188.0 including RoundedBoxGeometry, BufferGeometryUtils, OrbitControls RoomEnvironment and Reflector | [Three repository](https://github.com/mrdoob/three.js) via npm, exact integrity in package-lock.json | MIT, copyright notice and terms in THREE-LICENSE. Bundled and minified by esbuild. Runtime lighting shader additions in scene.js. |
| Geometry, room markers, furniture, cabinetry, fixtures, plants and framed abstracts | model.py, geometry.js, scene.js and app.js | Project-generated meshes and SVG. No imported model packs. |
| Timber, tile, fabric, stone, contact masks and light probes | scene.js | Seeded canvas textures and procedural RoomEnvironment probe. Additional photographic maps listed below. |
| Interface | shell.html | CSS, system UI fonts and text glyphs. No font files distributed. |
| Verification and footage | Local application captures, test scripts, plan projections | JPEG and H.264 exports. The original source plan is visible in some frames. Same source permissions apply. |

Node, esbuild, Playwright, Chrome, Pillow and FFmpeg are development tools. Their executables are not included. Development package versions are pinned in package-lock.json. The application makes no remote asset requests.

## Embedded photographs and surface maps

The following files in materials/ are distributed inside the offline HTML under [Poly Haven’s CC0 asset license](https://polyhaven.com/license). Modification and redistribution are permitted without attribution. Credits are provided for provenance. The first four materials use 1K JPEG color and OpenGL normal maps. The fifth uses only its normal map. The renderer tiles, tints and adjusts the normal strength of these maps.

- [Herringbone parquet](https://polyhaven.com/a/herringbone_parquet) by Sergej Majboroda and Jenelle van Heerden
- [White oak veneer](https://polyhaven.com/a/white_oak_veneer) by Jenelle van Heerden
- [Marble 01](https://polyhaven.com/a/marble_01) by Rob Tuytel
- [Rough linen](https://polyhaven.com/a/rough_linen) by colormass and Rico Cilliers
- [White plaster 02](https://polyhaven.com/a/white_plaster_02) by Rob Tuytel

## Fictional waterfront

OpenAI image generation produced the matching bay and park panoramas for daylight and evening and two transparent foreground tower images for this project. The four JPEGs (bay-day, bay-night, park-day and park-night) and two PNGs (towers-day and towers-night) are embedded locally. The city is an artistic interpretation. All files required by build.mjs are included locally.
