# Gate 3 · Visual build reassessment

**Pass on desktop Chrome with minor limitations.** I reviewed build `e0f414e41463c8e3c672ee950a8075f81b1d4ec81cec2d5630a7bb0721b57afb`. I found no broken controls, inaccessible destinations or reproducible first-person boundary crossings.

## Independent offline interaction

I ran `node test.cjs "$(cat ux-current.js)"` against the local HTML. The [trace](regression/ux-current.txt) records the room, selector index, camera position, collision flag, prompt text and count of switched objects. During the tour the prompt is hidden and its stored text is stale.

- I closed the terrace door with F. Study, Film and Residence retained both the closed door and the Salon pose (387, 72, 934). I reopened the door and selected Entry, Terrace, South WC and Staff bath. These four camera placements matched their labels and cleared collision geometry.
- With the overlay active, Home and End on the comparison slider produced geometry opacity 0 and 1. The revised tour held its pose during pause and moved again on resume. Stop returned control.
- I sampled the directed tour at 10 Hz across 108 seconds. Of 1,080 samples, 15 fell within the walking clearance buffer near the Rain shower, beginning at 94.7 seconds. The camera at (551, 161) sits seven drawing units beyond the core edge at x=544. It remains outside the solid, one unit short of the walking radius. This is a minor clearance issue in the automated shot. Moving its anchor two units east would provide margin. The user-selectable shower pose is clear.

## Release regression

The [Chrome 159 trace](regression/final.json) records all nine visualization and navigation combinations without page exceptions. Camera positions remained consistent across styles. Orbit, pan, wheel zoom, plan and axon views, walking, flying, pointer lock and release, map navigation, room selection, dimensions, overlay, individual and grouped scene controls, day and night, fullscreen, interface hiding and both resets responded. All 27 selected destinations were unblocked.

The [connectivity test](regression/access.txt) reached every destination from Salon in both furnished and empty layouts (200,314 and 301,885 cells). Neither search reached the outside corner. The 14 door midpoints were clear when open and blocked when closed in both layouts.

The map marker clamps to the drawing edge outside the plan. Wheel and drag events approximate trackpad inputs. Physical gestures remain unverified. Grid and trajectory samples cannot exhaust every possible continuous movement.
