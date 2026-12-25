# Gate 1 - Independent architectural audit (pre-production pass)

Verdict: **FAIL** (0 Critical, 0 Major, 2 Moderate, 8 Minor). Both Moderate defects are local corrections to data; the layout itself is faithful.

## 1. Scope and method

Compared: `model/original_plan.png` (736 x 1094) against `model/apartment.json`, `docs/ASSUMPTIONS.md`, `evidence/whitebox/`, `evidence/fidelity/`, `evidence/scale.json`. No project file was changed other than this report. `tools/` was not used as justification.

- The model was projected to image pixels with px = x/0.0255319 + 380, py = z/0.0255319 + 540 and drawn over 4x enlargements of the whole plan (six tiles). Every wall, door, leaf, window, rail, shaft and registered furniture rectangle was checked by eye.
- Distances were measured with an independent script: median grey profile over a scan band, face = half-rise between the wall-grey fill and its light outline. This is the project's own definition in A16 ("wall faces are where the grey fill ends"). Coordinates are pixel-edge coordinates. Repeatability is about +-0.3 px. Where a leaf, a shadow or furniture touched the wall, the profile was read by hand (marked m).
- Tolerance: 1 % or 1 px (25.5 mm), whichever is larger.

## 2. Own measurements

| # | Distance | Scan band (px) | Plan edges (px) | Plan px | Model px | Plan m | Model m | Dev. px | Dev. % | Result |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Overall width, W pier to E pier | y 742-758 / 595-602 | 40.76 - 718.97 | 678.20 | 678.14 | 17.316 | 17.314 | -0.06 | -0.01 | ok |
| 2 | Overall depth, N pier to S pier | x 210-230 / 570-590 | 30.92 - 972.88 | 941.95 | 941.50 | 24.050 | 24.038 | -0.45 | -0.05 | ok |
| 3 | Master bedroom width | y 162-176 / 140-155 | 205.93 - 479.72 | 273.79 | 272.53 | 6.990 | 6.958 | -1.26 | -0.46 | ok |
| 4 | Master bedroom depth (m) | x 210-235 / 258-262 | 52.85 - 186.6 | 133.75 | 133.34 | 3.415 | 3.404 | -0.41 | -0.31 | ok |
| 5 | Closet depth (m) | x 385-408 / 400-470 | 191.0 - 289.9 | 98.9 | 98.95 | 2.525 | 2.526 | +0.05 | +0.05 | ok |
| 6 | Suite 1 clear width | y 180-192 / 250-270 | 59.00 - 201.50 | 142.50 | 142.79 | 3.638 | 3.646 | +0.29 | +0.20 | ok |
| 7 | Suite 1 depth | x 163-176 / 100-132 | 168.71 - 313.18 | 144.47 | 144.19 | 3.689 | 3.681 | -0.28 | -0.19 | ok |
| 8 | Suite 2 depth | x 100-130 / 157-163 | 441.0 - 570.4 | 129.4 | 127.25 | 3.30 | 3.249 | -2.2 | -1.7 | **out** |
| 9 | Suite 3 depth | x 100-130 / 146-170 | 636.0 - 766.1 | 130.1 | 128.07 | 3.32 | 3.270 | -2.0 | -1.6 | **out** |
| 10 | Bath 2 depth | x 80-95 | 378.32 - 434.38 | 56.06 | 56.06 | 1.431 | 1.431 | 0.00 | 0.00 | ok |
| 11 | Bath 3 depth | x 80-90 | 574.72 - 630.04 | 55.32 | 55.69 | 1.412 | 1.422 | +0.37 | +0.67 | ok |
| 12 | Gallery clear width | y 500-560 | 206.00 - 250.03 | 44.03 | 42.36 | 1.124 | 1.082 | -1.67 | -3.8 | **out** |
| 13 | Master antechamber clear width | y 195-220 | 206.0 - 250.0 | 44.0 | 40.9 | 1.123 | 1.045 | -3.1 | -7.0 | **out** |
| 14 | Powder antechamber clear width | y 690-728 | 206.0 - 250.0 | 44.0 | 40.9 | 1.123 | 1.045 | -3.1 | -7.0 | **out** |
| 15 | Powder room depth | x 259-275 | 686.87 - 766.1 | 79.2 | 77.06 | 2.02 | 1.968 | -2.2 | -2.7 | **out** |
| 16 | Core outer width | y 500-560 / 500-520 | 250.03 - 464.95 | 214.93 | 216.71 | 5.487 | 5.533 | +1.79 | +0.83 | ok |
| 17 | Core outer depth | x 270-290 / 400-440 | 358.95 - 589.73 | 230.78 | 231.73 | 5.892 | 5.916 | +0.95 | +0.41 | ok |
| 18 | Twin lift clear width | y 700-722 | 305.08 - 452.84 | 147.76 | 148.12 | 3.773 | 3.782 | +0.36 | +0.24 | ok |
| 19 | Master bath width | y 250-262 | 484.23 - 560.69 | 76.46 | 76.42 | 1.952 | 1.951 | -0.04 | -0.05 | ok |
| 20 | WC A depth | x 570-582 / 596-610 | 134.49 - 209.52 | 75.03 | 75.47 | 1.916 | 1.927 | +0.44 | +0.58 | ok |
| 21 | WC B depth | x 596-606 / 575-582 | 214.29 - 289.97 | 75.67 | 75.82 | 1.932 | 1.936 | +0.15 | +0.19 | ok |
| 22 | Laundry clear depth at x 590 | x 580-612 | 300.34 - 365.80 | 65.46 | 65.16 | 1.671 | 1.664 | -0.29 | -0.45 | ok |
| 23 | Kitchen clear depth | x 630-660 | 475.07 - 576.50 | 101.43 | 101.69 | 2.590 | 2.596 | +0.26 | +0.26 | ok |
| 24 | Cellar clear width (m) | y 530-545 | 466.0 - 514.2 | 48.2 | 48.15 | 1.231 | 1.229 | -0.05 | -0.1 | ok |
| 25 | Linen gallery depth | x 425-440 | 589.73 - 643.28 | 53.55 | 52.87 | 1.367 | 1.350 | -0.68 | -1.27 | ok (< 1 px) |
| 26 | Lift front to pier C12 | x 440-450 | 734.91 - 951.71 | 216.80 | 216.41 | 5.535 | 5.525 | -0.39 | -0.18 | ok |
| 27 | Social width, C10a to C13b | y 915-945 | 78.55 - 598.36 | 519.81 | 519.22 | 13.272 | 13.257 | -0.59 | -0.11 | ok |
| 28 | Lift block to pier C14 | y 715-729 / 600-620 | 464.95 - 702.19 | 237.24 | 236.27 | 6.057 | 6.032 | -0.97 | -0.41 | ok |
| 29 | Piers C11 to C12 | y 962-968 | 258.96 - 418.38 | 159.41 | 159.00 | 4.070 | 4.060 | -0.41 | -0.26 | ok |
| 30 | Piers C10b to C11 | y 961-964 | 118.05 - 214.00 | 95.95 | 95.32 | 2.450 | 2.434 | -0.63 | -0.66 | ok |
| 31 | Piers C12 to C13a | y 960-964 | 463.93 - 560.00 | 96.07 | 95.48 | 2.453 | 2.438 | -0.59 | -0.62 | ok |

