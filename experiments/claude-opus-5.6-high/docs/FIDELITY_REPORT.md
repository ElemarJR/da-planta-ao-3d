# Architectural fidelity report

Everything below is generated from `model/apartment.json` (the single source of geometry) and `model/original_plan.png` by `tools/verify/fidelity.py` and `tools/verify/fidelity_report.py`. No dimension is printed on the plan, so every metre value depends on the scale in section 1 (assumption A01).

## 1. Scale

The plan has no scale bar and no written dimension. The joints of the social-area floor repeat at a constant pitch, measured by autocorrelation (`tools/verify/measure_scale.py`):

```json
{
 "pitches_px": {
  "x_dining": 23.5,
  "x_south": 23.5,
  "x_laundry": 23.5,
  "y_social": 47.0
 },
 "ratio": 2.0,
 "m_per_px_if_60cm": 0.025532,
 "cross_checks_m": {
  "queen mattress width (59 px, std 1.58)": 1.506,
  "king mattress width (74 px, std 1.93)": 1.889,
  "WC length (25.5 px, std 0.65)": 0.651,
  "suite door leaf (30.5 px, std 0.80)": 0.779,
  "counter depth (24.5 px, std 0.60-0.65)": 0.626
 }
}
```

The 2:1 pitch matches a 60 x 120 cm porcelain slab, which gives **0.025532 m per pixel**. Doors (0.62 to 1.06 m), beds (1.6 to 1.9 m) and corridor (1.12 m) are plausible at that scale. If the slab were 50 x 100 cm, all sizes would shrink by 17 % and the proportions would not change.

## 2. Wall position

| Measure | Result |
|---|---|
| Wall faces with a readable edge in the plan | 283 |
| Median absolute offset | 0.06 px (2 mm) |
| 90th percentile | 1.00 px (26 mm) |
| Largest | 3.16 px (81 mm) |
| Modelled wall core that is wall-grey in the plan | 90.7 % |

The three largest offsets (S3-S north, K-N west, CL-W1 west) are at faces where the plan draws a shadow or a white joint next to the wall, so the automatic edge search locks on to the wrong line. The auditor measured those faces separately and accepted them (gate 1, G1-01). All individual values are in `evidence/fidelity/wall_face_offsets.csv`.

Images: `evidence/fidelity/side_by_side.png` (plan and model from above), `overlay_walls.png` (model walls in red over the plan), `blend.png` (50 % mix). The application shows the same comparison live: open the plan and choose Original, Generated or Overlay.

## 3. Dimensions

| Dimension | Model (m) | Plan (m) | Deviation |
|---|---|---|---|
| Overall width, west pier to east pier | 17.314 | 17.314 | +0.00 % |
| Overall depth, master north pier to south pier | 24.038 | 24.038 | +0.00 % |
| Master bedroom depth | 3.404 | 3.404 | +0.00 % |
| Master bedroom width | 6.975 | 6.964 | +0.17 % |
| Suite 1 width | 3.649 | 3.665 | -0.42 % |
| Suite 1 depth (north wall to desk wall) | 3.681 | 3.682 | -0.01 % |
| Suite 2 depth (desk wall to south wall) | 3.313 | 3.304 | +0.29 % |
| Suite 3 depth (desk wall to south wall) | 3.327 | 3.322 | +0.15 % |
| Bath 1 depth | 1.430 | 1.436 | -0.39 % |
| Bath 2 depth | 1.431 | 1.433 | -0.14 % |
| Bath 3 depth | 1.422 | 1.421 | +0.04 % |
| Corridor clear width | 1.123 | 1.123 | +0.01 % |
| Building core width | 5.508 | 5.488 | +0.37 % |
| Building core depth | 5.917 | 5.913 | +0.05 % |
| Lift shafts, clear width | 3.782 | 3.782 | +0.00 % |
| Master bath width | 1.951 | 1.950 | +0.04 % |
| Master bath depth | 3.978 | 3.977 | +0.02 % |
| Closet depth | 2.526 | 2.528 | -0.08 % |
| Kitchen depth | 2.596 | 2.595 | +0.04 % |
| Wine cellar + pantry length | 2.594 | 2.599 | -0.20 % |
| Powder room depth | 2.024 | 2.022 | +0.10 % |
| Staff room depth (to block) | 1.904 | 1.904 | +0.00 % |
| Linen gallery depth | 1.350 | 1.350 | +0.00 % |
| Social area depth, lift wall to south pier | 5.525 | 5.536 | -0.19 % |
| Social width, west pier to south-east pier | 13.257 | 13.250 | +0.05 % |
| South piers C11-C12 clear | 4.060 | 4.070 | -0.26 % |
| South piers C12-C13 clear | 2.438 | 2.453 | -0.61 % |

