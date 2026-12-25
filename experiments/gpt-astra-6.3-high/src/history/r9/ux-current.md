# Gate 3 · R9 independent UX review

**Pass for desktop Chrome.** I tested build `ec62a9f4eece5ce01d1720687c4c45d5ed36ccacc596b03b2fcc6f4b31a26578` offline. No unresolved navigation or interaction defect above minor severity surfaced.

## First-person movement and collision

- [Terrace slider walk](regression/ux-slider.txt). From the Terrace I faced the Salon and used F to close the door. W stopped at z=975.71 on the Terrace. After I reopened the door, W crossed the threshold and reached z=918.76 in the Salon.
- [Furniture walk](regression/ux-planter.txt). Walking toward the planter stopped at z=1017.03 before the clearance limit of 1017.5. Removing furniture let me reach z=1034.89 near the rail. Restoring furniture returned me to an unblocked Terrace position. Walking toward the two tables at z=988 stopped at x=303.51 and 372.73. Both centers blocked movement only in the furnished configuration.
- [Connectivity](regression/access.txt). A flood from Salon reached all destinations with and without furniture (197,333 and 301,885 cells). Neither search reached the outside corner. All 14 opening midpoints were clear when open and blocked when closed in both configurations.

## Independent interaction and tour checks

The [interaction trace](regression/ux-current.txt) records the Terrace door remaining closed and the Salon camera staying at (387, 72, 934) across Study, Film and Residence. After reopening the door I visited Entry, Terrace, South WC and Staff bath. All four positions were clear. Shift+E in Fly hid the interaction prompt above the ceiling. Returning to Walk restored the Staff bath pose and prompt. Home and End on the comparison slider spanned both drawings.

Pausing the tour held the camera steady and resuming moved it. After stopping playback I sampled the revised 108-second path at 1/60-second intervals. The furnished walking collision test reported zero blocked positions in 6,480 samples with doors open and another 6,480 with doors closed.

To reproduce the independent checks, run the following from the application directory.

```sh
node test.cjs "$(cat ux-slider.js)"
node test.cjs "$(cat ux-planter.js)"
node test.cjs "$(cat ux-current.js)"
```

## Regression and limits

The [Chrome 159 trace](regression/final.json) recorded no page exceptions. All nine navigation and visualization combinations retained camera position across style changes. Orbit, pan, zoom, Plan, Axon, Walk, Fly, pointer lock, map selection, dimensions, overlay, scene controls, time of day, fullscreen, interface visibility and both resets responded. All 27 selections had the expected indices and clear camera positions.

The off-plan marker clamps to the drawing edge. Wheel and drag events approximate trackpad input. Physical gestures remain unverified. Grid and path sampling checks registered geometry and cannot rule out all possible collision omissions.