Result: 25 of 31 within tolerance; the 6 outliers share one cause (defect G1-01). Rows 8, 9 and 15 have low contrast at the south face (outline only 9-20 grey levels above the fill), so their uncertainty is about +-1 px; rows 12-14 are clear.

Scale: floor joints read independently at x 254, 278, 302, 325, 348, 372, 396, 419, 443, 466, 490, 513, 537 (mean 23.58 px) and y 689 to 924 (5 modules, 47.0 px). They agree with 23.50 x 47.0 px. The 60 x 120 cm reading is an inference and is documented (A01).

Openings, jamb to jamb on the wall centreline, all within about 1 px of the model unless noted: D01, D05, D08, D10, D14, D21, D23, D26, D28, D29, W03, W15, W19. D22 reads 521-557 against 523.5-557 modelled; the open leaf hides that jamb.

## 3. Checks performed

| Check | Result |
|---|---|
| Room count and classification | Agrees: master suite (bedroom, antechamber, walk-in closet, bath with two WC/shower cells), 3 suites with baths, powder room and antechamber, gallery and study niche, linen gallery, living/TV/dining, gourmet bar, terrace, kitchen, pantry, cellar, laundry, service hall, staff room and bath, 3 balconies, AC balcony, core, twin lifts. No missing or invented room |
| Adjacency and circulation | Agrees. All 33 spaces are reachable from `social` in the topology graph. No room polygon overlaps another room or a wall |
| Wall positions | Median offset 0.24 px over 156 partition faces measured independently. Exceptions: G1-01 |
| Doors (29) | Position, hinge side and swing agree with the drawn leaves for D01-D19 and D21-D29; D20 leaf is not legible (G1-05) |
| Windows (21) | All drawn openings are present, none invented. W18 is correctly open in the middle |
| Structure | 14 perimeter piers, interior block C15, core walls and lift walls agree |
| Shafts | 6 modelled and correctly placed, except SF1 (G1-04) and three undeclared ducts (G1-03) |
| Rails and balconies | 10 rails, 2 terrace piers and the white band agree within 1 px |
| Fixtures | Registered rectangles sit on the drawn items; several drawn fixtures are missing (G1-02) |
| White-box views | Consistent with the JSON. No misplaced or floating element, no blocked door |
| Assumptions register | A01-A20 cover the large inferences honestly (scale, heights, glazing type, north). Gaps: G1-03, 05, 06, 07 |

## 4. Defects above Minor

### G1-01 - Moderate - Wall faces traced to the outside of the light outline on one side
Three groups of walls are 2.1 to 2.8 px (54-70 mm) too thick on one face, and the gallery faces are 0.7 to 1.0 px off. This contradicts A16 and puts six clear distances outside tolerance (rows 8, 9, 12-15).

