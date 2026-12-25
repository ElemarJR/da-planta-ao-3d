# Forma · Residence 04

**INCOMPLETE** · The apartment opens offline. The architecture and desktop interaction reviews passed. The independent visual gate remains below the required standard. The specified M3 Pro was unavailable for hardware acceptance.

R8 starting point (`history/r8/index.html`) · City by day and night (`vistas.html`) · Latest R16 (`index.html`) · R16 offline ZIP (`Forma-offline.zip`) · Compare revisions (`compare.html`) · Gallery (`gallery.html`) · Film tour (`tour.mp4`) · Controls demonstration (`controls.mp4`)

## Release

The self-contained HTML is 19,782,278 bytes. The portable ZIP with instructions and Three.js license is 14,533,649 bytes. The complete project including historical evidence occupies approximately 4,965 MiB. SHA-256 of the HTML is `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`.

## Independent verification

1. [Architecture passed at the resolution of the source](architecture-current.md). All 54 reference spans agree with the inferred scale. The source has no legible printed dimensions, so the 1% test has no applicable observations. The plan, trace and structural collision code stayed unchanged through the latest revision. All 27 destinations and six shower interiors remain reachable in the deployed model test (`regression/gate1.json`).
2. [Visual quality failed](visual-current.md). Each mode needs a weighted 9.0, every criterion at least 8.0, no substantially deficient room and no unresolved issue above minor. The following table records each independent review as issued. Critics judged rendered media. Scores are subjective and can vary across reviewers.
3. [Desktop interaction passed](ux-current.md). The browser regression (`regression/final.json`) covered nine style and navigation combinations. Access tests (`regression/access.txt`) exercised 14 doorways and furnished and empty layouts. The independent reviewer sampled 38,880 tour positions with doors open or closed. Physical trackpad gestures and exhaustive clearance for every object remain unverified.
4. [Technical review remains pending](technical-current.md). The available host was an M3 Max. The same acceptance run is required on an M3 Pro.

| Review | Residence | Film | Study | Other independent reviews |
|---|---:|---:|---:|---|
| Baseline (`history/baseline/visual-release.md`) | 6.20 | 6.60 | 7.35 | [Original report](history/baseline/REPORT.md) |
| R4 (`history/r4/visual-current.md`) | 6.25 | 6.45 | 7.35 | Plan (`history/r4/architecture-current.md`) · UX (`history/r4/ux-current.md`) · [Technical](history/r4/technical-current.md) |
| R5 (`history/r5/visual-current.md`) | 6.38 | 6.55 | 7.68 | Plan (`history/r5/architecture-current.md`) · UX (`history/r5/ux-current.md`) · Technical (`history/r5/technical-current.md`) |
| R6 (`history/r6/visual-current.md`) | 6.60 | 6.975 | 7.55 | Plan (`history/r6/architecture-current.md`) · UX (`history/r6/ux-current.md`) · [Technical](history/r6/technical-current.md) |
| R7 (`history/r7/visual-current.md`) | 6.40 | 6.60 | 7.85 | Plan (`history/r7/architecture-current.md`) · UX (`history/r7/ux-current.md`) · [Technical](history/r7/technical-current.md) |
| [R8](history/r8/visual-current.md) | 7.10 | 7.28 | 8.33 | Plan (`history/r8/architecture-current.md`) · [UX](history/r8/ux-current.md) · Technical (`history/r8/technical-current.md`) |
| R9 (`history/r9/visual-current.md`) | 6.78 | 7.05 | 7.90 | Plan (`history/r9/architecture-current.md`) · UX (`history/r9/ux-current.md`) · Technical (`history/r9/technical-current.md`) |
| R10 (`history/r10/visual-current.md`) | 7.25 | 7.60 | 7.75 | Plan (`history/r10/architecture-current.md`) · [UX](history/r10/ux-current.md) · Technical (`history/r10/technical-current.md`) |
| R11 (`history/r11/visual-current.md`) | 7.65 | 7.925 | 8.70 | Plan (`history/r11/architecture-current.md`) · [UX](history/r11/ux-current.md) · Technical (`history/r11/technical-current.md`) |
| [R12](history/r12/visual-current.md) | 7.25 | 7.425 | 8.65 | Plan (`history/r12/architecture-current.md`) · UX (`history/r12/ux-current.md`) · Technical (`history/r12/technical-current.md`) |
| R13 (`history/r13/visual-current.md`) | 7.35 | 7.50 | 8.50 | Plan (`history/r13/architecture-current.md`) · UX (`history/r13/ux-current.md`) · Technical (`history/r13/technical-current.md`) |
| R14 (`history/r14/visual-current.md`) | 7.35 | 7.55 | 8.10 | Plan (`history/r14/architecture-current.md`) · UX (`history/r14/ux-current.md`) · Technical (`history/r14/technical-current.md`) |
| [R15](history/r15/visual-current.md) | 7.90 | 8.10 | 9.00 | Plan (`history/r15/architecture-current.md`) · UX (`history/r15/ux-current.md`) · Technical (`history/r15/technical-current.md`) |
| [R16](visual-current.md) | 7.925 | 8.125 | 8.975 | [Plan](architecture-current.md) · [UX](ux-current.md) · [Technical](technical-current.md) |

