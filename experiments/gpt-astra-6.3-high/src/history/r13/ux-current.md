# Gate 3 · R13 independent UX review

**Pass for desktop Chrome.** I exercised build `dc0be5cb0a08a1c3e6fc872882e2c49a7513d7f74a2bd0766af9452bbf08ad7b` offline. Both R12 usability concerns improved. I found no defect above minor severity.

## Framing and steering

At 1366 × 768, [Plan](regression/ux-topviewCutaway.jpg) and [Axon](regression/ux-isoCutaway.jpg) now show the entire apartment clear of the header and footer. The nearest edge of the [default model](regression/ux-model.jpg) still comes close to the footer. Orbit, pan, zoom, wall cycling, ceiling and reset worked. The [model trace](regression/ux-model.txt) checks horizontal floor clearance even for overhead views, where it does not indicate a camera collision.

The [dressing bench](regression/ux-dressing.jpg) leaves straight walking paths on both sides. The [clearance scan](regression/ux-bench.txt) found five usable integer camera positions on each side, z=221–225 and 253–257, compared with four and two in R12. The center was blocked only when furnished. Starting from the room selector, moving forward toward the bench, sidestepping with A or D, and continuing with W [crossed the room on either side](regression/ux-steer.txt). A straight approach still requires deliberate steering. Sidestepping too early can lead into an alcove.

## Sections and tour

The [nine section exits](regression/ux-exits.txt) showed the correct subjects, room selections and measurements. Each Walk exit restored zoom 1, near plane 0.6 and eye height 72 at an unblocked position in the subject room. The [section replay](regression/ux-sections.txt) also confirmed both Walk and Fly landed in Sage bath. Stop returned to Model, reset to Salon, and selecting Terrace restored ordinary keyboard movement. The following regular shot cleared section projection settings.

The [interaction trace](regression/ux-current.txt) shows style changes preserving the closed Terrace door and Salon pose. Fly hid the prompt above the ceiling. Walk restored it. The comparison slider reached both endpoints. Tour pause held the pose and resume moved it. Six sweeps sampled 108 seconds at 60 Hz in Residence, Film and Study with doors open and closed. All 38,880 furnished samples cleared the walking collision test.

## Terrace and regression

- [Slider walk](regression/ux-slider.txt). W stopped at z=975.72 on Terrace behind the closed door. F reopened it and W reached z=918.77 in Salon.
- [Furniture walk](regression/ux-planter.txt). The planter blocked movement at z=1017.03. Removing furniture allowed z=1034.90. Restoring it returned me safely to the [Terrace](regression/ux-terrace.jpg) starting point. Both table centers blocked movement only when furnished.
- [Connectivity](regression/access.txt). The Salon flood reached every destination in furnished and empty scenes. Neither reached the outside corner. All 14 door midpoints passed open and closed checks.
- [Chrome 159 regression](regression/final.json). All nine navigation and visualization combinations retained position across style changes. All 27 room selections were correct and clear. Pointer lock, floor plan, measurements, overlay, scene controls, fullscreen, interface hiding and resets responded without page exceptions.

Reproduce from the application directory. The repeat script reloads the offline page before each section, exit, interaction, planter and slider test.

```sh
for check in model bench steer repeat
do
  node test.cjs "$(cat ux-$check.js)"
done
```

Wheel and drag events approximate trackpad inputs. Physical gestures remain unverified. Collision sampling covers registered geometry and cannot rule out every possible omission.
