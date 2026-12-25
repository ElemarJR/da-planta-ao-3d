# Gate 3 · R11 independent UX review

**Pass for desktop Chrome.** I tested offline build `30d4a4879affd860828483f1939ee7f0811f198f2836df5a58cfd28a5260053f`. R11 resolves the section labeling and navigation issue from R10. I found no remaining interaction defect above minor severity.

## Tour sections and exits

I started playback and used manual frame control to hold each directed section while exercising the visible controls. The nine Walk transitions (`regression/ux-exits.txt`) show that each section identified its subject, selected the correct room, displayed the corresponding measurements and hid the interaction prompt. Walk restored the normal near plane (0.6), zoom (1) and eye height (72) at an unblocked position in each room.

The section replay (`regression/ux-sections.txt`) also confirms that both Walk and Fly from Sage bath landed at (125, 72, 393) in Sage bath. Stop returned to Model, reset returned to Salon and room selection moved to Terrace. Advancing to the regular Salon shot cleared section projection settings. Keyboard movement worked after returning to ordinary navigation.

I sampled the 108-second tour at 1/60-second intervals in Residence, Film and Study, first with doors open and then with all 14 closed. All six sweeps cleared the furnished collision test. The final rows of the exit trace (`regression/ux-exits.txt`) record style index, closed state, blocked count and first blocked sample. No blocked position appeared in 38,880 samples.

## Physical movement and controls

- Slider walk (`regression/ux-slider.txt`). The closed door stopped W at z=975.72 on Terrace. Reopening it with F let me reach z=918.77 in Salon.
- Furniture walk (`regression/ux-planter.txt`). Approaching the planter stopped at z=1017.03. Removing furniture allowed z=1034.90. Restoring furniture returned me safely to the Terrace starting point. Both side tables blocked approach when furnished and their centers cleared when empty.
- Interaction trace (`regression/ux-current.txt`). Changing styles preserved both Salon position and the closed Terrace door. Fly hid the interaction prompt above the ceiling. Walk restored the Staff bath pose and prompt. The comparison slider reached both endpoints. Tour pause held a steady pose and resume moved it.
- Connectivity (`regression/access.txt`). The Salon flood reached all destinations with and without furniture (196,385 and 301,885 cells). Neither search reached the outside corner. All 14 doorway midpoints were clear when open and blocked when closed.
- Chrome 159 regression (`regression/final.json`). All nine style and navigation combinations preserved camera position across style changes. All 27 direct selections landed at clear positions with correct room indices. Orbit, pan, zoom, walking, flying, pointer lock, map selection, dimensions, overlay, scene controls, fullscreen, interface visibility and resets responded without page exceptions.

Reproduce the independent checks from the application directory.

```sh
for check in sections exits slider planter current
do
  node test.cjs "$(cat ux-$check.js)"
done
```

Wheel and drag events approximate trackpad input. Physical gestures remain unverified. Grid and trajectory samples cover registered collision geometry and cannot rule out every possible omission.
