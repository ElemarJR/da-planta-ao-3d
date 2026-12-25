# Gate 4 Independent Technical Quality & Performance Audit Report (Initial Audit — Preserved Verbatim)

**Auditor Subagent Conversation:** `4bb9a8bb-ff3a-4246-bc74-51111e467cba`

- **Official Gate 4 Verdict:** `PENDING TARGET HARDWARE` (Measured on Apple M3 Max; target hardware is Apple M3 Pro)
- **Measured-Host (Apple M3 Max) Compliance Assessment:** `FAIL — REMEDIATION REQUIRED`

## Summary of Defects Reported
- **CRIT-01 [Critical]:** Target hardware Apple M3 Pro unavailable (measured on Apple M3 Max); runtime WebGL adapter / OS / Chrome version not dynamically logged in `benchmark_results.json`; `--enable-unsafe-swiftshader` left in benchmark launch args without Metal assertion.
- **MAJ-01 [Major]:** Missing separation of GPU execution time (`EXT_disjoint_timer_query_webgl2`), CPU processing time, and presented `rAF` intervals.
- **MAJ-02 [Major]:** Corrupted draw-call/triangle telemetry in Cinematic mode (`drawCalls: 1, triangles: 1`) due to `renderer.info.autoReset = true` resetting inside `EffectComposer`.
- **MAJ-03 [Major]:** Only 1 walkthrough per mode (no repeated-walkthrough memory soak with `--expose-gc` and `renderer.info.memory` checks); `+10.60 MB` unverified heap delta in Architectural mode.
- **MAJ-04 [Major]:** Missing `package.json` build/dev/preview/benchmark scripts, missing `README.md`, hardcoded absolute path in `tools/capture_and_verify.mjs`, stale paths in RTM.
- **MOD-01 [Moderate]:** `initial_load_ms` does not await async texture loading (`LoadingManager`) and shaders/PMREM envs for Cinematic/Architectural are lazily compiled.
- **MOD-02 [Moderate]:** Benchmark did not include a Retina `1.5×` DPR profile alongside `1920×1080` `dpr=1`.
- **MOD-03 [Moderate]:** Unbatched contact shadows / exterior skyline (`527` draw calls) and 14 always-active forward PointLights.
- **MOD-04 [Moderate]:** `PerformanceMonitor.recordFrame()` silently drops `dtMs > 2000`.
- **MIN-01 / MIN-02 / MIN-03 [Minor]:** Per-frame allocations in `FloorPlanWidget` & `NavigationController`, undisposed temp PMREM scene geometries & dead cylinder in `createAccentChair`, `package.json` `devDependencies` hygiene.
