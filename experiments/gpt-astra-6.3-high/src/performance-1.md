# Gate 4 • Technical measurements

Raw data in [benchmark-1.json](benchmark-1.json). Captured 2026-12-23T12:47:17.662Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 1684658 bytes. SHA-256 `17b2ec3d63f75e99a85699dc751b551488d663ec7c66fd95ddf51cbe4bd09d30`. Navigation load event completed after 440.800 ms. Decoded plan and explicit initial render plus two animation callbacks after 483.800 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 20, program links 10. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 17.500 | 17.700 | 18.100
Residence | cpu | 3601 | 0.359 | 0.300 | 0.600 | 0.800 | 1.500
Residence | gpu | 3601 | 2.665 | 2.542 | 4.406 | 5.851 | 12.534
Film | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 17.800
Film | cpu | 3601 | 0.350 | 0.300 | 0.500 | 0.600 | 0.900
Film | gpu | 3601 | 3.072 | 2.737 | 5.798 | 6.804 | 13.790
Study | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.900
Study | cpu | 3601 | 0.369 | 0.400 | 0.500 | 0.600 | 1.000
Study | gpu | 3601 | 1.711 | 1.487 | 3.102 | 3.948 | 10.267

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 4725100 | 36850417 | 83331691 | 59 | 10 | 9 | 4 | 2 | 10
Residence | main | 5099240 | 36850417 | 44364849 | 59 | 10 | 9 | 0 | 0 | 10
Residence | repeat | 5107228 | 36850417 | 42853449 | 59 | 10 | 9 | 0 | 0 | 10
Film | warm | 5114740 | 36850417 | 42872893 | 59 | 10 | 9 | 0 | 0 | 10
Film | main | 5131968 | 36850417 | 44158816 | 59 | 10 | 9 | 0 | 0 | 10
Film | repeat | 5133288 | 36850417 | 42890701 | 59 | 10 | 9 | 0 | 0 | 10
Study | warm | 5196848 | 36850417 | 43895244 | 59 | 10 | 12 | 6 | 3 | 10
Study | main | 5212604 | 36850417 | 44295605 | 59 | 10 | 12 | 0 | 0 | 10
Study | repeat | 5215664 | 36850417 | 43507133 | 59 | 10 | 12 | 0 | 0 | 10

