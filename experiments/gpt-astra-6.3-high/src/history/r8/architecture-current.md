# Independent architectural review · R8

**Gate 1 PASS.** Reviewed index.html SHA-256 `9aa17356c53030d073f6d024a40dfb00c3432f87a2abe80e05bdc0b3c7ef0350` and the 10:24:28 regression evidence. No unresolved architectural defect above minor severity identified.

## Terrace retest

The R7 planter issue is closed. In an additional offline Chrome session using test.cjs and window.inspectModel, I found the new 51 × 13 planter obstacle at (338,1032) and two 20 × 20 table obstacles at (285,979) and (391,979), in source pixels. The collision function blocked the planter center with furnishings enabled and cleared it with furnishings removed. With furniture present and doors open, every integer sample along x337 from z988 to 1005 was clear, as was the cross aisle at z1005 from x282 to 392. The latter reaches the approaches to both seats.

The supplied regression/gate1.json records 206 obstacles, up three from R7. The connected grid decreased from 200,309 to 197,334 positions, including a decrease from 8,632 to 5,917 inside the terrace reference rectangle. The terrace destination remains connected to Salon. All 27 targets, including two spa showers, and the other four shower probes still pass. This verifies modeled connectivity with doors open. It does not test steering comfort.

## Plan and geometry

I compared the overview, kitchen, west, spa and lift views in regression/audit-*.jpg with plan.png. The footprint and terrace projection, primary and west suites, wet room compartments, core and paired lift fronts, service rooms, kitchen recess and open social spaces retain the previous interpretation. The new bedding and lighting treatments do not appear to obstruct openings or change room relationships.

The plan, model.json and geometry.js match R7 byte for byte. The regression confirms runtime model equality. Recomputing all 54 spans from zone rectangles gave the recorded values to two decimals at the assumed 45 pixels per metre. The original lacks legible explicit dimensions, so no relative error against the 1% limit is calculable. Assumptions concerning physical scale, elevations, opening mechanisms and exterior details remain as documented.
