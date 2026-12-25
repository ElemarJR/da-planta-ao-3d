# Gate 4 • Independent technical assessment

**Pending.** The tested computer was a 128 GiB Apple M3 Max running macOS 14.4.1. Chrome 159.0.8154.113 used ANGLE Metal. The specified M3 Pro was unavailable. Headless requestAnimationFrame timestamps are a frame scheduling proxy. Actual physical presentation remains unverified.

## Build identity and launch

The standalone HTML is 11,035,608 bytes with SHA-256 `063ec4ca621adadf2b74db788befd1f6d680f8627cda6bb98005d221ec18864a`. A separate directory with source modules including harbor.js, model, plan, shell, build script, package manifests and materials reproduced identical bytes via Node 25.2.1, `npm ci --prefer-offline --no-audit` and `node build.mjs`. Building needs development tools and potentially npm access. The built application opens directly from disk with no server.

An [independent check](embedded.json) verified all eleven JPEG assets and the original plan as base64 within that HTML. Each live image decoded in an offline Chrome session, including both 2172 × 724 harbor backgrounds. The only browser request was for the local document. app.js runs the full opaque depth prepass and main pass for each shot. atmosphere.js takes 28 depth samples per shaded fragment using a screen-position-based rotation. daylight.js computes a 368 × 547 field from 64 rays per cell at startup. It approximates the contribution and direction of light from openings. The field does not respond to individual moving doors or drapes. The 1× default profile retains antialiasing, 2048² cached shadows, contact shading, environment illumination and the normal interface. The measured buffer was 1920 × 1080. No dynamic resolution reduction was observed.

## Defect history and retest

| ID | Severity and reproduction | Resolution criterion and reassessment |
|---|---|---|
| T1 | Moderate. Toggle furniture off and on. An earlier build kept residual furniture shadows. | The [shader probe](technical-check-release.json) now detects a separate empty-room map with red sum 981953337 and restores the initial 935350009 sum. Resolved for the tested states. |
| T2 | Major. A half-closed door previously allowed passage near its fixed end. Sample 10 plan units from the pivot where the open door is clear. | The collision segment shrinks with the visible panel. All 13 eligible pivot probes blocked as required in the same test. |
| T3 | Moderate. On build e0f414e4 the first Walk transition stalled for 216.7–233.4 ms across three launches. | app.js waits for the Three.js loading manager before the interior and Study warm-up passes. [Three fresh offline launches](switch-release.json) produced 36 switch intervals of 16.6–16.8 ms. The first Walk delay cleared the proposed ≤50 ms retest criterion in all three. |

Texture readiness and warm-up occur before interactive use. Browser and driver cache state was uncontrolled. The instrumented load event completed after 6309.4 ms and the readiness check after 6429.6 ms. The check includes source-plan decoding, an explicit render and two animation callbacks. Shader instrumentation logged 56 compile and 28 link submissions by then. No assumption of a cold driver or filesystem cache was made.

## Reproduction and timing method

Run from the directory containing the tested HTML and source code. New filenames preserve supplied evidence.

```sh
node mirror-check.mjs > mirrors-local.json
node check-sections.mjs > sections-local.json
node check-harbor.mjs > harbor-local.json
node check-embedded.mjs > embedded-local.json
node technical-check.mjs > technical-local.json
node check-switch.mjs > switch-local.json
node check-retention.mjs > retention-local.json
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
node audit-timing.mjs benchmark-local.json > audit-local.json
```

The offline benchmark uses one six-second accelerated warm-up, one 60-second measured route and a six-second accelerated repeat for each treatment. It manually invokes the production shot, animation, UI and render functions each frame. The timed camera rotates and translates within 27 shots of different lengths and fades between rooms. This does not validate collision-based travel through contiguous room boundaries. The script toggles the first door, lamp, curtain and blind twice each, sets night at 31 seconds and restores afternoon at 53 seconds. Actions may be outside the camera view.

[Raw frames](benchmark-release.json) record route time, animation timestamp interval, CPU-side update and submission duration, asynchronous GPU elapsed query and actual callback arrival interval in ms. The GPU span includes the depth and color passes plus any nested reflection render. Timings overlap. The separate [measurement tables](performance-release.md) use nearest-rank percentiles and 1000 divided by mean animation interval for average FPS. Rendering, capture and test processes shared the computer during this cycle. For hardware acceptance, repeat on an otherwise idle M3 Pro and verify visible presentation through the compositor.

