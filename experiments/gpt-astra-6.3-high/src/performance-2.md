# Gate 4 • Technical measurements

Raw data in [benchmark-2.json](benchmark-2.json). Captured 2026-12-23T12:49:23.632Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 1686560 bytes. SHA-256 `4ce02dd1acc40b572bef329716795c59dd4d2b9036003eb927b2112077668c03`. Navigation load event completed after 436.200 ms. Decoded plan and explicit initial render plus two animation callbacks after 482.500 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 20, program links 10. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.800
Residence | cpu | 3601 | 0.389 | 0.400 | 0.600 | 0.800 | 1.300
Residence | gpu | 3601 | 2.336 | 2.213 | 3.889 | 4.648 | 7.021
Film | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.500 | 18.100
Film | cpu | 3601 | 0.357 | 0.300 | 0.600 | 0.700 | 1.100
Film | gpu | 3601 | 2.383 | 2.238 | 3.965 | 4.784 | 8.139
Study | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 18.200
Study | cpu | 3601 | 0.375 | 0.300 | 0.700 | 0.800 | 1.200
Study | gpu | 3601 | 2.026 | 1.791 | 4.142 | 5.266 | 9.662

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 4789708 | 40381959 | 92817772 | 63 | 10 | 9 | 4 | 2 | 10
Residence | main | 5165384 | 40381959 | 48033634 | 63 | 10 | 9 | 0 | 0 | 10
Residence | repeat | 5173636 | 40381959 | 46402922 | 63 | 10 | 9 | 0 | 0 | 10
Film | warm | 5181696 | 40381959 | 46415842 | 63 | 10 | 9 | 0 | 0 | 10
Film | main | 5198096 | 40381959 | 47769450 | 63 | 10 | 9 | 0 | 0 | 10
Film | repeat | 5199792 | 40381959 | 46405122 | 63 | 10 | 9 | 0 | 0 | 10
Study | warm | 5261744 | 40381959 | 47740061 | 63 | 10 | 12 | 6 | 3 | 10
Study | main | 5278352 | 40381959 | 47833922 | 63 | 10 | 12 | 0 | 0 | 10
Study | repeat | 5285820 | 40381959 | 46483094 | 63 | 10 | 12 | 0 | 0 | 10

