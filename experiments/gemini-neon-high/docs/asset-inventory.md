# Asset Inventory & Licensing Manifest

All runtime assets are bundled locally inside `dist/` (zero external CDN or runtime network requests).

## 1. User-Supplied Authoritative Input
| Asset | Path | Source | License / Usage | Modifications |
|---|---|---|---|---|
| Original Architectural Floor Plan | `assets/floorplan/original_floorplan.jpg` & `public/floorplan/original_floorplan.jpg` | Provided by User ("Corretora Vera Mendes", 736 × 1094 px) | Mission input reference | Used unmodified as authoritative geometric source, 2D interactive plan, and 3D comparison overlay |

## 2. AI-Generated & Processed Photographic PBR Materials, 4K Skylines, Fine Art & Print Graphics
Generated using the permitted AI image-generation pipeline (`image-generator` / Nano Banana) and processed into seamless, GPU-ready tileable PBR maps, Sobel normal/roughness maps, horizon-aligned 4K geographically consistent equirectangular panoramas, and typographic print assets via `tools/python/process_photo_assets.py`. Zero third-party copyright or attribution restrictions; unrestricted offline distribution.

| Category | Asset Files (`public/textures/`) | Resolution | Purpose |
|---|---|---:|---|
| **Honed Italian Calacatta Oro Marble PBR** | `marble_calacatta_{albedo,normal,roughness}.png`, `marble_slab_albedo.png` | 1024×1024 | Photographic Calacatta Oro flooring tiles, monolithic countertops, Jacuzzi surround & kitchen backsplash |
| **Wide-Plank European Oak PBR** | `oak_plank_{albedo,normal,roughness}.png`, `oak_furniture_{albedo,normal,roughness}.png` | 1024×1024 | Photographic brushed European oak flooring across Master Suite, Closet, Suites 2–4 & Corridor, plus custom oak joinery |
| **Bookmatched American Walnut & Doors PBR** | `walnut_wood_{albedo,normal,roughness}.png`, `walnut_fluted_{albedo,normal,roughness}.png`, `door_wood_{albedo,normal,roughness}.png` | 1024×1024 | Photographic walnut furniture, real 3D fluted timber slats, and satin mitered-panel interior doors |
| **Roman Vein-Cut Travertine PBR** | `bath_porcelain_{albedo,normal,roughness}.png`, `terrace_stone_{albedo,normal,roughness}.png` | 1024×1024 | Photographic honed Roman travertine bathroom walls/floors and South Terrace stone deck |
| **Brushed Architectural Bronze Metal PBR** | `metal_bronze_{albedo,roughness}.png` | 512×512 | Micro-brushed anisotropic architectural bronze for pendants, faucet trims, handles, and closet frames |
| **Belgian Bouclé, Rugs & Venetian Plaster PBR** | `fabric_boucle_{albedo,normal}.png`, `rug_geometric_{albedo,normal}.png`, `plaster_wall_{albedo,normal}.png` | 1024×1024 | Photographic macro woven bouclé upholstery, woven wool rugs, and subtle lime-wash architectural plaster |
| **Museum Maquette Tactile Textures** | `maquette_foam_{albedo,normal}.png`, `maquette_balsa_{albedo,normal}.png` | 512×512 | Tactile archival foamcore and basswood textures for Architectural Model Mode |
| **2K 3D Skyscraper Curtain-Wall Facade Atlas** | `skyline_facade_{day,night,rough}.png` | 2048×2048 | Crisp architectural glass curtain-wall & interior-lit night apartment window atlas driving the 168-tower 3D parallaxed coastal skyline (`tools/python/generate_phase13_assets.py`) |
| **8 Distinct Gallery Fine-Art Canvases** | `art_{living,dining,master,suite2,suite3,suite4,corridor,powder}.png` | 768×960 / 960×640 | 5 primary AI fine-art paintings + 3 completely distinct curated studies including bespoke impasto color-field canvas for Suite 4 (zero repeated canvases across all rooms) |
| **Editorial Print Graphics (Wine Labels & Art Books)** | `wine_label_{1,2,3,4}.png`, `book_cover_{1,2}.png` | 256×256 / 512×512 | Printed vintage Grand Cru wine labels (Château Margaux, Barolo, Montrachet, Brunello) and architectural monograph covers |

## 3. Native C++20 Path-Traced GI Lightmaps & Auxiliary Assets
Baked deterministically from `canonical/apartment.canonical.json` via our native 16-thread C++20 Monte Carlo path-tracer (`tools/cpp/lightmap_baker.cpp`) and C++20 whitebox validator (`tools/cpp/canonical_engine.cpp`).

| Category | Asset Files | Resolution | Purpose |
|---|---|---:|---|
| **2D Floor Path-Traced GI+AO Lightmaps** | `public/textures/lightmaps/lm_floor_{day,golden,night,model}.png` | 512×762 | Direct soft-penumbra sunlight + 1-bounce diffuse GI + ambient occlusion across all 24 rooms |
| **3D GI Irradiance Volume Atlases** | `public/textures/lightmaps/lm_vol_{day,golden,night,model}.png` | 384×288 (96×8×144 packed) | Trilinearly sampled real-time 3D world-space GI+AO injected via `onBeforeCompile` into all PBR & Maquette shaders |
| **Rippled Spa Water Normal** | `public/textures/water_normal.png` | 512×512 | Procedural normal map for Master Spa Jacuzzi water surface (`tools/python/generate_textures.py`) |
| **Generated Orthographic Plan** | `public/floorplan/generated_ortho.png` | 736×1094 | Canonical floor plan rendered by native C++20 `tools/cpp/canonical_engine.cpp` |

## 4. Runtime & Development Software Libraries
| Package | Version | Scope | License |
|---|---|---|---|
| `three` | 0.184.0 | Bundled Runtime (MIT) | MIT License — bundled offline into `dist/assets/` |
| `vite` | 8.4.5 | Build Tool Only | MIT License |
| `typescript` | 6.0.3 | Typecheck Only | Apache-2.0 License |
| `playwright-core` | 1.59.1 | Verification/Benchmark Only | Apache-2.0 License |