## Changes and remaining work

- R4 added embedded photographic surface maps, a city panorama and depth-based contact shading. A first-entry stall remained. R5 moved warm-up after texture decoding and corrected the Rain shower camera clearance. The R4 accelerated Study repeat reached 83.3 ms. R5 recorded a 50 ms main frame interval and a 64 ms callback gap.
- R6 added planar reflections and further wet-room detailing. The reviewer reproduced an abrupt swap between vanity mirrors. R7 gave both panels one shared reflection pass and removed primary-camera occlusion from the reflected image. The matched test (`mirror-check.json`) checks the crossing. R7 also revised window trim and the daylight field. The terrace walk (`history/r7/ux-current.md`) exposed missing furniture collisions.
- R8 added collision bounds for the planter and two tables. The retest (`regression/ux-planter.txt`) records the stops and the different behavior with furniture removed. It also introduced continuous draped bedding, localized bedside light, material-dependent window highlights and elevated shots for confined bathrooms.
- R9 replaced the repeated bedroom treatments with different headboards, artwork, lighting and bedding, separated the layers of the staff bed and simplified the dining pendant. The night backdrop uses the same facade positions with selective window light. Angled room views replace the overhead tour shots. The section probe (`sections.json`) checks that the camera, ceiling and lights return to their normal state.
- R10 branched from the archived R8 model. It introduced a new waterfront skyline with matching evening lighting, reworked the bed textiles, aligned the dining light and updated bathroom inspection angles. Nine room labels after section exits needed correction.
- R11 corrected the room labels, added the park district opposite the waterfront, refined camera clipping and realigned the dressing bench with the plan. The junction between city views remained visible.
- R12 introduced foreground towers at the junctions, separated the shower fittings, softened worktop lighting and added a presentation base under the model. Reviewers flagged sunlight leaks, shallow sinks and tight framing.
- R13 lets the ceiling cast shadows in the enclosed view. Recessed basins, adjusted textile folds, separate salon table settings, more clearance around the dressing bench and wider model framing address specific review findings.

- R14 added a continuous pedestal to the bath filler, a fluted stone wall, ledge and rippled reflection. It revised cushion compression, chair feet, rug patterns, localized lighting and views of the hand shower, staff bedroom and entrance. The tour uses direct cuts within each section.

- R15 separated the footprints of the glasses and cutlery, shaped the stemware and wine to match, added individual fork tines and knife blades, and adjusted daylight and powder-room light. Wider framing includes the staff bed and the entry to the compact rooms. Some night views closely match the corresponding daytime angle. An edge filter adds local contrast to distant details. It cannot recover detail beyond the underlying image resolution.

- R16 narrowed the sky blend that had duplicated a balcony beside the tower. The day and night comparison (`junction.html`) uses the original R15 and R16 captures. It also updated the sunlight angle, added contact shadows for the dining settings, separated the woven terrace chairs from the indoor upholstery and re-framed three bathroom views. R15 Study passed its independent visual review. Each revision receives a new assessment.
- The initial R16 shader failed to compile because it used a reserved identifier. The [failed render audit](gate1-initial/architecture.md) and diagnostic output (`regression/initial-shader-error.txt`) are preserved. The identifier changed, the application was rebuilt, and all four checks were restarted on the corrected version.

