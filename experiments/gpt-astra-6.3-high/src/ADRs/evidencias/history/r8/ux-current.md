# Gate 3 · R8 independent UX review

**Pass for desktop Chrome.** Build `9aa17356c53030d073f6d024a40dfb00c3432f87a2abe80e05bdc0b3c7ef0350` resolved all three terrace collision omissions identified in R7. I found no remaining interaction defect above minor severity in this review.

## Terrace collision retest

I ran `node test.cjs "$(cat ux-planter.js)"` in offline Chrome. The recorded walk (`regression/ux-planter.txt`) shows the following results in drawing units.

- Walking from Terrace at (337, 988) toward the planter stopped at z=1017.03, just before the expected limit of 1017.5. Removing furniture allowed the same walk to reach z=1034.89 near the terrace boundary. Restoring furniture returned the camera safely to (337, 988).
- Both table centers blocked movement only when furnished. Walking toward each table along z=988 stopped at x=303.49 and x=372.73, outside the required clearance limits of 303 and 373 respectively.

## Interaction and tour checks

I ran `node test.cjs "$(cat ux-current.js)"` on the same local HTML. The independent trace (`regression/ux-current.txt`) shows the Terrace door stayed closed and the Salon position stayed at (387, 72, 934) while I switched through Study, Film and Residence. After reopening the door I visited Entry, Terrace, South WC and Staff bath. All four camera positions were clear. Shift+E in Fly hid the interaction prompt above the ceiling. Returning to Walk restored the Staff bath position and prompt.

Home and End on the comparison slider spanned both drawings. Tour pause held a stable pose and resume moved it. After stopping playback I sampled the 108-second path at 1/60-second intervals. The furnished walking test reported no collisions in 6,480 samples with doors open and 6,480 with doors closed.

## Regression review

The Chrome 159 trace (`regression/final.json`) recorded no page errors. All nine navigation and visualization combinations preserved camera position across style changes. Orbit, pan, zoom, Plan, Axon, Walk, Fly, pointer lock and release, map selection, dimensions, overlay, individual and grouped scene controls, time of day, fullscreen, interface visibility and resets responded. All 27 room selections had the expected indices and unblocked poses.

The connectivity flood (`regression/access.txt`) reached every destination from Salon in both furnished and empty layouts (197,333 and 301,885 cells). Neither search reached the outside corner. All 14 door midpoints allowed passage when open and blocked movement when closed.

The off-plan marker clamps to the map edge. Wheel and drag events approximate trackpad inputs. Physical gestures remain unverified. Grid and path samples cover registered obstacles and cannot rule out every possible collision omission.
