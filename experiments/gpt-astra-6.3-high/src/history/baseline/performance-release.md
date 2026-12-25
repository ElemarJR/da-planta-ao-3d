# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T12:52:42.014Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 1690222 bytes. SHA-256 `17e2be7ded672db166429ecf8490e374af8f76a18e879534c5496e3d8d8f4ac0`. Navigation load event completed after 2290.500 ms. Decoded plan and explicit initial render plus two animation callbacks after 2394.700 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 30, program links 15. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 17.800
Residence | cpu | 3601 | 0.369 | 0.300 | 0.600 | 0.900 | 1.100
Residence | gpu | 3601 | 2.137 | 1.821 | 3.832 | 5.220 | 9.109
Film | wall | 3601 | 16.666 | 16.700 | 17.200 | 17.400 | 17.600
Film | cpu | 3601 | 0.326 | 0.300 | 0.400 | 0.500 | 0.800
Film | gpu | 3601 | 3.150 | 2.985 | 5.824 | 7.192 | 9.178
Study | wall | 3601 | 16.666 | 16.700 | 17.200 | 17.600 | 17.800
Study | cpu | 3601 | 0.338 | 0.300 | 0.700 | 1.000 | 1.300
Study | gpu | 3601 | 2.661 | 2.465 | 5.217 | 6.297 | 7.794

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 5076976 | 48668288 | 114604907 | 64 | 10 | 12 | 0 | 0 | 10
Residence | main | 5300668 | 48668288 | 56416731 | 64 | 10 | 12 | 0 | 0 | 10
Residence | repeat | 5299876 | 48668288 | 55516035 | 64 | 10 | 12 | 0 | 0 | 10
Film | warm | 5308912 | 48668288 | 54799835 | 64 | 10 | 12 | 0 | 0 | 10
Film | main | 5333776 | 48668288 | 56310655 | 64 | 10 | 12 | 0 | 0 | 10
Film | repeat | 5336896 | 48668288 | 54879251 | 64 | 10 | 12 | 0 | 0 | 10
Study | warm | 5346156 | 48668288 | 54973427 | 64 | 10 | 12 | 0 | 0 | 10
Study | main | 5351088 | 48668288 | 56301239 | 64 | 10 | 12 | 0 | 0 | 10
Study | repeat | 5368972 | 48668288 | 54892027 | 64 | 10 | 12 | 0 | 0 | 10

