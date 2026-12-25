# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:24:22.078Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13857771 bytes. SHA-256 `9aa17356c53030d073f6d024a40dfb00c3432f87a2abe80e05bdc0b3c7ef0350`. Navigation load event completed after 6168.500 ms. Decoded plan and explicit initial render plus two animation callbacks after 6277.100 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.800
Residence | cpu | 3601 | 0.664 | 0.600 | 1.200 | 1.600 | 2.500
Residence | gpu | 3601 | 3.140 | 2.976 | 5.107 | 6.251 | 9.382
Film | wall | 3601 | 16.666 | 16.700 | 17.200 | 17.500 | 17.700
Film | cpu | 3601 | 0.587 | 0.500 | 1.000 | 1.100 | 1.300
Film | gpu | 3601 | 3.650 | 3.172 | 6.667 | 7.601 | 8.791
Study | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 18.700
Study | cpu | 3601 | 0.487 | 0.500 | 0.800 | 1.100 | 1.400
Study | gpu | 3601 | 3.553 | 3.284 | 6.191 | 7.508 | 13.315

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6407008 | 137732220 | 275602100 | 100 | 24 | 26 | 0 | 0 | 10
Residence | main | 6818292 | 137732220 | 150661039 | 100 | 24 | 26 | 0 | 0 | 10
Residence | repeat | 6850600 | 137732220 | 146018635 | 100 | 24 | 26 | 0 | 0 | 10
Film | warm | 6885408 | 137732220 | 145819323 | 100 | 24 | 26 | 0 | 0 | 10
Film | main | 6908184 | 137732220 | 149000075 | 100 | 24 | 26 | 0 | 0 | 10
Film | repeat | 6913128 | 137732220 | 145633011 | 100 | 24 | 26 | 0 | 0 | 10
Study | warm | 6919408 | 137732220 | 145819695 | 100 | 24 | 26 | 0 | 0 | 10
Study | main | 6942656 | 137732220 | 147957223 | 100 | 24 | 26 | 0 | 0 | 10
Study | repeat | 6944388 | 137732220 | 145786211 | 100 | 24 | 26 | 0 | 0 | 10

