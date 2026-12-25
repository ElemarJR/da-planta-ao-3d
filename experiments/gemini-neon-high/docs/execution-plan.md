# Execution Plan & Technology Selection

## 1. Environment Assessment
Measured execution host:
- **Hardware:** Apple MacBook Pro — Apple M3 Max, 128 GB Unified Memory
- **OS:** macOS 14 (Darwin 23.4.0 arm64)
- **Browser:** Google Chrome 159.0.8154.113
- **Toolchains:** Node.js v25.2.1, npm, TypeScript, Vite, Clang/Clang++ (C++20), Python 3.14 + Anaconda Python (PIL, NumPy, OpenCV, SciPy, Shapely), FFmpeg, `playwright-core` (driving local Chrome).
- **Hardware Note (Verification Integrity):** Target specification cites Apple M3 Pro; host is Apple M3 Max (higher GPU core count). All benchmarks will be measured on Apple M3 Max with conservative frame-time headroom targets (< 8 ms avg on M3 Max to guarantee < 16.7 ms on M3 Pro), and target M3 Pro hardware verification will be transparently documented as pending exact hardware execution alongside reproducible benchmark scripts.

## 2. Technology Stack & Justification

| Layer | Selected Technology | Rationale (Aligned with Mission Priorities) |
|---|---|---|
| **Canonical Geometry Pipeline** | Python (`build_canonical.py`) -> JSON Schema (`canonical/apartment.canonical.json`) | Rendering-independent single source of truth storing both exact pixel coordinates and calibrated metric coordinates (`43.0 px/m`). |
| **Intermediate Validator & Whitebox Tool** | Custom Native C++20 (`tools/cpp/canonical_engine.cpp`) | Zero-dependency, millisecond execution: validates BFS reachability across all 24 rooms, renders 1:1 orthographic plan, N-S/E-W cross-sections, and a Z-buffered 3D isometric whitebox cutaway for Phase 4 Gate 1 validation before writing browser rendering code. |
| **Real-time 3D Browser Engine** | **Three.js (WebGL 2)** + TypeScript + Vite (bundled offline) | While WebGPU is preferred where mature, Three.js WebGL 2 offers rock-solid, zero-flicker PBR (`MeshPhysicalMaterial`), crisp `PCFSoftShadowMap`, PMREM procedural HDRI IBL reflections, custom ACES Filmic / AgX tone mapping, post-processing (`EffectComposer`, GTAO/SSAO, subtle Bloom, Color Grading), deterministic 60+ FPS frame pacing in Chrome on Apple Silicon, and 100% offline single-bundle reliability without experimental WebGPU shader compilation hitches. |
| **High-Fidelity Textures & PBR Materials** | Custom Python Procedural PBR Map Generator (`tools/python/generate_textures.py`) | Generates seamless high-resolution 1024×1024 / 2048×2048 PNG PBR texture sets (Albedo, Normal, Roughness) for Calacatta Gold marble slabs, European brushed oak planks, fluted walnut cabinetry, travertine stone, woven bouclé & linen upholstery, geometric rugs, brushed brass, matte black anodized aluminum, and curated original canvas artwork — 100% locally bundled, zero external CDN dependencies, zero licensing ambiguity! |
| **Automated Verification & Media Capture** | Playwright + Local Google Chrome + FFmpeg | Headless/headed real Chrome capture at 2560×1440 (gallery) and 1920×1080 (60s deterministic benchmarks + MP4 demo videos), automated UX interaction testing, and frame-time / memory telemetry collection. |

## 3. Nine-Phase Execution Schedule
1. **Phase 1:** Environment assessment, stack selection, execution plan, requirements traceability matrix.
2. **Phase 2:** High-resolution pixel analysis of `original_floorplan.jpg`, scale calibration, 24-room topology extraction, assumptions register.
3. **Phase 3:** Canonical JSON architectural model (`canonical/apartment.canonical.json`).
4. **Phase 4:** Native C++20 geometry validator + orthographic/cross-section/whitebox renderer + aligned overlays + **Independent Gate 1 Architectural Audit (Pre-Production)**.
5. **Phase 5:** Interior design & artistic direction document (`docs/interior-design.md`) defining Warm Brazilian Contemporary Modernism aesthetic + 3 truly distinct visualization modes (Photorealistic, Cinematic, Architectural Model).
6. **Phase 6:** Procedural PBR texture suite (albedo/normal/roughness maps + curated wall art) + high-detail parametric 3D furniture & fixture library covering all 24 rooms.
7. **Phase 7:** Production Three.js + TypeScript browser app with 3 visualization modes, 3 navigation modes, collision detection, interactive floor plan with live camera indicator & 3D floor-plan overlay, all 9 mandatory environmental interactions, minimal luxury UI, automated cinematic walkthrough, and deterministic performance benchmark harness.
8. **Phase 8:** Independent Verification Gates 1, 2, 3, 4 executed via separate isolated subagents.
9. **Phase 9:** Prioritized defect remediation, regression testing, re-verification of affected gates, video/gallery packaging, and factual Final Mission Report.
