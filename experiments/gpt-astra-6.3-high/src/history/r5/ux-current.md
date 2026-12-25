# Gate 3 · R5 independent UX review

**Pass for desktop Chrome.** Build `f2263642a26ae7cbd06e93763d386028b6e25d33bf16d78611958346dd18c7ff` cleared the previous Rain shower clearance issue. No defect above minor severity surfaced during this review.

## Tour clearance and independent interaction

I ran `node test.cjs "$(cat ux-current.js)"` against the offline HTML after the loading screen cleared. The [independent trace](regression/ux-current.txt) ends with the two collision counts.

- I sampled camera positions throughout the 108-second tour at 1/60-second intervals. All 6,480 positions cleared the furnished walking collision test with doors open. I repeated the sweep with all door colliders closed. All 6,480 positions again cleared the test, including the Rain shower shot. These samples measure spatial clearance only.
- I closed the terrace door with F and switched to Study, Film and Residence. The Salon position stayed at (387, 72, 934) and the door stayed closed. I reopened it and selected Entry, Terrace, South WC and Staff bath. All four placements matched the selected room and were unblocked.
- With Overlay active, Home and End on the comparison slider produced geometry opacity 0 and 1. The tour held its position during pause and moved upon resuming. I stopped playback before sampling the path. The trace captures the hidden prompt's last stored text during playback.

## Regression review

The [Chrome 159 regression](regression/final.json) records no page exceptions. All nine navigation and visualization combinations retained position across style changes. Orbit, pan, wheel zoom, Plan, Axon, Walk, Fly, pointer lock and release, map navigation and orientation, room selection, dimensions, overlay, scene controls, fullscreen, interface hiding and both resets responded. The 27 selected destinations had the expected indices and unblocked camera positions. Individual light, door, blind and curtain changes are recorded alongside group state changes.

The [Salon flood](regression/access.txt) reached every destination with furniture present (200,314 cells) and absent (301,885 cells). Neither search reached the outside corner. All 14 door midpoints allowed passage when open and blocked it when closed in both configurations.

The off-plan camera marker clamps to the drawing edge. Wheel and drag events approximate trackpad inputs. Physical gestures remain unverified. Sampled positions and grid connectivity cannot exhaust every continuous path.
