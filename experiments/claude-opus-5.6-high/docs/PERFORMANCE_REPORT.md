# Performance report

All numbers are measurements taken by the application itself (`src/bench.js`) in a real browser. Raw frame intervals of every run are stored next to this report in `evidence/performance`. The specified machine is an **Apple M3 Pro; none was available**. The runs below used the machine named in each section, so target-hardware verification stays **pending**.

## Method

- 60 s scripted walk through every significant room, one run per visualization mode, after an 8 s warm-up lap of the same route.
- During the walk the script opens all doors, moves the sun from 16:12 to 17:36 and to 10:00, closes and opens all curtains and blinds, switches all lights off and on, and closes and opens one door.
- Drawing buffer fixed at 1920 x 1080, 4x MSAA, quality preset "high". Adaptive quality is off during the benchmark, so nothing is reduced silently.
- Frame interval = time between two presented frames (`requestAnimationFrame`). CPU = JavaScript time inside the frame. GPU = `EXT_disjoint_timer_query_webgl2`, when the browser exposes it; with several frames in flight it includes waiting and overstates the cost.
- To repeat: open `index.html?bench=1`, or `?bench=full` for the memory runs. In a sandboxed page use `#bench-1`.

## Run `bench_m3max_r5`

| | |
|---|---|
| GPU | ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version) |
| Browser | Chrome/159.0.0.0 Safari/537.36 |
| Logical cores | 16 |
| Screen | 1728 x 1117 at 2x |
| Date | 2026-12-23T16:22:18.642Z |
| Load to first interactive frame | 29.2 s (includes download when served from the web) |

| Mode | Frames | Average | Median | p95 | p99 | Maximum | Average FPS | > 25 ms | > 50 ms | Suspended |
|---|---|---|---|---|---|---|---|---|---|---|
| Photorealistic | 6744 | 8.89 ms | 8.30 | 16.60 | 16.90 | 33.3 | 112.4 | 3 | 0 | 0 |
| Cinematic | 6685 | 8.98 ms | 8.30 | 16.40 | 17.40 | 41.1 | 111.4 | 4 | 0 | 0 |
| Architectural model | 7066 | 8.50 ms | 8.30 | 10.00 | 16.60 | 98.8 | 117.6 | 6 | 4 | 0 |

![Frame-interval distribution](../evidence/performance/bench_m3max_r5_hist.png)

| Mode | Requirement: average <= 16.7 | p99 <= 25 | no frame > 50 | CPU avg / p99 | GPU timer avg / p99 | Draw calls | Triangles | JS heap before / after |
|---|---|---|---|---|---|---|---|---|
| Photorealistic | met | met | met | 1.70 / 4.9 ms | 14.5 / 31.5 ms | 102 | 673 k | 199 / 204 MB |
| Cinematic | met | met | met | 1.62 / 5.4 ms | 17.1 / 38.6 ms | 101 | 669 k | 204 / 17 MB |
| Architectural model | met | met | **not met** | 1.21 / 3.7 ms | 12.2 / 27.9 ms | 54 | 335 k | 18 / 22 MB |

## Size

`dist` = 91.6 MB: app.js 0.13 MB, font.woff2 0.03 MB, index.html 0.00 MB, packs.js 0.00 MB, style.css 0.01 MB, assets 91.5 MB. All assets load once at start; there is no streaming and no network request afterwards. Shaders are compiled during loading and each mode is drawn once before the first frame is shown.
