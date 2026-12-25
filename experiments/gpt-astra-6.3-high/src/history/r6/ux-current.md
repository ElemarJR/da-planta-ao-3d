# Gate 3 · R6 independent UX review

**Pass for desktop Chrome.** I tested build `4703c44103b0c7654c14b0dc1b399a6f88012cb2a26734a64bfd9cb22ea6fbbd`. I found no unresolved interaction defect above minor severity.

## Independent browser checks

I ran `node test.cjs "$(cat ux-current.js)"` against the offline page. The [independent trace](regression/ux-current.txt) records the following checks.

- I closed the Terrace door with F. Switching through Study, Film and Residence preserved both the door state and the Salon camera position (387, 72, 934). I reopened the door and visited Entry, Terrace, South WC and Staff bath. The selected labels and indices matched each destination and none of these placements triggered a collision.
- In Fly, Shift+E lifted the camera above the ceiling. The interaction prompt disappeared at height 150.38. Returning to Walk placed the camera back at (663, 72, 423) in Staff bath with the prompt available again.
- With Overlay active, Home and End on the comparison slider changed geometry opacity from 0 to 1. The revised tour held a stable pose while paused and moved upon resuming. The prompt text in the trace during the tour is hidden from the user.
- After stopping playback I sampled the 108-second directed path at 1/60-second intervals using the live walking collision test. All 6,480 samples cleared the furnished scene with doors open. Repeating with all 14 door colliders closed also yielded zero blocked positions. These samples measure spatial clearance only.

## Regression review

The [Chrome 159 trace](regression/final.json) recorded no page exceptions. All nine navigation and visualization combinations retained camera position across style switches. The trace covers orbit, pan, wheel zoom, Plan, Axon, Walk, Fly, pointer lock and release, floor plan navigation and orientation, dimensions, overlay, individual and grouped controls, day and night, fullscreen, interface hiding and both resets. All 27 selections had the expected indices and unblocked camera positions.

The [connectivity test](regression/access.txt) reached every destination from Salon in both furnished and empty configurations (200,308 and 301,885 cells). Neither search reached the outside corner. All 14 doorway midpoints passed when open and blocked movement when closed in both configurations.

## Minor issue and limits

The map marker clamps to the drawing edge when the camera goes outside the plan. A distinct off-plan indicator would clarify its position. Wheel and drag events approximate trackpad interaction. Hardware gestures remain unverified. Grid and trajectory sampling cannot rule out every possible continuous crossing.
