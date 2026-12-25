# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:17:54.879Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13852513 bytes. SHA-256 `4703c44103b0c7654c14b0dc1b399a6f88012cb2a26734a64bfd9cb22ea6fbbd`. Navigation load event completed after 1178.400 ms. Decoded plan and explicit initial render plus two animation callbacks after 1220.400 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 40, program links 20. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | cpu | 3601 | 0.690 | 0.600 | 1.600 | 2.100 | 2.600
Residence | gpu | 3601 | 3.006 | 2.696 | 5.318 | 6.209 | 14.300
Film | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.800
Film | cpu | 3601 | 0.585 | 0.500 | 1.100 | 1.300 | 1.500
Film | gpu | 3601 | 3.187 | 2.921 | 5.628 | 7.556 | 16.206
Study | wall | 3601 | 16.666 | 16.700 | 17.100 | 17.500 | 17.700
Study | cpu | 3601 | 0.449 | 0.400 | 0.700 | 0.800 | 1.100
Study | gpu | 3601 | 2.867 | 2.654 | 4.981 | 6.073 | 8.996

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6041732 | 118914949 | 185005229 | 71 | 22 | 26 | 20 | 10 | 10
Residence | main | 6299232 | 118914949 | 130826452 | 71 | 22 | 26 | 0 | 0 | 10
Residence | repeat | 6331160 | 118914949 | 126071236 | 71 | 22 | 26 | 0 | 0 | 10
Film | warm | 6360000 | 118914949 | 126171640 | 71 | 22 | 26 | 0 | 0 | 10
Film | main | 6382372 | 118914949 | 129189660 | 71 | 22 | 26 | 0 | 0 | 10
Film | repeat | 6386916 | 118914949 | 126340532 | 71 | 22 | 26 | 0 | 0 | 10
Study | warm | 6393528 | 118914949 | 126444752 | 71 | 22 | 26 | 0 | 0 | 10
Study | main | 6411484 | 118914949 | 128083224 | 71 | 22 | 26 | 0 | 0 | 10
Study | repeat | 6415312 | 118914949 | 126181708 | 71 | 22 | 26 | 0 | 0 | 10

