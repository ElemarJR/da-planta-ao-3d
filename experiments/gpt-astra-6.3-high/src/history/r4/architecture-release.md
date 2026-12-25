# Independent Gate 1 release review

**PASS — architectural fidelity.** I verified the SHA-256 of index.html as `17e2be7ded672db166429ecf8490e374af8f76a18e879534c5496e3d8d8f4ac0`.

I reviewed the existing offline Chrome 159 regression evidence, gate1.cjs, geometry.js, scene.js and model.json. I recalculated all 54 zone spans from their bounds. All agree with the recorded values to two decimal places at the assumed 45 pixels per metre. The original has no legible explicit dimensions to which the 1% test applies.

The regression/gate1.json runtime model comparison passed. With 203 obstacles, furniture installed and doors open, all 27 destinations and six shower interiors remain connected to Salon. Comparing with gate1.json, reachable grid points decreased from 200,465 to 200,315. The entire change appears in Staff bath, from 1,006 to 856 points, consistent with the revised basin location at (686,409). Both its destination and shower remain accessible. This is an analysis of the supplied regression run. I did not rerun Chrome.

I inspected regression/audit-overview.jpg, audit-spa.jpg, audit-kitchen.jpg, audit-west.jpg and audit-lifts.jpg in that directory against the earlier plan review. The footprint, bedroom wing, service route, kitchen returns, paired lift fronts, spa compartments and two basin positions remain consistent. The Sage shower probe still passes. The source continues to derive shell and collision geometry from canonical records. Small render offsets on columns do not change the inferred layout.

No unresolved architectural defect above minor severity identified. The assumptions in assumptions.md still apply. Physical dimensions remain estimates. This decision covers geometric access with doors open and leaves movement behavior and visual quality to their respective gates. See architecture1.md through architecture4.md for finding history.
