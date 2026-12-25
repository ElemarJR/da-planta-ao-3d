# Independent Blind Visual Quality Critic Report — Gate 2 (Phase 12)

**Verdict: FAIL**

All 40 rendered gallery frames (`01`–`40`, including high-resolution inspection on `04`, `07`, `10`, `16`, `20`, `22`, `23`, `24`, `34`) and both real-time videos (`cinematic_walkthrough.mp4` and `interactive_features_demo.mp4` inspected at 1 FPS and 4 FPS) were audited strictly from visual evidence alone.

While the project demonstrates strong architectural floorplan fidelity (`36_floorplan_overlay_comparison.png`), attractive walnut and Calacatta marble surface textures in select hero areas (`22`, `23`), a polished UI (`38_full_ui_showcase.png`), smooth walkthrough camera paths without wall-clipping, and a genuinely appealing exterior architectural maquette aesthetic (`32`, `33`), **none of the three visualization modes meets the ≥ 9.0 / 10 threshold**, all modes fail the ≥ 8.0 per-criterion floor, multiple rooms suffer substantial visual deficiencies, and **4 Critical, 8 Major, and 5 Moderate defects** remain unresolved.

---

## 1. Per-Mode Weighted Rubric Evaluation

### Mode 1: Photorealistic Mode (`01`–`26`, `37`–`40`, both videos)

| Criterion | Weight | Score (0–10) | Weighted | Key Visual Evidence |
|---|---:|---:|---:|---|
| Overall aesthetic quality | 20% | 6.8 | 1.360 | Clean architectural shell (`01`, `05`), dragged down by flat grey daytime mood, synthetic hero furniture, blurry daytime panorama, and crude procedural night skyline (`24`–`26`). |
| Lighting and shadows | 20% | 6.6 | 1.320 | Nice dining sun shafts (`05`), but harsh circular point-light specular orbs on marble/walls/glass (`05`, `06`, `09`–`12`, `24`–`26`, `37`), weak daytime GI/AO, ceiling banding (`13`, `16`, `39`), and unlit lamps (`19`, `20`). |
| Materials and surface quality | 15% | 7.2 | 1.080 | Good walnut grain & woven rug (`22`, `23`), undermined by opaque cyan plastic tub water (`17`), matte stone/grey sink basins without drains (`08`, `09`, `12`), waxy soap-bar towels/napkins (`09`, `16`, `17`, `23`), and rigid slatted curtains. |
| Furniture and geometric detail | 15% | 5.8 | 0.870 | Primitive chamfered-box sofas (`01`, `04`, `22`, `24`), crude plank-and-loaf Eames chairs (`02`, `24`), identical rigid-slab beds across all 5 bedrooms (`10`, `14`, `18`–`20`), floating hanger-less clothes slabs (`16`), blatant 8–10 sided faceting on vases/glasses/shades (`07`, `22`, `23`, `40`), plus direct clipping/protrusions (`04`, `07`, `20`). |
| Composition and interior design | 15% | 6.5 | 0.975 | Good formal social views (`01`, `05`), severely undermined by doorway/wall-obstructed secondary shots blocking 25–60% of the frame (`08`, `09`, `10`, `11`, `13`, `21`, `40`), cropped artwork & intruding chair backs (`18`–`20`), and duplicated bedroom art (`14` vs `20`). |
| Visual coherence | 10% | 6.4 | 0.640 | Sharp interior mullions clash against blurry/stretched daytime skyline (`01`–`06`, `23`) and blatantly synthetic 2D pixel-dot night skyline (`24`–`26`); stark quality drop between formal and service/secondary rooms. |
| Temporal stability & artifacts | 5% | 7.2 | 0.360 | Steady 58–60 FPS and zero wall-clipping in `cinematic_walkthrough.mp4`, but jarring 1-frame skybox flash/pop at `00:07.000` in `interactive_features_demo.mp4` and moving ceiling banding (`00:13.500`–`00:14.750`). |
| **Mode 1 Weighted Total** | **100%** | — | **6.61 / 10** | **FAIL** (Total < 9.0; 7/7 criteria < 8.0) |

---

### Mode 2: Cinematic Mode (`27`–`31`, `interactive_features_demo.mp4` `00:01.75`–`00:03.00`)

