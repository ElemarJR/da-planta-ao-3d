# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:51:41.635Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 19775671 bytes. SHA-256 `036531d2e229deedc88709b153e195032cc67f1598f4a9f7d537bc4c77642db7`. Navigation load event completed after 6815.600 ms. Decoded plan and explicit initial render plus two animation callbacks after 6860.200 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 17.800 | 18.400 | 18.700
Residence | cpu | 3601 | 0.661 | 0.600 | 1.200 | 1.300 | 1.800
Residence | gpu | 3601 | 3.425 | 3.232 | 5.362 | 7.152 | 18.855
Film | wall | 3601 | 16.666 | 16.700 | 17.700 | 18.400 | 18.700
Film | cpu | 3601 | 0.635 | 0.500 | 1.200 | 1.400 | 1.600
Film | gpu | 3601 | 3.305 | 3.170 | 5.091 | 6.367 | 8.781
Study | wall | 3601 | 16.666 | 16.700 | 18.100 | 18.500 | 19.300
Study | cpu | 3601 | 0.576 | 0.500 | 1.000 | 1.400 | 2.200
Study | gpu | 3601 | 3.078 | 2.879 | 4.781 | 5.942 | 7.657

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6595596 | 195413475 | 216837788 | 107 | 29 | 27 | 0 | 0 | 10
Residence | main | 6991016 | 195413475 | 207418914 | 107 | 29 | 27 | 0 | 0 | 10
Residence | repeat | 7030664 | 195413475 | 203920886 | 107 | 29 | 27 | 0 | 0 | 10
Film | warm | 7061068 | 195413475 | 204909954 | 107 | 29 | 27 | 0 | 0 | 10
Film | main | 7106456 | 195413475 | 209201822 | 107 | 29 | 27 | 0 | 0 | 10
Film | repeat | 7105012 | 195413475 | 203916010 | 107 | 29 | 27 | 0 | 0 | 10
Study | warm | 7075532 | 195413475 | 203658122 | 107 | 29 | 27 | 0 | 0 | 10
Study | main | 7187864 | 195413475 | 207295574 | 107 | 29 | 27 | 0 | 0 | 10
Study | repeat | 7191056 | 195413475 | 203775822 | 107 | 29 | 27 | 0 | 0 | 10

