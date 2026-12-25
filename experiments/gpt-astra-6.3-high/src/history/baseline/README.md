# Forma · Residence 04

Open [index.html](index.html) directly in Chrome on a WebGL 2 computer. This one file contains the application, plan, rendering library and assets. It needs no server, account, installation or network. Keep [THREE-LICENSE](THREE-LICENSE) with redistributed copies. Review [mission status](REPORT.md) before using the apartment as a demonstration. This is an interpretive reconstruction.

## First visit

- Start in Model. Drag to orbit, right drag to pan, scroll or pinch to zoom. Plan looks down and Axon gives an oblique perspective. Cycle the wall button through cutaway, hidden and full. Ceiling has its own switch. Model starts with the roof off.
- Select a room in the right panel or click its location. Walk at 1.60 m eye height with WASD or arrows. Hold Shift to accelerate. Drag to look or click once to lock the pointer. Escape releases it. F operates the indicated nearby object. Fly adds Q down and E up, without collisions.
- Residence, Film and Study preserve the viewpoint. Scene controls lists doors, curtains, blinds and lights by number and nearby room. Operate changes the selected item. Toggle group sets every item of the same type. Openings are easiest to inspect in Walk or with full walls. The sun button swaps day and night. The slider sets hour. Maximum quality doubles both drawing-buffer dimensions.
- Compare enlarges the plan. Blend source and traced geometry with the slider. Dimensions gives approximate metres. Overlay places the source on the ground plane, with opacity linked to the same slider. Try Plan with Overlay and adjust the mix. The perspective camera can introduce parallax above floor level. The external camera marker clips to the nearest map edge outside the drawing.
- Tour runs a sequence of 27 short moving shots with fades. Pause and resume with the same button. The square stops playback. H hides and restores the interface. The square-corners icon enters fullscreen. Reset view restores a camera. Restore defaults reloads the file.

## Project and reproduction

Use a fresh duplicate of the directory so new evidence does not replace previous captures. No build step is required for the delivered file. The following development commands assume macOS, Node 25.2.1, npm, Python 3 with Pillow 13.0, Chrome, and FFmpeg with VideoToolbox for capture. Package setup can require internet.

```sh
npm ci
python3 model.py
python3 verify.py
node route.mjs
node build.mjs
node gate1.cjs
node ux.cjs local
node test.cjs "$(cat ux-access.js)"
node technical-check.mjs
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
```

For exact hardware acceptance repeat on an M3 Pro. See [technical audit](technical.md) for timing definitions, settings and limits. The benchmark uses a fixed 1920 × 1080 buffer. Screen resolution during normal use follows the CSS viewport, with an optional 2× multiplier. Use fullscreen or check the buffer before comparing results.

```sh
mkdir -p gallery ../work
node capture.mjs
node test.cjs "$(cat independent.js)"
for i in 0 1 2; do
  for j in 0 1 2; do
    python3 sheet.py gallery/$i-$j
    cp ../work/sheet.jpg gallery/sheet-$i-$j.jpg
  done
done
bash film.sh
node demo.mjs
python3 sections.py
python3 evidence.py
python3 matrix.py
python3 gallery.py
node test.cjs "$(cat motion-check.js)"
bash videos.sh
```

- [model.py](model.py) generates the registered [data](model.json), plan, overlay and section. [geometry.js](geometry.js) converts runs into volumes and colliders. verify.py and route.mjs test the empty shell. gate1.cjs checks the deployed scene. [Fidelity](fidelity.md) includes measurements and the index of room numbers.
- [scene.js](scene.js) creates the environment, furnishings, surface maps, contact maps, lights and shaders. [app.js](app.js) drives interaction, camera poses, SVG comparison and playback. [shell.html](shell.html) is the UI template. [build.mjs](build.mjs) bundles these into the entry point. The browser exposes api and inspectModel for reproducible tests.
- [Gallery](gallery.html) uses style-pose-room filenames. Styles 0, 1 and 2 correspond to Residence, Film and Study. Poses 0 and 2 are day, 1 is night. Model views are captured after the room series. extra files are critic-selected angles. Contact sheets are reduced previews. [Original gallery](gallery-initial/) and [second review](pass2/) and [failed video export](failed-black.mp4) preserve adverse evidence.
- [Tour](tour.mp4) uses the real Film camera path sampled at 30 fps over 60 seconds. In-app playback is 108 seconds. This deterministic export does not measure live FPS. [Controls](controls.mp4) records a scripted live Chrome session via screencast with a 30 Hz sampling clock. The original review recording remains in pass2. The release demonstration includes targeted camera placements to show scene changes. Repeated frames can occur. No audio track was added.
- Independent reports, automated traces, defect history and limitations are indexed in [REPORT.md](REPORT.md). The [requirements matrix](matrix.csv) follows the supplied [brief](brief.md). [Plan](PLAN.md), [design](design.md), [assumptions](assumptions.md) and [asset register](assets.md) describe construction decisions.

For additional checks run `node test.cjs "$(cat quality.js)"`, `node check-switch.mjs` and `node check-retention.mjs 24`. No adaptive resolution is enabled. The traceability table maps original brief lines to grouped evidence and conservative gate verdicts. It is an evidence index, not a claim that every line has a separate passing test. Run `python3 report.py` after all three release benchmark runs and the release archive are present to regenerate the report for this submission. Its assessment text refers to this specific build. Use the benchmark reporter for new measurements.
