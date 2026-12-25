# Gate 4 • Independent technical audit

**Pending.** The host reports Apple M3 Max. No measurements on the requested M3 Pro are available. Even perfect results here would leave the target unverified.

## Reproduction

Use macOS with Google Chrome installed and Node.js (tested with 25.2.1). From this directory, run the following in a fresh copy. Package installation may need internet access. The finished application launches by opening index.html directly and needs no network. Use fresh output names to preserve prior evidence.

```sh
npm ci
node build.mjs
node technical-check.mjs > check-local.json
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
```

On target, record the power profile and display refresh rate, close other GPU workloads, and check the reported Metal renderer, CPU model and buffer size. Browser results here use Chrome headless with hardware rendering. Confirm physical display pacing separately with the visible application and a compositor trace. The measured animation timestamps are proxies for presentation. Physical scanout was unavailable.

## Method

* Launched the local HTML in a fresh offline Playwright context with precise JS heap reporting and a 1920 × 1080 viewport. Default quality, furnished, WebGL 2 antialiasing, preserved drawing buffer, environment lighting, cached 2048² shadows and filmic tone mapping. The 2× supersampling toggle stays off. No dynamic resolution changes. Resolution comes from the WebGL drawing buffer.
* Each treatment uses the same production shot function in app.js over 60 real seconds, after a six-second accelerated sweep and followed by another six-second sweep for retention checks. The application camera translates and rotates within each of the 27 spaces, with fades between them. These directed cuts do not validate continuous walking through doors. The harness manually calls the application shot, animation, UI and render functions on each browser animation frame. It bypasses user input and the internal playback clock.
* In seconds, toggle the first listed door at 3 and 6.5, light at 16 and 19.5, curtain at 29 and 32.5 and blind at 42 and 45.5. Switch to 21 h at 31 and back to 14 h at 53. Actions occur on the first frame reaching each deadline. Objects may be off camera. No frames are discarded from the measured 60 seconds. The final interval ends on the first callback at or beyond 60 seconds.
* Raw frames record elapsed time, rAF interval, CPU submission duration, GPU duration and interval between callback arrivals in milliseconds. CPU is wall time spent updating and submitting WebGL work. GPU uses asynchronous EXT_disjoint_timer_query_webgl2 elapsed queries around rendering. Disjoint or missing samples are null. The timings can overlap. Wall intervals include callback scheduling variation. Percentiles use nearest rank. Samples store elapsed milliseconds, JS bytes and camera x/y/z. Actions store intended and observed route times.
* Instrumentation counts shader compilation and program link submissions via WebGL calls. It cannot identify internal driver optimizations. Three.js resource counters and forced GC between sweeps help separate retained growth from transient buffers. The test is finite and cannot exclude long-term leaks. Other capture or benchmark jobs could overlap on this shared host.

## Initial findings and corrections

The initial isolated copy built with npm ci and node build.mjs was byte-identical to the supplied index.html. build.mjs bundles Three.js, application and model with esbuild, then embeds the plan as base64. scene.js creates procedural textures and environment data locally. No network downloader or runtime dependency installation is needed. THREE-LICENSE is provided.

| ID | Severity | Evidence and reproduction | Resolution and reassessment |
|---|---|---|---|
| T1 | Moderate | scene.js painted furniture shadows into a permanent contact map. Toggle furniture off and inspect the shader contact texture. Its red-channel sum remained 926541152 in both states. | Require a fixed-only map while unfurnished and full restoration afterward. Build 4ce02dd1 switches to 974742021 and back to 926541152. Resolved for the sampled states. |
| T2 | Major | geometry.js displaced the entire collision rectangle while the visual panel shrank from a fixed end. At half closure, test 10 plan units from that end where the open doorway is clear. Three of 13 eligible probes missed the remaining panel. | Require the active segment to shorten from the matching end. Build 4ce02dd1 passes 13 of 13 probes using a shortened segment. This test covers pivot-side samples only. |

See initial checks (`technical-check-initial.json`), retest (`technical-check.json`) and check script (`technical-check.mjs`). Source changes include refreshAO on visibility changes and a corrected door endpoint. The test introspects shader uniforms in the current build and assumes the same shader names.

