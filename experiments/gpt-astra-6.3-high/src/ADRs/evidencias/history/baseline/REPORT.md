# Forma · Mission report

**INCOMPLETE.** The offline apartment works in the tested Chrome configuration. Independent architecture and desktop interaction reviews passed. The visual quality gate failed. Performance on the specified Apple M3 Pro remains unverified.

Open the apartment (`index.html`) · Portable distribution (`Forma-offline.zip`) · Gallery (`gallery.html`) · 60-second tour (`tour.mp4`) · Controls recording (`controls.mp4`)

The HTML is 1,690,222 bytes, including its runtime dependencies. The portable ZIP is 952,605 bytes with instructions and the Three.js license. The evidence tree, including previous reviews, captures and raw data, occupies approximately 534 MiB. Release identifier `17e2be7ded672db166429ecf8490e374af8f76a18e879534c5496e3d8d8f4ac0`.

## Results

| Gate | Decision | Basis |
|---|---|---|
| 1 · Architecture (`architecture-release.md`) | Pass at source resolution | The browser model matches the trace. All 54 spans agree with the assumed scale. No printed measurements support a dimensional deviation calculation. |
| 2 · Image quality (`visual-release.md`) | Fail | Residence 6.20, Film 6.60 and Study 7.35 out of 10. Each needs 9.00 overall and at least 8.00 in every category. |
| 3 · Interaction (`ux-release.md`) | Pass in desktop Chrome | All nine style and navigation combinations, 27 room selections and 14 open/closed doorway checks exercised. Physical trackpad gestures remain unverified. |
| [4 · Technical](technical.md) | Pending | Verified offline build and instrumented on M3 Max. The required M3 Pro was unavailable. |

The source identifies a primary suite, three further suites on the west side, a staff room, bath and utility areas, and a stepped open social floor. The 27 destinations include subspaces. A four-neighbour flood reached every destination with furniture present and absent. Six shower interiors were separately checked with furniture present. Grid connectivity does not guarantee clipping-free motion for every continuous trajectory.

The plan contains no legible dimensions. The model uses 45 image pixels per metre, an inferred ceiling height of 2.85 m and eye height of 1.60 m. These figures and the orientations of several doors, glazing and fittings are assumptions. Refer to the measurement and opening tables (`fidelity.md`), aligned comparison (`overlay.png`), sections (`sections.png`) and register (`assumptions.md`). No survey-grade accuracy claim is made.

## Performance on the available computer

Chrome 159.0.8154.113, macOS 14.4.1, Apple M3 Max, 128 GiB. WebGL 2 with Metal ANGLE, 1920 × 1080, standard quality with antialiasing and shadow maps. The browser ran headless in offline mode. Each 60-second measured route follows a six-second warm-up. Other local review jobs could overlap. Intervals are browser animation timestamps in milliseconds. They do not establish physical presentation timing.

Style | Mean | Median | p95 | p99 | Maximum | FPS
---|---:|---:|---:|---:|---:|---:
| Residence | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 |
| Film | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 |
| Study | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 |

The instrumented readiness check took 2394.7 ms. A 66.6 ms interval occurred during Residence warm-up. The repeat switch check after prewarming recorded 36 intervals of 16.6–16.7 ms. See release distributions and resource counts (`performance-release.md`), raw timings (`benchmark-release.json`), switch samples (`switch-release.json`), retention samples (`retention.json`) and [technical interpretation](technical.md) for CPU submission, GPU timings, callback spacing and memory. GPU resident memory and long-term leak freedom remain unverified. Repeat the same scripts on an M3 Pro and verify physical presentation before closing Gate 4.

## Refinement history and remaining work

1. Initial architecture findings (`architecture1.md`) led to changes in perimeter glazing, spa compartments, lifts and shower access. The whitebox reassessment (`architecture2.md`) cleared the shell. Furnished review (`architecture3.md`) found an inaccessible shower and missing basin. Reassessment (`architecture4.md`) and release review (`architecture-release.md`) cleared both.
2. Early interaction review (`ux1.md`) identified moving-door collision mismatch and curtain grouping. Retest (`ux2.md`) and release traces (`regression/final.json`) show corrected behavior. The map marker still clamps off plan. Wait for the proximity prompt before using F. The wall visibility control cycles all walls as a group. The cutaway compresses walls and built-ins. The orthogonal plan comparison is separate from the perspective 3D camera.
3. Earlier visual reviews (`visual.md`) identified a black export, unstable overlapping faces, empty shower views, floating leaves and poor basin geometry. Rebuilt the export, separated coplanar surfaces, moved cameras, modeled stems and recessed basins, revised upholstery, changed lighting and added facade depth. Matched clips (`gallery/motion1.mp4`) and release review (`visual-release.md`) confirm the flicker fix. The earlier reports refer to images now under initial evidence (`gallery-initial/`) and second review (`pass2/`).
4. Remaining visual work includes grounding the fictional skyline, removing terrain stripes and a stray brass detail, improving cloth compression and surface response, separating chair shadows and place settings in Study, and reframing confined spaces. The tour uses short moving shots and fades. The final sequence overemphasizes wet rooms. Rebalance it toward the primary suite and repeat the blind review. Lighting uses approximations and an environment probe, with limited occlusion through walls. The premium realism objective is unmet.
5. [Technical review](technical.md) tracks the unoccupied-room contact shadow fix and first-use stalls. Prewarming transfers shader work to startup. All earlier performance evidence remains available, including first (`performance-1.md`), second (`performance-2.md`) and pre-release (`performance-final.md`) runs.

## Reproduction and supporting material

- Instructions (`README.md`), original requirements (`brief.md`), execution plan (`PLAN.md`), line-indexed matrix (`matrix.csv`), [asset register](assets.md) and interior design (`design.md`).
- Original (`plan.png`), projection (`projection.png`), canonical file (`model.json`), generator (`model.py`), collision geometry (`geometry.js`), scene (`scene.js`), application (`app.js`), interface (`shell.html`) and build (`build.mjs`).
- Geometry probes (`gate1.cjs`), access results (`regression/access.txt`), interaction suite (`ux.cjs`), benchmark (`benchmark.mjs`), gallery capture (`capture.mjs`), screencast (`demo.mjs`) and video checks (`video-check.txt`). The README covers auxiliary tools and dependencies.