| Criterion | Weight | Score (0–10) | Weighted | Key Visual Evidence |
|---|---:|---:|---:|---|
| Overall aesthetic quality | 20% | 7.1 | 1.420 | Warmer, more atmospheric golden-hour look (`27`–`30`), severely undermined by `31_terrace_cinematic_night.png` (murky tan glass rail band + pixel-dot sky + polygonal flames) and identical underlying blocky furniture. |
| Lighting and shadows | 20% | 6.9 | 1.380 | Inviting golden bloom on linear pendants (`27`–`30`), but bloom blows out point-light specular orbs on marble walls (`28`, `29`) and creates giant fuzzy white glare orbs in window glass (`28`–`30`, video `00:02.50`–`00:03.00`). |
| Materials and surface quality | 15% | 7.1 | 1.065 | Warm light flatters walnut and marble (`27`–`30`), but terrace glass balustrade fails completely at night (`31`), rendering as an opaque murky tan strip contradicting the dark night sky. |
| Furniture and geometric detail | 15% | 5.9 | 0.885 | Inherits all Photorealistic geometry flaws: blocky sofa & ottoman (`27`), faceted ceramics/glasses (`27`–`30`), rigid slab bed & loaf pillows (`30`), and polygonal billboard fireplace flames (`31`). |
| Composition and interior design | 15% | 7.6 | 1.140 | Stronger curated framing across the 5 hero views (`27`–`31`), though `29` leaves the laundry washing machine visible in left background and `31` crowds the loveseat into the railing corner. |
| Visual coherence | 10% | 6.3 | 0.630 | Golden-hour interior grading sits over a simply amber-tinted blurry daytime skyline (`27`–`30`), and night mode (`31`, video `00:02.50`) breaks realism with procedural pixel-dot city lights and glass tint discontinuity. |
| Temporal stability & artifacts | 5% | 7.4 | 0.370 | Clean 58–60 FPS real-time switching in `interactive_features_demo.mp4` (`00:01.75`–`00:03.00`), minor bloom flare amplification and abrupt state snap. |
| **Mode 2 Weighted Total** | **100%** | — | **6.89 / 10** | **FAIL** (Total < 9.0; 7/7 criteria < 8.0) |

---

### Mode 3: Architectural Model Mode (`32`–`35`, `36` context, `interactive_features_demo.mp4` `00:05.00`–`00:07.00`)
*(Judged against a premium physical architectural maquette presentation standard)*

| Criterion | Weight | Score (0–10) | Weighted | Key Visual Evidence |
|---|---:|---:|---:|---|
| Overall aesthetic quality | 20% | 8.2 | 1.640 | Strongest mode: refined alabaster/plaster + basswood maquette styling in `32_model_isometric.png` and `33_model_topdown_dims.png`; dragged down by messy dark uncapped voids in `34` and blocky close-up sofa in `35`. |
| Lighting and shadows | 20% | 8.1 | 1.620 | Soft, clean museum-studio diffuse lighting and AO in `32`–`33`; penalized by diagonal/horizontal ceiling shading banding in `35` and dark unlit sliced cavities in `34`. |
| Materials and surface quality | 15% | 8.2 | 1.230 | Believable matte foamcore/plaster & warm basswood palette (`32`, `33`); broken in `34` where cutaway planes expose dark grey/charcoal hollow backfaces instead of solid poche cut caps. |
| Furniture and geometric detail | 15% | 7.4 | 1.110 | Simplified massing reads well at isometric/top-down scale (`32`, `33`), but `34_model_cutaway_iso.png` slices hollow perimeter columns/core walls open (showing internal gaps & jagged slats), and `35` exposes faceted sofa armrests and floating curtain. |
| Composition and interior design | 15% | 8.5 | 1.275 | Crisp, presentation-grade annotated plan (`33`) with legible labels, areas, north arrow, and scale bar; accurate floorplan alignment (`36`). Minor deduction for messy cutaway core (`34`) and floating curtain in `35`. |
| Visual coherence | 10% | 8.3 | 0.830 | Cohesive physical maquette language across `32`–`35`, disrupted by raw dark uncapped section cuts in `34` and stark flat white window planes in `35`. |
| Temporal stability & artifacts | 5% | 7.0 | 0.350 | Smooth 52–59 FPS orbit (`00:05.00`–`00:06.75`), penalized by the jarring 1-frame warped skybox flash at `00:07.000` when transitioning out of Model Cutaway. |
| **Mode 3 Weighted Total** | **100%** | — | **8.06 / 10** | **FAIL** (Total < 9.0; 2/7 criteria < 8.0) |

