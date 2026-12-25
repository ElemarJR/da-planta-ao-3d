# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:14:24.772Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 13845084 bytes. SHA-256 `f2263642a26ae7cbd06e93763d386028b6e25d33bf16d78611958346dd18c7ff`. Navigation load event completed after 6386.200 ms. Decoded plan and explicit initial render plus two animation callbacks after 6524.300 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 40, program links 20. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3598 | 16.680 | 16.700 | 16.700 | 16.800 | 50.000 | 59.952 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3598 | 16.680 | 16.700 | 17.500 | 17.800 | 64.000
Residence | cpu | 3598 | 0.801 | 0.800 | 1.400 | 1.800 | 4.200
Residence | gpu | 3598 | 3.059 | 2.769 | 5.686 | 7.302 | 10.565
Film | wall | 3601 | 16.666 | 16.700 | 17.300 | 17.600 | 17.700
Film | cpu | 3601 | 0.743 | 0.700 | 1.100 | 1.400 | 2.900
Film | gpu | 3601 | 3.558 | 3.213 | 6.431 | 7.855 | 11.303
Study | wall | 3601 | 16.666 | 16.700 | 17.200 | 17.500 | 17.700
Study | cpu | 3601 | 0.448 | 0.400 | 0.700 | 0.800 | 1.100
Study | gpu | 3601 | 3.002 | 2.737 | 5.501 | 6.968 | 9.582

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 5565132 | 106817853 | 167709021 | 68 | 19 | 16 | 0 | 0 | 10
Residence | main | 5801452 | 106817853 | 116037188 | 68 | 19 | 16 | 0 | 0 | 10
Residence | repeat | 5808608 | 106817853 | 113799552 | 68 | 19 | 16 | 0 | 0 | 10
Film | warm | 5836636 | 106817853 | 113844612 | 68 | 19 | 16 | 0 | 0 | 10
Film | main | 5868468 | 106817853 | 115690544 | 68 | 19 | 16 | 0 | 0 | 10
Film | repeat | 5872284 | 106817853 | 113817636 | 68 | 19 | 16 | 0 | 0 | 10
Study | warm | 5889664 | 106817853 | 113779224 | 68 | 19 | 16 | 0 | 0 | 10
Study | main | 5905612 | 106817853 | 115696608 | 68 | 19 | 16 | 0 | 0 | 10
Study | repeat | 5906860 | 106817853 | 113677004 | 68 | 19 | 16 | 0 | 0 | 10

