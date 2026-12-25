# Architectural Fidelity Report (Gate 1 — PASS)

## 1. Executive Summary
The canonical architectural model (`canonical/apartment.canonical.json`, schema v1.1.0) and the final rendered 3D browser application (`src/architecture/ArchitectureBuilder.ts`) were independently audited by two isolated Gate 1 Architectural Fidelity Auditors (Pre-Production Canonical Audit + Final 3D Application Audit) directly against `assets/floorplan/original_floorplan.jpg` (`736 × 1094 px`).

- **Pre-Production Gate 1 Verdict:** **PASS** *(after remediating all 10 initial defects D-01 through D-10)*
- **Final Application Gate 1 Verdict:** **PASS** *(0 Critical, 0 Major, 0 Moderate)*

## 2. Visual & Geometric Evidence Artifacts
- **Original Floor Plan:** `assets/floorplan/original_floorplan.jpg`
- **Generated Orthographic Plan (C++20):** `verification/gate1/ortho_plan.png`
- **Wireframe Overlay Comparison:** `verification/gate1/overlay_wireframe.png`
- **50/50 Alpha Overlay:** `verification/gate1/overlay_50_50.png`
- **3-Panel Side-by-Side Comparison:** `verification/gate1/side_by_side_comparison.png`
- **North-South & East-West Cross-Sections (C++20):** `verification/gate1/section_ns.png`, `verification/gate1/section_ew.png`
- **Low-Fidelity 3D Isometric Whitebox (C++20):** `verification/gate1/whitebox_iso.png`
- **Final 3D Unoccluded Floor Plan Comparison Overlay:** `gallery/36_floorplan_overlay_comparison.png`
- **Final 3D Top-Down Annotated Plan & Cutaway:** `gallery/33_model_topdown_dims.png`, `gallery/34_model_cutaway_iso.png`

## 3. Macro Dimensional & Topological Accuracy Table
*(Scale calibrated at `43.0 px/m` across 5 independent architectural benchmarks; see `docs/architectural-assumptions.md`.)*

| Metric | Original Floor Plan | Canonical & 3D Model | Relative Deviation | Threshold | Status |
|---|---:|---:|---:|---:|---|
| Full Exterior Width (incl. ledges) | `691.0 px` (`16.07 m`) | `691.0 px` (`16.07 m`) | **0.000%** | ≤ 1.0% | **PASS** |
| Full Exterior Depth (Master N to Terrace S) | `1012.0 px` (`23.53 m`) | `1012.0 px` (`23.53 m`) | **0.000%** | ≤ 1.0% | **PASS** |
| Macro Interior Span E–W | `642.0 px` (`14.93 m`) | `642.0 px` (`14.93 m`) | **0.000%** | ≤ 1.0% | **PASS** |
| Macro Interior Span N–S | `904.0 px` (`21.02 m`) | `906.0 px` (`21.07 m`) | **0.221%** | ≤ 1.0% | **PASS** |
| Wall Precision within ±4 px (~9 cm) | — | **97.21%** | — | — | **PASS** |
| Navigable Rooms Reachable (C++ BFS) | 24 rooms | **24 / 24** | 0 unreachable | 100% | **PASS** |
| Room Polygon Overlaps (Shapely) | 0 | **0 (`0.0000 m²`)** | — | 0 | **PASS** |
| Unmapped Interior Floor Voids | 0 | **0** | — | 0 | **PASS** |
| Opening-to-Room Semantic Mismatches | 0 | **0 / 44** | — | 0 | **PASS** |

## 4. Complete 24-Room Dimensional Breakdown (`234.26 m²` Net Navigable)

| Room ID | Room Name | Zone | Flooring | Width (m) | Depth (m) | Net Area (m²) |
|---|---|---|---|---:|---:|---:|
| `master_suite` | Master Suite | Private | Oak Plank | 6.40 | 3.21 | 20.52 |
| `master_closet` | Master Walk-in Closet | Private | Oak Plank | 5.21 | 2.23 | 11.63 |
| `master_bath` | Master Spa Bathroom | Private | Bath Porcelain | 3.12 | 3.58 | 10.32 |
| `suite_2` | Suite 2 (North-West) | Private | Oak Plank | 3.26 | 4.65 | 11.93 |
| `bath_2` | Suite 2 Bathroom | Private | Bath Porcelain | 2.67 | 1.30 | 2.86 |
| `suite_3` | Suite 3 (Mid-West) | Private | Oak Plank | 3.26 | 4.47 | 11.38 |
| `bath_3` | Suite 3 Bathroom | Private | Bath Porcelain | 2.67 | 1.26 | 2.75 |
| `suite_4` | Suite 4 (South-West) | Private | Oak Plank | 3.26 | 4.33 | 11.00 |
| `bath_4` | Suite 4 Bathroom | Private | Bath Porcelain | 2.67 | 1.21 | 2.67 |
| `corridor_bedrooms` | Intimate Gallery & Corridor | Private | Oak Plank | 3.95 | 13.49 | 19.44 |
| `powder_room` | Powder Room (Lavabo) | Social | Calacatta Marble | 1.33 | 1.67 | 1.80 |
| `social_hall` | Social Elevator Gallery | Social | Calacatta Marble | 4.05 | 1.12 | 4.52 |
| `tv_lounge` | Home Theater & TV Lounge | Social | Calacatta Marble | 4.09 | 4.23 | 17.32 |
| `living_room` | Grand Formal Living Room | Social | Calacatta Marble | 5.21 | 4.93 | 24.59 |
| `south_terrace` | South Panoramic Terrace | Social | Terrace Stone | 4.51 | 1.67 | 7.55 |
| `dining_room` | Formal Dining Room | Social | Calacatta Marble | 5.19 | 4.93 | 23.26 |
| `gourmet_area` | Gourmet Balcony & Bar | Social | Calacatta Marble | 5.42 | 3.58 | 19.40 |
| `wine_cellar` | Walk-in Wine Cellar | Social | Calacatta Marble | 1.12 | 1.26 | 1.40 |
| `pantry` | Walk-in Dry Pantry | Service | Calacatta Marble | 1.07 | 0.93 | 1.00 |
| `kitchen` | Chef's Kitchen | Service | Calacatta Marble | 3.16 | 2.37 | 7.50 |
| `service_hall` | Service Hall & Lobby | Service | Calacatta Marble | 2.37 | 5.16 | 7.16 |
| `laundry` | Laundry & Utility Gallery | Service | Calacatta Marble | 5.67 | 1.58 | 8.97 |
| `staff_bedroom` | Staff Suite | Service | Calacatta Marble | 1.65 | 2.19 | 3.35 |
| `staff_bath` | Staff Bathroom | Service | Bath Porcelain | 1.09 | 1.77 | 1.93 |

## 5. Independent Auditor Reports
- Initial Pre-Production Audit (FAIL — 10 defects caught): `verification/gate1/gate1_initial_report.md`
- Pre-Production Re-Audit (PASS — all 10 resolved): `verification/gate1/gate1_reaudit_report.md`
- Final 3D Application Audit (PASS): `verification/gate1/gate1_final_report.md`
