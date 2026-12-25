# Gate 3 · R16 independent UX review

**Pass for the corrected desktop Chrome build** `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`. I repeated the offline browser tests after the rebuild. No unresolved interaction defect above minor severity surfaced.

## Initial failure and recovery

The original R16 build `df52feff` failed shader compilation. The browser log (`regression/initial-shader-error.txt`) showed a syntax error at the GLSL identifier `cast` and invalid WebGL program operations. The corrected build uses `castDir`. The replacement suites completed without these console errors. I inspected Dining in Residence (`regression/ux-dining-0.jpg`), Film (`regression/ux-dining-1.jpg`) and Study (`regression/ux-dining-2.jpg`). All three rendered the table, chairs, place settings and surrounding apartment. The WebGL check (`regression/ux-render.txt`) returned zero for each style.

## Terrace movement and furniture

I checked the revised terrace chairs (`regression/ux-terrace.jpg`) at (257, 1005) and (419, 1005). The chair trace (`regression/ux-chairs.txt`) records both centers and both arm lines at z offsets of ±14 blocked when furnished and free when empty. Each chair has a 32.025-unit square collision box covering the seat and wooden arms. Half its width plus the eight-unit walking radius requires a center distance of at least 24.013 units when approaching head-on.

| W approach | Left chair distance | Right chair distance |
|---|---:|---:|
| Seat centerline | 24.169 | 25.063 |
| Arm line at z=1019 | 24.019 | 24.019 |

All four approaches stopped outside the required clearance. The planter (`regression/ux-planter.txt`) stopped movement at z=1017.04. Removing furniture allowed z=1034.91. Restoring furniture returned me to a clear Terrace position. Both table centers blocked movement only when furnished. The closed slider (`regression/ux-slider.txt`) stopped W at z=975.72. Reopening with F allowed passage into Salon at z=918.77.

## Tour, sections and navigation

- All 27 directed poses (`regression/ux-poses.txt`) identified the intended room and were unblocked. The nine section exits (`regression/ux-exits.txt`) showed the correct subject, selection and dimensions, then restored normal zoom, near plane and eye height in that room. Fly, Stop, Reset and room selection (`regression/ux-sections.txt`) cleared the section projection.
- Six sweeps sampled the 108-second path at 60 Hz across all three styles with doors open and closed. **All 38,880 sampled positions cleared the furnished walking test.** The interaction trace (`regression/ux-current.txt`) also verifies pause, resume, stop, both comparison endpoints and camera and closed-door state across style changes.
- Dressing room steering (`regression/ux-steer.txt`) worked on both sides of the bench using W, a sidestep with A or D, then W. The clearance scan (`regression/ux-bench.txt`) confirms the two narrow but usable routes.
- At 1366 × 768, Plan (`regression/ux-topviewCutaway.jpg`) and Axon (`regression/ux-isoCutaway.jpg`) fit between the toolbars. Orbit, pan, zoom, walls, ceiling and reset responded. The Powder section (`regression/ux-pose-23.jpg`) still crops the upper mirror rim and its panel covers part of the vanity. This remains minor.
- Connectivity (`regression/access.txt`) reached all 27 destinations from Salon with and without furniture. Neither flood reached the outside corner. All 14 doorway midpoints passed open and closed checks.
- The corrected Chrome 159 regression (`regression/final.json`) recorded no page exceptions. All nine navigation and visualization combinations retained camera position across style changes. All 27 direct room selections were correct and clear. Pointer lock, map navigation, overlay, dimensions, scene controls, fullscreen, interface hiding and both resets responded.

Reproduce from the application directory.

```sh
node test.cjs "$(cat ux-render.js)"
node test.cjs "$(cat ux-repeat.js)"
node test.cjs "$(cat ux-probes.js)"
```

Wheel and drag approximate trackpad input. Physical gestures remain unverified. Sampling covers registered geometry and does not measure rendered frame rate.
