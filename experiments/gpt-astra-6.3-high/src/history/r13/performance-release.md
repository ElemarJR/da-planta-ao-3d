# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:55:34.797Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 19777473 bytes. SHA-256 `dc0be5cb0a08a1c3e6fc872882e2c49a7513d7f74a2bd0766af9452bbf08ad7b`. Navigation load event completed after 2496.800 ms. Decoded plan and explicit initial render plus two animation callbacks after 2538.200 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 17.900 | 18.400 | 18.700
Residence | cpu | 3601 | 0.719 | 0.600 | 1.400 | 1.900 | 3.000
Residence | gpu | 3601 | 3.896 | 3.648 | 6.278 | 8.643 | 19.055
Film | wall | 3601 | 16.666 | 16.700 | 18.000 | 18.500 | 18.700
Film | cpu | 3601 | 0.634 | 0.500 | 1.200 | 1.300 | 1.500
Film | gpu | 3601 | 3.448 | 3.343 | 5.099 | 6.972 | 10.408
Study | wall | 3601 | 16.666 | 16.700 | 17.700 | 18.400 | 19.100
Study | cpu | 3601 | 0.540 | 0.500 | 0.800 | 1.100 | 2.300
Study | gpu | 3601 | 3.517 | 3.249 | 5.665 | 7.104 | 11.822

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6861356 | 215151389 | 353076738 | 107 | 29 | 27 | 0 | 0 | 10
Residence | main | 7099172 | 215151389 | 228196240 | 107 | 29 | 27 | 0 | 0 | 10
Residence | repeat | 7134500 | 215151389 | 224624876 | 107 | 29 | 27 | 0 | 0 | 10
Film | warm | 7165544 | 215151389 | 223512372 | 107 | 29 | 27 | 0 | 0 | 10
Film | main | 7210152 | 215151389 | 229000704 | 107 | 29 | 27 | 0 | 0 | 10
Film | repeat | 7213028 | 215151389 | 224207044 | 107 | 29 | 27 | 0 | 0 | 10
Study | warm | 7178556 | 215151389 | 223485484 | 107 | 29 | 27 | 0 | 0 | 10
Study | main | 7295328 | 215151389 | 226882972 | 107 | 29 | 27 | 0 | 0 | 10
Study | repeat | 7309356 | 215151389 | 223410796 | 107 | 29 | 27 | 0 | 0 | 10

