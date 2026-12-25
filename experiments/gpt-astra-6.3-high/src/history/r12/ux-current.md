# Gate 3 · R12 independent UX review

**Pass for desktop Chrome with two minor limitations.** I exercised build `036531d2e229deedc88709b153e195032cc67f1598f4a9f7d537bc4c77642db7` offline. All 27 rooms remained accessible. No section exit, terrace collision or tour clearance regression surfaced.

## 3D model and dressing room

I tested the [Study model](regression/ux-model.jpg) at 1366 × 768. The apartment reads clearly in cutaway. Orbit, pan, wheel zoom, Axon, Plan, wall cycling, ceiling toggling and Reset responded. The [model trace](regression/ux-model.txt) shows reset restoring the initial perspective. Its final boolean tests walking clearance at the camera's projected floor coordinates. It has no collision significance for the overhead camera.

- **Minor framing issue.** In [Plan](regression/ux-topviewCutaway.jpg), the header and footer partly cover the upper and lower ends of the apartment. The footer covers the nearest corner in [Axon](regression/ux-isoCutaway.jpg). H or zooming out clears the overlap. Fit these presets within the available height when the controls are visible.
- **Minor movement constraint.** Walking straight from [Dressing](regression/ux-dressing.jpg) stopped at x=380.53 before the bench. The [bench test](regression/ux-bench.txt) found continuous straight paths at integer z coordinates 221–224 and 256–257. After aligning at x=399, W reached x≈285 on both sides without collision. The routes work but require precise steering. A slimmer bench would increase clearance. Its center correctly became traversable when furniture was hidden.

## Sections, transitions and tour

The [nine Walk exits](regression/ux-exits.txt) preserved each section's subject and room selector, displayed the corresponding dimensions and suppressed the interaction prompt. Each exit returned to an unblocked position in that room with eye height 72, near plane 0.6 and zoom 1. The [section replay](regression/ux-sections.txt) confirmed both Walk and Fly returned to Sage bath. Stop, reset, a new room selection and the following Salon shot cleared the section projection. W responded after selecting Terrace.

[Independent interaction](regression/ux-current.txt) confirmed that switching styles preserved the Salon pose and closed Terrace door. Fly hid the prompt above the ceiling. Walk restored the Staff bath pose and prompt. The comparison slider reached both endpoints. Tour pause held the pose and resume moved it. The six sweeps at the end of the exit trace sampled 108 seconds at 60 Hz in all three styles with doors open and closed. All 38,880 sampled positions cleared the furnished walking test.

## Terrace and regression

- [Slider walk](regression/ux-slider.txt). W stopped at z=975.71 on Terrace with the door closed. After F reopened it, W reached z=918.76 in Salon.
- [Furniture walk](regression/ux-planter.txt). The planter stopped movement at z=1017.03. Removing furniture allowed z=1036. Restoring furniture returned me safely to the [Terrace starting point](regression/ux-terrace.jpg). Both side tables blocked approach only when furnished.
- [Connectivity](regression/access.txt). All destinations were reachable from Salon with and without furniture. Neither flood reached the outside corner. All 14 door midpoints passed open and closed checks.
- [Chrome 159 regression](regression/final.json). All nine style and navigation combinations retained camera position across style changes. All 27 direct selections returned matching indices and clear positions. Pointer lock, floor plan navigation, overlay, measurements, scene controls, fullscreen, interface hiding and both resets responded without page exceptions.

Reproduce the independent checks from the application directory.

```sh
for check in model bench sections exits slider planter current
do
  node test.cjs "$(cat ux-$check.js)"
done
```

Wheel and drag events approximate trackpad input. Physical gestures remain unverified. Sampling tests registered geometry and cannot exclude every possible omission.
