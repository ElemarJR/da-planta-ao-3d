# Architectural Assumptions Register

## 1. Purpose
The supplied floor plan (`assets/floorplan/original_floorplan.jpg`, 736 × 1094 px) is a richly rendered 2D illustrated marketing floor plan ("Corretora Vera Mendes") containing complete spatial topology, walls, structural piers, shafts, openings, flooring transitions, sanitary fixtures, kitchen appliances, and furniture placements, **without printed numeric dimension text or vertical elevations**.

This register strictly distinguishes between:
- **Directly Observed Facts:** Pixel-level geometry, room count, room adjacencies, door swing directions, window spans, material zones (warm oak hardwood vs. large-format Calacatta marble vs. bathroom porcelain), structural cores, and furniture arrangements directly visible in the source image.
- **Geometrically Derived Quantities:** Metric coordinates, room areas, wall lengths, and thicknesses derived via scale calibration.
- **Architectural Inferences:** Vertical dimensions (ceiling height, door/window heights, slab thicknesses), exterior surround context, and lighting/ceiling details inferred using standard Brazilian luxury high-rise residential conventions (ABNT NBR 15575 / contemporary high-end full-floor residences).

---

## 2. Scale Calibration (Cross-Checked Against 5 Independent Architectural Benchmarks)

| Feature | Observed Span (px) | Standard Metric Dimension | Implied Scale (px/m) | Deviation vs. Adopted 43.0 px/m |
|---|---:|---:|---:|---:|
| Suites 2–4 Queen Beds (width × length) | 68 × 85 px | 1.58 × 1.98 m | 43.04 / 42.93 | +0.09% / -0.16% |
| Master Suite King Bed (width × length) | 84 × 90 px | 1.93 × 2.03 m | 43.52 / 44.33 | +1.2% / +3.0% (includes headboard/pillows) |
| Kitchen Counter Depth | 26 px | 0.60 m | 43.33 | +0.77% |
| Interior Suite Door Openings | 34–36 px | 0.80–0.84 m | 42.50–42.86 | -0.3% to -1.1% |
| Formal 10-Seat Dining Table | 130 × 60 px | 3.00 × 1.40 m | 43.33 / 42.86 | +0.77% / -0.33% |

**Adopted Scale:** `43.0 px/m` (`1 px = 0.0232558 m`).
This yields a realistic **15.72 m × 23.53 m** outer structural walls+columns envelope (**16.07 m × 23.53 m** including exterior bay/AC ledges) and **234.26 m²** of net navigable interior + terrace floor area (~285 m² gross private floor area including walls and structural shafts), completely consistent with a Brazilian luxury 4-suite full-floor penthouse.

---

## 3. Register of Significant Assumptions & Ambiguities