---

## 2. Gate 2 Acceptance Threshold Summary

| Threshold Requirement | Status | Observed Result |
|---|---|---|
| Weighted score ≥ 9.0 / 10 in EACH of the 3 modes | **FAIL** | Photo: **6.61**, Cinematic: **6.89**, Model: **8.06** |
| No individual criterion < 8.0 in any mode | **FAIL** | Photo: 7/7 < 8.0; Cinematic: 7/7 < 8.0; Model: 2/7 < 8.0 (Geom 7.4, Temporal 7.0) |
| No room with substantial visual deficiencies | **FAIL** | Substantial deficiencies in Staff Suite (`10`), Master Closet (`16`), Master Bath (`17`), South Terrace (`04`, `31`), Wine Cellar (`07`), Kitchen (`08`), Laundry (`09`), Suite 4 (`20`), Bath 2 (`21`), Corridor (`13`), Pantry (`40`) |
| No unresolved defect above Minor severity | **FAIL** | **4 Critical**, **8 Major**, **5 Moderate** unresolved defects |

---

## 3. Detailed Defect Register

### Critical Defects

- **C-01 — Synthetic Procedural Night Skyline & Floating Specular Point-Light Orbs in Window Glass**
  - **Evidence:** `24_living_night_photo.png`, `25_dining_gourmet_night_photo.png`, `26_master_night_photo.png`, `31_terrace_cinematic_night.png`, `28`–`30` (window orbs), `interactive_features_demo.mp4` (`00:02.500`–`00:03.000`).
  - **Issue:** The night cityscape backdrop reads as flat grey-blue vertical silhouettes dotted with uniform low-res yellow/white pixel squares. Worse, unmasked interior point lights reflect as giant circular fuzzy white orbs ("floating moons/UFOs") directly in the middle of dark glass panes.
  - **Resolution Criteria:** Replace the night exterior backdrop with a high-resolution photographic/HDRI coastal night panorama (≥ 8K equirectangular or crisp parallaxed 3D skyline); disable direct analytical point-light specular reflections on exterior glazing (or replace with realistic area-light/reflection-probe interior reflections matching actual visible fixtures).

- **C-02 — Blocky Primitive Hero Furniture Modeling & Identical Cross-Room Bed Duplication**
  - **Evidence:** `01_living_main_photo.png`, `02_living_reverse_photo.png`, `04_south_terrace_photo.png`, `10_staff_suite_photo.png`, `14_master_suite_a_photo.png`, `15_master_suite_b_photo.png`, `18_suite2_photo.png`, `19_suite3_photo.png`, `20_suite4_photo.png`, `22_closeup_lounge_marble.png`, `24_living_night_photo.png`, `27_living_cinematic.png`, `30_master_cinematic.png`, `35_model_interior_living.png`.
  - **Issue:** Hero luxury furniture appears assembled from primitive chamfered boxes: living and terrace sofas have hard beveled seams, visibly faceted armrest curves, and wide boxy cushion gaps; Eames lounge chairs/ottomans are crude flat wood planks with rectangular pillow loaves; all 5 bedrooms share the exact same rigid slab duvet, stiff 90°-folded throw blanket, and floating cylindrical loaf pillows; Suite 2 (`18`) arched headboard panels and Suite 4 (`20`) upholstered headboard display glaring polygonal corners.
  - **Resolution Criteria:** Replace hero sofas, lounge chairs/ottomans, beds/bedding, and curved headboards with high-subdivision organic meshes featuring realistic upholstery fullness, seam piping, natural cloth draping/creases, soft pillow slump, and distinct bed styling across Master and guest suites.

