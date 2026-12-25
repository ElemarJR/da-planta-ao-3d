# Asset inventory

## External
| Asset | Source | License | Attribution | Distribution | Modifications |
|---|---|---|---|---|---|
| Floor plan image `model/original_plan.png` | supplied by the client; carries a real-estate broker watermark | not stated | n/a | **client must confirm the right to redistribute** | flattened on white, otherwise untouched |
| Hanken Grotesk variable font | npm `@fontsource-variable/hanken-grotesk` | SIL Open Font License 1.1 | keep license with the font | allowed | none |

## Build-time tools, not distributed in `dist/`
| Tool | License |
|---|---|
| Embree 4.3.3 | Apache 2.0 |
| Open Image Denoise 2.3.0 | Apache 2.0 |
| esbuild | MIT |
| NumPy, SciPy, OpenCV, Shapely, mapbox_earcut, Playwright | BSD / Apache / MIT / ISC |

## Generated for this project (no third-party content)
| Asset | Generator |
|---|---|
| 25 surface textures with normals and roughness | `tools/scene/textures.py` |
| Paintings (8 abstract compositions) | `tools/scene/textures.py` |
| All furniture, fixtures, plants, garments, objects | `tools/scene/props.py`, `interior.py` |
| Architecture meshes | `tools/scene/arch.py`, `openings.py`, from `model/apartment.json` |
| Lightmaps and vertex light | `tools/baker/` |
| City, sky, clouds | `src/renderer.js`, `src/shaders.js` |

No 3D model, texture, HDRI or runtime library was downloaded. The renderer is custom WebGL 2 code.
