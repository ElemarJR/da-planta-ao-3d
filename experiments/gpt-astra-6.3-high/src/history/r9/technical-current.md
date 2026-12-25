# Gate 4 • Independent technical assessment

**Pending.** The tested computer was a 128 GiB Apple M3 Max running macOS 14.4.1. Chrome 159.0.8154.113 used ANGLE Metal. The specified M3 Pro was unavailable. Headless requestAnimationFrame timestamps are a frame scheduling proxy. Actual physical presentation remains unverified.

## Build identity and launch

The standalone HTML is 13,860,239 bytes with SHA-256 `ec62a9f4eece5ce01d1720687c4c45d5ed36ccacc596b03b2fcc6f4b31a26578`. A separate directory with source modules including dusk.js, model, plan, shell, build script, package manifests and materials reproduced identical bytes via Node 25.2.1, `npm ci --prefer-offline --no-audit` and `node build.mjs`. Building needs development tools and potentially npm access. The built application opens directly from disk with no server.

An [independent check](embedded.json) verified all ten JPEG assets and the original plan as base64 within that HTML. Each live image decoded in an offline Chrome session, including the 6144 × 3072 panoramic background. The only browser request was for the local document. app.js runs the full opaque depth prepass and main pass for each shot. atmosphere.js takes 28 depth samples per shaded fragment using a screen-position-based rotation. daylight.js computes a 368 × 547 field from 64 rays per cell at startup. It approximates the contribution and direction of light from openings. The field does not respond to individual moving doors or drapes. The 1× default profile retains antialiasing, 2048² cached shadows, contact shading, environment illumination and the normal interface. The measured buffer was 1920 × 1080. No dynamic resolution reduction was observed.

## Defect history and retest

| ID | Severity and reproduction | Resolution criterion and reassessment |
|---|---|---|
| T1 | Moderate. Toggle furniture off and on. An earlier build kept residual furniture shadows. | The [shader probe](technical-check-release.json) now detects a separate empty-room map with red sum 993503801 and restores the initial 954946690 sum. Resolved for the tested states. |
| T2 | Major. A half-closed door previously allowed passage near its fixed end. Sample 10 plan units from the pivot where the open door is clear. | The collision segment shrinks with the visible panel. All 13 eligible pivot probes blocked as required in the same test. |
| T3 | Moderate. On build e0f414e4 the first Walk transition stalled for 216.7–233.4 ms across three launches. | app.js waits for the Three.js loading manager before the interior and Study warm-up passes. [Three fresh offline launches](switch-release.json) produced 36 switch intervals of 16.6–16.8 ms. The first Walk delay cleared the proposed ≤50 ms retest criterion in all three. |

Texture readiness and warm-up occur before interactive use. Browser and driver cache state was uncontrolled. The instrumented load event completed after 6675.5 ms and the readiness check after 6788.2 ms. The check includes source-plan decoding, an explicit render and two animation callbacks. Shader instrumentation logged 62 compile and 31 link submissions by then. No assumption of a cold driver or filesystem cache was made.

## Reproduction and timing method

Run from the directory containing the tested HTML and source code. New filenames preserve supplied evidence.

```sh
node mirror-check.mjs > mirrors-local.json
node check-sections.mjs > sections-local.json
node check-dusk.mjs > dusk-local.json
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

## Changes to the camera workload

The timed route includes nine overhead views of compact rooms. They follow the same shot function and timing proportions as the live tour. The [section probe](sections.json) exercised all nine in each visual treatment. In these views the camera zoom changes to 1.1, the roof control goes off and all 27 hanging bulb meshes become invisible. Their illumination remains part of the shader. The next ordinary interior shot restored zoom 1, roof and bulb visibility. Switching from a section into Model and back to Walk also restored those values. All 39 probe frames retained a 1920 × 1080 WebGL buffer. The measured workload therefore includes directed cutaways and full interior shots. It does not represent 60 uninterrupted seconds of eye-level movement.

## Night panorama

The [background check](dusk-check.json) recorded 24 combinations of treatment and time of day in an interior view. Residence and Film used the original 6144 × 3072 image at 07, 14 and 17 h, then a 4096 × 2048 generated canvas at 18, 21 and 06 h. Study retained a solid background. dusk.js derives the night variant from the same source by tinting it and adding seeded window light marks. Both texture objects were reused. Three.js reported 24 texture allocations throughout the probe and no page errors occurred. The change at the hour boundary is discrete. No claim of continuous twilight simulation is made.

## Retention and decision

[Ten 243-frame retention routes](retention.json) included repeated changes to furniture, treatment and time of day. After garbage collection, JS usage increased from 6274144 to 6746740 bytes, including 11948 bytes of growth from sweep 8 to 10. Backing storage held at 138232639 bytes. Geometry, texture, program, DOM node and listener counts held at 99, 25, 26, 875 and 44. There was no evidence of expanding resource counts. The JS increase slowed. Long-term stability remains unverified.

The [independent timing calculation](timing-audit.json) verified the HTML digest, three ≥60 s sweeps, ten scheduled operations each, at least one frame in every planned shot interval and statistics recomputed from raw frames. All modes had 3601 intervals, mean 16.666 ms, p99 and maximum 16.8 ms and 60.002 average FPS. The largest measured callback interval was 17.8 ms. Maximum GPU elapsed reached 28.252 ms in Residence. GPU work can overlap later submissions. No shader compile or link calls occurred during any sweep. Browser console and runtime error logs were empty. The pacing thresholds were met on this host. Gate 4 remains pending on the M3 Pro.