The R16 critic rated the city separately at 8.5/10. Residence scored 7.925, Film 8.125 and Study 8.975. These are unrounded weighted scores. Study is 0.025 short of the requirement. The same build must pass all three reviews.

Remaining visual work includes daylight falloff in the suite and dining room, the pacing of the bathroom shots, glass rims and optical response at the dining table, variation and shading in upholstery, and the service threshold framing. The [current visual review](visual-current.md) identifies the views and tests needed to close each issue. The Powder room also has a minor crop when the controls are visible. Exact hardware acceptance is blocked by the lack of an M3 Pro in the available environment. Recheck the timing and visual impact of any additional geometry and optical effects on that device.

The Residence timing trace includes five 33.2–33.4 ms intervals after the daylight switch. All three treatments met the numerical frame-time limits on this M3 Max. The same workload remains unverified on the M3 Pro.

The lateral terrace test (`lateral.mp4`) moves the camera across 64 plan units (about 1.42 m) in daylight, then reverses the path at night. See camera positions (`lateral.json`). Boats and their wakes remain fixed. The water and motion checks (`motion-water.json`) concern the bath reflection and the guided tour.

Download the apartment and city views (`Forma-Cidade.zip`) or watch the 25-second city film (`cidade.mp4`). The six city views (`vistas.html`) compare the same camera poses at 14:00 and 21:00. Camera coordinates and build digest (`views.json`), offline tests (`views-check.txt`) and extracted archive test (`city-offline.json`) accompany the images. These are captures of Residence. Study keeps a neutral background for the architectural model.

The fictional city uses layered images with limited parallax. The towers have no navigable interiors or animated traffic. The daylight field approximates visibility through the static plan. Dynamic blinds and doors do not rebake it. Planar reflections have angle and distance limits. See [design notes](design.md) and [asset provenance](assets.md). Earlier cycle logs include an interrupted browser launch in R6. The retained reports and recordings document the subsequent rerun.

## Measured performance

Offline headless Chrome 159 on macOS 14.4.1 with Metal, M3 Max and 128 GiB. Each mode used a 1920 × 1080 buffer, 6 seconds of warm-up, 60 seconds of timed movement and interactions and a 6-second accelerated repeat. Capture and verification jobs ran concurrently during parts of the exercise. Animation timestamps measure browser scheduling. Callback arrival gaps are measured separately. Neither certifies actual display presentation.

| Mode | Average FPS | Mean ms | p99 ms | Max ms | Max callback gap ms |
|---|---:|---:|---:|---:|---:|
| Residence | 59.919 | 16.689 | 16.80 | 33.40 | 30.20 |
| Film | 60.002 | 16.666 | 16.80 | 16.80 | 18.70 |
| Study | 60.002 | 16.666 | 16.80 | 16.80 | 22.70 |

See [load, CPU, GPU, memory and distributions](performance-release.md), raw timings (`benchmark-release.json`), independent recomputation (`timing-audit.json`), switch tests (`switch-release.json`), sky transitions (`harbor-check.json`), retention (`retention.json`) and embedded asset checks (`embedded.json`). Repeat the standalone benchmark on the specified hardware before closing Gate 4.

## Project guide

[Launch, build and verification instructions](README.md) · [Original brief](brief.md) · Requirements matrix (`matrix.csv`) · [Plan of work](PLAN.md) · Canonical model (`model.json`) · Floor plan (`plan.png`) · Overlay (`overlay.png`) · Sections (`sections.png`) · [Room and opening measurements](fidelity.md) · [Assumptions](assumptions.md) · Video checks (`video-check.txt`) · Offline gallery test (`gallery-check.json`) · Performance by revision (`history/performance.md`)

The source has no elevation or compass. The reconstruction assumes 45 image pixels per metre, a 2.85 m ceiling and a 1.60 m walking eye height. Door mechanisms, interior finishes and surroundings are inferred. The gallery uses actual application renders, including cutaway inspection angles. The 60-second film samples the 108-second tour path. Use the live controls recording for interaction evidence and benchmark logs for performance.