Largest deviation: 0.61 %. Six of these plan values were read by the independent auditor, because the automatic edge search could not see both faces.

## 4. Room by room

| Room | Area (m2) | Size (m) | Height (m) | Doors and openings | Windows | Leads to |
|---|---|---|---|---|---|---|
| Living, TV and dining (`social`) | 88.31 | 15.96 x 9.46 | 2.85 | D15, D18, D23, D25, D28, D29 | W16, W17, W18, W19, W20, W21 | Wine cellar, Gourmet bar and barbecue, Kitchen, Powder room antechamber, Private lifts, Linen gallery, Terrace |
| Gourmet bar and barbecue (`gourmet`) | 14.16 | 3.75 x 4.19 | 2.85 | - | - | Living, TV and dining |
| Terrace (`terrace`) | 11.19 | 5.51 x 2.20 | 2.85 | - | - | Living, TV and dining |
| Kitchen (`kitchen`) | 12.20 | 4.68 x 2.67 | 2.70 | D22, D23, D24 | W15 | Service kitchen and laundry, Pantry, Living, TV and dining |
| Pantry (`pantry`) | 1.48 | 1.23 x 1.20 | 2.50 | D24 | - | Kitchen |
| Wine cellar (`cellar`) | 1.58 | 1.23 x 1.28 | 2.50 | D25 | - | Living, TV and dining |
| Service kitchen and laundry (`laundry`) | 13.39 | 6.00 x 4.48 | 2.60 | D19, D21, D22, D26 | W12 | Private wing gallery, Kitchen, Service hall, Staff bedroom, Service balcony (AC condensers) |
| Service hall (`service_hall`) | 2.18 | 1.47 x 1.52 | 2.50 | D20, D21 | - | Building core: service lift, landing and stairs (common area), Service kitchen and laundry |
| Staff bedroom (`staff`) | 4.42 | 1.95 x 2.53 | 2.60 | D26, D27 | W13 | Service kitchen and laundry, Staff bathroom |
| Staff bathroom (`staff_bath`) | 2.24 | 1.23 x 1.90 | 2.50 | D27 | W14 | Staff bedroom |
| Linen gallery (`linen`) | 5.59 | 4.14 x 1.35 | 2.50 | D17, D18 | - | Private wing gallery, Living, TV and dining |
| Study niche (`study`) | 2.60 | 1.10 x 2.36 | 2.60 | - | - | Private wing gallery |
| Powder room (`lavabo`) | 2.29 | 1.33 x 2.02 | 2.50 | D16 | - | Powder room antechamber |
| Powder room antechamber (`lav_ante`) | 2.27 | 1.12 x 2.02 | 2.50 | D14, D15, D16 | - | Private wing gallery, Powder room, Living, TV and dining |
| Private wing gallery (`corridor`) | 17.25 | 4.41 x 10.60 | 2.60 | D02, D08, D10, D12, D14, D17, D19 | - | Service kitchen and laundry, Powder room antechamber, Linen gallery, Master antechamber, Study niche, Suite 1, Suite 2, Suite 3 |
| Master antechamber (`master_ante`) | 1.98 | 1.12 x 1.76 | 2.60 | D01, D02, D03 | - | Walk-in closet, Private wing gallery, Master bedroom |
| Master bedroom (`master`) | 23.75 | 6.98 x 3.40 | 2.85 | D01, D04 | W01, W02 | Walk-in closet, Master antechamber |
| Walk-in closet (`closet`) | 14.52 | 5.75 x 2.53 | 2.60 | D03, D04, D05 | - | Master bedroom, Master antechamber, Master bathroom |
| Master bathroom (`master_bath`) | 7.76 | 1.95 x 3.98 | 2.60 | D05, D06, D07 | W09 | Walk-in closet, Master WC and shower A, Master WC and shower B |
| Master WC and shower A (`wc_a`) | 2.52 | 1.31 x 1.93 | 2.50 | D06 | W10 | Master bathroom |
| Master WC and shower B (`wc_b`) | 2.53 | 1.31 x 1.94 | 2.50 | D07 | W11 | Master bathroom |
| Suite 1 (`suite1`) | 15.83 | 3.70 x 5.22 | 2.70 | D08, D09 | W03 | Suite 1 balcony, Suite 1 bathroom, Private wing gallery |
| Suite 1 bathroom (`bath1`) | 2.99 | 2.15 x 1.43 | 2.50 | D09 | W06 | Suite 1 |
| Suite 2 (`suite2`) | 14.52 | 3.65 x 4.90 | 2.70 | D10, D11 | W04 | Suite 2 balcony, Suite 2 bathroom, Private wing gallery |
| Suite 2 bathroom (`bath2`) | 2.99 | 2.15 x 1.43 | 2.50 | D11 | W07 | Suite 2 |
| Suite 3 (`suite3`) | 14.55 | 3.65 x 4.90 | 2.70 | D12, D13 | W05 | Suite 3 balcony, Suite 3 bathroom, Private wing gallery |
| Suite 3 bathroom (`bath3`) | 2.94 | 2.15 x 1.42 | 2.50 | D13 | W08 | Suite 3 |
| Suite 1 balcony (`balcony1`) | 1.47 | 0.61 x 2.42 | 2.85 | - | - | Suite 1 |
| Suite 2 balcony (`balcony2`) | 1.25 | 0.61 x 2.06 | 2.85 | - | - | Suite 2 |
| Suite 3 balcony (`balcony3`) | 1.25 | 0.61 x 2.09 | 2.85 | - | - | Suite 3 |
| Service balcony (AC condensers) (`tech`) | 3.51 | 0.68 x 5.15 | 2.85 | - | - | Service kitchen and laundry |
| Private lifts (`lifts`) | 7.04 | 3.78 x 1.93 | 2.85 | D28, D29 | - | Living, TV and dining |
| Building core: service lift, landing and stairs (common area) (`core`) | 25.17 | 4.91 x 5.12 | 2.85 | D20 | - | Service hall |

