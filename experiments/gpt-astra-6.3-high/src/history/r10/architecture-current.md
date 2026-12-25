# Independent architectural review · R10

**Gate 1 PASS.** Reviewed index.html SHA-256 `063ec4ca621adadf2b74db788befd1f6d680f8627cda6bb98005d221ec18864a` and the 10:42:21 regression evidence. No unresolved architectural defect above minor severity identified.

## Plan and rendered geometry

I compared the original plan with the overview, west, spa, kitchen and lift images under regression/audit-*.jpg and inspected scene.js against R8. Bedroom headboards, bedding and the revised staff bed retain bed orientations and usable approaches. The spa still has two central WCs, showers at both ends and a double vanity. The west suites retain separate bathroom openings and vanity recesses. The service bedroom and bath remain connected beside the kitchen. The paired lift fronts, service core, kitchen recess and dining arrangement remain consistent with the plan. The dining pendant and table now share the center (599,810), resolving the R9 placement concern.

The terrace retains its central sliding opening, opposed seating, two tables and planter. Its table and planter obstacle definitions match R8, which separately tested the seating approaches and planter collision.

## Connectivity and measurements

The source plan, model.json, geometry.js and regenerated regression/gate1.json match R8 byte for byte. I reviewed the supplied offline Chrome test without rerunning it. The loaded model matches the canonical file. With furniture installed and doors open, all 27 targets and the four additional shower probes connect to Salon across 197,334 grid positions with 206 modeled obstacles. Two targets are spa showers, so all six shower interiors are represented.

| Reference zone | Connected grid positions in R10 | Change from R8 |
|---|---:|---:|
| North WC | 336 | 0 |
| South WC | 357 | 0 |
| Sage bath | 1,414 | 0 |
| Staff bath | 856 | 0 |
| Powder room | 815 | 0 |
| Terrace | 5,917 | 0 |

These counts cover modeled collision geometry. They do not establish real-world accessibility or steering comfort.

I recomputed all 54 spans from the 27 reference rectangles. They match the recorded dimensions to two decimals at the inferred scale of 45 pixels per metre. The source provides no legible explicit dimensions for a relative deviation test against 1%. Scale, elevations, opening mechanisms and external details retain the uncertainty documented in assumptions.md.