## Build-specific measurements

* Initial build 17b2ec3d (`performance-1.md`) and raw data (`benchmark-1.json`). A 600 ms interval occurred on the first Study warm-up frame, with 610.1 ms CPU submission and 2.84 ms GPU elapsed. No interval over 50 ms during the three measured minutes.
* Intermediate build 4ce02dd1 (`performance-2.md`) and raw data (`benchmark-2.json`).
* Revised build abff19cd (`performance-final.md`) and raw data (`benchmark-final.json`). A second clean build compared byte-for-byte equal. The regression checks (`technical-check-final.json`) passed on this build too. Contact map sums were 955047129 → 993503801 → 955047129, and all 13 eligible pivot probes passed.

### T3 • Moderate • intermittent stall on first use

On build abff19cd, first Walk and first Study transitions stalled in one of three fresh browser launches. Switch trial 1 (`switch.json`) measured 199.9 and 683.3 ms animation intervals, respectively. In the other two launches the corresponding intervals remained below 34 ms. The first Residence benchmark warm-up on this build also recorded a 233.3 ms interval. These occur outside the measured steady-state minute. First-use shader setup is a plausible contributor given the link submissions during warm-up and the absence of comparable repeat-switch stalls. Background workload and driver caching are uncontrolled.

Run `node check-switch.mjs > switch-local.json` to launch three fresh Chrome sessions and inspect both frame intervals following each UI click. The script enters Walk, selects Film, selects Study and cycles through all treatments again. Recommended correction is to warm up each distinct material pipeline before declaring readiness. Recheck that the first Walk and Study transitions remain within 50 ms on repeated cold starts. That transition criterion is a proposed fix check, separate from the mandatory steady-state thresholds.

## Release reassessment • 17e2be7d

Use the release measurements (`performance-release.md`) and raw release data (`benchmark-release.json`) for the shipped version. The earlier files whose names include “final” describe the preceding build abff19cd.

A fresh installation and rebuild reproduced the exact HTML bytes again. Release regression checks (`technical-check-release.json`) passed for T1 and T2. The contact map returned to its original sum of 953416847 after switching to 993503801 unfurnished. All 13 sampled pivot-side collision tests passed.

T3 resolved in the tested sessions. app.js now renders interior and Study materials before showing the default overview. Three repeat launches (`switch-release.json`) recorded 36 intervals between 16.6 and 16.7 ms rounded to one decimal place. Shader work shifted to startup, with 30 compile and 15 link submissions. The instrumented page load event completed at 2290.5 ms and the readiness check at 2394.7 ms. One 66.6 ms rAF interval remained 2.5 seconds into the six-second Residence warm-up, away from the first switch. That frame had 0.5 ms submission, 0.67 ms GPU elapsed and no shader submissions in the sweep. Its cause remains undetermined.

A separate retention probe (`check-retention.mjs`) cycles through all treatments in 243 frames per route, nine frames per space, with three remove/restore furniture cycles and three day/night cycles per route. Reproduce with `node check-retention.mjs > retention-local.json` and `node check-retention.mjs 24 > retention-long-local.json`. In the ten-route test (`retention.json`) post-GC JS grew from 4897616 to 5409280 bytes, with only 7888 bytes of growth between laps 8 and 10. Backing storage held at 48668283 bytes. Counts held steady at 868 DOM nodes, 44 listeners, 62 geometries, 11 textures, and 12 programs. The additional texture relative to the furnished route is consistent with the unfurnished contact map.

The 24-route retest (`retention-long.json`) showed a plateau. From route 17 to 24 the post-GC JS heap fell by 3224 bytes from 5462432 to 5459208. No continuing leak was evident over the measured span. These retention tests and other audit jobs overlapped portions of the timing runs on the shared machine.

**Decision remains pending.** Each release treatment yielded 3601 intervals, 16.666 ms mean, 16.8 ms p99 and 16.8 ms maximum at 1920 × 1080, with zero intervals above 50 ms during steady state. These results meet the pacing limits on the available host only. Target hardware and actual display presentation remain unverified.
