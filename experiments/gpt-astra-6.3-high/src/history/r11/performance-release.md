# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:47:03.860Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13635542 bytes. SHA-256 `30d4a4879affd860828483f1939ee7f0811f198f2836df5a58cfd28a5260053f`. Navigation load event completed after 6405.700 ms. Decoded plan and explicit initial render plus two animation callbacks after 6527.700 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 58, program links 29. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.003 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 18.000 | 18.600 | 18.800
Residence | cpu | 3601 | 0.666 | 0.600 | 1.100 | 1.300 | 2.200
Residence | gpu | 3601 | 3.519 | 3.217 | 5.817 | 7.745 | 17.121
Film | wall | 3601 | 16.666 | 16.700 | 17.900 | 18.500 | 18.700
Film | cpu | 3601 | 0.647 | 0.600 | 1.200 | 1.400 | 1.900
Film | gpu | 3601 | 3.460 | 3.175 | 5.835 | 7.005 | 8.539
Study | wall | 3601 | 16.666 | 16.700 | 17.500 | 18.400 | 18.700
Study | cpu | 3601 | 0.534 | 0.500 | 0.800 | 1.300 | 1.900
Study | gpu | 3601 | 2.844 | 2.641 | 4.514 | 5.758 | 8.400

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6405756 | 171482100 | 338925279 | 102 | 26 | 26 | 0 | 0 | 10
Residence | main | 6883132 | 171482100 | 182858811 | 102 | 26 | 26 | 0 | 0 | 10
Residence | repeat | 6913868 | 171482100 | 180400107 | 102 | 26 | 26 | 0 | 0 | 10
Film | warm | 6947668 | 171482100 | 179467907 | 102 | 26 | 26 | 0 | 0 | 10
Film | main | 6970672 | 171482100 | 183973695 | 102 | 26 | 26 | 0 | 0 | 10
Film | repeat | 6972940 | 171482100 | 179694631 | 102 | 26 | 26 | 0 | 0 | 10
Study | warm | 6948984 | 171482100 | 179546951 | 102 | 26 | 26 | 0 | 0 | 10
Study | main | 6999796 | 171482100 | 182423107 | 102 | 26 | 26 | 0 | 0 | 10
Study | repeat | 7012468 | 171482100 | 180252643 | 102 | 26 | 26 | 0 | 0 | 10

