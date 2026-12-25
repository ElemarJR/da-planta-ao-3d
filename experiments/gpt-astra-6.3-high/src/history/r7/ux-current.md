# Gate 3 · R7 independent UX review

**Hold for a targeted collision fix.** On desktop Chrome, build `acb02aa08cbf991d520299eec0f4ad57d88adf32893324c6bb73db64f9f66a40` allowed first-person movement through terrace furnishings. The terrace boundary still stopped the user. All rooms remained accessible.

## Terrace reproduction

I ran `node test.cjs "$(cat ux-planter.js)"` against the offline page. The [planter trace](regression/ux-planter.txt) records a real W keypress after setting the view direction to positive z from Terrace. Starting at (337, 988), the user reached (337, 1034.9), inside the planter footprint centered at (338, 1032) and measuring 51 × 13 drawing units. The furnished collision test also allowed both pedestal table centers at (285, 979) and (391, 979).

Register the planter and both tables with the furniture collision set. With the eight-unit walking radius the user should stop at or before z=1017.5 on the same path. Check both table centers are blocked while furnished and free after furniture removal. Confirm that terrace access remains open.

## Other interaction and tour checks

I ran `node test.cjs "$(cat ux-current.js)"` in offline Chrome. The [independent trace](regression/ux-current.txt) shows that F closed the Terrace door. Switching through Study, Film and Residence retained both the closed state and Salon position (387, 72, 934). I reopened the door and visited Entry, Terrace, South WC and Staff bath. All four destinations were unblocked. Shift+E in Fly hid the interaction prompt above the ceiling. Walk restored the Staff bath pose and prompt.

Home and End on the comparison slider spanned both drawings. Tour pause held a stable pose and resume moved it. After stopping playback I sampled the 108-second path at 1/60-second intervals. The walking test found zero collisions in 6,480 samples with doors open and zero in 6,480 with doors closed. This test only covers registered obstacles.

## Regression review

The [Chrome 159 regression](regression/final.json) recorded no page exceptions. Camera position stayed consistent through style changes in all nine navigation and visualization combinations. Orbit, pan, zoom, Plan, Axon, Walk, Fly, pointer lock, map selection, dimensions, overlay, individual and grouped scene controls, day and night, fullscreen, interface hiding and resets responded. All 27 room selections returned the expected indices and clear positions.

The [connectivity flood](regression/access.txt) reached every destination from Salon in furnished and empty layouts (200,308 and 301,885 cells). Neither search reached the outside corner. All 14 doorway midpoints allowed passage when open and prevented it when closed.

The off-plan marker clamps to the map edge. Wheel and drag events approximate trackpad input. Physical gestures remain unverified.
