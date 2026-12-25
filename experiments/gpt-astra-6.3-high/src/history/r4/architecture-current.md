# Independent Gate 1 reassessment · 10:11 regression

**PASS for architectural fidelity.** Reviewed index.html SHA-256 `e0f414e41463c8e3c672ee950a8075f81b1d4ec81cec2d5630a7bb0721b57afb`. No architectural regression above minor severity identified.

## Evidence

I compared plan.png, model.json, geometry.js and regression/gate1.json with the previous approved version. Each corresponding file was identical. The recorded offline Chrome run reports an exact runtime model match, 203 obstacles, 200,315 connected grid positions and access to all 27 destination points with furniture installed and doors open. The two spa shower destinations, three west shower probes and staff shower probe all remain connected. I reviewed the supplied run and did not rerun Chrome. This test covers modeled collision volumes, excluding small decorative objects.

I recomputed all 54 reference spans at 45 pixels per metre. All matched the recorded values after rounding to two decimals. There are no legible explicit architectural dimensions for a relative deviation test. Estimated scale, vertical dimensions, leaf mechanisms and exterior details retain the uncertainty documented in assumptions.md.

I compared the original plan with the refreshed regression/audit-overview.jpg, audit-kitchen.jpg, audit-lifts.jpg, audit-spa.jpg and audit-west.jpg in the same regression directory. The apartment outline, four principal bedrooms, service bedroom and bath, west suite connections, central core, paired lift fronts, kitchen recess, social spaces and terrace remain consistent. The spa retains both basins, two WC bays and shower ends. The source still builds the walls and openings from the shared model. Frosted glazing changes privacy while preserving window extents.

## Minor decorative finding

In scene.js, two new towel rails at x133, z366 and z619 face openings at x140 spanning z325–373 and z593–628. They lack visible wall support and extend into the approach at waist level. Relocate them onto solid returns or omit them. No canonical door or room geometry changed. Inspect these details separately for visual quality. Gate 1 does not certify visual quality, comfort, or physical clearance against every decorative mesh.
