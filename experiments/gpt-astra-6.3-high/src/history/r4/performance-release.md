# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:10:59.618Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13840006 bytes. SHA-256 `e0f414e41463c8e3c672ee950a8075f81b1d4ec81cec2d5630a7bb0721b57afb`. Navigation load event completed after 2984.400 ms. Decoded plan and explicit initial render plus two animation callbacks after 3134.600 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 36, program links 18. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3598 | 16.680 | 16.700 | 16.700 | 16.800 | 49.900 | 59.952 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.900
Residence | cpu | 3601 | 0.501 | 0.500 | 0.700 | 0.800 | 1.400
Residence | gpu | 3601 | 2.149 | 1.869 | 4.164 | 5.631 | 8.108
Film | wall | 3601 | 16.666 | 16.700 | 17.500 | 17.700 | 24.000
Film | cpu | 3601 | 0.663 | 0.600 | 1.200 | 1.500 | 3.400
Film | gpu | 3601 | 2.713 | 2.502 | 4.742 | 6.595 | 29.212
Study | wall | 3598 | 16.680 | 16.700 | 18.000 | 20.300 | 43.900
Study | cpu | 3598 | 0.847 | 0.700 | 1.700 | 3.600 | 12.100
Study | gpu | 3598 | 2.667 | 2.257 | 5.044 | 6.747 | 49.649

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 5372232 | 78418713 | 90389319 | 66 | 19 | 16 | 4 | 2 | 10
Residence | main | 5668692 | 78418713 | 87424988 | 66 | 19 | 16 | 0 | 0 | 10
Residence | repeat | 5674128 | 78418713 | 84667556 | 66 | 19 | 16 | 0 | 0 | 10
Film | warm | 5686272 | 78418713 | 85242800 | 66 | 19 | 16 | 0 | 0 | 10
Film | main | 5710388 | 78418713 | 87203516 | 66 | 19 | 16 | 0 | 0 | 10
Film | repeat | 5723712 | 78418713 | 85955944 | 66 | 19 | 16 | 0 | 0 | 10
Study | warm | 5733520 | 78418713 | 85163340 | 66 | 19 | 16 | 0 | 0 | 10
Study | main | 5756536 | 78418713 | 87327972 | 66 | 19 | 16 | 0 | 0 | 10
Study | repeat | 5757760 | 78418713 | 85918356 | 66 | 19 | 16 | 0 | 0 | 10

