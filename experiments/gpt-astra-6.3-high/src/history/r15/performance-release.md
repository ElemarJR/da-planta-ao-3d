# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T14:02:13.533Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 19780872 bytes. SHA-256 `d8cb5b5cc88f743d9a38bc2c45218ee48ddf297582ffe8217fa87b155c660f48`. Navigation load event completed after 7215.900 ms. Decoded plan and explicit initial render plus two animation callbacks after 7248.500 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 18.000 | 18.500 | 19.400
Residence | cpu | 3601 | 0.696 | 0.600 | 1.200 | 1.500 | 2.000
Residence | gpu | 3601 | 3.869 | 3.613 | 6.390 | 7.808 | 20.118
Film | wall | 3601 | 16.666 | 16.700 | 17.200 | 18.000 | 19.000
Film | cpu | 3601 | 0.664 | 0.600 | 1.300 | 1.500 | 1.900
Film | gpu | 3601 | 3.572 | 3.363 | 5.548 | 6.792 | 10.508
Study | wall | 3601 | 16.666 | 16.700 | 18.100 | 18.600 | 19.100
Study | cpu | 3601 | 0.581 | 0.600 | 0.900 | 1.000 | 1.300
Study | gpu | 3601 | 3.258 | 2.960 | 5.213 | 7.233 | 16.074

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6886472 | 236163908 | 387152446 | 108 | 28 | 27 | 0 | 0 | 10
Residence | main | 7131164 | 236163908 | 251396207 | 108 | 28 | 27 | 0 | 0 | 10
Residence | repeat | 7166784 | 236163908 | 245348035 | 108 | 28 | 27 | 0 | 0 | 10
Film | warm | 7190808 | 236163908 | 244491915 | 108 | 28 | 27 | 0 | 0 | 10
Film | main | 7221008 | 236163908 | 248164819 | 108 | 28 | 27 | 0 | 0 | 10
Film | repeat | 7226292 | 236163908 | 244495035 | 108 | 28 | 27 | 0 | 0 | 10
Study | warm | 7193912 | 236163908 | 245370803 | 108 | 28 | 27 | 0 | 0 | 10
Study | main | 7256336 | 236163908 | 248130883 | 108 | 28 | 27 | 0 | 0 | 10
Study | repeat | 7265960 | 236163908 | 244760503 | 108 | 28 | 27 | 0 | 0 | 10