## T4 • Moderate in build 4703c441 • resolved in the paired retest

The earlier double vanity switched which panel reflected the room when the camera crossed the centerline. The second panel reverted to gray. The criterion was that both reflections should update together across this transition.

I ran mirror-check.mjs at the same two collision-clear positions as before. Compare [x = 521.4](mirrors-521.4.jpg) with [x = 521.6](mirrors-521.6.jpg), both at y = 72 and z = 239 looking toward y = 61 and z = 289. Both captures now show both live reflections. The [render log](mirror-check.json) records the same 768 × 768 nested reflection target width and common center x = 521.5 in both cases. The probe sets a 960 × 540 viewport for these images. The performance run remains at 1920 × 1080.

mirrors.js now combines the two coplanar panels into one geometry. It guards nested draws and sets a reflection flag so the fragment shader bypasses the primary view's screen-space occlusion. The render loop also warms interior reflector views during startup. Other reflectors can be active at the same time, subject to distance and angle cutoffs. Planar reflections remain limited to full-wall interiors in Residence and Film. Surface centers at or beyond 160 plan units or outside the forward cone stop updating. The test covers the original defect. It does not establish continuity across all distance and angle boundaries.

## Harbor and Study backgrounds

The [harbor probe](harbor-check.json) recorded 21 combinations of hour and treatment, reading shader inputs and actual rendered pixels at three locations on the horizon from a fixed balcony position. At 14 h the center pixel was RGB (91,117,148) in Residence and (92,103,120) in Film. At 21 h those values became (24,40,69) and (21,35,61). At 07 and 17 h the daylight weight was 0.791. Returning to 14 h restored the initial samples. In Study the harbor mesh remained hidden and a solid backdrop changed from (192,210,222) by day to (25,35,57) at night. This is a blended backdrop with mirrored horizontal wrapping and limited simulated parallax. It does not model surrounding buildings as navigable geometry.

## Directed section cameras

The [section probe](sections.json) recorded 72 states across three treatments. It exercised nine directed sections, an ordinary interior pose immediately after each section, and returns through Fly, Model and Walk. It compared the near plane recovered from the projection matrix against the requested camera property to within 0.000001 plan units. The section near distances ranged from 24 to 103 and zoom from 0.89 to 1.61. The following ordinary interior poses restored near 0.6, far 4800 and zoom 1. Fly, Model and Walk likewise restored the default projection distances and zoom. The WebGL drawing buffer stayed at 1920 × 1080.

These views intentionally clip through foreground partitions. They are not continuously walkable viewpoints. In app.js the normal tour and benchmark use the same rule. A near plane ≥20 suppresses planar reflections in all nine sections, and ≥27 suppresses the harbor in five. These represent about 13.15 and 7.31 seconds respectively of the 60-second script, based on the shot weights. The benchmark therefore measures a combination of section cuts and interior views. It cannot establish minimum pacing for a continuously reflective camera path.

## Retention and decision

[Ten 243-frame retention routes](retention.json) included repeated changes to furniture, treatment and time of day. After garbage collection, JS usage increased from 6236056 to 6714600 bytes, including 7912 bytes of growth from sweep 8 to 10. Backing storage held at 159302772 bytes. Geometry, texture, program, DOM node and listener counts held at 101, 23, 26, 875 and 44. There was no growth in resource counts. The JS increase slowed. Long-term stability remains unverified.

The [independent timing calculation](timing-audit.json) verified the HTML digest, three ≥60 s sweeps, ten scheduled operations each, at least one frame in every planned shot interval and statistics recomputed from raw frames. All modes had 3601 intervals, mean 16.666 ms, p99 and maximum 16.8 ms and 60.002 average FPS. The largest callback interval was 18.5 ms. Two shader compile calls and one program link occurred during the first accelerated warm-up. No further compile or link calls occurred during steady measurement. Browser console and runtime error logs were empty. The pacing thresholds were met on this host. Gate 4 remains pending on the M3 Pro.
