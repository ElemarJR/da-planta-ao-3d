# Gate 1 — Pre-Production Canonical Model Audit Report (Initial Audit — Preserved Verbatim)

**Audit Scope:** Independent architectural fidelity audit of `apartment.canonical.json`, `architectural-assumptions.md`, Gate 1 verification renders (`ortho_plan.png`, `overlay_wireframe.png`, `overlay_50_50.png`, `side_by_side_comparison.png`, `section_ns.png`, `section_ew.png`, `whitebox_iso.png`), and automated metrics (`cpp_audit.json`, `alignment_metrics.json`) directly against `original_floorplan.jpg` (736 × 1094 px).

**Auditor Subagent Conversation:** `e2f08e05-d597-464a-bb1c-ea153a008efb`

## Executive Verdict: **FAIL**

- **5 Major defects:** D-01 (five unmapped interior floor voids totaling 2.54 m²), D-02 (three severe room-polygon overlaps totaling >1.44 m²), D-03 (`core_serv_elev_north` shifted 12 px / 0.28 m north + unsealed stairwell vestibule), D-04 (omitted masonry block & 0.42 m wall breach between `staff_bedroom` and `staff_bath`), D-05 (inverted `door_pantry` swing outward into `service_hall` + `door_pantry`/`door_powder` opening offsets).
- **3 Moderate defects:** D-06 (eight exterior windows with erroneous `room_a`/`room_b` bindings), D-07 (`ext_north_suite2` shifted ~6.5 px north), D-08 (A-08 exterior ledges unmodeled, A-05 pocket door `2.20 m` vs `2.15 m` mismatch, `summary.outer_footprint_px` column omission & >1% envelope deviation metrics).
- **2 Minor defects:** D-09 (A-02 dropped soffits & A-04 kitchen/Jacuzzi/laundry window sills undocumented), D-10 (`master_bath` undivided partition footprint & `whitebox_iso.png` south pier cutaway height mismatch).

All 10 defects remediated in Revision 2 (`canonical/apartment.canonical.json` v1.1.0) and resubmitted for independent Gate 1 re-audit.
