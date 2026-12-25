# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T14:05:24.367Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 19782278 bytes. SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`. Navigation load event completed after 8389.200 ms. Decoded plan and explicit initial render plus two animation callbacks after 8454.100 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3596 | 16.689 | 16.700 | 16.800 | 16.800 | 33.400 | 59.919 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3596 | 16.690 | 16.700 | 17.200 | 17.800 | 30.200
Residence | cpu | 3596 | 0.856 | 0.800 | 1.400 | 2.400 | 3.100
Residence | gpu | 3596 | 4.683 | 4.102 | 8.386 | 13.117 | 29.937
Film | wall | 3601 | 16.666 | 16.700 | 18.000 | 18.500 | 18.700
Film | cpu | 3601 | 0.890 | 0.800 | 1.900 | 2.500 | 3.000
Film | gpu | 3601 | 4.220 | 3.739 | 7.553 | 9.321 | 13.639
Study | wall | 3601 | 16.666 | 16.700 | 17.100 | 17.600 | 22.700
Study | cpu | 3601 | 0.525 | 0.500 | 0.900 | 1.200 | 3.500
Study | gpu | 3601 | 4.160 | 3.739 | 7.572 | 10.188 | 14.275

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6901796 | 237343810 | 263847876 | 108 | 28 | 27 | 0 | 0 | 10
Residence | main | 7149652 | 237343810 | 251281041 | 108 | 28 | 27 | 0 | 0 | 10
Residence | repeat | 7176692 | 237343810 | 246577461 | 108 | 28 | 27 | 0 | 0 | 10
Film | warm | 7206328 | 237343810 | 246128453 | 108 | 28 | 27 | 0 | 0 | 10
Film | main | 7253536 | 237343810 | 251430269 | 108 | 28 | 27 | 0 | 0 | 10
Film | repeat | 7258832 | 237343810 | 246506309 | 108 | 28 | 27 | 0 | 0 | 10
Study | warm | 7237068 | 237343810 | 245728565 | 108 | 28 | 27 | 0 | 0 | 10
Study | main | 7332628 | 237343810 | 248039813 | 108 | 28 | 27 | 0 | 0 | 10
Study | repeat | 7337764 | 237343810 | 246043873 | 108 | 28 | 27 | 0 | 0 | 10