- **C-03 — Direct Geometric Intersections, Misaligned Protrusions, and Floating Curtains**
  - **Evidence:**
    1. `07_wine_cellar_photo.png`: Red- and grey-capped wine bottles on the middle rack directly pierce/clip the second wine glass on the marble counter; a lower-shelf bottle intersects directly into the side of the marble counter cabinet.
    2. `20_suite4_photo.png`: Horizontal brass accent bar on the walnut headboard is misaligned and protrudes ~15 cm past the right edge of the walnut panel into mid-air.
    3. `04_south_terrace_photo.png`: Dark walnut plinth base of the terrace loveseat intersects directly into the lower-right glass balustrade/railing post.
    4. `03_tv_lounge_photo.png`, `04_south_terrace_photo.png`, `22_closeup_lounge_marble.png`, `35_model_interior_living.png`, `37_unfurnished_living.png`: Floor-length curtain panels terminate ~15–25 cm above the floor, visibly floating in mid-air.
  - **Resolution Criteria:** Enforce strict collision/clearance margins across all placed assets: clear wine racks from counter and glassware by ≥ 8 cm; center and inset the Suite 4 brass bar strictly within the walnut headboard width; resize or reposition the terrace loveseat with ≥ 10 cm clearance from the glass railing; extend all floor-length curtains cleanly down to 1–2 cm above finished floor elevation.

- **C-04 — Severely Obstructed Camera Compositions in Secondary & Service Rooms**
  - **Evidence:** `10_staff_suite_photo.png` (door leaf blocks left 38%, jamb blocks right edge), `40_uncurated_pantry.png` (doors/jambs block ~60% of horizontal frame), `09_laundry_service_photo.png` (blank partition wall blocks left 35%), `11_social_hall_powder_photo.png` (blank wall blocks right 38%), `13_corridor_gallery_photo.png` (walls/trim block ~70% leaving a tight slit), `08_kitchen_photo.png` & `cinematic_walkthrough.mp4` (`00:07.750`) (fridge/jamb blocks left 20–25%), `21_bath2_photo.png` (door blocks right 25%, shower head cropped).
  - **Issue:** Cameras in secondary spaces are placed behind/inside doorways or tight against partition walls, obstructing large portions of the image and making secondary rooms look neglected.
  - **Resolution Criteria:** Reposition all secondary-room camera presets fully inside each room (or with open unobstructed sightlines and appropriate architectural FOV/clipping) so zero foreground doors, jambs, or blank walls block > 10% of any frame and each room's primary fixtures/layout read clearly.

---

### Major Defects

- **M-01 — Floating Hanger-Less Curved Clothing Slabs in Master Closet**
  - **Evidence:** `16_master_closet_photo.png`, `cinematic_walkthrough.mp4` (`00:10.750`–`00:12.000`).
  - **Issue:** Hanging clothes inside the walnut glass-front closet are modeled as four thick, stiff curved boards hovering ~15 cm below the brass hanging rod with no hangers, hooks, shoulders, or fabric folds, paired with waxy soap-bar folded stacks.
  - **Resolution Criteria:** Model recognizable hanging garments (jackets, shirts, dresses) suspended on visible hangers hooked directly onto the closet rod, plus folded stacks with distinct layered fabric folds and matte textile shading.

- **M-02 — Blatant Low-Poly Faceting on Vases, Glassware, Lampshades, Sinks, and Primitive Props**
  - **Evidence:** `04_south_terrace_photo.png`, `07_wine_cellar_photo.png`, `10_staff_suite_photo.png`, `12_powder_room_photo.png`, `20_suite4_photo.png`, `22_closeup_lounge_marble.png`, `23_closeup_dining_walnut.png`, `31_terrace_cinematic_night.png`, `40_uncurated_pantry.png`, `cinematic_walkthrough.mp4` (`00:03.250`).
  - **Issue:** Visible 8–10 sided polygonal faceting appears on ceramic vases, bowls, wine glasses, decanter, powder-room vessel sink, and bedside lampshades; dining cutlery (`23`) consists of flat rectangular sticks; napkins/towels (`09`, `16`, `17`, `23`) look like glossy clay slabs; terrace fireplace flames (`04`, `31`) are crude faceted diamond/polygonal orange-white meshes beside octagonal rocks.
  - **Resolution Criteria:** Increase radial smoothness (≥ 48–64 segments with smooth normals and beveled rims) on all turned ceramics, glassware, sinks, and lampshades; add proper sculpted cutlery silhouettes and folded fabric towels/napkins; replace fireplace flames with soft volumetric/animated emissive fire shaders and organic lava stones.

