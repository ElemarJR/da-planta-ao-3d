# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:27:48.584Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13860239 bytes. SHA-256 `ec62a9f4eece5ce01d1720687c4c45d5ed36ccacc596b03b2fcc6f4b31a26578`. Navigation load event completed after 6675.500 ms. Decoded plan and explicit initial render plus two animation callbacks after 6788.200 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 62, program links 31. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.000 | 17.400 | 17.800
Residence | cpu | 3601 | 0.566 | 0.500 | 1.000 | 1.100 | 1.700
Residence | gpu | 3601 | 3.185 | 2.840 | 5.427 | 7.280 | 28.252
Film | wall | 3601 | 16.666 | 16.700 | 17.500 | 17.700 | 17.800
Film | cpu | 3601 | 0.524 | 0.500 | 1.000 | 1.100 | 1.200
Film | gpu | 3601 | 3.621 | 3.289 | 6.620 | 8.565 | 18.373
Study | wall | 3601 | 16.666 | 16.700 | 17.000 | 17.500 | 17.700
Study | cpu | 3601 | 0.396 | 0.400 | 0.500 | 0.600 | 1.100
Study | gpu | 3601 | 4.590 | 4.271 | 7.736 | 8.999 | 12.359

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6422248 | 138232644 | 271352421 | 99 | 24 | 26 | 0 | 0 | 10
Residence | main | 6814376 | 138232644 | 149472155 | 99 | 24 | 26 | 0 | 0 | 10
Residence | repeat | 6859972 | 138232644 | 147329351 | 99 | 24 | 26 | 0 | 0 | 10
Film | warm | 6893760 | 138232644 | 146248959 | 99 | 24 | 26 | 0 | 0 | 10
Film | main | 6928632 | 138232644 | 149495415 | 99 | 24 | 26 | 0 | 0 | 10
Film | repeat | 6937624 | 138232644 | 146347863 | 99 | 24 | 26 | 0 | 0 | 10
Study | warm | 6953284 | 138232644 | 146385443 | 99 | 24 | 26 | 0 | 0 | 10
Study | main | 6963364 | 138232644 | 148815715 | 99 | 24 | 26 | 0 | 0 | 10
Study | repeat | 6975352 | 138232644 | 147090387 | 99 | 24 | 26 | 0 | 0 | 10

