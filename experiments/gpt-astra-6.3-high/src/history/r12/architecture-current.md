# Independent architectural reassessment · R12

**Gate 1 PASS.** Reviewed index.html SHA-256 `036531d2e229deedc88709b153e195032cc67f1598f4a9f7d537bc4c77642db7` and the 10:51:44 evidence. No unresolved architectural finding above minor severity identified.

## Display support and fixtures

The external plinth uses the same outline as the apartment. In pedestal.js its extrusion spans y = −10.3 to −0.3 and its board sits at −10.5, below the floor datum of zero. The support is enabled for external presentation only and adds no walkable floor or collision obstacle. The overview retains the original stepped footprint and terrace.

I ran a separate offline Chrome check via test.cjs. At each revised shower head center the furnished collision function returned clear. I measured horizontal distance to the nearest registered obstacle rectangle in source pixels.

| Shower | Center (x,z) | Distance | Margin beyond radius 8 |
|---|---|---:|---:|
| Oak | 75,337 | 15.5 | 7.5 |
| Sage | 75,413 | 15.5 | 7.5 |
| Indigo | 75,592 | 15.5 | 7.5 |
| Spa north | 592,151 | 16.5 | 8.5 |
| Spa south | 592,273 | 17.5 | 9.5 |
| Staff | 677,389 | 13 | 5 |

All heads project 15 units from their corresponding wall panel centers. Their six-unit radii leave eight units to the one-unit panel face. The overhead assembly is above the walking camera. Controls and shelves are decorative meshes outside the obstacle list. These tests verify center access under the application's collision rules and cannot certify body clearance against every accessory.

## Regression and comparison

The plan, model, geometry.js and regression/gate1.json match R11 byte for byte. I compared the overview, spa, west, kitchen and lift images with the supplied plan. The head positions remain within their corresponding shower zones. The dressing bench, vanity and paired WC arrangement, service suite, west suite openings, lift pair, kitchen plan and terrace remain consistent with the earlier interpretation.

The trace confirms a runtime model match, 206 obstacles, 196,386 connected grid positions and access to all 27 destinations plus the four additional shower probes. The narrow dressing routes identified in R11 remain a steering consideration. All 54 reference spans agree with bounds converted at the assumed 45 pixels per metre to two decimal places. No explicit source dimensions are legible for the 1% deviation test. Physical scale and elevation assumptions remain as documented.
