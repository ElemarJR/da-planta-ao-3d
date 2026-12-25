# Architectural assumptions register

Status vocabulary: **observed** (drawn in the plan), **derived** (computed from drawn information), **inferred** (not in the plan, chosen by convention).

The supplied plan contains **no written dimensions, no scale bar, no north arrow, no room names and no heights.** Therefore no "explicit dimension" exists; the 1 % criterion is applied to distances measured on the raster itself (see `evidence/fidelity/dimensions.csv`).

| ID | Missing or ambiguous | Adopted interpretation | Rationale | Evidence | Impact on fidelity |
|---|---|---|---|---|---|
| A01 | Metric scale | 1 px = 25.53 mm | The social-area floor is drawn with joints every 23.50 px x 47.0 px, an exact 1:2 module; read as 60 x 120 cm porcelain | `evidence/scale.json`. Cross-checks: WC 0.65 m, counter depth 0.63 m, suite door leaf 0.78 m, queen mattress 1.51 m (std 1.58) | Uniform. If the real module differs, everything scales together; proportions are unaffected. Plausible scale uncertainty about +-4 % |
| A02 | Floor-to-ceiling height | 2.85 m structural clear; gypsum ceilings 2.85 social and master, 2.70 suites and kitchen, 2.60 circulation, 2.50 baths | Common for recent Brazilian high-end apartments | none | Vertical only |
| A03 | Door height and swing | 2.40 m leaves; hinge side and swing as the open leaves are drawn (except D20, see A22). Default state in the application: open, as drawn; only D20 starts closed | Leaves are drawn open in the plan | observed (swing), inferred (height) | Vertical only |
| A04 | Window sills and heads | Bedroom and social openings are full-height sliding doors, head 2.45 m; baths sill 1.50 m; master bath 0.90 m; kitchen 1.05 m; staff room 1.10 m | Openings facing a balcony or railed ledge are drawn like sliding doors; wet areas follow convention | frame lines in plan | Vertical only |
| A05 | Double dark line on the east and south-east edge of the dining area | Floor-to-ceiling fixed glazing, 2.75 m, with slim mullions | The interior tile runs up to the line, no wall is drawn, furniture sits against it | observed line, inferred type | Medium: could also be an open balcony with a glass guard-rail |
| A06 | North direction | Plan "down" is north | Not shown. Chosen because in the southern hemisphere it gives the bedrooms morning sun and the social area afternoon sun, the usual premium orientation | none | Sun direction only |
| A07 | Location for sun path | Latitude 23.5 S, equinox-like path | Portuguese watermark suggests Brazil | weak | Lighting only |
| A08 | Greyed central block | Building core, common area: service lift, landing, stairs. Modelled as shell, lift car, landing and stair flights, not part of the residence, not walkable | Drawn washed-out, separated by thick walls | observed | none on the residence |
| A09 | Two compartments under the circular logo | Two private passenger lifts opening straight into the living area, each with telescopic car doors and a swing door | Car floor inlays, door panels and swing leaves (x 332 and x 426) are drawn | observed; the watermark hides part of the cars | low |
| A10 | Compartments marked with X | Service shafts, closed, not accessible | Drawing convention | observed | none |
| A11 | Balcony behind the master baths, with four white units | Service balcony with four AC condensers, screened by a louvre (white band) | Unit size 0.26 x 0.80 m, position next to laundry door | observed units, inferred louvre height 2.60 m | low |
| A12 | Narrow railed strips north and west of the master bedroom, and south of the living area | Railed ledges about 0.35 m deep in front of full-height openings; not walkable | Too narrow for use, rail line drawn | observed | none |
| A13 | White square blocks at the terrace corners | Masonry piers at guard-rail height, 1.10 m | Drawn solid white where rails end | observed, height inferred | low |
| A14 | Long counter north of the corridor branch, with sink, six rings, two tubs and two bow-front white appliances | Service kitchen and laundry: sink, six-burner hob, double laundry tub, washer, dryer, folding counter | Symbols and position by the service balcony | observed symbols | low |
| A15 | Room classification | Names assigned from furniture and fixtures | No labels in the plan | drawn furniture | low |
| A16 | Skirting | The 1 px light outline around walls is read as skirting; wall faces are where the grey fill ends | Consistent around the plan | observed | +-1 px |
| A17 | Thickness of glass, frames, door leaves | 10 mm glass, 50 mm frames, 40 mm leaves | Below plan resolution | none | none |
| A18 | Door between kitchen and circulation (x 523-557, y 469 and y 577) | Two hinged doors that can isolate the kitchen | Open leaves are drawn against the shaft and pantry walls | observed leaves | none |
| A19 | Leaf at the master bedroom / closet opening | Pocket door sliding into the wall | Drawn as a thin leaf inside the wall | observed | none |
| A21 | Dark slots drawn inside the west piers (x 49-54) | Vertical drain or refrigerant ducts cast in the piers; modelled as solid | Not accessible, no opening drawn | observed slot, inferred use | none |
| A22 | Service entry leaf, D20 | Hinged at the north jamb, opening into the landing, closed by default | The leaf is barely legible under the grey veil; opening itself is clear | observed opening, inferred swing | low |
| A23 | West side of shaft SF2 (x 450-457, y 440-468) | Closed as a wall; drawn as a light framed access panel facing the common landing | Faces the common area only | observed panel | none on the residence |
| A24 | Light grey band around the facade, outside rails and glazing | Projecting slab edge, 0.22 m thick, at floor level | Continuous band with soft shadow, outside every guard-rail | observed outline, inferred thickness | low |
| A20 | Floor level | All floors at one level | No steps drawn | none | low |

Measurement resolution: 1 px = 25.5 mm. Median wall-face residual after refinement is below 0.1 px; isolated outliers above 1 px occur where labels, shadows, furniture or thin frames touch the wall (listed in `evidence/fidelity/wall_face_offsets.csv`).
