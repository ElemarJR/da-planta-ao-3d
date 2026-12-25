# Independent Gate 1 review · R16

**PASS after correction.** Rebuilt index.html SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`.

## Initial failure and retest

The 11:04:58 audit views for build df52feff showed only the plinth. My offline Chrome run reproduced a shader syntax error on the reserved identifier cast, followed by invalid WebGL program errors. This was a critical failure despite successful connectivity data. The five failed views and finding are preserved in gate1-initial/.

The revised shader uses castDir. I repeated the offline Chrome test without the earlier errors and inspected all five regenerated regression/audit-*.jpg views from 11:05:33. The apartment is visible again. Compared with plan.png, the overview and details retain the stepped outline, bedroom and bathroom adjacencies, paired lift fronts, service wing, kitchen recess, ten-place dining layout and terrace. No unresolved architectural defect above minor severity identified.

## Terrace verification

The two opposed chairs at (257,1005) and (419,1005) correspond to the left and right ends of the original terrace. The arm and cushion changes retain the approximately 32 × 32 collision footprints. I verified both chair records, the two tables at (285,979) and (391,979), and the planter at (338,1032) in the running application.

With furnishings installed and doors open, every integer sample along x337 from z930 to 1005 was clear, as was the cross aisle on z1005 from x282 through 392. This joins the salon to both seating approaches. The planter center blocks movement when furnished and clears when furniture is removed.

## Full regression

The plan, model.json, geometry.js and regenerated gate1.json match R15 byte for byte. The trace reports runtime model equality, 206 obstacles and 196,670 connected grid positions. All 27 destinations, including two spa showers, and the other four shower probes remain reachable. Narrow dressing lanes still require precise steering. All 54 spans recompute from zone bounds at the assumed 45 pixels per metre to two decimals. The source shows no explicit dimensions for a 1% deviation test. Scale, elevations and door mechanisms remain inferred.
