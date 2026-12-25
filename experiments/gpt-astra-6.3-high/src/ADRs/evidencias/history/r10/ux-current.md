# Gate 3 · R10 independent comparison with R8

**Hold for a section navigation fix.** I tested R10 `063ec4ca621adadf2b74db788befd1f6d680f8627cda6bb98005d221ec18864a` and repeated the section test on R8. The section cameras in R10 stand in adjacent rooms. All nine sections label the room containing the camera and show that room's dimensions. This creates a moderate orientation problem because a visitor switching to Walk can land in a different suite from the one shown.

## Section transitions

I started the tour offline, paused automatic frame advancement through the test API and rendered each directed section. I used the actual controls to exit. Compare the R10 trace (`regression/ux-sections.txt`) and R8 trace (`regression/ux-sections-r8.txt`).

| Section subject | R10 label | R8 label |
|---|---|---|
| North WC, South WC, Rain shower, Hand shower | Spa for all four | Each respective room |
| Oak bath | Sage suite | Oak bath |
| Sage bath | Oak suite | Sage bath |
| Indigo bath | Indigo suite | Indigo bath |
| Staff bath | Staff | Staff bath |
| Powder | Gallery | Powder |

Choosing Walk from the Sage bath section in R10 placed the user in Oak suite at (118, 72, 278). R8 placed the user inside Sage bath at (125, 72, 393). Both Walk and Fly restored zoom 1 and near plane 0.6. Stop, reset, room selection and advancing to the Salon shot also cleared the section projection. W moved normally after selecting Terrace.

**Retest criterion.** During a section, identify its subject and show its dimensions. Keep the marker at the actual camera position and distinguish the section view. Switching to Walk should place the user at the subject's unblocked room pose. Verify all nine subjects, normal camera projection and keyboard movement.

## Other checks

- Independent interaction (`regression/ux-current.txt`). Switching styles preserved the Salon pose and closed Terrace door. Fly hid the interaction prompt above the ceiling and Walk restored it. The comparison slider reached both endpoints. Tour pause, resume and stop responded. The 108-second path sampled at 60 Hz had zero blocked positions in each of two 6,480-position sweeps with doors open and closed.
- Slider walk (`regression/ux-slider.txt`). W stopped at z=975.71 behind the closed terrace door. After reopening with F, W entered Salon at z=918.76.
- Furniture walk (`regression/ux-planter.txt`). The furnished walk stopped before the planter at z=1017.04 and both tables blocked approach. Removing furniture allowed z=1034.91. Restoring it returned the user safely to Terrace.
- Connectivity (`regression/access.txt`). All 27 destinations were reachable from Salon in furnished and empty configurations. Neither flood reached the outside corner. All 14 door midpoints passed open and closed checks.
- Chrome 159 regression (`regression/final.json`). All nine navigation and visualization combinations retained camera position across style changes. All 27 direct room selections were correct and unblocked. Orbit, zoom, pan, movement, pointer lock, map, overlay, measurements, scene controls, fullscreen, visibility and resets responded without page exceptions.

Reproduce from the application directory with `node test.cjs "$(cat ux-sections.js)"`. Use the same command with ux-current.js, ux-slider.js and ux-planter.js for the other checks. Wheel and drag approximate trackpad input. Physical gestures remain unverified. Collision samples only cover registered geometry.
