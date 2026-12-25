# Gate 1 · Independent R14 architectural review

**PASS for architectural fidelity.** Reviewed index.html SHA-256 `a6a95c1fd74b45c875439410d4c70f4cb26047ebc9deba32af1a16bc8c6c03dc` and the 10:58:49 regression evidence. No unresolved architectural defect above minor severity identified.

## Revised details

I compared the original plan with the five regression/audit-*.jpg views and checked scene.js against R13. The new fluted lining follows the existing wall behind the tub. Its shelf overhangs the tub at a higher elevation, leaving the entry and shower approaches unchanged. The bath retains the double vanity, separate WC bays and two end showers. The revised pillows, duvets, rugs and seat legs preserve the furniture layout and collision footprints. The west suites, dressing room, service wing, paired lifts, kitchen, dining group and terrace still follow the earlier plan interpretation.

## Camera and access checks

I queried the three revised directed camera origins with the offline Chrome application's furnished collision test. All were clear. Distances below are from the camera center to the nearest registered obstacle rectangle in source pixels. The movement radius is eight pixels.

| View | Origin (x,z) | Nearest obstacle |
|---|---|---:|
| Staff room | 634,438 | 15.81 |
| Entry | 255,622 | 20.00 |
| Hand shower | 536,245 | 26.50 |

The hand shower view looks from the spa through the opening. Its sightline crosses x563 at approximately z258, inside the gap from z250 to 276. Directed views and edits to tour fades do not change the canonical room targets. This test verifies camera origins. It does not certify every transition frame or clearance against decorative meshes.

The source plan, model.json, geometry.js and regenerated regression/gate1.json match R13 byte for byte. The trace confirms runtime model equality, 206 obstacles and 196,670 connected grid positions with furniture installed and doors open. All 27 destinations and four extra shower probes remain reachable. The two spa showers are among those destinations. The narrow dressing paths retain the R13 steering constraint.

I recomputed all 54 reference spans from the zone rectangles. They match at two decimals using the assumed 45 pixels per metre. The original contains no legible explicit dimensions for a 1% deviation calculation. Heights, physical scale and door mechanisms remain inferred as documented.
