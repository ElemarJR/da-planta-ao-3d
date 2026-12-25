# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:21:07.029Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13855763 bytes. SHA-256 `acb02aa08cbf991d520299eec0f4ad57d88adf32893324c6bb73db64f9f66a40`. Navigation load event completed after 6101.300 ms. Decoded plan and explicit initial render plus two animation callbacks after 6211.700 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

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
Residence | wall | 3601 | 16.666 | 16.700 | 17.000 | 17.500 | 17.700
Residence | cpu | 3601 | 0.614 | 0.500 | 1.100 | 1.500 | 2.100
Residence | gpu | 3601 | 3.039 | 2.626 | 5.676 | 7.540 | 10.303
Film | wall | 3601 | 16.666 | 16.700 | 17.500 | 17.600 | 17.800
Film | cpu | 3601 | 0.609 | 0.500 | 1.200 | 1.400 | 1.800
Film | gpu | 3601 | 2.913 | 2.576 | 5.059 | 6.663 | 9.658
Study | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 19.400
Study | cpu | 3601 | 0.523 | 0.500 | 0.900 | 1.400 | 3.900
Study | gpu | 3601 | 3.144 | 2.900 | 5.873 | 7.301 | 9.197

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6042360 | 123210198 | 244801119 | 74 | 23 | 26 | 0 | 0 | 10
Residence | main | 6446068 | 123210198 | 133392777 | 74 | 23 | 26 | 0 | 0 | 10
Residence | repeat | 6460452 | 123210198 | 131188893 | 74 | 23 | 26 | 0 | 0 | 10
Film | warm | 6491548 | 123210198 | 132023901 | 74 | 23 | 26 | 0 | 0 | 10
Film | main | 6515936 | 123210198 | 133942893 | 74 | 23 | 26 | 0 | 0 | 10
Film | repeat | 6522840 | 123210198 | 130559093 | 74 | 23 | 26 | 0 | 0 | 10
Study | warm | 6526880 | 123210198 | 130837493 | 74 | 23 | 26 | 0 | 0 | 10
Study | main | 6535940 | 123210198 | 133072013 | 74 | 23 | 26 | 0 | 0 | 10
Study | repeat | 6548476 | 123210198 | 130768301 | 74 | 23 | 26 | 0 | 0 | 10

