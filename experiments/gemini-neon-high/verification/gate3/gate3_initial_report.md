# Gate 3 Independent UX & Interaction Evaluation Report (Initial Audit — Preserved Verbatim)

**Evaluator Subagent Conversation:** `9a77b47e-daf8-4bad-8e73-c6ea87f01a9f`
**Verdict:** **FAIL**
**Defect Summary:** 0 Critical | 3 Major | 4 Moderate | 3 Minor

## Defect Summary
- **M-1 [Major]:** Automated cinematic walkthrough spline arc-length desynchronization (`posCurve` vs `lookCurve`), tight turns (`0.17 m`), blank-wall staring (`00:04.5`, `00:09.5`, `00:13.0–13.5`, `00:14.5`), caption drift, and view-angle snap on stop.
- **M-2 [Major]:** 3D Floor Plan Overlay at `y = 0.04 m` with `depthTest: true` occluded by walls, cores, and furniture (`36_floorplan_overlay_comparison.png`).
- **M-3 [Major]:** Free Cam `E` ascend conflicts with global `E` Controls Drawer toggle; advertised `F1`/`F2`/`F3`/`Space` shortcuts unwired; `SELECT` not guarded in keydown listener.
- **Mod-1 [Moderate]:** Switching to Cinematic mode mutates `state.timeOfDay` to `17.25` instead of preserving user time of day.
- **Mod-2 [Moderate]:** Pointer-lock raycasts from frozen cursor instead of screen center `(0,0)`; `dblclick` trigger undocumented; static `#controls-hint`.
- **Mod-3 [Moderate]:** Cutaway Walls mode leaves full-height wireframes, mullions, doors, and cores protruding (`34_model_cutaway_iso.png`).
- **Mod-4 [Moderate]:** `#tog-all-doors` initial text contradicts open doors; `restoreDefaults()` doesn't sync drawer toggle text/classes; `R` key does not stop active walkthrough.
- **Min-1 / Min-2 / Min-3 [Minor]:** Curtain shift jump on frame 1, Service/Staff badge overlap, Free Cam outside-footprint recovery & DOM/keyboard event coverage in `ux-test`.
