# Timings by revision

Each row comes from one warmed 60-second sweep on the M3 Max at 1920 × 1080. Rows give milliseconds except for the frame rate. The last column measures wall time between callbacks. This differs from the animation timestamp interval. GPU times use browser queries. Different background workloads can affect individual runs. Hardware acceptance on the M3 Pro remains open.

| Build and raw data | Mode | FPS | Mean | p99 | Max | CPU mean | GPU mean | Max callback gap |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| [BASELINE · 17e2be7d](baseline/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.37 | 2.14 | 17.80 |
| [BASELINE · 17e2be7d](baseline/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.33 | 3.15 | 17.60 |
| [BASELINE · 17e2be7d](baseline/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.34 | 2.66 | 17.80 |
| [R4 · e0f414e4](r4/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.50 | 2.15 | 17.90 |
| [R4 · e0f414e4](r4/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.66 | 2.71 | 24.00 |
| [R4 · e0f414e4](r4/benchmark-release.json) | Study | 59.952 | 16.680 | 16.80 | 49.90 | 0.85 | 2.67 | 43.90 |
| [R5 · f2263642](r5/benchmark-release.json) | Residence | 59.952 | 16.680 | 16.80 | 50.00 | 0.80 | 3.06 | 64.00 |
| [R5 · f2263642](r5/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.74 | 3.56 | 17.70 |
| [R5 · f2263642](r5/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.45 | 3.00 | 17.70 |
| [R6 · 4703c441](r6/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.69 | 3.01 | 17.80 |
| [R6 · 4703c441](r6/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.58 | 3.19 | 17.80 |
| [R6 · 4703c441](r6/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.45 | 2.87 | 17.70 |
| [R7 · acb02aa0](r7/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.61 | 3.04 | 17.70 |
| [R7 · acb02aa0](r7/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.61 | 2.91 | 17.80 |
| [R7 · acb02aa0](r7/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.52 | 3.14 | 19.40 |
| [R8 · 9aa17356](r8/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.66 | 3.14 | 17.80 |
| [R8 · 9aa17356](r8/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.59 | 3.65 | 17.70 |
| [R8 · 9aa17356](r8/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.49 | 3.55 | 18.70 |
| [R9 · ec62a9f4](r9/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.57 | 3.18 | 17.80 |
| [R9 · ec62a9f4](r9/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.52 | 3.62 | 17.80 |
| [R9 · ec62a9f4](r9/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.40 | 4.59 | 17.70 |
| [R10 · 063ec4ca](r10/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.55 | 3.09 | 17.70 |
| [R10 · 063ec4ca](r10/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.54 | 3.07 | 17.80 |
| [R10 · 063ec4ca](r10/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.42 | 2.96 | 18.50 |
| [R11 · 30d4a487](r11/benchmark-release.json) | Residence | 60.003 | 16.666 | 16.80 | 16.80 | 0.67 | 3.52 | 18.80 |
| [R11 · 30d4a487](r11/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.65 | 3.46 | 18.70 |
| [R11 · 30d4a487](r11/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.53 | 2.84 | 18.70 |
| [R12 · 036531d2](r12/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.66 | 3.43 | 18.70 |
| [R12 · 036531d2](r12/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.63 | 3.30 | 18.70 |
| [R12 · 036531d2](r12/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.58 | 3.08 | 19.30 |
| [R13 · dc0be5cb](r13/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.72 | 3.90 | 18.70 |
| [R13 · dc0be5cb](r13/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.63 | 3.45 | 18.70 |
| [R13 · dc0be5cb](r13/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.54 | 3.52 | 19.10 |
| [R14 · a6a95c1f](r14/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.74 | 4.18 | 18.60 |
| [R14 · a6a95c1f](r14/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.71 | 3.90 | 19.30 |
| [R14 · a6a95c1f](r14/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.52 | 3.29 | 18.80 |
| [R15 · d8cb5b5c](r15/benchmark-release.json) | Residence | 60.002 | 16.666 | 16.80 | 16.80 | 0.70 | 3.87 | 19.40 |
| [R15 · d8cb5b5c](r15/benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.66 | 3.57 | 19.00 |
| [R15 · d8cb5b5c](r15/benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.58 | 3.26 | 19.10 |
| [R16 · 5a7dc309](../benchmark-release.json) | Residence | 59.919 | 16.689 | 16.80 | 33.40 | 0.86 | 4.68 | 30.20 |
| [R16 · 5a7dc309](../benchmark-release.json) | Film | 60.002 | 16.666 | 16.80 | 16.80 | 0.89 | 4.22 | 18.70 |
| [R16 · 5a7dc309](../benchmark-release.json) | Study | 60.002 | 16.666 | 16.80 | 16.80 | 0.52 | 4.16 | 22.70 |
