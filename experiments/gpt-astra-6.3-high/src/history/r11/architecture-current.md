# Independent Gate 1 review · R11

**PASS for architectural fidelity.** Reviewed index.html SHA-256 `30d4a4879affd860828483f1939ee7f0811f198f2836df5a58cfd28a5260053f` and the 10:47:06 regression evidence. No unresolved architectural defect above minor severity identified.

## Dressing bench and circulation

The original plan shows a three-part bench parallel to the wardrobes. R8 had a perpendicular 18 × 58 obstacle at (329,240). The new upholstered bench at (344,240) has a 56 × 16 collision footprint and matches the depicted orientation more closely. The connected grid count decreased from 197,334 to 196,386. All 948 lost positions are accounted for by the change in Dressing from 8,899 to 7,951. No other zone count changed.

I independently queried window.inspectModel in offline Chrome. The bench center blocks movement when furnished and clears when furnishings are removed. With furniture installed and doors open, I tested every integer x from 285 to 405 on each row from z215 through 269. Only rows 221–224 and 256–257 allowed uninterrupted passage across this span at the default radius of eight pixels. The gaps between collision bounds measure 19 and 17 pixels, approximately 42 and 38 cm at the inferred scale. Both paths exist, but steering requires precision. This warrants attention in the navigation review. No real-world accessibility conclusion follows from this test.

## Plan, model and release evidence

I compared the original plan with the overview, spa, west, kitchen and lift views in regression/audit-*.jpg. The main suite, paired WC bays, double vanity, west bedrooms and baths, service wing, kitchen recess, lift fronts and social spaces retain their relationships. The terrace still has the central opening, opposed seats, two tables and planter. Its 5,917 connected grid positions by count match R8.

The plan, canonical model and collision code match R8 byte for byte. The supplied regression records runtime model equality and 206 obstacles. All 27 targets, including both spa showers, plus the four separate shower probes remain connected to Salon. All 54 spans recompute from zone bounds to the stated two decimals at 45 pixels per metre. No explicit architectural dimensions are legible for a 1% relative deviation test. Heights, physical scale and door mechanisms remain documented estimates.
