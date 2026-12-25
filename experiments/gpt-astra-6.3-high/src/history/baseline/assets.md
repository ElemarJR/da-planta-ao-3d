# Asset register

| Asset | Origin | Distribution and changes |
|---|---|---|
| plan.png | User attachment, 736 × 1094 | Original pixels embedded as base64. Used for comparison and tracing. Original attribution remains visible. No independent third-party redistribution permission established. Obtain appropriate rights before public release. |
| Three.js 0.188.0 including RoundedBoxGeometry, BufferGeometryUtils, OrbitControls and RoomEnvironment | [Three repository](https://github.com/mrdoob/three.js) via npm, exact integrity in package-lock.json | MIT, copyright notice and terms in THREE-LICENSE. Bundled and minified by esbuild. Runtime lighting shader additions in scene.js. |
| Geometry, room markers, furniture, skyline, cabinetry, fixtures, plants and framed abstracts | model.py, geometry.js, scene.js and app.js | Project-generated meshes and SVG. No imported model packs. |
| Timber, tile, fabric, stone, contact masks and light probes | scene.js | Seeded canvas textures and procedural RoomEnvironment probe. No downloaded photography, image generation service or external maps. |
| Interface | shell.html | CSS, system UI fonts and text glyphs. No font files distributed. |
| Verification and footage | Local application captures, test scripts, plan projections | JPEG and H.264 exports. The original source plan is visible in some frames. Same source permissions apply. |

Node, esbuild, Playwright, Chrome, Pillow and FFmpeg are development tools. Their executables are not included. Development package versions are pinned in package-lock.json. The application makes no remote asset requests.