- **M-03 — Uncapped Hollow Wall & Core Cutaway Sections in Architectural Model Mode**
  - **Evidence:** `34_model_cutaway_iso.png`, `interactive_features_demo.mp4` (`00:06.000`–`00:06.750`).
  - **Issue:** Horizontal cutaway slicing reveals hollow un-capped wall boxes, open double-wall perimeter column gaps, dark charcoal unlit interior voids in the elevator/stair core, and jagged sliced comb-like woodwork.
  - **Resolution Criteria:** Implement stencil-buffer or geometry-capped solid section poche caps (clean matte alabaster or architectural charcoal solid fill) on all sliced walls, structural columns, and core shafts so the cutaway reads like a precision laser-cut physical maquette.

- **M-04 — Jarring 1-Frame Skybox Pop / Background Flash During Mode Transition**
  - **Evidence:** `interactive_features_demo.mp4` (`00:07.000`).
  - **Issue:** Switching from Model Cutaway (`00:06.750`) to Top-Down Plan Overlay (`00:07.250`) flashes the Photorealistic panoramic skyscraper skybox and a giant circular grey disc around the apartment for one full frame before snapping to the off-white studio background.
  - **Resolution Criteria:** Synchronize scene background/skybox visibility with camera/mode state updates atomically within the same render tick (or apply a clean crossfade) so zero single-frame background pops occur during any mode or view transition.

- **M-05 — Unmotivated Circular Point-Light Specular Hotspots on Interior Stone/Marble**
  - **Evidence:** `05`, `06`, `09`, `10`, `11`, `12`, `16`, `25`, `28`, `29`, `37`, `cinematic_walkthrough.mp4` (`00:06.250`–`00:07.500`).
  - **Issue:** Invisible point lights cast sharp round white specular glare orbs directly onto marble backsplashes (most glaringly left of the gourmet grill in `05`, `06`, `25`, `28`, `29`), counters, travertine walls, and floors with no corresponding light fixtures.
  - **Resolution Criteria:** Replace bare floating point lights near glossy walls with physically placed recessed downlights/area lights or increase light source roughness/distance/masking so reflections correspond exclusively to visible architectural fixtures.

- **M-06 — Night Terrace Glass Balustrade Murky Tan Fog Discontinuity**
  - **Evidence:** `31_terrace_cinematic_night.png`.
  - **Issue:** The glass railing renders as a bright murky tan-brown hazy band across the lower cityscape, creating a stark artificial seam against the deep black night sky above the handrail.
  - **Resolution Criteria:** Fix glass balustrade transparency/reflection probe blending at night so the glass exhibits realistic dark low-opacity reflections and clean tint continuity with the night sky behind it.

- **M-07 — Unconvincing Spa Tub Water, Corner Faucet, and Matte Kitchen/Laundry Sinks**
  - **Evidence:** `17_master_bath_spa_photo.png`, `08_kitchen_photo.png`, `09_laundry_service_photo.png`, `12_powder_room_photo.png`, `cinematic_walkthrough.mp4` (`00:07.750`–`00:08.750`, `00:12.250`–`00:13.250`).
  - **Issue:** Whirlpool tub water (`17`) looks like a flat opaque cyan plastic sheet with zero depth, refraction, or gentle surface ripple, paired with a spindly corner faucet lacking mixer controls and crude peg-like jets; kitchen (`08`), laundry (`09`), and powder-room (`12`) sinks look like flat matte grey/stone recesses with no drains or metallic/porcelain sheen; kitchen oven (`08`) reads like a blank white cabinet door.
  - **Resolution Criteria:** Implement realistic translucent/refractive water shader with subtle surface ripples, depth absorption, and recessed metallic jets; add metallic/glazed ceramic sink materials with visible drains and strainers; model an authentic built-in oven glass door, control bezel, and proper faucet handles.

- **M-08 — Low-Resolution Blurry Daytime Exterior Panorama Clashing With Interior Sharpness**
  - **Evidence:** `01`, `03`, `04`, `05`, `14`, `15`, `17`, `18`, `19`, `20`, `23`, `27`–`30`.
  - **Issue:** The exterior coastal city backdrop appears noticeably soft, stretched, and pixelated adjacent to razor-sharp mullions and foreground wood textures, while `17` and `18` face washed-out featureless grey haze.
  - **Resolution Criteria:** Upgrade the exterior daytime panorama to crisp high-resolution imagery (or add subtle realistic depth-of-field/atmospheric perspective matched to interior sharpness) with consistent coastal horizon framing across all exterior-facing rooms.