| Wall / face | Model px | Plan grey fill ends | Error |
|---|---|---|---|
| CL-W1 west (y 191-223) | x 247.6 | x 250.0 | 2.5 px |
| CL-W2 west (y 252-290) | x 247.6 | x 250.2 | 2.6 px |
| LV-W1 west (y 687-731), and LV-W2 / D1b-D4b edges on the same line | x 247.6 | x 250.0 | 2.4 px |
| S23 north (x 59-202) | y 567.9 | y 570.4 | 2.5 px |
| S3-S north (x 79-202) | y 763.9 | y 766.1 | 2.2 px |
| LV-S north (x 254-306) | y 763.9 | y 766.1 | 2.2 px |
| K-W west (y 373-590) | x 249.0 | x 250.0 | 1.0 px |
| M-W2, CR-1, CR-2, CR-3 east | x 206.7 | x 206.0 | 0.7 px |

Evidence: at y 195-220 the profile reads x247:121, x248:151, x249:156, x250:139, x251:137, x252:140, x253:129, x254:184. The fill is x 250-254 (about 4 px, 0.10 m); the model wall is 6.4 px (0.163 m). The core wall K-W has its outline on the same pixels (x 248-249), so the plan shows one continuous line, while the model has a 1.4 px (36 mm) step between K-W and CL-W2 / LV-W1. The fidelity CSV does not show this: its residuals for these faces are near zero because they follow the same outer edge.

Resolution criterion: with the A16 definition, antechambers (y 195-220 and y 690-728) 44.0 +-1 px clear, gallery (y 500-560) 44.0 +-1 px, suite 2 depth 129.4 +-1.3 px, suite 3 depth 130.1 +-1.3 px, powder room depth 79.2 +-1 px; west faces of K-W, CL-W and LV-W1 collinear within 0.5 px. Changing A16 to another definition is acceptable only if it is applied to every wall and the six distances then pass.

### G1-02 - Moderate - Drawn sanitary and technical fixtures missing from the canonical model
`drawn_furniture` has 77 entries but omits fixtures that are plainly drawn. The rooms are classified from these fixtures (A15), and later stages would have to place them without a traceable coordinate.

| Fixture | Approximate plan px (x0, y0, x1, y1) |
|---|---|
| WC in WC/shower A | 591, 182, 616, 198 |
| WC in WC/shower B | 591, 226, 616, 242 |
| Powder room WC | 265, 688, 283, 715 |
| Powder room basin counter | 283, 735, 306, 764 |
| Four AC condensers (cited in A11) | x 631-642; y 165-196, 202-232, 238-268, 274-304 |
| Shower screens | baths 1/2/3 at x 97 (y 317-373, 379-435, 574-630); WC A at y 172; WC B at y 253; staff bath at y 399 |

Resolution criterion: each item is in `apartment.json` with a rectangle or line within 2 px of the drawing, and appears in the overlay.

## 5. Minor defects

| ID | Description and evidence | Resolution criterion |
|---|---|---|
| G1-03 | Ducts with an X or duct symbol inside the west piers are modelled as solid and not mentioned: C05 (x 49-54, y 297-333), C07 (y 570-583), C08 (y 622-651), small one in C06 (about x 51, y 420) | Add them to `shafts`, or record in A10 that they are treated as solid |
| G1-04 | SF1 is about 4 px too far north on its north side: drawn y 363.5-372.5, modelled y 359.2-370.0. Wall SH-N1 is therefore 28 mm thick against about 140 mm drawn | SF1 edges within 1 px; SH-N1 about 5.5 px thick |
| G1-05 | A03 says every swing is "exactly as drawn", but the D20 leaf (x 412-451, y 378) is not legible in the greyed core | Mark D20 swing as inferred |
| G1-06 | West side of shaft SF2 (x 450-457, y 440-468) is drawn as a light framed opening or access panel; modelled as solid wall SH-E3 without note | Model a closed panel or document it |
| G1-07 | The grey band about 10-16 px wide outside the rails and the east glazing (for example x 13-29 at y 444-559, x 709-721 at y 634-928) is modelled as slab without an assumption | Add an entry stating the reading and alternatives |
| G1-08 | D20, D28 and D29 default to closed; D28 and D29 are drawn open | Document as a presentation choice |
| G1-09 | `dimensions.csv` has no plan measurement for 4 rows: core width, powder room depth, C11-C12, C12-C13 (rows 16, 15, 29, 31 here) | Fill them in |
| G1-10 | Small furniture offsets: desk2 enters wall B2-S by 1.6 px (y 439 against wall face 440.6); `coffee` starts at x 367 against about 369 drawn | Within 1 px, no overlap with walls |

## 6. Verdict

**FAIL.** PASS requires no defect above Minor; G1-01 and G1-02 are open. Room programme, adjacency, structure, openings, swings, rails and overall proportions are accepted and need no re-audit unless changed.
