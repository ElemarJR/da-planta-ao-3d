# Gate 4 • Technical measurements

Raw data in [benchmark-release.json](benchmark-release.json). Captured 2026-12-23T13:58:46.975Z using headless Google Chrome 159.0.8154.113 with ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version).

```
ProductName:		macOS
ProductVersion:		14.4.1
BuildVersion:		23E224
machdep.cpu.brand_string: Apple M3 Max
hw.memsize: 137438953472
```

Runtime archive measured as the standalone HTML entry point, 19779797 bytes. SHA-256 `a6a95c1fd74b45c875439410d4c70f4cb26047ebc9deba32af1a16bc8c6c03dc`. Navigation load event completed after 6963.700 ms. Decoded plan and explicit initial render plus two animation callbacks after 6990.400 ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations 60, program links 30. Requests ["index.html"]. Console []. Runtime errors [].

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run were met. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
Residence | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Film | 1920×1080 | 3601 | 16.666 | 16.700 | 16.700 | 16.800 | 16.800 | 60.002 | 0
Study | 1920×1080 | 3601 | 16.666 | 16.700 | 16.800 | 16.800 | 16.800 | 60.002 | 0

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
Residence | wall | 3601 | 16.666 | 16.700 | 17.100 | 17.600 | 18.600
Residence | cpu | 3601 | 0.739 | 0.700 | 1.400 | 1.700 | 2.800
Residence | gpu | 3601 | 4.185 | 3.808 | 7.032 | 10.653 | 22.981
Film | wall | 3601 | 16.666 | 16.700 | 18.100 | 18.600 | 19.300
Film | cpu | 3601 | 0.706 | 0.700 | 1.200 | 1.500 | 2.000
Film | gpu | 3601 | 3.895 | 3.684 | 6.075 | 7.538 | 11.964
Study | wall | 3601 | 16.666 | 16.700 | 17.200 | 18.200 | 18.800
Study | cpu | 3601 | 0.516 | 0.500 | 0.800 | 1.200 | 2.100
Study | gpu | 3601 | 3.294 | 3.022 | 5.449 | 6.775 | 8.433

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
Residence | warm | 6878920 | 229554385 | 380050506 | 108 | 28 | 27 | 0 | 0 | 10
Residence | main | 7124116 | 229554385 | 241101912 | 108 | 28 | 27 | 0 | 0 | 10
Residence | repeat | 7147672 | 229554385 | 238164728 | 108 | 28 | 27 | 0 | 0 | 10
Film | warm | 7179736 | 229554385 | 238195044 | 108 | 28 | 27 | 0 | 0 | 10
Film | main | 7218916 | 229554385 | 244133560 | 108 | 28 | 27 | 0 | 0 | 10
Film | repeat | 7227884 | 229554385 | 237893552 | 108 | 28 | 27 | 0 | 0 | 10
Study | warm | 7197588 | 229554385 | 237930404 | 108 | 28 | 27 | 0 | 0 | 10
Study | main | 7312016 | 229554385 | 240282364 | 108 | 28 | 27 | 0 | 0 | 10
Study | repeat | 7331960 | 229554385 | 238666432 | 108 | 28 | 27 | 0 | 0 | 10

