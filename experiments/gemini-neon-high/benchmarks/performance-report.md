# Performance Report — Phase 13 Build (Normal-Oriented SSAO + 3D Coastal Skyline + CubeCamera IBL + Planar Reflector + 3D Path-Traced GI)

**Target Hardware Status:** **PENDING TARGET HARDWARE**  
All measured results below were captured on the available execution host (**Apple MacBook Pro with Apple M3 Max**). Exact verification on the specified **Apple MacBook Pro with Apple M3 Pro** remains pending execution on actual M3 Pro hardware using `npm run benchmark`. No estimated or extrapolated numbers are presented as measured performance.

---

## 1. Host Hardware, Software & Rendering Configuration
- **Execution Host CPU / GPU:** Apple M3 Max (16 CPU cores, 128 GB RAM)
- **WebGL Hardware Renderer:** `ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version)` (`Google Inc. (Apple)`)
- **Operating System:** macOS (`Darwin 23.4.0 arm64`)
- **Browser:** `Google Chrome 159.0.8154.113`
- **Rendering API:** WebGL 2 + `EXT_disjoint_timer_query_webgl2` (hardware GPU timestamps active)
- **Active Real-Time Pipeline:** View-Space Normal-Oriented 16-tap Hemisphere SSAO with opaque-only depth pre-pass and cutaway clipping plane support (`PostProcessing.ts`), Real 3D Parallaxed Coastal Cityscape + Shimmering Ocean Bay + Procedural Atmospheric Sky Dome (`CoastalSkylineBuilder.ts`), Real Interior `CubeCamera -> PMREM` IBL reflections, Real Planar `Reflector` Mirror in Powder Room, Custom GLSL Refractive Rippled Spa Water & Gaussian Flame Shaders, C++20 Path-Traced 2D Floor GI + 3D GI Irradiance Volume shaders, `2048×2048` `PCFSoftShadowMap` directional sun + 2 static-cached shadow-casting interior hero spot keys, Filmic Split-Tone Grade & Bloom
- **Rendering Resolution (Baseline):** `1920 × 1080` (`dpr = 1.0`, quality tier `high`)
- **Retina Stress Profile:** `2880 × 1620` (`dpr = 1.5` cap on `deviceScaleFactor = 2`)
- **Total Offline Distribution Size (`dist/`):** **`81.77 MB`** (100% self-contained, zero runtime CDN/network calls)
- **Offline Runtime Verification:** `0` external network requests, `0` console/runtime errors

---

## 2. Boot & Shader Warmup Measurements
- **Application Boot (`appBootMs`, including full texture decode + CubeCamera PMREM capture + 3-mode shader pre-compile):** `1695 ms`
- **PMREM & Multi-Mode Shader Pre-Warm (`shaderWarmupMs`):** `1260 ms`
- **Runtime Hitching on Mode Switch:** `0` dropped spikes (`>2000 ms`) across all 10,801 measured steady-state frames

---

## 3. Steady-State 60-Second Walkthrough Benchmarks (`1920 × 1080`, `high` quality)

| Visualization Mode | Samples | Presented Avg / Med / p95 / p99 / Max (ms) | Avg FPS | CPU Avg / p99 / Max (ms) | GPU Avg / p95 / p99 / Max (ms) | Draw Calls | Triangles |
|---|---:|---|---:|---|---|---:|---:|
| **Photorealistic** | 3,601 | `16.666` / `16.7` / `16.8` / `16.8` / `16.8` | **60.00** | `2.912` / `4.80` / `7.20` | **`8.951`** / `13.978` / `15.575` / `20.288` | 517 | 2,853,594 |
| **Cinematic** | 3,601 | `16.666` / `16.7` / `16.7` / `16.8` / `16.8` | **60.00** | `2.869` / `4.60` / `5.70` | **`9.275`** / `14.077` / `18.798` / `27.575` | 521 | 2,866,714 |
| **Architectural Model** | 3,599 | `16.675` / `16.7` / `16.8` / `16.8` / `33.3` | **59.97** | `2.841` / `4.90` / `6.10` | **`9.315`** / `14.177` / `16.685` / `24.264` | 484 | 2,840,571 |

### Retina 1.5× DPR Stress Profile (`2880 × 1620` Physical Pixels, 20-Second Steady-State Walkthrough)
- **Presented Interval:** `25.995 ms` avg / `33.4 ms` p99 / `66.6 ms` max (`38.47 FPS` — exceeded 60 FPS frame budget at 2880×1620 with 2.93M triangles + normal-reconstructing SSAO; `1920 × 1080` baseline remains locked at 60.00 FPS with `8.95–9.32 ms` GPU!)
- **CPU Frame Time:** `2.841 ms` avg / `5.8 ms` p99 / `69.5 ms` max
- **GPU Execution Time:** `32.765 ms` avg / `48.995 ms` p99 / `56.754 ms` max

---

## 4. Repeated-Walkthrough Memory & WebGL Resource Soak Test (3 Cycles, Post-GC)
| Soak Cycle | Active Mode | Post-GC JS Heap (MB) | WebGL Geometries | WebGL Textures | WebGL Programs |
|---:|---|---:|---:|---:|---:|
| Cycle 1 | Photorealistic | `93.38 MB` | 615 | 97 | 146 |
| Cycle 2 | Architectural Model | `93.45 MB` | 615 | 97 | 146 |
| Cycle 3 | Photorealistic | `93.47 MB` | 615 | 97 | 146 |

- **Net Post-GC Heap Growth Across 3 Cycles:** **`+0.09 MB`** (`93.38 → 93.45 → 93.47 MB`, zero progressive leak)
- **WebGL Resource Invariance:** `geometries = 615`, `textures = 97`, `programs = 146` (zero GPU resource leak)

---

## 5. Acceptance Criteria Assessment (Measured Host vs Target Hardware)
| Criterion | Threshold | Measured on Host (Apple M3 Max, 1920×1080) | Host Result | Target (Apple M3 Pro) |
|---|---|---|---:|---:|
| Rendering resolution | `>= 1920 × 1080` | `1920 × 1080` (`high` quality) | **PASS** | Pending |
| Average frame time | `<= 16.7 ms` | `16.666–16.675 ms` presented (`8.95–9.32 ms` GPU) | **PASS** | Pending |
| 99th-percentile frame time | `<= 25.0 ms` | `16.8 ms` presented (`15.58–18.80 ms` GPU) | **PASS** | Pending |
| Max steady-state frame time | `<= 50.0 ms` | `16.8–33.3 ms` presented (`20.29–27.58 ms` GPU) | **PASS** | Pending |
| Console / runtime errors | `0` | `0` | **PASS** | Pending |
| Progressive memory growth | None | `+0.09 MB` post-GC soak delta | **PASS** | Pending |
| Offline zero external requests | `0` | `0` | **PASS** | Pending |

Raw JSON output: `benchmarks/benchmark_results.json`.
