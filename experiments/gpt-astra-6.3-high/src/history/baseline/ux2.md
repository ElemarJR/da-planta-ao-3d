# Gate 3 · Independent regression review

**Pass in the tested desktop configuration with minor presentation limitations.** I reran the offline Chrome interaction suite after the fixes. Reproduce with `node ux.cjs ux2` and `node test.cjs "$(cat ux-access.js)"`. The recorded results are ux2.json, ux2-access.txt and ux2-panel.jpg.

- Escape released pointer lock. H restored the header. Fullscreen entered and exited. The browser reported no page exceptions.
- Item 21 now reads Curtain · Terrace. Switching the door group twice changed only the first 14 flags. Switching the curtain group twice left all doors closed and the blind settings unchanged. The tested light's shader weight fell to zero.
- I checked the revised shrinking collision segment against the anchored mesh. At half travel on the wide terrace opening the panel side was blocked and the opposite side was clear. Narrow doorways can still exclude the camera radius at half travel. All 14 midpoints again passed open and shut checks.
- Salon connected to every destination in both furnished and empty layouts. Flood sizes were 200,464 and 302,035 cells respectively. Neither flood reached the outside corner. The room selector exercised all 27 destinations separately.
- The full mode matrix, camera movements, comparison and measurement controls, scene toggles, tour controls and resets were exercised again. See the trace for recorded poses and control state.

The expanded panel and footer can touch at laptop height. Off-plan camera positions clamp to the map edge. These are minor readability issues. The test uses emulated wheel and drag input, not physical trackpad hardware. Grid sampling does not exhaust continuous paths or prove that the supplied architecture is accurate.
