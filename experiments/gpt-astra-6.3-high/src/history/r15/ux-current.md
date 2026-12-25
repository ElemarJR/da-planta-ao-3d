# Gate 3 · R15 independent UX review

**Pass for desktop Chrome with a minor framing issue.** I exercised build `d8cb5b5cc88f743d9a38bc2c45218ee48ddf297582ffe8217fa87b155c660f48` offline. All 27 directed poses identified the intended room and cleared the furnished collision test. I found no unresolved navigation or interaction defect above minor severity.

## Compact rooms and exits

I held the tour at each directed section with manual frame control, captured the browser view and selected Walk with the visible button. The [pose trace](regression/ux-poses.txt) records camera positions and exit results.

| Revised shot | Framing at 1536 × 960 | Walk destination |
|---|---|---|
| [North WC](regression/ux-pose-3.jpg) | Centered fixture, adjacent bays visible at the sides | North WC at 577, 72, 191 |
| [South WC](regression/ux-pose-4.jpg) | Clear view through the opening | South WC at 577, 72, 233 |
| [Staff](regression/ux-pose-16.jpg) | The lowered camera shows the bed and adjacent passage | Staff at 634, 72, 438 |
| [Powder](regression/ux-pose-23.jpg) | Both fixtures visible. The plan panel covers the vanity's far edge and the top of the mirror is cropped | Powder at 271, 72, 740 |

The Powder crop is minor. H clears the panel. A slightly wider view would give the mirror more margin. The [nine section exits](regression/ux-exits.txt) showed the correct subjects, selections and dimensions. Each restored zoom 1, near plane 0.6 and eye height 72 in the intended room. The [section replay](regression/ux-sections.txt) also verified Fly, Stop, Reset, direct room selection, keyboard movement and the next regular shot.

## Tour and movement

Six sweeps at the end of the exit trace sampled the 108-second path at 60 Hz across Residence, Film and Study with doors open and closed. **All 38,880 sampled positions cleared the furnished collision test.** The separate [interaction test](regression/ux-current.txt) verified pause, resume, stop, camera and closed-door state across style changes, both comparison slider endpoints and prompt visibility after flying above the ceiling.

- [Dressing room](regression/ux-steer.txt). W, a sidestep with A or D, then W again passed the bench on either side. The [clearance scan](regression/ux-bench.txt) confirms straight routes at z=221–225 and 253–257. Deliberate steering is still needed.
- [Terrace slider](regression/ux-slider.txt). W stopped at z=975.73 on Terrace. F reopened the door and W reached Salon at z=918.78.
- [Terrace furniture](regression/ux-planter.txt). The planter stopped movement at z=1017.03. Removing furniture allowed z=1034.90. Restoring furniture returned me safely to Terrace. Both tables blocked approach when furnished.
- [Model controls](regression/ux-model.txt). At 1366 × 768, [Plan](regression/ux-topviewCutaway.jpg) and [Axon](regression/ux-isoCutaway.jpg) fit between the toolbars. Orbit, pan, wheel zoom, wall cycling, ceiling and reset responded.
- [Connectivity](regression/access.txt). Both furnished and empty floods reached every destination from Salon. Neither reached the outside corner. All 14 door midpoints passed open and closed checks.
- [Chrome 159 regression](regression/final.json). All nine style and navigation combinations retained position across style changes. All 27 direct room selections were correct and clear. Pointer lock, floor plan navigation, overlay, dimensions, scene controls, fullscreen, interface hiding and both resets responded without page exceptions.

Reproduce the independent checks from the application directory.

```sh
node test.cjs "$(cat ux-repeat.js)"
node test.cjs "$(cat ux-probes.js)"
```

Wheel and drag events approximate trackpad inputs. Physical gestures remain unverified. The tour samples cover registered collision geometry and do not measure rendered frame rate.
