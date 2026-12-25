# Gate 4 • Technical measurements

Raw data in [benchmark-final.json](benchmark-final.json). Captured 2026-12-23T12:49:50.593Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 1688831 bytes. SHA-256 `abff19cd457e10dffb5d680eb9730a28ca00410aecf745615a528f55962cbbfa`. Navigation load event completed after 1403.200 ms. Decoded plan and explicit initial render plus two animation callbacks after 1520.900 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 20, program links 10. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 18.200
Residence | cpu | 3601 | 0.373 | 0.400 | 0.500 | 0.600 | 1.400
Residence | gpu | 3601 | 2.096 | 1.854 | 3.593 | 4.263 | 7.175
Film | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.800
Film | cpu | 3601 | 0.410 | 0.400 | 0.700 | 0.800 | 1.100
Film | gpu | 3601 | 2.928 | 2.816 | 4.416 | 5.790 | 9.116
Study | wall | 3601 | 16.666 | 16.700 | 17.400 | 17.600 | 17.900
Study | cpu | 3601 | 0.338 | 0.300 | 0.600 | 0.700 | 0.900
Study | gpu | 3601 | 1.659 | 1.374 | 3.534 | 4.441 | 11.352

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 4814476 | 40960737 | 93286876 | 63 | 10 | 9 | 4 | 2 | 10
Residence | main | 5187012 | 40960737 | 48971192 | 63 | 10 | 9 | 0 | 0 | 10
Residence | repeat | 5194984 | 40960737 | 47025492 | 63 | 10 | 9 | 0 | 0 | 10
Film | warm | 5199164 | 40960737 | 46972660 | 63 | 10 | 9 | 0 | 0 | 10
Film | main | 5218076 | 40960737 | 48159568 | 63 | 10 | 9 | 0 | 0 | 10
Film | repeat | 5222416 | 40960737 | 47240240 | 63 | 10 | 9 | 0 | 0 | 10
Study | warm | 5291296 | 40960737 | 48345771 | 63 | 10 | 12 | 6 | 3 | 10
Study | main | 5304716 | 40960737 | 48374684 | 63 | 10 | 12 | 0 | 0 | 10
Study | repeat | 5307324 | 40960737 | 47135080 | 63 | 10 | 12 | 0 | 0 | 10

