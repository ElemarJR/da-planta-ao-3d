# Gate 4 • Independent reassessment of the textured build

**Pending on the target.** The host reports Apple M3 Max and 128 GiB, with macOS 14.4.1 and Chrome 159.0.8154.113. Hardware-rendered, offline headless Chrome animation timestamps approximate browser pacing. They cannot certify physical presentation or the M3 Pro.

## Build and assets

The assessed HTML was 13,840,006 bytes, SHA-256 `e0f414e41463c8e3c672ee950a8075f81b1d4ec81cec2d5630a7bb0721b57afb`. In a separate directory containing the source, model, plan, package manifests and materials, `npm ci --prefer-offline --no-audit` and `node build.mjs` reproduced the same bytes. The npm setup is for development. The standalone file opens directly offline.

Independent image check (`embedded.json`) used `node check-embedded.mjs`. All ten JPEGs and the source plan were present byte-for-byte as base64. The live images decoded successfully, including the 6144 × 3072 environment map. The browser only requested the local document. Build from the supplied materials directory. The optional acquisition script fetch.py selects a different set and omits the panorama.

atmosphere.js supplies tiled sRGB textures, linear normal maps and the environment backdrop. The screen-space occlusion shader samples an opaque depth prepass 16 times per shaded fragment. app.js renders that prepass and the main scene on every frame. The timing harness measures both within the same WebGL elapsed query. Geometry, shadow caching and the separate furniture contact maps are active. Default 1× rendering, antialiasing and the full UI remain enabled. No adaptive reduction was observed.

## Regression findings

* T1 and T2 remain corrected for the test cases. The contact and collision checks (`technical-check-release.json`) found a contact-map sum of 955971862 furnished, 993503801 bare and 955971862 restored. Thirteen half-closed door pivot probes passed. An earlier version of this test exited when a nested environment render replaced its reference to the main scene. The revised probe filters auxiliary scenes. This was a test harness failure.
* **T3 • Moderate regression.** In three fresh sessions (`switch-release.json`), first entry to Walk delayed an animation interval by 216.7, 233.4 and 233.3 ms respectively. Run `node check-switch.mjs` to repeat. The initial benchmark warm-up frame took 350 ms, including 354 ms submission and 54.6 ms GPU elapsed on separate clocks. Four shader compiles and two links were submitted in that sweep. The overview starts warming materials before the asynchronous panorama is ready. Move or repeat the interior warm-up after image load and require first-entry intervals ≤50 ms in three fresh sessions. This is a proposed regression check separate from steady-state acceptance.
* A scratch experiment (`probe-switch.json`) added a load listener before the main frame clock that called `navigation(1,24); render(); navigation(0); render()` when still in default overview. First Walk then measured 16.7, 16.7 and 16.6 ms. That experiment used hash 34b350d7, distinct from the measured e0f414e4 build.

## Retention

Ten accelerated routes (`retention.json`) using `node check-retention.mjs` switched modes, furniture and lighting during each 243-frame route. After forced collections, JS usage rose from 5240700 to 5751996 bytes. Growth slowed to 12068 bytes across the last two intervals. Backing storage stayed at 78418708 bytes. Geometry, texture, program, node and listener counts were stable at 64, 20, 16, 874 and 44. No expanding resource counts were observed. The post-GC heap continued to grow slightly. Long-term retention remains unproven. Prior builds’ longer tests do not certify this revision.

## Performance verification

Run `node benchmark.mjs benchmark-local.json` followed by `node report-performance.mjs benchmark-local.json > performance-local.md`. A fresh offline Chrome context enters each mode at 1920 × 1080. Each six-second warm-up traverses the same route as the measured 60 seconds and the accelerated six-second repeat. The harness drives app.js shot, animation, interface and render functions. Each 27-space path combines translations and rotations within shots and fades between rooms. It tests the rendering workload independently of continuous collision-based walking. Scripted actions toggle a door, fixture, curtain and blind twice each, plus night and day. Other browser capture and test jobs ran on this shared machine.

Raw frame columns are elapsed time, animation timestamp interval, CPU-side elapsed submission, asynchronous GPU elapsed query and callback arrival interval, in ms. Percentiles use nearest rank. Frame rate equals 1000 divided by mean animation interval. Shader counters measure API submissions only. The reported ready time follows navigation, plan decoding, an explicit render and two animation callbacks. It precedes the first interior panorama conversion in this revision.

Timing tables (`performance-release.md`) and raw data (`benchmark-release.json`) show mean intervals of 16.666, 16.666 and 16.680 ms for Residence, Film and Study. All three p99 values were 16.8 ms. Maximum intervals were 16.8, 16.8 and 49.9 ms. No interval exceeded 50 ms in the 60-second measurement windows. The additional accelerated Study repeat did record 83.3 ms, an adverse outlier outside that window. The browser reported no errors. Target verification remains pending and T3 remains open for e0f414e4.

A separate 24-route run (`retention-textured.json`) of this same HTML, using `node check-retention.mjs 24`, showed a post-GC JS plateau. Route 17 used 5788924 bytes and route 24 used 5785936 bytes. No sustained growth was evident over this span.
