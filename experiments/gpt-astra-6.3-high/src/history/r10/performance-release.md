# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:42:18.730Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 11035608 bytes. SHA-256 `063ec4ca621adadf2b74db788befd1f6d680f8627cda6bb98005d221ec18864a`. Navigation load event completed after 6309.400 ms. Decoded plan and explicit initial render plus two animation callbacks after 6429.600 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 56, program links 28. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 16.900 | 17.400 | 17.700
Residence | cpu | 3601 | 0.549 | 0.500 | 1.000 | 1.100 | 1.400
Residence | gpu | 3601 | 3.089 | 2.847 | 5.060 | 6.544 | 11.276
Film | wall | 3601 | 16.666 | 16.700 | 17.500 | 17.600 | 17.800
Film | cpu | 3601 | 0.543 | 0.500 | 1.000 | 1.100 | 1.400
Film | gpu | 3601 | 3.069 | 2.986 | 4.735 | 5.564 | 7.905
Study | wall | 3601 | 16.666 | 16.700 | 17.200 | 17.600 | 18.500
Study | cpu | 3601 | 0.417 | 0.400 | 0.600 | 0.700 | 1.000
Study | gpu | 3601 | 2.963 | 2.753 | 4.832 | 5.876 | 7.750

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6346856 | 159302777 | 318248319 | 101 | 22 | 26 | 2 | 1 | 10
Residence | main | 6791500 | 159302777 | 171434036 | 101 | 22 | 26 | 0 | 0 | 10
Residence | repeat | 6823392 | 159302777 | 168118492 | 101 | 22 | 26 | 0 | 0 | 10
Film | warm | 6847780 | 159302777 | 167340136 | 101 | 22 | 26 | 0 | 0 | 10
Film | main | 6901016 | 159302777 | 170215024 | 101 | 22 | 26 | 0 | 0 | 10
Film | repeat | 6904996 | 159302777 | 167376332 | 101 | 22 | 26 | 0 | 0 | 10
Study | warm | 6911184 | 159302777 | 167234508 | 101 | 22 | 26 | 0 | 0 | 10
Study | main | 6926192 | 159302777 | 169609708 | 101 | 22 | 26 | 0 | 0 | 10
Study | repeat | 6935208 | 159302777 | 167205228 | 101 | 22 | 26 | 0 | 0 | 10

