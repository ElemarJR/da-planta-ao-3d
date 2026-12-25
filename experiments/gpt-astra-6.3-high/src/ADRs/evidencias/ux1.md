# Gate 3 · Independent UX review 1

**Hold for retest.** I exercised the local HTML in offline Chrome 159 at 1366 × 768 with Playwright. See ux1.json (interaction trace), ux1-panel.jpg and ux1-access.txt. Reproduce from the application directory with `node ux.cjs ux1` and `node test.cjs "$(cat ux-access.js)"`. The source was being revised during review.

## Findings

- Major in the initial source. The animated door collider translated a full leaf while the visible leaf shrank from its end. A half-open panel could obstruct the wrong side. Match the box to the visible segment during animation. The source was revised during testing. The terrace half-open sample now blocks its start and clears its end.
- Moderate. Object 21 is a curtain on the Terrace slider but appears as a second door. It scales like fabric and joins the wrong group. Classify fabric independently of the opening type and retest both group actions.
- Unverified. Clicking the viewport acquired pointer lock. Synthetic Escape left it active. Test explicit Escape handling independently of browser-reserved shortcuts. The harness released lock before continuing.
- Minor. The expanded comparison panel intersects the footer at 1366 × 768 and the marker is clamped when orbiting outside the drawing. Keep the slider and footer separated and indicate when outside the plan.

## Coverage

All nine combinations of navigation and rendering treatments activated. Switching treatments kept the camera position. Orbit, pan, wheel zoom, plan, axon, mouse look, arrow movement, Shift-W against furniture, fly W and E/Q, map marker rotation and translation, room selector, map click, reset, comparison, dimensions, overlay, wall, ceiling and furniture toggles responded. The 27 room selections produced distinct unblocked poses. A four-neighbour flood from Salon using live collision geometry reached every destination with furniture present and absent and never reached the outer corner. All 14 doorway midpoints allowed passage when open and blocked when shut. This sampling does not prove continuous collision safety.

Door, curtain, blind and individual light controls changed object state. Night selected 21:00. Tour paused at a stable pose, resumed and stopped. Fullscreen entered and exited. The hide test incorrectly queried the zero-height main container. A separate check confirmed that H removed the clean class and restored the header to flex. Restoring defaults returned Model, 14:00 and an open first door. There were no uncaught page errors. Wheel and drag simulate trackpad inputs. Hardware gestures and sustained visual quality were outside this run.
