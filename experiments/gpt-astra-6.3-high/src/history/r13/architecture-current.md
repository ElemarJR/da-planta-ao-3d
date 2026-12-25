# Independent Gate 1 review · R13

**PASS for architectural fidelity.** Reviewed index.html SHA-256 `dc0be5cb0a08a1c3e6fc872882e2c49a7513d7f74a2bd0766af9452bbf08ad7b` and the 10:55:37 regression evidence. No unresolved architectural defect above minor severity identified.

## Dressing room

The three-part bench runs parallel to the wardrobes as depicted in plan.png. The footprint is 56 × 12 at (344,239), compared with R8’s transverse 18 × 58 and R12’s 56 × 16. The new depth is an inferred furniture choice that yields two equal 20-pixel gaps, about 44 cm each. They remain tight.

I independently queried the R13 collision function in offline Chrome. The center blocks movement when furnished and clears when furnishings are removed. With furnishings installed, testing every integer x from 285 to 405 on rows 215 through 269 found continuous routes on rows 221–225 and 253–257. Both sides now allow five integer centerlines at the default eight-pixel radius. This improves on the four and two measured in R11. It does not establish real-world accessibility.

## Sinks and roof

The four utility and preparation basins and one island basin have matching cutouts in their respective counters. Their centers and cabinet footprints remain fixed. The kitchen and spa views show the island sink and both spa basins. I checked the other counter cutouts in scene.js. The revised sinks do not extend into the circulation paths.

The ceiling follows the canonical outline at H + 0.2, including the inferred terrace cover documented in assumptions.md. The double-sided surface is visible from above. The paired regression/ux-roofWalls.jpg and regression/ux-roofWallson.jpg views show the interior exposed and covered. The roof blends into the pale background in Study mode, a minor presentation concern. Its exterior construction cannot be verified from the floor plan.

## Regression

The original plan, model.json and geometry.js match R8 byte for byte. I compared the five regression/audit-*.jpg views and regression/ux-dressing.jpg against the source. The west suites, service spaces, spa compartments, paired lifts, kitchen, social areas and terrace retain the documented arrangement.

The refreshed trace confirms runtime model equality, 206 obstacles and 196,670 connected grid positions with doors open and furniture present. All 27 destinations and four additional shower probes remain reachable. The 664-position decrease from R8 is confined to Dressing, which now has 8,235 positions, up 284 from R12. All 54 reference spans match the bounds converted at the inferred 45 pixels per metre to two decimals. No explicit dimensions are legible for a 1% deviation test.