---

### Moderate Defects

- **Mod-01 — Rigid Corrugated Slatted Curtains Lacking Fabric Drape**
  - **Evidence:** `02`, `03`, `14`, `15`, `18`, `20`, `24`, `35`.
  - **Issue:** Drapery panels appear as uniform extruded vertical sine-wave plastic ribs rather than softly gathered, light-filtering sheer/linen curtains.
  - **Resolution Criteria:** Model varied organic curtain folds with subtle translucency/subsurface scattering and realistic hem weighting.

- **Mod-02 — Ceiling Shading Banding / Horizontal Striping Artifacts**
  - **Evidence:** `13_corridor_gallery_photo.png`, `16_master_closet_photo.png`, `35_model_interior_living.png`, `39_uncurated_service_hall.png`, `cinematic_walkthrough.mp4` (`00:13.500`–`00:14.750`).
  - **Issue:** Distinct horizontal/diagonal light banding stripes run across corridor, closet, and interior maquette ceilings.
  - **Resolution Criteria:** Eliminate shadow-bias acne / lightmap texel striping or normal discontinuities on ceiling soffits so painted plaster ceilings shade smoothly.

- **Mod-03 — Cropped Artwork, Intruding Foreground Chair Backs, and Duplicated Suite Artwork**
  - **Evidence:** `14` vs `20` (same abstract artwork re-tinted), `18`, `19`, `20` (top of frames cropped; awkward chair backs poking into bottom corners), `12` (round mirror cropped at top, sconce crowding rim).
  - **Resolution Criteria:** Supply unique artwork per bedroom, adjust camera framing/chair placement to eliminate cropped frames and stray corner chair edges, and refine mirror/sconce spacing in `12`.

- **Mod-04 — Flat Daytime Wall Contrast, Unlit Bedroom Lamps, and Detached Night Duvet Shadow Seam**
  - **Evidence:** `01`–`03`, `13`, `16`, `19`, `20`, `26_master_night_photo.png`.
  - **Issue:** Daytime interior walls look somewhat flat/muddy grey with weak bounce fill; Suites 3 & 4 bedside lamps (`19`, `20`) are unlit matte grey unlike Suite 2 (`18`) & Master (`14`); night master bed (`26`) shows a thick dark floating shadow seam beneath the beige duvet edge.
  - **Resolution Criteria:** Strengthen indirect bounce lighting/AO grounding, ensure consistent warm emissive lamp styling across bedrooms, and seat duvet geometry cleanly onto the mattress.

- **Mod-05 — Open Sightline to Laundry Washing Machine From Formal Dining/Gourmet & Remaining Plants in Unfurnished View**
  - **Evidence:** `05`, `06`, `28`, `29` (washing machine visible on far left behind gourmet bar); `37_unfurnished_living.png` (potted plants remain visible in unfurnished state).
  - **Resolution Criteria:** Close or visually shield the service/laundry door from formal dining/gourmet sightlines, and toggle decorative plants off when switching to Unfurnished mode.

---

### Minor Defects

- **Min-01 — Simplified Terrace Stools, Barbecue Box, and Sparse Potted Foliage** (`01`, `04`, `06`, `31`): Plain smooth terracotta cylinders, boxy grey grill hood lacking realistic metallic interior/charcoal detail, and sparse stiff plant foliage.
- **Min-02 — Abrupt Hard Cuts in Walkthrough Video & Brief FPS Dip in Cutaway** (`cinematic_walkthrough.mp4` hard cuts every ~1.5 s; `interactive_features_demo.mp4` `00:06.000`–`00:06.75` brief dip to 52 FPS / ~1300 draw calls): Consider gentle cross-dissolves or continuous room-to-room motion and draw-call batching for cutaway mode.
- **Min-03 — Slight UI Top-Bar Crowding Over Master Suite in Top-Down Floorplan Overlay** (`36_floorplan_overlay_comparison.png`, `interactive_features_demo.mp4` `00:07.25`–`00:09.75`): Zoom out ~5% in top-down overlay preset so the entire apartment perimeter clears the top navigation bar comfortably.
