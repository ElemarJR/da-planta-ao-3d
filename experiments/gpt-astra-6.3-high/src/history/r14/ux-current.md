# Gate 3 · R14 independent UX review

**Pass for desktop Chrome.** I tested build `a6a95c1fd74b45c875439410d4c70f4cb26047ebc9deba32af1a16bc8c6c03dc` offline. All 27 directed poses were clear and identified their subjects correctly. No unresolved interaction defect above minor severity surfaced.

## Revised tour and room exits

I held the directed shots using manual frame control, rendered them in the application and chose Walk using its visible button. The [pose trace](regression/ux-poses.txt) lists each subject, selected room index, camera coordinates and collision result.

| Revised shot | Camera position | Walk destination |
|---|---|---|
| [Staff](regression/ux-pose-16.jpg) | 634, 68, 438 | Staff at 634, 72, 438 |
| [Entry](regression/ux-pose-22.jpg) | 255, 68, 622 | Entry at 255, 72, 622 |
| [Hand shower section](regression/ux-pose-6.jpg) | 536, 55, 245 | Hand shower at 579, 72, 271 |

The [nine section exits](regression/ux-exits.txt) showed the correct subjects, room selections and measurements. Each Walk exit restored zoom 1, near plane 0.6 and eye height 72 in the intended room. The [section replay](regression/ux-sections.txt) also verified Fly, Stop, Reset, room selection, keyboard movement and advancing to a regular shot.

The six sweeps at the end of the exit trace sampled the 108-second tour at 60 Hz in Residence, Film and Study with all doors open and all closed. **All 38,880 sampled camera positions cleared the furnished collision test.** The revised fade exceeded 96% opacity for eight samples of a separate 6,480-sample sweep, covering opening, closing and four brief interior transitions. [Playback controls](regression/ux-current.txt) held a stable pose during pause and resumed movement.

## Movement and usability

- [Dressing room](regression/ux-steer.txt). From the room selector, moving forward, sidestepping with A or D and continuing with W took me past both sides of the bench. The [clearance test](regression/ux-bench.txt) confirms straight routes at z=221–225 and 253–257. The paths still require deliberate steering.
- [Terrace slider](regression/ux-slider.txt). W stopped at z=975.72 behind the closed door. Reopening with F let me reach Salon at z=918.77. Style changes preserved both the closed door and Salon pose in the separate interaction test.
- [Terrace furniture](regression/ux-planter.txt). The planter stopped movement at z=1017.03. Removing furniture allowed z=1034.90. Restoring furniture moved me safely to the Terrace starting point. Both tables blocked approach when furnished.
- [Model controls](regression/ux-model.txt). At 1366 × 768, [Plan](regression/ux-topviewCutaway.jpg) and [Axon](regression/ux-isoCutaway.jpg) fit between the toolbars. Orbit, pan, wheel zoom, wall cycling, ceiling and reset responded.
- [Connectivity](regression/access.txt). The Salon flood reached all destinations in furnished and empty layouts. Neither reached the outside corner. All 14 doorway midpoints passed open and closed checks.
- [Chrome 159 regression](regression/final.json). All nine navigation and visualization combinations preserved position across style switches. All 27 direct room selections were correct and clear. Pointer lock, map navigation, overlay, measurements, scene controls, fullscreen, interface hiding and both resets responded without page exceptions.

Reproduce the independent tests from the application directory.

```sh
node test.cjs "$(cat ux-repeat.js)"
node test.cjs "$(cat ux-probes.js)"
```

Wheel and drag events approximate trackpad input. Physical gestures remain unverified. The sample counts describe camera positions and programmed fade opacity. They do not measure rendered frame rate or exclude every possible collision omission.
