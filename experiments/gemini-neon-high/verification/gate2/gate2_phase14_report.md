# Gate 2 Independent Visual Quality Audit Report (Phase 14)

- **Auditor:** Independent Blind Visual Critic (`d4b31f89-50b8-4f4d-a4da-9c3ed4ddf470`)
- **Date:** 2026-12-25
- **Inputs Audited:** All 40 gallery PNGs (`2560×1440`) + `cinematic_walkthrough.mp4` (`15s`, 1080p) + `interactive_features_demo.mp4` (`10s`, 1080p) — 100% blind (zero source code/docs read).

## 1. Verdict: **FAIL**

While the **Architectural Model Mode** achieves a museum-grade maquette standard (**9.28 / 10**, passing all criteria) and the primary social spaces in **Photorealistic** and **Cinematic** modes (Living Room, Formal Dining, Wine Cellar, Gallery Corridor, and Night/Golden-Hour vistas) are genuinely impressive, the build **fails Gate 2** due to:
- **Mode 1 (Photorealistic)** scoring **7.85 / 10** (below 9.0, with three criteria below 8.0),
- **Mode 2 (Cinematic)** scoring **8.30 / 10** (below 9.0, with one criterion below 8.0),
- **Substantial visual deficiencies in multiple secondary rooms** (Social Hall, Staff Suite, Bath 2, Master Walk-in Closet, Chef's Kitchen, Laundry, Walk-In Dry Pantry), and
- **8 unresolved defects above Minor severity** (1 Critical, 3 Major, 4 Moderate).

---

## 2. Per-Mode Weighted Score Tables

### Mode 1: Photorealistic (`01`–`26`, `36`–`40`; Photorealistic segments of both videos)

| Criterion | Weight | Score (/10) | Weighted | Key Pixel / Timestamp Evidence |
|---|---:|---:|---:|---|
| 1. Overall aesthetic quality | 20% | 7.8 | 1.560 | Hero social rooms (`01`–`03`, `05`, `07`, `12`–`15`, `22`–`26`) look polished and luxury-grade, especially night renders (`24`–`26`). Pulled down significantly by broken/cramped secondary room shots (`08`–`11`, `16`, `21`, `40`). |
| 2. Lighting and shadows | 20% | 8.3 | 1.660 | Clean daylight/night balance, soft marble shadows, warm cove glow, no ceiling banding (`01`, `05`, `13`, `24`–`26`). Penalized for green-orange specular orb on service elevator door (`39`), dim/flat gray headboard walls in Suites 2–4 (`18`–`20`), dark SSAO corner halos (`10`, `40`), glowing tub base (`17`), and unframed white ceiling light panel clipping shower frame (`21`). |
| 3. Materials and surface quality | 15% | 8.2 | 1.230 | Strong Calacatta marble, walnut grain (`22`, `23`), woven rugs, brass, travertine, accurate mirror reflection (`12`), and wine glass/labels (`07`). Penalized for invisible wardrobe glass doors (`16`), flat matte-black BBQ box & red ember slab (`06`), zero-depth matte kitchen sink (`08`), plain untextured cylinder inside pantry canister (`40`), and flat flame sprites (`04`). |
| 4. Furniture and geometric detail | 15% | 7.6 | 1.140 | Strong hero furniture (Eames chairs, fluted dining table, sculptural sofa, wine cellar). Penalized for floating brass bar handles & flat extruded hanging clothes (`16`), un-cut/shallow kitchen sink & crude primitive espresso machine (`08`), rigid sharp-edged pillows/bedding (`04`, `14`, `18`–`20`), faceted vases (`22`, `40`), and surface-mounted black shower niche (`21`). |
| 5. Composition and interior design | 15% | 6.8 | 1.020 | Cohesive coastal-modern aesthetic and well-differentiated guest suites (`18`–`20`), but severely undermined by obstructed/misplaced camera in Social Hall (`11`), cropped Staff Suite (`10`), cramped shower-corner Bath 2 (`21`), blank-wall Laundry (`09`), tight Kitchen/Master Bath crops (`08`, `17`), and repeated generic vase silhouettes across 8+ rooms. |
| 6. Visual coherence | 10% | 8.0 | 0.800 | Exact spatial fidelity to floor plan (`36`) and clean unfurnished mode (`37`). Broken in spots by floating closet handles (`16`), clipping Bath 2 ceiling light box (`21`), flat sink (`08`), and specular orb (`39`). |
| 7. Temporal stability and visual artifacts | 5% | 8.8 | 0.440 | Clean anti-aliasing and flicker-free playback in `cinematic_walkthrough.mp4` (`00:00.0`–`00:09.0`) and `interactive_features_demo.mp4` (`00:00.0`–`00:01.5`, `00:03.25`–`00:04.75`, `00:07.0`–`00:09.5`); smooth furniture toggle & overlay fade. Minor deduction for sub-30 FPS HUD telemetry (`13–27 FPS`). |
| **Total Weighted Score** | **100%** | — | **7.85 / 10** | **FAIL** (`< 9.0` overall; 3 criteria `< 8.0`) |

---

### Mode 2: Cinematic (`27`–`31`; `cinematic_walkthrough.mp4` `00:09.25`–`00:15.0`; `interactive_features_demo.mp4` `00:01.75`–`00:03.0`)

| Criterion | Weight | Score (/10) | Weighted | Key Pixel / Timestamp Evidence |
|---|---:|---:|---:|---|
| 1. Overall aesthetic quality | 20% | 8.4 | 1.680 | Evocative golden-hour and night moods in `27`, `28`, `29`, `31`, and gallery corridor (`00:13.5`–`00:14.5`). Held back by floating closet handles (`00:11.0`–`00:11.5`), clipping white mesh fin & blown-out highlights in `30`, and flat flame billboards (`31`). |
| 2. Lighting and shadows | 20% | 8.5 | 1.700 | Rich warm raking sun (`27`–`29`), restrained pendant bloom, atmospheric night coastline (`31`, `interactive_features_demo.mp4` `00:02.5`–`00:03.0`). Penalized for overexposed cream headboard/sheets/wall in `30`, harsh rectangular specular band on BBQ hood (`29`), and glowing white tub base (`00:12.0`–`00:13.0`). |
| 3. Materials and surface quality | 15% | 8.3 | 1.245 | Warm walnut, marble, brass, and glass sheen shine in `27`–`29`. Penalized for invisible closet door glass (`00:11.0`–`00:11.5`), matte-black BBQ / flat embers (`29`), flat fire sprites (`31`), and washed-out fabric contrast (`30`). |
| 4. Furniture and geometric detail | 15% | 7.8 | 1.170 | Penalized for floating brass closet handles + flat hanging garments (`00:11.0`–`00:11.5`), unexplained white curved fragment clipping bottom edge of `30_master_cinematic.png`, cramped terrace loveseat/boxy pillows (`31`), and angular master bedding (`30`). |
| 5. Composition and interior design | 15% | 8.6 | 1.290 | Strong cinematic framing and depth in `27`, `28` (effective foreground foliage framing), `29`, `31`, and corridor (`00:13.5`–`00:14.5`). Minor deductions for tight tub-only Master Bath framing (`00:12.0`–`00:13.0`) and bottom-edge clipping object in `30`. |
| 6. Visual coherence | 10% | 8.0 | 0.800 | Strong lighting/skybox harmony across sunset and night presets, disrupted by floating closet handles (`00:11.0`), clipping fin (`30`), and abrupt mid-shot daylight-to-sunset pop (`00:09.000` → `00:09.250`). |
| 7. Temporal stability and visual artifacts | 5% | 8.3 | 0.415 | Smooth camera motion and clean mode switches (`interactive_features_demo.mp4` `00:01.75`–`00:03.0`). Penalized for mild moiré on vertical wood slats (`30`) and abrupt un-blended lighting jump mid-dolly in `cinematic_walkthrough.mp4` (`00:09.250`). |
| **Total Weighted Score** | **100%** | — | **8.30 / 10** | **FAIL** (`< 9.0` overall; 1 criterion `< 8.0`) |

---

### Mode 3: Architectural Model (`32`–`35`, `36` context; `interactive_features_demo.mp4` `00:05.0`–`00:06.75`)
*(Scored against a premium physical architectural maquette standard)*

| Criterion | Weight | Score (/10) | Weighted | Key Pixel / Timestamp Evidence |
|---|---:|---:|---:|---|
| 1. Overall aesthetic quality | 20% | 9.4 | 1.880 | Museum-grade maquette aesthetic across isometric (`32`), orthographic plan (`33`), half-cutaway (`34`), and interior maquette (`35`). Refined basswood + museum-board + slate-grey palette. |
| 2. Lighting and shadows | 20% | 9.2 | 1.840 | Soft diffused gallery lighting, clean ambient occlusion, gentle studio shadows on grid plinth (`32`–`34`) and interior cove (`35`). Only minor note: slightly crisp cast shadow boundary on plinth in `33`. |
| 3. Materials and surface quality | 15% | 9.3 | 1.395 | Highly tactile matte basswood grain, off-white foamboard walls, matte slate accents, and frosted translucent glazing (`32`, `34`, `35`). |
| 4. Furniture and geometric detail | 15% | 9.1 | 1.365 | Crisp, legible miniature furniture across all 24 rooms (`32`, `34`), accurate central stairwell, clean cutaway wall caps (`34`), and cohesive frosted trees/pendants/props in interior model view (`35`). |
| 5. Composition and interior design | 15% | 9.4 | 1.410 | Well-balanced framing across `32`–`35`; zero overlapping room/dimension labels in `33` with clean scale bar & north arrow; exact floorplan registration in `36`. |
| 6. Visual coherence | 10% | 9.4 | 0.940 | Seamless visual identity linking exterior isometric, cutaway, orthographic diagram, and interior maquette (`32`–`35`), and exact alignment with the original architectural plan (`36`). |
| 7. Temporal stability and visual artifacts | 5% | 9.0 | 0.450 | Smooth, artifact-free orbit and cutaway transitions in `interactive_features_demo.mp4` (`00:05.0`–`00:06.75`) with zero z-fighting or popping. Minor deduction for sub-30 FPS HUD telemetry readout (`17–21 FPS`). |
| **Total Weighted Score** | **100%** | — | **9.28 / 10** | **PASS** (`>= 9.0` overall; all criteria `>= 9.0`) |

---

## 3. Gate 2 Acceptance Threshold Summary

| Acceptance Criterion | Requirement | Observed Result | Status |
|---|---|---|---|
| Mode 1 (Photorealistic) Weighted Score | `>= 9.0 / 10` | **7.85 / 10** | **FAIL** |
| Mode 2 (Cinematic) Weighted Score | `>= 9.0 / 10` | **8.30 / 10** | **FAIL** |
| Mode 3 (Architectural Model) Weighted Score | `>= 9.0 / 10` | **9.28 / 10** | **PASS** |
| Minimum Individual Criterion (All Modes) | `>= 8.0 / 10` | Mode 1: **6.8** (Comp), **7.6** (Detail), **7.8** (Aesthetic); Mode 2: **7.8** (Detail); Mode 3: **9.0** | **FAIL** |
| Room-Level Visual Completeness | No room with substantial deficiencies | Deficiencies in Social Hall (`11`), Staff Suite (`10`), Bath 2 (`21`), Master Closet (`16`), Kitchen (`08`), Laundry (`09`), Pantry (`40`) | **FAIL** |
| Defect Severity Gate | Zero Critical / Major / Moderate defects | **1 Critical, 3 Major, 4 Moderate**, 2 Minor | **FAIL** |

---

## 4. Prioritized Defect Register

### Critical Severity

- **D-01 [CRITICAL] — Severely Obstructed / Misplaced Camera in Social Hall**
  - **Evidence:** `11_social_hall_powder_photo.png`
  - **Description:** ~75% of the frame is consumed by a tightly cropped close-up of the bottom half of a wall-mounted abstract painting, with only a narrow strip of baseboard and marble floor below. None of the Social Hall volume, console table, elevator gallery, or Powder Room doorway is legible.
  - **Resolution Criteria:** Reposition and widen the Social Hall camera waypoint to capture a clear architectural composition showing the elevator gallery/vestibule, console table, full framed artwork with proper wall margins, and sightline toward the Powder Room entrance with zero cropping or wall/object obstruction.

### Major Severity

- **D-02 [MAJOR] — Floating Brass Wardrobe Handles & Invisible Glass Doors in Master Walk-in Closet**
  - **Evidence:** `16_master_closet_photo.png`; `cinematic_walkthrough.mp4` (`00:11.000`–`00:11.500`)
  - **Description:** Four vertical brushed-brass bar handles hover in mid-air in front of the open walnut wardrobe bays (overlapping hanging jackets and oak shelves) with no visible glass panes, door frames, edge bevels, or Fresnel reflections. Behind them, the hanging garments are flat, uniform extruded wedges with no collar, shoulder, or fabric drape detail.
  - **Resolution Criteria:** Either add visibly framed tinted/smoked glass wardrobe doors with clear perimeter profiles and Fresnel specular reflection so the brass handles are physically anchored, or remove the floating handles altogether for an open luxury boutique closet. Upgrade hanging garments to sculpted 3D draped silhouettes with varied lengths, shoulders, and collars.

- **D-03 [MAJOR] — Severely Cramped / Cropped Camera Framing & Bath 2 Ceiling Clipping in Secondary Rooms**
  - **Evidence:** `10_staff_suite_photo.png`, `21_bath2_photo.png`, `09_laundry_service_photo.png` (and tight downward crops in `08_kitchen_photo.png`, `17_master_bath_spa_photo.png`)
  - **Description:**
    - `10_staff_suite_photo.png`: Camera stares straight into the upper headboard recess, slicing off the top of the painting, the entire bed mattress and floor, and most of the nightstand; dark SSAO creases accentuate the tight framing.
    - `21_bath2_photo.png`: Camera is trapped inside the shower corner looking upward at bare travertine tile, cropping the rain showerhead and hiding the vanity, mirror, toilet, and floor entirely. An unframed glowing white ceiling panel (`x=20%–47%, y=0%–7%`) clips into the brass shower glass frame, and the black-backed shower niche protrudes proud from the tile rather than sitting recessed.
    - `09_laundry_service_photo.png`: Awkward narrow view dominated by a blank left wall and bare counter, cropping off the washing machine at the bottom-right corner.
  - **Resolution Criteria:** Re-stage camera positions/FOVs for Staff Suite (`10`), Bath 2 (`21`), Laundry (`09`), Kitchen (`08`), and Master Bath (`17`) so each shot cleanly showcases the room's primary architectural fixtures, floor plane, and furnishings without awkward cropping. Fix the clipping white ceiling panel in Bath 2 and properly recess the tiled shower niche.

- **D-04 [MAJOR] — Un-Cut / Zero-Depth Kitchen Double Sink & Crude Espresso Machine**
  - **Evidence:** `08_kitchen_photo.png`; `cinematic_walkthrough.mp4` (`00:08.000`–`00:08.750`)
  - **Description:** The kitchen double sink basins appear nearly flush with the marble countertop (~2 cm shallow flat pale-grey plane with no drain strainers, recessed stainless walls, or basin depth), reading as missing countertop cutout / Z-occlusion. On the left counter, the espresso machine is built from crude primitives (plain box, wood slab, faceted cylinder group head, stick portafilter without basket/spouts, simplistic white cups).
  - **Resolution Criteria:** Cut a true recessed basin opening into the kitchen countertop slab with deep brushed-stainless (or sculpted ceramic) basins, curved corners, and metallic drain baskets. Replace or refine the espresso machine and cups with properly detailed silhouettes and smooth curved geometry.

### Moderate Severity

- **D-05 [MODERATE] — Clipping Cream Mesh Fragment, Highlight Blowout & Slat Moiré in Cinematic Master Suite**
  - **Evidence:** `30_master_cinematic.png` (bottom center-right `x=59%, y=93%–100%`; right slat wall; headboard/sheet highlights)
  - **Description:** An unexplained pointed white/cream curved fin protrudes at the bottom edge of `30_master_cinematic.png` near the bed base/nightstand. Additionally, golden-hour exposure slightly blows out detail on the cream headboard, white sheet fold, and back wall, and subtle moiré bands appear along the right vertical wood slats.
  - **Resolution Criteria:** Identify and remove/re-seat the stray clipping mesh visible at the bottom edge of `30_master_cinematic.png`. Rebalance golden-hour tone mapping/exposure in the Master Suite to preserve highlight separation on cream upholstery/bedding and improve mipmapping/anisotropic filtering on the wood slat wall.

- **D-06 [MODERATE] — Unnatural Specular Orb on Service Elevator Door & Low-Detail Pantry Assets**
  - **Evidence:** `39_uncurated_service_hall.png` (`x=37%, y=25%`), `40_uncurated_pantry.png`
  - **Description:** A bright yellow-green circular specular orb/hotspot appears unnaturally on the dark wood service elevator door in `39`. In `40`, the glass storage canister encloses an untextured solid dark-grey cylinder with a jagged/tessellated rim seam on the shelf, stacked plates read as flat untextured grey discs, vases show vertical polygonal faceting, the ceramic bowl has a center pole pinch dot, and heavy dark SSAO halos line the shelf corners.
  - **Resolution Criteria:** Eliminate the point-light/envmap specular orb artifact on the service elevator door (`39`). In the pantry (`40`), add textured contents (e.g., coffee beans/pasta/grains) and smooth glass geometry to canisters, increase lathe smoothness on ceramic bowls/vases/plates, and soften SSAO radius/intensity to remove dark corner halos.

- **D-07 [MODERATE] — Flat Billboarded Terrace Fire, Blocky BBQ Hood/Embers & Rigid Bedding Geometry**
  - **Evidence:** `04_south_terrace_photo.png`, `31_terrace_cinematic_night.png`, `06_gourmet_bar_photo.png`, `29_gourmet_cinematic.png`, `14_master_suite_a_photo.png`, `18_suite2_photo.png`–`20_suite4_photo.png`
  - **Description:**
    - Terrace (`04`, `31`): Linear fireplace flames read as flat sprites over a solid red glowing strip; the loveseat is wedged tightly wall-to-wall with sharp polygonal trapezoidal pillows; left sliding door mullion/curtain hems sit slightly above the floor.
    - Gourmet BBQ (`06`, `29`): Matte-black hood lacks metallic surface subtlety (showing a hard rectangular reflection in `29`), and embers are represented as a flat bright orange-red rectangle.
    - Bedrooms (`14`–`15`, `18`–`20`): Duvets, bed runners, and pillows have stiff, angular polygonal folds/edges; gray headboard walls in Suites 2–4 feel slightly dim/flat relative to the bright exterior windows.
  - **Resolution Criteria:** Upgrade terrace flames to layered volumetric/soft-blended embers and glowing charcoal beds, give the loveseat slight breathing clearance with plush pillows, and ground the sliding door track/curtains. Add textured glowing charcoal/ash beds and refined brushed dark-metal shading to the BBQ (`06`, `29`). Smooth bedding drapery and pillow meshes and add subtle warm fill/bounce light on Suites 2–4 headboard walls.

- **D-08 [MODERATE] — Abrupt Mid-Shot Lighting Mode Switch in `cinematic_walkthrough.mp4`**
  - **Evidence:** `cinematic_walkthrough.mp4` (`00:09.000` → `00:09.250`)
  - **Description:** Although rendering is temporally clean, the Master Suite dolly clip snaps instantaneously from Daylight Photorealistic to Golden Hour Cinematic mid-motion without a crossfade or smooth lighting transition, creating a jarring editorial pop.
  - **Resolution Criteria:** Either split the lighting mode change cleanly across a deliberate scene transition / crossfade or interpolate exposure/sky/lighting smoothly over 0.5–1.0 seconds so there is no mid-shot pop.

### Minor Severity

- **D-09 [MINOR] — Repeated Generic Props, Stiff Potted Foliage & Bright Master Tub Underside**
  - **Evidence:** `01`–`03`, `05`, `08`, `12`–`15`, `17`, `21`, `22`, `27`, `40`; `cinematic_walkthrough.mp4` (`00:12.0`–`00:13.0`)
  - **Description:** Identical white/terracotta vase meshes recur across 8+ rooms; the Powder Room botanical painting (`12`) duplicates the first Gallery Corridor painting (`13`); indoor potted trees (`01`, `05`, `27`) show stiff flat leaf cards; and the curved white underside of the Master Bath soaking tub (`17`, `00:12.0`–`00:13.0`) exhibits an overly bright blown-out band.
  - **Resolution Criteria:** Diversify tabletop/niche accessories and replace the duplicated botanical artwork, add denser curved leaf clusters to potted trees, and tone down the specular/emissive brightness on the Master Bath tub apron.

- **D-10 [MINOR] — Sub-30 FPS Capture Telemetry in UI Demo & Minor Model Plinth Shadow Edge**
  - **Evidence:** `38_full_ui_showcase.png` (`23 FPS`), `36_floorplan_overlay_comparison.png` (`27 FPS`), `interactive_features_demo.mp4` (`13–23 FPS` HUD readout); `33_model_topdown_dims.png`
  - **Description:** While recorded video playback is visually smooth and artifact-free, the on-screen performance badge displays `13–27 FPS` (`700–1100` draw calls) during 2560×1440 capture. In `33`, the exterior shadow edge cast on the studio floor plinth is slightly crisp.
  - **Resolution Criteria:** Optimize draw-call batching/instancing (or capture on full GPU acceleration) so real-time interactive HUD telemetry sustains `>= 30–60 FPS`, and optionally soften the orthographic model plinth shadow falloff slightly.