Totals: net interior m2 276.84, outdoor m2 18.67.

Room names and uses are an interpretation of the drawn furniture (the plan has no labels); see assumptions A02 and following.

## 5. Doors and windows

| Id | Type | Clear width (m) | Between | Drawn state |
|---|---|---|---|---|
| D01 Master suite entry | hinged | 0.82 | Master bedroom / Master antechamber | open |
| D02 Master antechamber | hinged | 0.82 | Private wing gallery / Master antechamber | open |
| D03 Walk-in closet, corridor side | hinged | 0.74 | Master antechamber / Walk-in closet | open |
| D04 Walk-in closet, bedroom side | pocket | 0.79 | Master bedroom / Walk-in closet | open |
| D05 Master bathroom | hinged | 0.71 | Walk-in closet / Master bathroom | open |
| D06 Master WC and shower A | hinged | 0.69 | Master bathroom / Master WC and shower A | open |
| D07 Master WC and shower B | hinged | 0.68 | Master bathroom / Master WC and shower B | open |
| D08 Suite 1 | hinged | 0.79 | Private wing gallery / Suite 1 | open |
| D09 Suite 1 bathroom | hinged | 0.74 | Suite 1 / Suite 1 bathroom | open |
| D10 Suite 2 | hinged | 0.82 | Private wing gallery / Suite 2 | open |
| D11 Suite 2 bathroom | hinged | 0.71 | Suite 2 / Suite 2 bathroom | open |
| D12 Suite 3 | hinged | 0.82 | Private wing gallery / Suite 3 | open |
| D13 Suite 3 bathroom | hinged | 0.71 | Suite 3 / Suite 3 bathroom | open |
| D14 Private wing, inner door | hinged | 0.82 | Private wing gallery / Powder room antechamber | open |
| D15 Private wing, social door | hinged | 0.82 | Powder room antechamber / Living, TV and dining | open |
| D16 Powder room | hinged | 0.74 | Powder room antechamber / Powder room | open |
| D17 Linen gallery, private side | hinged | 0.74 | Private wing gallery / Linen gallery | open |
| D18 Linen gallery, social side | hinged | 0.74 | Linen gallery / Living, TV and dining | open |
| D19 Service kitchen, private side | hinged | 0.95 | Private wing gallery / Service kitchen and laundry | open |
| D20 Service entry (from building core) | hinged | 1.05 | Service hall / Building core: service lift, landing and stairs (common area) | closed |
| D21 Service hall | hinged | 1.06 | Service hall / Service kitchen and laundry | open |
| D22 Kitchen, service side | hinged | 0.85 | Service kitchen and laundry / Kitchen | open |
| D23 Kitchen, social side | hinged | 0.85 | Kitchen / Living, TV and dining | open |
| D24 Pantry | hinged | 0.59 | Kitchen / Pantry | open |
| D25 Wine cellar | hinged | 0.64 | Wine cellar / Living, TV and dining | open |
| D26 Staff bedroom | hinged | 0.75 | Service kitchen and laundry / Staff bedroom | open |
| D27 Staff bathroom | hinged | 0.62 | Staff bedroom / Staff bathroom | open |
| D28 Private lift, left | hinged | 0.87 | Living, TV and dining / Private lifts | open |
| D29 Private lift, right | hinged | 0.87 | Living, TV and dining / Private lifts | open |