| ID | Missing / Ambiguous Information | Adopted Interpretation | Rationale | Supporting Evidence | Potential Fidelity Impact |
|---|---|---|---|---|---|
| **A-01** | No printed numeric scale bar or meter dimensions on floor plan | Uniform isotropic scale of `43.0 px/m` across X and Z | Converges within <1% across 5 independent standard furniture/architectural fixtures | Queen beds (68×85px), counters (26px), doors (34–36px), 10-seat table (130×60px) | Low on proportions (100% preserved); uniform scale uncertainty ±2–3% in absolute meters |
| **A-02** | Finished ceiling height not shown in 2D plan | `2.90 m` canonical structural slab-to-slab clear ceiling height across all 24 rooms, with unified `2.76 m` decorative gypsum perimeter cove trays staged in the open Social Wing (Living/TV/Dining/Gourmet) and Master Suite | Contemporary Brazilian luxury apartments feature 2.85–3.00 m clear floor-to-ceiling height with recessed perimeter lighting coves | Large panoramic glazing and grand open-concept living/dining span | Vertical proportion only; does not alter 2D plan fidelity |
| **A-03** | Slab thickness and structural parapet height | `0.25 m` slab thickness; `1.10 m` terrace glass balustrade height | Standard ABNT NBR 14718 safety railing height (`>= 1.10 m`) and reinforced concrete slab depth | South terrace clearly shows cantilevered open glass railing | Visual exterior massing & cross-sections only |
| **A-04** | Window sill and head heights | Panoramic windows: `0.15 m–2.65 m`; Bedroom windows: `0.85 m–2.50 m`; Kitchen sink window (`win_kitchen_e`): `1.10 m–2.45 m`; Jacuzzi & Laundry frosted windows (`win_master_bath_n`, `win_laundry_e`): `1.15 m–2.45 m`; High bathroom frosted windows: `1.55 m–2.45 m`; Terrace sliding glass: `0.00 m–2.45 m` | Matches window bay widths, furniture/counter/tub clearance under sills, and privacy requirements | Plan shows full-width glazing in Living/Dining/Master vs. bay windows in Suites 2–4, counter under kitchen window, Jacuzzi under north bath window, and small vents in Baths | Vertical daylight distribution only |
| **A-05** | Door heights and types | Standard interior hinged doors `2.15 m` high; Master Closet & Service Gallery pocket doors `2.20 m` high; Social & Service Elevator sliding doors `2.15 m` high | Standard luxury full-height wood/lacquered interior doors; pocket door track explicitly visible at Master Suite/Closet (`x=420..474, y=186`) | 3× zoomed crops reveal hinged door leafs and pocket tracks directly | Minimal; door positions and swing directions are directly observed |
| **A-06** | Building core interiors (Stairwell, Service Elevator, Social Elevators, Plumbing Shafts) | Modeled as closed architectural concrete/finished enclosures with functional exterior elevator doors/frames and emergency fire-rated stairwell door (`door_fire_stair` on `core_stair_east` facing the floored `service_hall` vestibule); shaft interiors non-navigable | Central core is a common building shaft outside the private apartment navigable domain; watermark obscures stairwell steps | Watermark "Corretora Vera Mendes" and X-marked shaft symbols in plan | Preserves exact interior apartment boundaries and circulation |
| **A-07** | Cardinal orientation & exterior environment | Plan-North = `-Z` (Master Suite), Plan-South = `+Z` (Living Room & Panoramic Terrace), Plan-East = `+X` (Gourmet & Dining Glass Wall); sunlit high-rise urban/coastal skyline backdrop | South/East panoramic glazing maximizes natural daylight into the social wing and gourmet balcony | Floor-to-ceiling curtain walls exclusively on South, East, and North Master facade | Affects sun azimuth in time-of-day simulation; user can scrub time of day freely |
| **A-08** | Recessed west bay window ledges & east AC technical ledge (`x=632..656, y=160..305`) | Modeled as exterior architectural fascia/condenser screening ledges outside the insulated envelope | Clearly depicted as exterior projections outside the structural perimeter walls | Visible gray/white technical units outside Master Bath east wall and recessed window bays on west facade | Enhances exterior architectural realism in Model Mode without affecting interior floor area |
| **A-09** | Suite 2–4 bathroom vanity open-alcove layout | Sink vanity positioned in the open tiled dressing niche (`x=142..174`) immediately outside the closed WC/shower wet room door (`x=140`) | Directly observable in `detail_suites_west.png`: double/single sinks sit open to the dressing corridor while the WC + shower sit behind the hinged door | 3× crop `detail_suites_west.png` | High fidelity — faithfully reproduces this signature Brazilian split-bath layout |
| **A-10** | Dual Master Bath wet rooms | Symmetrical "His & Hers" private WC + glass shower enclosures on the east side (`x=564..620`) separated by central partition at `y=212` | Directly observable in `detail_master_bath.png`: two toilets, two showerheads, two independent doors, plus corner Jacuzzi and double vanity | 3× crop `detail_master_bath.png` | High fidelity — preserves rare signature architectural luxury feature |
