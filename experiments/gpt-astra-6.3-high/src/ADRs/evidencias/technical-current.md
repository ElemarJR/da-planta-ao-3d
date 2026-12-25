# Gate 4 • Independent technical assessment

**Pending.** The tested computer was a 128 GiB Apple M3 Max running macOS 14.4.1. Chrome 159.0.8154.113 used ANGLE Metal. The specified M3 Pro was unavailable. Headless requestAnimationFrame timestamps are a frame scheduling proxy. Actual physical presentation remains unverified.

## Build identity and launch

The standalone HTML is 19,782,278 bytes with SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`. A separate directory with source modules including pedestal.js and harbor.js, model, plan, shell, build script, package manifests and materials reproduced identical bytes via Node 25.2.1, `npm ci --prefer-offline --no-audit` and `node build.mjs`. Building needs development tools and potentially npm access. The built application opens directly from disk with no server.

An independent check (`embedded.json`) verified all thirteen JPEG assets, both tower PNGs and the original plan as base64 within that HTML. Each live image decoded in an offline Chrome session, including the four 2172 × 724 harbor and park backgrounds. The only browser request was for the local document. app.js runs the full opaque depth prepass and main pass for each shot. atmosphere.js takes 28 depth samples per shaded fragment using a screen-position-based rotation. daylight.js computes a 368 × 547 field from 64 rays per cell at startup. It approximates the contribution and direction of light from openings. The field does not respond to individual moving doors or drapes. The 1× default profile retains antialiasing, 2048² cached shadows, contact shading, environment illumination and the normal interface. The measured buffer was 1920 × 1080. No dynamic resolution reduction was observed.

## Defect history and retest

| ID | Severity and reproduction | Resolution criterion and reassessment |
|---|---|---|
| T1 | Moderate. Toggle furniture off and on. An earlier build kept residual furniture shadows. | The shader probe (`technical-check-release.json`) now detects a separate empty-room map with red sum 981953337 and restores the initial 933512944 sum. Resolved for the tested states. |
| T2 | Major. A half-closed door previously allowed passage near its fixed end. Sample 10 plan units from the pivot where the open door is clear. | The collision segment shrinks with the visible panel. All 13 eligible pivot probes blocked as required in the same test. |
| T3 | Moderate. On build e0f414e4 the first Walk transition stalled for 216.7–233.4 ms across three launches. | app.js waits for the Three.js loading manager before the interior and Study warm-up passes. Three fresh offline launches (`switch-release.json`) produced 36 switch intervals of 16.5–16.8 ms. The first Walk delay cleared the proposed ≤50 ms retest criterion in all three. |

Texture readiness and warm-up occur before interactive use. Browser and driver cache state was uncontrolled. The instrumented load event completed after 8389.2 ms and the readiness check after 8454.1 ms. The check includes source-plan decoding, an explicit render and two animation callbacks. Shader instrumentation logged 60 compile and 30 link submissions by then. No assumption of a cold driver or filesystem cache was made.

## Reproduction and timing method

Run from the directory containing the tested HTML and source code. New filenames preserve supplied evidence.

```sh
node mirror-check.mjs > mirrors-local.json
node check-sections.mjs > sections-local.json
node check-motion-water.mjs > water-local.json
node check-basins.mjs > basins-local.json
node check-pedestal.mjs > pedestal-local.json
node check-park.mjs > park-local.json
node check-harbor.mjs > harbor-local.json
node check-embedded.mjs > embedded-local.json
node technical-check.mjs > technical-local.json
node check-switch.mjs > switch-local.json
node check-retention.mjs > retention-local.json
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
node audit-timing.mjs benchmark-local.json > audit-local.json
```

The offline benchmark uses one six-second accelerated warm-up, one 60-second measured route and a six-second accelerated repeat for each treatment. It manually invokes the production shot, animation, UI and render functions each frame. The timed camera rotates and translates within 27 shots of different lengths with a mixture of direct cuts and fades between rooms. This does not validate collision-based travel through contiguous room boundaries. The script toggles the first door, lamp, curtain and blind twice each, sets night at 31 seconds and restores afternoon at 53 seconds. Actions may be outside the camera view.

Raw frames (`benchmark-release.json`) record route time, animation timestamp interval, CPU-side update and submission duration, asynchronous GPU elapsed query and actual callback arrival interval in ms. The GPU span includes the depth and color passes plus any nested reflection render. Timings overlap. The separate [measurement tables](performance-release.md) use nearest-rank percentiles and 1000 divided by mean animation interval for average FPS. Rendering, capture and test processes shared the computer during this cycle. For hardware acceptance, repeat on an otherwise idle M3 Pro and verify visible presentation through the compositor.

## T4 • Moderate in build 4703c441 • resolved in the paired retest

The earlier double vanity switched which panel reflected the room when the camera crossed the centerline. The second panel reverted to gray. The criterion was that both reflections should update together across this transition.

I ran mirror-check.mjs at the same two collision-clear positions as before. Compare x = 521.4 (`mirrors-521.4.jpg`) with x = 521.6 (`mirrors-521.6.jpg`), both at y = 72 and z = 239 looking toward y = 61 and z = 289. Both captures now show both live reflections. The render log (`mirror-check.json`) records the same 768 × 768 nested reflection target width and common center x = 521.5 in both cases. The probe sets a 960 × 540 viewport for these images. The performance run remains at 1920 × 1080.

mirrors.js now combines the two coplanar panels into one geometry. It guards nested draws and sets a reflection flag so the fragment shader bypasses the primary view's screen-space occlusion. The render loop also warms interior reflector views during startup. Other reflectors can be active at the same time, subject to distance and angle cutoffs. Planar reflections remain limited to full-wall interiors in Residence and Film. Surface centers at or beyond 160 plan units or outside the forward cone stop updating. The test covers the original defect. It does not establish continuity across all distance and angle boundaries.

## Harbor, park and Study backgrounds

The harbor probe (`harbor-check.json`) and reverse park probe (`park-check.json`) tested 42 combinations of view, hour and treatment. Both recorded shader inputs and framebuffer samples at three points on the horizon. In Residence, center RGB changed from (98,93,104) at 14 h to (113,118,137) at 21 h facing the harbor and from (59,83,107) to (34,29,29) facing the park. Film produced corresponding samples of (99,82,84) and (100,105,122) toward the harbor and (60,73,87) and (30,25,24) toward the park. Returning to 14 h restored the initial values. Study hid the exterior mesh and used a solid backdrop in both directions. The Study center pixel changed from (192,210,222) by day to (25,35,57) by night. The blended environment uses two directional pairs of backplates and simulated parallax. It does not model surrounding buildings as navigable geometry.

## Directed section cameras

The section probe (`sections.json`) recorded 72 states across all three treatments. It exercised nine directed interior views, an ordinary interior pose immediately after each, and returns through Fly, Model and Walk. Projection-matrix near distances matched camera properties within 0.000001 plan units. The three views with alternate near planes were IDs 8, 10 and 12 at distances 22, 21 and 30 respectively. The other six retained 0.6. Directed zoom ranged from 0.62 to 1.42. The following ordinary interior poses restored near 0.6, far 4800 and zoom 1. Fly, Model and Walk likewise restored default projection distances and zoom. The drawing buffer stayed at 1920 × 1080.

Three shots intentionally clip through foreground partitions. The production tour and benchmark use the same rule. A near plane ≥20 suppresses planar reflections for those three shots, and ≥27 suppresses the backdrop for ID 12. Based on shot weights these account for about 4.38 and 1.46 seconds respectively of the 60-second script. Results reflect this combination of directed section cuts and interior views. They cannot establish minimum pacing on a continuously reflective camera path.

## Pedestal and nearer towers

The pedestal and tower probe (`pedestal-check.json`) ran in a separate offline 960 × 540 session. The extruded display base appeared in Model, disappeared in Walk and Fly, and returned on re-entering Model for each treatment. pedestal.js places the support below floor level and draws its contact shadow on a board.

Both 1254 × 1254 tower PNGs decoded. In a separate diagnostic step, the probe temporarily unbound one active tower texture in memory, then restored it. It compared a 240 × 120 pixel area facing each tower in Free camera at 14 h and 21 h. In Residence and Film, 13145 to 13711 of the 28800 pixels changed. In Study zero pixels changed. Every restoration reproduced all original sample pixels. The benchmark itself ran without this diagnostic modification.

The towers are alpha-composited layers with a stronger parallax factor than the horizon. They are scenic elements and cannot be inspected as independent buildings in free flight.

## Countertop openings

The undermount basin check (`basins.json`) used Three.js raycasts against the actual visible standard-material meshes at five distinct sink locations. At each location the first surface hit by a vertical ray just outside the opening was at the nominal counter height. Samples inside the opening reached bowl surfaces 8.52–8.56 plan units below the countertop. The drain samples were 8.22 units below the top. This confirms actual recesses at the sampled points. It does not verify watertight geometry or every edge of the cutouts.

## Water and camera motion

The motion and water check (`motion-water.json`) observed WebGL shader source during offline startup. The submitted pool reflection shader contained the new spatial distortion and 0.46 opacity. Ripple distortion depends on projected coordinates. The shader has no elapsed-time input for autonomous waves. In the diagnostic 960 × 540 spa view, toggling only the water reflection material off changed 14574 pixels in Residence and 14573 in Film. Study showed zero changed pixels. All three returned exactly to the original frame after restoring the material. No app files were modified by the probe.

The same test sampled each of the 27 production shots at approximately 60 positions per second over the normal 108-second tour. None of 6495 positions triggered the furnished horizontal collision predicate. The largest within-shot translation step was 0.032 plan units rounded. Five shots started with a fade and five ended with one, including both endpoints of the entire tour. The remaining inter-shot transitions are direct cuts. The test does not assert continuity between cuts or verify camera clearance from every decorative mesh. FFprobe results (`motion-streams.txt`) show that the separate three motion samples each contain 60 H.264 frames at 1920 × 1080 and 30 FPS. These are two-second frame exports. Performance figures use the independent live measurements.

The WebGL probe also identified the new five-sample sharpening function in submitted harbor shader sources. The function is used for the four background plates and both tower textures. The count describes source-level lookups. Actual driver optimizations were not measured.

Gallery capture uses closely matched day and night compositions in several small spaces. In room 16, app.js starts both shots at the same eye point. capture.mjs subsequently changes aim and zoom and captures an overhead third view. Rooms 3, 4, 5, 6 and 23 adjust height and zoom for the night comparison. This narrows angular coverage even though the resulting views differ. Neither the shot count nor the motion test certifies the quality of individual compositions.

## Shader regression

The implementation team reported a GLSL error in the earlier df52feff build. I verified the corrected 5a7dc309 build only. The WebGL probe (`motion-water.json`) captures the actual LINK_STATUS of each linked program in a separate diagnostic launch. All 30 program links succeeded. Fifteen submitted shader sources included both the dining glass position and cast direction calculations. The shader estimates tabletop contact shadows analytically at fixed setting positions. This probe confirms compilation, linking and operation of the corrected shaders. It does not assess physical accuracy. Synchronous link status checks were confined to this diagnostic session, outside the benchmark.

## Retention and decision

Ten 243-frame retention routes (`retention.json`) included repeated changes to furniture, treatment and time of day. Post-GC JS usage increased from 6593300 to 7054016 bytes, including 8444 bytes of growth from sweep 8 to 10. Backing storage held at 237343805 bytes. Geometry, texture, program, DOM node and listener counts held at 107, 28, 27, 880 and 44. Resource counts were stable. The JS increase slowed. Long-term stability remains unverified.

The independent timing calculation (`timing-audit.json`) verified the HTML digest, three ≥60 s sweeps, ten scheduled operations each, at least one frame in every planned shot interval and statistics recomputed from raw frames. Residence averaged 16.689 ms (59.919 FPS). Five 33.2–33.4 ms intervals clustered between 53.164 and 53.365 seconds after the change back to daylight. GPU query durations for those frames were 17.48–25.54 ms. The cause remains unconfirmed on this shared host. Film and Study both averaged 16.666 ms and peaked at 16.8 ms. All three p99 values were 16.8 ms. No frame exceeded 50 ms and the maximum callback gap was 30.2 ms. No shader compile or link calls occurred during any sweep. Browser console and runtime error logs were empty.

The numerical pacing thresholds were met on this host. Recheck the Residence cluster with competing GPU workloads closed. Gate 4 remains pending on the M3 Pro.