| Id | Room | Width (m) | Sill to head (m) |
|---|---|---|---|
| W01 | Master bedroom | 4.83 | 0.00 to 2.45 |
| W02 | Master bedroom | 1.81 | 0.00 to 2.45 |
| W03 | Suite 1 | 1.81 | 0.00 to 2.45 |
| W04 | Suite 2 | 1.91 | 0.00 to 2.45 |
| W05 | Suite 3 | 1.98 | 0.00 to 2.45 |
| W06 | Suite 1 bathroom | 0.72 | 1.50 to 2.45 |
| W07 | Suite 2 bathroom | 0.73 | 1.50 to 2.45 |
| W08 | Suite 3 bathroom | 0.64 | 1.50 to 2.45 |
| W09 | Master bathroom | 1.63 | 0.90 to 2.45 |
| W10 | Master WC and shower A | 0.71 | 1.50 to 2.45 |
| W11 | Master WC and shower B | 0.71 | 1.50 to 2.45 |
| W12 | Service kitchen and laundry | 1.35 | 0.00 to 2.45 |
| W13 | Staff bedroom | 0.64 | 1.10 to 2.45 |
| W14 | Staff bathroom | 0.74 | 1.50 to 2.45 |
| W15 | Kitchen | 1.63 | 1.05 to 2.45 |
| W16 | Living, TV and dining | 2.02 | 0.00 to 2.45 |
| W17 | Living, TV and dining | 1.97 | 0.00 to 2.45 |
| W18 | Living, TV and dining | 3.50 | 0.00 to 2.45 |
| W19 | Living, TV and dining | 1.99 | 0.00 to 2.45 |
| W20 | Living, TV and dining | 7.48 | 0.00 to 2.75 |
| W21 | Living, TV and dining | 2.21 | 0.00 to 2.75 |

Sill and head heights are not on a plan. They are assumptions (A04).

## 6. Sections and white-box

The C++ white-box (`tools/whitebox`) was built from the same model before any materials were made. Its images are in `evidence/whitebox`: `ortho_top.png`, sections A to D, two isometrics and six interior views. In the final application the section slider and the wall groups produce the same cuts with materials.

## 7. Known deviations and interpretations

- Ceiling heights, sills, heads, door heights and every vertical dimension are assumptions.
- The lobby side of the lifts and stairs is only modelled as a closed volume (A03, A22).
- Free-standing items that the plan does not draw (plants, lamps, art, tableware, curtains, rugs in some rooms) were added by the interior design. They do not change walls or openings.
- `docs/ASSUMPTIONS.md` lists all of them with the evidence and the effect of being wrong.

## 8. Independent audit

Reports are kept as the auditor wrote them:

- `evidence/gates/gate1_initial.md`: FAIL
- `evidence/gates/gate1_reassessment_1.md`: PASS
