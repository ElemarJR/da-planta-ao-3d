# Independent Gate 1 review · R15

**PASS for architectural fidelity.** Reviewed index.html SHA-256 `d8cb5b5cc88f743d9a38bc2c45218ee48ddf297582ffe8217fa87b155c660f48` and regression evidence generated at 11:02:16. No unresolved architectural finding above minor severity identified.

## Compact rooms

In offline Chrome I invoked the directed poses in Walk with furnishings installed and checked each resulting camera position through inspectModel.blocked. All ten were clear with radius 8. The distances below are from the center to the nearest registered obstacle rectangle in plan pixels.

| View | x, z | Distance |
|---|---|---:|
| North WC | 513, 201 | 10.5 |
| South WC | 542, 239 | 23.3 |
| Rain shower | 505, 203 | 12.5 |
| Hand shower | 536, 245 | 26.5 |
| Oak bath | 114, 394 | 15 |
| Sage bath | 113, 359 | 14 |
| Indigo bath | 111, 655 | 13 |
| Staff bedroom | 634, 438 | 15.8 |
| Staff bath | 641, 425 | 17 |
| Powder room | 247, 739 | 18 |

The three west bath views use architectural sections with near planes of 22, 21 and 30 respectively. Some camera origins are outside their subject room. Physical access is established separately by the connectivity trace. This test covers camera origins at the center of each shot, without certifying every transition.

## Dining and plan comparison

The original dining arrangement has four seats along each long side and one at each end. The R15 overview and scene.js retain these ten positions around the table centered at (599,810). The place-setting code assigns a plate, glass and cutlery to each dining seat and excludes the four higher breakfast stools. The revised glass and utensil offsets remain within the tabletop footprint. They do not alter aisle obstacles.

I reviewed regression/audit-overview.jpg and the corresponding west, spa, kitchen and lift details against plan.png. Suite and service connections, vanity recesses, paired shower and WC bays, core, kitchen counters, dining, salon and terrace retain the earlier interpretation. The original, model.json, geometry.js and refreshed regression/gate1.json match R14 byte for byte.

The supplied trace confirms model equality and access to all 27 destinations and four additional shower probes, with 206 obstacles and 196,670 connected grid positions. The two spa showers are included among the 27 destinations. The narrow dressing lanes remain a steering consideration. All 54 reference spans recompute from the bounds at the assumed 45 pixels per metre to the recorded two decimals. The source contains no legible explicit dimensions to test against the 1% limit. Scale, heights and door mechanics remain inferred as documented.
