# Gate 1 - Reassessment 1

Verdict: **PASS** (0 Critical, 0 Major, 0 Moderate, 2 Minor open). Baseline: `gate1_initial.md`. Audited files: `apartment.json` and `ASSUMPTIONS.md` of 10:04, `evidence/fidelity` and `evidence/whitebox` of 10:06. Same method, face definition (A16) and tolerance (1 % or 1 px) as the initial audit.

## Status per defect

| ID | Initial | Status | Evidence |
|---|---|---|---|
| G1-01 | Moderate | **Closed** | CL-W1, CL-W2, LV-W1, LV-W2 and K-W west faces are all at x 250.0 (collinear); gallery east faces of M-W2, CR-1/2/3 at x 206.0; S23 north y 570.4; S3-S and LV-S north y 766.1. All six failed distances now pass (table below) |
| G1-02 | Moderate | **Closed** | 14 entries added (`wc_a`, `wc_b`, `lav_wc`, `lav_sink`, `ac1-4`, `screen1-3`, `screen_a`, `screen_b`, `screen_staff`). Drawn over the plan by me at 5x: all sit on the drawn item within 2 px |
| G1-03 | Minor | Closed | A21 records the pier ducts as modelled solid |
| G1-04 | Minor | Closed | SF1 y 363.5-372.6 (drawn 363.5-372.5); SH-N1 5.4 px thick |
| G1-05 | Minor | Closed | A22 marks the D20 swing as inferred; A03 refers to it |
| G1-06 | Minor | Closed | A23 documents the SF2 panel |
| G1-07 | Minor | Closed | A24 documents the outer slab band |
| G1-08 | Minor | Closed | D28 and D29 now default to open, as drawn; D20 closed, documented in A03/A22 |
| G1-09 | Minor | **Partly closed** | Powder room depth filled in. Core width, C11-C12 and C12-C13 still have no plan value. My own values are within tolerance (below), so this is a gap in the evidence, not in the geometry |
| G1-10 | Minor | **Partly closed** | `desk2` (y 440.8) and `coffee` (x 369) corrected. `desk3` now starts at y 634.5, 1.3 px (33 mm) inside wall B3-S (face y 635.8); it was 0.8 px before |

## Distances that had failed

| Distance | Plan px | Model px before | Model px now | Dev. px | Dev. % | Result |
|---|---|---|---|---|---|---|
| Gallery clear width | 44.03 | 42.36 | 44.00 | -0.02 | -0.1 | ok |
| Master antechamber width | 44.0 | 40.9 | 44.0 | 0.0 | 0.0 | ok |
| Powder antechamber width | 44.0 | 40.9 | 44.0 | 0.0 | 0.0 | ok |
| Suite 2 depth | 129.4 | 127.25 | 129.77 | +0.4 | +0.3 | ok |
| Suite 3 depth | 130.1 | 128.07 | 130.29 | +0.2 | +0.1 | ok |
| Powder room depth | 79.2 | 77.06 | 79.28 | +0.1 | +0.1 | ok |

Plan values are those of the initial audit; the gallery was measured again.

## Regression checks

Measurements not taken in the first audit:

| Distance | Scan band (px) | Plan px | Model px | Dev. px | Dev. % | Result |
|---|---|---|---|---|---|---|
| Bath 1 depth | x 80-95 | 56.14 | 56.01 | -0.13 | -0.2 | ok |
| Staff room depth to C15 | x 600-612 / 622-640 | 75.24 | 74.59 | -0.65 | -0.9 | ok |
| Antechamber width, south end | y 254-258 | 44.44 | 44.00 | -0.43 | -1.0 | ok |
| Wall CL-W2 thickness | y 256-286 | 3.87 | 4.04 | +0.17 | - | ok |
| Wall S23 thickness (low contrast) | x 100-106 | 3.00 | 3.97 | +0.96 | - | ok (< 1 px) |
| TV wall to pier C10b | x 84-88 | 182.53 | 181.61 | -0.92 | -0.5 | ok |
| East lift clear width | y 700-722 | 72.30 | 71.62 | -0.68 | -0.9 | ok |
| Shaft SF2 inner depth | x 470-500 | 27.92 | 27.87 | -0.05 | -0.2 | ok |

Repeated after the wall changes: overall width -0.01 %, overall depth -0.05 %, master width -0.22 %, core width +0.37 % (214.93 / 215.73 px), core depth +0.41 %, service hall depth -0.62 px, C11-C12 -0.26 %, C12-C13a -0.62 %. All ok.

- No overlap between rooms, none between rooms and walls. Counts unchanged: 33 rooms, 142 walls, 29 doors, 21 windows, 10 rails, 6 shafts, 36 topology links.
- Doors D03, D15 and D16 follow the moved walls; hinges and leaves are unchanged. Windows and rails are unchanged except W02, whose inner face follows the M-W2 correction.
- White-box top view matches the revised JSON; no gap, stray wall or blocked door seen. The isometric, section and interior views were not reopened.

## Open items (Minor, do not block)

1. **G1-10:** move `desk3` to start at y 635.8 or later.
2. **G1-09:** fill in the three remaining plan values in `dimensions.csv`.

## Verdict

**PASS.** No defect above Minor remains.
