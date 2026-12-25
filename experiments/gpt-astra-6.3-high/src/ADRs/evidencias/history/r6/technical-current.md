# Gate 4 • Independent technical assessment

**Pending.** The tested computer was a 128 GiB Apple M3 Max running macOS 14.4.1. Chrome 159.0.8154.113 used ANGLE Metal. The specified M3 Pro was unavailable. Headless requestAnimationFrame timestamps are a frame scheduling proxy. Actual physical presentation remains unverified.

## Build identity and launch

The standalone HTML is 13,852,513 bytes with SHA-256 `4703c44103b0c7654c14b0dc1b399a6f88012cb2a26734a64bfd9cb22ea6fbbd`. A separate directory with source modules, model, plan, shell, build script, package manifests and materials reproduced identical bytes via Node 25.2.1, `npm ci --prefer-offline --no-audit` and `node build.mjs`. Building needs development tools and potentially npm access. The built application opens directly from disk with no server.

An independent check (`embedded.json`) verified all ten JPEG assets and the original plan as base64 within that HTML. Each live image decoded in an offline Chrome session, including the 6144 × 3072 panoramic background. The only browser request was for the local document. app.js runs the full opaque depth prepass and main pass for each shot. atmosphere.js takes 28 depth samples per shaded fragment using a screen-position-based rotation. The 1× default profile retains antialiasing, 2048² cached shadows, contact shading, environment illumination and the normal interface. The measured buffer was 1920 × 1080. No dynamic resolution reduction was observed.

## Defect history and retest

| ID | Severity and reproduction | Resolution criterion and reassessment |
|---|---|---|
| T1 | Moderate. Toggle furniture off and on. An earlier build kept residual furniture shadows. | The shader probe (`technical-check-release.json`) now detects a separate empty-room map with red sum 993503801 and restores the initial 956181959 sum. Resolved for the tested states. |
| T2 | Major. A half-closed door previously allowed passage near its fixed end. Sample 10 plan units from the pivot where the open door is clear. | The collision segment shrinks with the visible panel. All 13 eligible pivot probes blocked as required in the same test. |
| T3 | Moderate. On build e0f414e4 the first Walk transition stalled for 216.7–233.4 ms across three launches. | app.js waits for the Three.js loading manager before the interior and Study warm-up passes. Three fresh offline launches (`switch-release.json`) produced 36 switch intervals of 16.6–16.8 ms. The first Walk delay cleared the proposed ≤50 ms retest criterion in all three. |

Texture readiness and warm-up occur before interactive use. Browser and driver cache state was uncontrolled. The instrumented load event completed after 1178.4 ms and the readiness check after 1220.4 ms. The check includes source-plan decoding, an explicit render and two animation callbacks. Shader instrumentation logged 40 compile and 20 link submissions by then. No assumption of a cold driver or filesystem cache was made.

## Reproduction and timing method

Run from the directory containing the tested HTML and source code. New filenames preserve supplied evidence.

```sh
node mirror-check.mjs > mirrors-local.json
node check-embedded.mjs > embedded-local.json
node technical-check.mjs > technical-local.json
node check-switch.mjs > switch-local.json
node check-retention.mjs > retention-local.json
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
node audit-timing.mjs benchmark-local.json > audit-local.json
```

The offline benchmark uses one six-second accelerated warm-up, one 60-second measured route and a six-second accelerated repeat for each treatment. It manually invokes the production shot, animation, UI and render functions each frame. The timed camera rotates and translates within 27 shots of different lengths and fades between rooms. This does not validate collision-based travel through contiguous room boundaries. The script toggles the first door, lamp, curtain and blind twice each, sets night at 31 seconds and restores afternoon at 53 seconds. Actions may be outside the camera view.

Raw frames (`benchmark-release.json`) record route time, animation timestamp interval, CPU-side update and submission duration, asynchronous GPU elapsed query and actual callback arrival interval in ms. The GPU span includes the depth and color passes plus any nested reflection render. Timings overlap. The separate measurement tables (`performance-release.md`) use nearest-rank percentiles and 1000 divided by mean animation interval for average FPS. Rendering, capture and test processes shared the computer during this cycle. For hardware acceptance, repeat on an otherwise idle M3 Pro and verify visible presentation through the compositor.

## T4 • Moderate • twin vanity mirror discontinuity

A position change of 0.2 plan units at the unobstructed double vanity swaps a full live mirror and a flat gray panel. Compare x = 521.4 (`mirrors-521.4.jpg`) with x = 521.6 (`mirrors-521.6.jpg`). Both cameras are at y = 72 and z = 239, aimed down the positive z axis toward y = 61 and z = 289. Run mirror-check.mjs in a scratch copy to reproduce the two images and render log (`mirror-check.json`). Both positions pass the collision test.

mirrors.js permits only the nearest qualifying reflector within 130 units and a forward-angle threshold. The log confirms a single nested 512² pass at each viewpoint, switching surface center from x = 505 to x = 538. In overview, cutaway and Study the planar updates are disabled. Use one Reflector mesh with two coplanar quads for the vanity pair. Both visible panels should update together as the viewer crosses x = 521.5, with no sudden fallback to an opaque panel.

The reflection pass also reuses the primary camera's screen-space occlusion uniforms. atmosphere.js sets depth, projection and buffer size only in the main prepass. A nested reflection camera renders at a different size and viewpoint. This is a risk of unrelated depth shading in the reflection. Disable screen-space occlusion in that pass or provide depth and projection from the mirrored camera. Its isolated visual impact was not measured.

The first accelerated Residence warm-up registered two intervals above 50 ms with a maximum of 83.3 ms. These occurred outside the measured 60-second window.

During that warm-up, the renderer submitted 20 shader compiles and 10 program links beyond the initial startup counts. The outliers occurred at 1.967 and 4.917 seconds. CPU spans were 89.8 and 93.0 ms. GPU spans were 2.56 and 4.65 ms. Additional shader setup is a plausible contributor. The trace does not assign compilation calls to individual frames.

Ten 243-frame retention routes (`retention.json`) made repeated changes to furniture, treatment and time of day. JS usage after collection increased from 5883944 to 6180280 bytes, with 8536 bytes gained between sweeps 8 and 10. Backing storage held at 118914923 bytes. Geometry, texture, program, DOM node and listener counts held at 67, 21, 25, 874 and 44. No expanding resource counts were detected. The heap growth slowed but longer-term JS stability remains unverified.

## Decision

The independent timing calculation (`timing-audit.json`) verified the HTML digest, three ≥60 s sweeps, ten scheduled operations each, a sample in every planned shot interval and the frame statistics. All three sweeps produced 3601 intervals, mean 16.666 ms, p99 and maximum 16.8 ms. No callback arrival interval exceeded 17.8 ms. No compilation or linking occurred during steady measurement. Browser console and runtime error logs were empty. The available host met the numerical pacing thresholds. Gate 4 remains open for the M3 Pro test and unresolved T4.
