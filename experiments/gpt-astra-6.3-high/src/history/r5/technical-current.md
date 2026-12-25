# Gate 4 • Independent technical assessment

**Pending.** The tested computer was a 128 GiB Apple M3 Max running macOS 14.4.1. Chrome 159.0.8154.113 used ANGLE Metal. The specified M3 Pro was unavailable. Headless requestAnimationFrame timestamps are a frame scheduling proxy. Actual physical presentation remains unverified.

## Build identity and launch

The standalone HTML is 13,845,084 bytes with SHA-256 `f2263642a26ae7cbd06e93763d386028b6e25d33bf16d78611958346dd18c7ff`. A separate directory with source modules, model, plan, shell, build script, package manifests and materials reproduced identical bytes via Node 25.2.1, `npm ci --prefer-offline --no-audit` and `node build.mjs`. Building needs development tools and potentially npm access. The built application opens directly from disk with no server.

An [independent check](embedded.json) verified all ten JPEG assets and the original plan as base64 within that HTML. Each live image decoded in an offline Chrome session, including the 6144 × 3072 panoramic background. The only browser request was for the local document. app.js runs the full opaque depth prepass and main pass for each shot. atmosphere.js takes 28 depth samples per shaded fragment using a screen-position-based rotation. The 1× default profile retains antialiasing, 2048² cached shadows, contact shading, environment illumination and the normal interface. The measured buffer was 1920 × 1080. No dynamic resolution reduction was observed.

## Defect history and retest

| ID | Severity and reproduction | Resolution criterion and reassessment |
|---|---|---|
| T1 | Moderate. Toggle furniture off and on. An earlier build kept residual furniture shadows. | The [shader probe](technical-check-release.json) now detects a separate empty-room map with red sum 993503801 and restores the initial 955971862 sum. Resolved for the tested states. |
| T2 | Major. A half-closed door previously allowed passage near its fixed end. Sample 10 plan units from the pivot where the open door is clear. | The collision segment shrinks with the visible panel. All 13 eligible pivot probes blocked as required in the same test. |
| T3 | Moderate. On build e0f414e4 the first Walk transition stalled for 216.7–233.4 ms across three launches. | app.js waits for the Three.js loading manager before the interior and Study warm-up passes. [Three fresh offline launches](switch-release.json) produced 36 switch intervals of 16.6–16.8 ms. The first Walk delay cleared the proposed ≤50 ms retest criterion in all three. |

The loading change extends the work done before first use. The instrumented load event completed after 6386.2 ms and the readiness check after 6524.3 ms. The check includes source-plan decoding, an explicit render and two animation callbacks. Shader instrumentation logged 40 compile and 20 link submissions by then. No assumption of a cold driver or filesystem cache was made.

## Reproduction and timing method

Run from the directory containing the tested HTML and source code. New filenames preserve supplied evidence.

```sh
node check-embedded.mjs > embedded-local.json
node technical-check.mjs > technical-local.json
node check-switch.mjs > switch-local.json
node check-retention.mjs > retention-local.json
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
node audit-timing.mjs benchmark-local.json > audit-local.json
```

The offline benchmark uses one six-second accelerated warm-up, one 60-second measured route and a six-second accelerated repeat for each treatment. It manually invokes the production shot, animation, UI and render functions each frame. The timed camera rotates and translates within 27 shots of different lengths and fades between rooms. This does not validate collision-based travel through contiguous room boundaries. The script toggles the first door, lamp, curtain and blind twice each, sets night at 31 seconds and restores afternoon at 53 seconds. Actions may be outside the camera view.

[Raw frames](benchmark-release.json) record route time, animation timestamp interval, CPU-side update and submission duration, asynchronous GPU elapsed query and actual callback arrival interval in ms. The GPU span includes both rendering passes. Timings overlap. The separate [measurement tables](performance-release.md) use nearest-rank percentiles and 1000 divided by mean animation interval for average FPS. Rendering, capture and test processes shared the computer during this cycle. For hardware acceptance, repeat on an otherwise idle M3 Pro and verify visible presentation through the compositor.

Residence's first accelerated warm-up contained a 50.1 ms animation interval. During the 60-second Residence measurement, one 50.0 ms timestamp interval corresponded to **64.0 ms between callback arrivals** at 5.233 seconds. Submission took 0.6 ms and the GPU query reported 2.974 ms. This indicates a scheduling gap. Its root cause is unverified. The distinction matters at the requested 50 ms ceiling.

## Results

The [independent calculation](timing-audit.json) verified the HTML digest, three ≥60 s sweeps, ten scheduled operations each, a sample in every planned shot interval, and statistics recomputed from the frame arrays. Mean animation intervals were 16.680, 16.666 and 16.666 ms for Residence, Film and Study. All three p99 values were 16.8 ms. Film and Study each peaked at 16.8 ms. The rAF timestamps met the numerical criteria on this host. The Residence wall-clock outlier prevents claiming an uninterrupted visible run. The console and runtime error logs were empty. No shader compilations or links were submitted during the timed sweeps.

Across [ten 243-frame retention sweeps](retention.json) with mode, furniture and lighting changes, JS usage after collection increased from 5370568 to 5884668 bytes, with only 7952 bytes gained from sweep 8 to 10. Backing storage held at 106817848 bytes. Geometry, texture, program, DOM node and listener counts held at 66, 20, 16, 874 and 44. No expanding resource counts were detected. Longer-term JS stability requires additional observation.
