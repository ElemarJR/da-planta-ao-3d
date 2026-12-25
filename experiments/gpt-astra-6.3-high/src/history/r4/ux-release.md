# Gate 3 · Release decision

**Pass for desktop Chrome, with minor limitations.** I verified the SHA-256 of index.html as `17e2be7ded672db166429ecf8490e374af8f76a18e879534c5496e3d8d8f4ac0`. I found no outstanding navigation or interaction defect above minor severity in the tested configuration.

## Evidence

- [Release interaction trace](regression/final.json) records Chrome 159.0.8154.113 with no page errors. All nine navigation and visualization combinations activated. The trace records orbit, pan, zoom, plan and axon views, walking, flying, map navigation and moving position and direction indicators. All 27 room selections landed at unblocked positions.
- [Release connectivity](regression/access.txt) shows that the Salon flood reached every room with furniture present (200,314 cells) and absent (301,885 cells). Neither search reached the outside corner. All 14 doorway midpoints allowed passage when open and blocked passage when closed in both layouts. The wide terrace opening also showed the expected blocked and clear sides at half travel.
- The trace records separate door and curtain group actions, an individual blind, a light with zero shader weight after switching off, night at 21:00, 27 dimension labels and the overlay. Tour pause held the pose and resume moved it. Pointer lock and fullscreen entered and exited. The header returned after hiding. Camera reset returned to Salon and scene restore returned to Model at 14:00.
- [Additional offline checks](regression/ux-check.txt) confirm that Home and End on the comparison slider span both source and geometry views. At 1366 × 768 the slider ended at y=659, clear of the footer at y=697. Once the F prompt appeared I closed the terrace door, then switched through Study, Film and Residence. The door stayed closed and the camera stayed at (387, 72, 934).

## Limits

A keypress issued immediately on entering Walk can precede the first interaction prompt and have no effect. Waiting for the prompt worked. Outside the plan, the marker clamps to the drawing edge. Wheel and drag events emulate trackpad input. Physical gestures remain unverified. The grid and selected motion tests sample collision behavior and cannot rule out every continuous path.
