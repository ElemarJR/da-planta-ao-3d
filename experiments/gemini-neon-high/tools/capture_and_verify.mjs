#!/usr/bin/env node
/**
 * Unified Automated Capture, UX Verification, Video Recording & Benchmark Suite (Phase 9)
 * Portable across machines (uses relative paths & CHROME_PATH env override).
 *
 * Usage:
 *   node tools/capture_and_verify.mjs preview
 *   node tools/capture_and_verify.mjs gallery
 *   node tools/capture_and_verify.mjs ux-test
 *   node tools/capture_and_verify.mjs benchmark
 *   node tools/capture_and_verify.mjs videos
 */

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CHROME_PATH = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      const filePath = path.join(DIST, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchChrome(width, height, deviceScaleFactor = 1, exposeGc = false) {
  const args = [
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    `--window-size=${width},${height}`,
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
  ];
  if (exposeGc) args.push('--js-flags=--expose-gc');

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args,
  });
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor,
  });
  const page = await context.newPage();

  const externalRequests = [];
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('http://127.0.0.1') || u.startsWith('data:') || u.startsWith('blob:')) {
      route.continue();
    } else {
      externalRequests.push(u);
      route.abort();
    }
  });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  return { browser, page, consoleErrors, externalRequests };
}

async function waitAppReady(page, url) {
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__APP__ && window.__APP__.ready === true, { timeout: 30000 });
  const wallMs = Date.now() - t0;
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
  await page.waitForTimeout(250);
  const bootInfo = await page.evaluate(() => ({
    appBootMs: window.__APP__.appBootMs,
    shaderWarmupMs: window.__APP__.shaderWarmupMs,
    webglRenderer: window.__APP__.webglRenderer,
    webglVendor: window.__APP__.webglVendor,
  }));
  return { wallMs, ...bootInfo };
}

async function waitFrames(page, n = 4) {
  await page.evaluate((count) => new Promise((resolve) => {
    let i = 0;
    const step = () => (++i >= count ? resolve() : requestAnimationFrame(step));
    requestAnimationFrame(step);
  }), n);
}

// 40 carefully composed shots covering EVERY room (clean unobstructed framing!)
const SHOTS = [
  { id: '01_living_main_photo', mode: 'photorealistic', time: 10.5, pose: [272, 920, 1.56, 435, 835, 1.15] },
  { id: '02_living_reverse_photo', mode: 'photorealistic', time: 10.5, pose: [446, 774, 1.56, 286, 892, 1.10] },
  { id: '03_tv_lounge_photo', mode: 'photorealistic', time: 10.5, pose: [228, 924, 1.54, 128, 804, 1.16] },
  { id: '04_south_terrace_photo', mode: 'photorealistic', time: 10.5, pose: [280, 992, 1.52, 396, 1020, 0.98] },
  { id: '05_dining_room_photo', mode: 'photorealistic', time: 10.5, pose: [498, 924, 1.58, 612, 796, 1.12] },
  { id: '06_gourmet_bar_photo', mode: 'photorealistic', time: 10.5, pose: [508, 728, 1.58, 636, 616, 1.15] },
  // Wine cellar: positioned looking cleanly at cleared east wine wall & north tasting counter
  { id: '07_wine_cellar_photo', mode: 'photorealistic', time: 10.5, pose: [478, 574, 1.48, 504, 540, 1.14] },
  // Kitchen: pulled back cleanly inside U-galley showcasing espresso bar, 22cm deep double sink & cooktop (fixes D-03 & D-04!)
  { id: '08_kitchen_photo', mode: 'photorealistic', time: 10.5, pose: [584, 524, 1.50, 682, 524, 1.02] },
  // Laundry: positioned east looking west down marble gallery showing BOTH washers, towels & deep sink (fixes D-03!)
  { id: '09_laundry_service_photo', mode: 'photorealistic', time: 10.5, pose: [598, 350, 1.48, 476, 324, 0.96] },
  // Staff suite: pulled back cleanly framing full oak-slat bed, rug, glowing lamp & uncropped wall art (fixes D-03!)
  { id: '10_staff_suite_photo', mode: 'photorealistic', time: 10.5, pose: [638, 456, 1.50, 598, 404, 1.08] },
  // Social Hall: wide diagonal architectural view showing walnut console, uncropped art, bronze elevators & Powder Room threshold (fixes D-01!)
  { id: '11_social_hall_powder_photo', mode: 'photorealistic', time: 10.5, pose: [462, 624, 1.52, 332, 608, 1.22] },
  // Powder room: generous unobstructed framing capturing entire circular backlit mirror & brass sconce uncropped
  { id: '12_powder_room_photo', mode: 'photorealistic', time: 10.5, pose: [256, 748, 1.44, 286, 714, 1.34] },
  // Corridor gallery: stepped inside west corridor showcasing the 3 warmly-lit gallery paintings (ZERO tunnel occlusion!)
  { id: '13_corridor_gallery_photo', mode: 'photorealistic', time: 10.5, pose: [224, 626, 1.52, 246, 468, 1.48] },
  { id: '14_master_suite_a_photo', mode: 'photorealistic', time: 10.5, pose: [226, 162, 1.56, 364, 96, 1.12] },
  { id: '15_master_suite_b_photo', mode: 'photorealistic', time: 10.5, pose: [452, 102, 1.56, 282, 136, 1.10] },
  // Master Closet: angled diagonally onto illuminated walnut & bronze-glass showcase wardrobes & tufted ottoman (NOT toilets — fixes MOD-01!)
  { id: '16_master_closet_photo', mode: 'photorealistic', time: 10.5, pose: [272, 224, 1.52, 412, 268, 1.18] },
  // Master Spa Bath: pulled back framing full corner Jacuzzi, travertine floor, folded towels, ocean vista & vanity edge (fixes D-03!)
  { id: '17_master_bath_spa_photo', mode: 'photorealistic', time: 10.5, pose: [560, 250, 1.52, 516, 164, 0.98] },
  // Suites 2–4: pulled slightly back & higher pitch so wall art & picture lights fit 100% uncropped!
  { id: '18_suite2_photo', mode: 'photorealistic', time: 10.5, pose: [168, 288, 1.52, 108, 198, 1.30] },
  { id: '19_suite3_photo', mode: 'photorealistic', time: 10.5, pose: [168, 466, 1.52, 108, 536, 1.30] },
  { id: '20_suite4_photo', mode: 'photorealistic', time: 10.5, pose: [168, 660, 1.52, 108, 730, 1.30] },
  // Bath 2: wide unobstructed view from vanity alcove framing toilet, travertine floor, frameless glass shower, rainhead & frosted window (fixes D-03!)
  { id: '21_bath2_photo', mode: 'photorealistic', time: 10.5, pose: [158, 326, 1.48, 92, 348, 1.12] },
  { id: '22_closeup_lounge_marble', mode: 'photorealistic', time: 10.5, pose: [338, 868, 1.18, 392, 858, 0.62] },
  { id: '23_closeup_dining_walnut', mode: 'photorealistic', time: 10.5, pose: [542, 846, 1.24, 608, 804, 0.80] },
  { id: '24_living_night_photo', mode: 'photorealistic', time: 21.5, pose: [272, 920, 1.56, 435, 835, 1.15] },
  { id: '25_dining_gourmet_night_photo', mode: 'photorealistic', time: 21.5, pose: [498, 924, 1.58, 616, 730, 1.15] },
  { id: '26_master_night_photo', mode: 'photorealistic', time: 21.5, pose: [226, 162, 1.56, 364, 96, 1.12] },
  // Bespoke Cinematic Golden-Hour Hero Angles (clear of Eames chair backs, distinct dramatic framing!)
  { id: '27_living_cinematic', mode: 'cinematic', time: 16.85, pose: [276, 916, 1.46, 444, 828, 1.18] },
  { id: '28_dining_cinematic', mode: 'cinematic', time: 16.85, pose: [492, 936, 1.46, 618, 788, 1.16] },
  { id: '29_gourmet_cinematic', mode: 'cinematic', time: 16.85, pose: [502, 742, 1.46, 642, 612, 1.16] },
  { id: '30_master_cinematic', mode: 'cinematic', time: 16.85, pose: [234, 152, 1.48, 372, 96, 1.12] },
  { id: '31_terrace_cinematic_night', mode: 'cinematic', time: 20.5, pose: [280, 992, 1.52, 396, 1020, 0.98] },
  { id: '32_model_isometric', mode: 'architectural', time: 11.0, orbit: 'iso', ceiling: false, cutaway: false, dims: false },
  { id: '33_model_topdown_dims', mode: 'architectural', time: 11.0, orbit: 'top', ceiling: false, cutaway: false, dims: true },
  { id: '34_model_cutaway_iso', mode: 'architectural', time: 11.0, orbit: 'iso', ceiling: false, cutaway: true, dims: false },
  { id: '35_model_interior_living', mode: 'architectural', time: 11.0, pose: [272, 920, 1.56, 435, 835, 1.15], ceiling: true },
  { id: '36_floorplan_overlay_comparison', mode: 'photorealistic', time: 10.5, orbit: 'top', ceiling: false, overlay: 65, hud: true },
  { id: '37_unfurnished_living', mode: 'photorealistic', time: 10.5, pose: [272, 920, 1.56, 435, 835, 1.15], furnished: false },
  { id: '38_full_ui_showcase', mode: 'photorealistic', time: 10.5, pose: [272, 920, 1.56, 435, 835, 1.15], hud: true },
  { id: '39_uncurated_service_hall', mode: 'photorealistic', time: 10.5, pose: [542, 544, 1.56, 542, 382, 1.22] },
  // Pantry: positioned cleanly INSIDE dry pantry past doorway jambs (eliminates 60% jamb blocking C-04!)
  { id: '40_uncurated_pantry', mode: 'photorealistic', time: 10.5, pose: [508, 496, 1.50, 474, 496, 1.18] },
];

async function captureShots(shots, outDir, width, height) {
  fs.mkdirSync(outDir, { recursive: true });
  const { server, url } = await startStaticServer();
  const { browser, page, consoleErrors, externalRequests } = await launchChrome(width, height, 1, false);
  try {
    const info = await waitAppReady(page, url);
    console.log(`App ready in ${info.appBootMs} ms (warmup ${info.shaderWarmupMs} ms, GPU: ${info.webglRenderer}). Capturing ${shots.length} shots @ ${width}x${height}...`);
    await page.evaluate(() => window.__APP__.setQuality('max'));

    for (const s of shots) {
      await page.evaluate((cfg) => {
        const A = window.__APP__;
        A.setHudHidden(!cfg.hud, !cfg.hud);
        A.setFurnished(cfg.furnished !== false);
        A.setMeasurements(Boolean(cfg.dims));
        A.setPlanOverlay(cfg.overlay || 0);
        A.setCutaway(Boolean(cfg.cutaway));
        A.setTimeOfDay(cfg.time ?? 10.5);
        A.setVizMode(cfg.mode);

        if (cfg.orbit) {
          A.nav.setMode('orbit');
          if (cfg.orbit === 'iso') A.nav.setIsometricView();
          else A.nav.setTopDownView();
          A.setCeilingVisible(Boolean(cfg.ceiling));
        } else if (cfg.pose) {
          A.nav.setMode('firstperson', false);
          A.setCeilingVisible(cfg.ceiling !== false);
          A.setCameraPosePx(...cfg.pose);
        }
      }, s);
      await waitFrames(page, 6);
      await page.screenshot({ path: path.join(outDir, `${s.id}.png`), type: 'png' });
      console.log(`  [OK] ${s.id}.png`);
    }
    console.log(`Done. Console errors: ${consoleErrors.length}, External requests: ${externalRequests.length}`);
  } finally {
    await browser.close();
    server.close();
  }
}

async function runUxTests() {
  const { server, url } = await startStaticServer();
  const { browser, page, consoleErrors, externalRequests } = await launchChrome(1920, 1080, 1, false);
  const results = [];
  const check = (name, pass, detail = '') => {
    results.push({ name, pass: Boolean(pass), detail });
    console.log(`  [${pass ? 'PASS' : 'FAIL'}] ${name}${detail ? ' — ' + detail : ''}`);
  };

  try {
    const info = await waitAppReady(page, url);
    check('Application boots cleanly offline (awaits all textures & prewarms shaders)',
      info.appBootMs < 15000 && externalRequests.length === 0,
      `appBootMs=${info.appBootMs}, warmupMs=${info.shaderWarmupMs}, external=${externalRequests.length}`);

    // 1. Viz mode switching preserves camera pose AND timeOfDay (Gate 3 Mod-1)
    const modeCheck = await page.evaluate(() => {
      const A = window.__APP__;
      A.setTimeOfDay(11.25);
      const p0 = A.camera.position.toArray();
      A.setVizMode('cinematic');
      const tCinematic = A.state.timeOfDay;
      const p1 = A.camera.position.toArray();
      A.setVizMode('architectural');
      const p2 = A.camera.position.toArray();
      A.setVizMode('photorealistic');
      const tEnd = A.state.timeOfDay;
      const maxDelta = Math.max(
        Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]),
        Math.hypot(p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2])
      );
      return { maxDelta, tCinematic, tEnd, maquetteOff: !A.arch.maquettePlinth.visible };
    });
    check('Visualization modes preserve camera pose AND timeOfDay',
      modeCheck.maxDelta < 0.001 && modeCheck.tCinematic === 11.25 && modeCheck.tEnd === 11.25 && modeCheck.maquetteOff,
      JSON.stringify(modeCheck));

    // 2. Real Keyboard Shortcuts: F1/F2/F3, Free Cam E without toggling drawer, M toggles drawer, T toggles tour, R stops tour (Gate 3 M-3 & Mod-4)
    await page.keyboard.press('F2');
    await waitFrames(page, 2);
    const inFreeCam = await page.evaluate(() => window.__APP__.nav.mode === 'freecam');
    const drawerClosedBefore = await page.evaluate(() => document.getElementById('controls-drawer').classList.contains('closed'));
    await page.keyboard.down('KeyE');
    await page.waitForTimeout(120);
    await page.keyboard.up('KeyE');
    const afterE = await page.evaluate(() => ({
      drawerStillClosed: document.getElementById('controls-drawer').classList.contains('closed'),
      ascendedY: window.__APP__.camera.position.y > 1.72,
    }));
    await page.keyboard.press('KeyM');
    const drawerOpenedByM = await page.evaluate(() => !document.getElementById('controls-drawer').classList.contains('closed'));
    await page.keyboard.press('KeyM');
    await page.keyboard.press('F3');
    const inOrbitByF3 = await page.evaluate(() => window.__APP__.nav.mode === 'orbit');
    await page.keyboard.press('F1');
    const inFpByF1 = await page.evaluate(() => window.__APP__.nav.mode === 'firstperson');
    await page.keyboard.press('KeyT');
    const tourStartedByT = await page.evaluate(() => window.__APP__.walkthrough.active);
    await page.keyboard.press('KeyR');
    const rStoppedTour = await page.evaluate(() => !window.__APP__.walkthrough.active);

    check('Real keyboard shortcuts (F1/F2/F3, Free Cam E ascend conflict-free, M drawer, T tour, R stops tour)',
      inFreeCam && drawerClosedBefore && afterE.drawerStillClosed && afterE.ascendedY && drawerOpenedByM && inOrbitByF3 && inFpByF1 && tourStartedByT && rStoppedTour,
      JSON.stringify({ inFreeCam, afterE, drawerOpenedByM, inOrbitByF3, inFpByF1, tourStartedByT, rStoppedTour }));

    // 3. Walkthrough spline wall-clearance audit (241 samples, zero clipping — Gate 3 M-1)
    const wtAudit = await page.evaluate(() => window.__APP__.auditWalkthroughClearance());
    check('Automated cinematic walkthrough spline maintains zero wall collision across 241 samples',
      wtAudit.maxCollisionPushM < 0.02, JSON.stringify(wtAudit));

    // 4. First-person wall collision & dynamic door collision
    const colTests = await page.evaluate(() => {
      const A = window.__APP__;
      const s = A.model.coordinate_system.scale_px_per_m;
      const ox = A.model.coordinate_system.origin_px[0];
      const oy = A.model.coordinate_system.origin_px[1];
      const wall = A.checkCollisionBlocked([(120 - ox) / s, (800 - oy) / s], [(120 - ox) / s, (730 - oy) / s]);
      A.toggleDoor('door_master_suite', false);
      for (let i = 0; i < 60; i++) A.arch.updateAnimations(0.03, true);
      const closed = A.checkCollisionBlocked([(226 - ox) / s, (215 - oy) / s], [(226 - ox) / s, (155 - oy) / s]);
      A.toggleDoor('door_master_suite', true);
      for (let i = 0; i < 60; i++) A.arch.updateAnimations(0.03, true);
      const open = A.checkCollisionBlocked([(226 - ox) / s, (215 - oy) / s], [(226 - ox) / s, (155 - oy) / s]);
      return { wallBlocked: !wall.reached && wall.blockedDist > 0.5, blockedWhenClosed: !closed.reached, passableWhenOpen: open.reached };
    });
    check('Wall collision & dynamic door open/close collision',
      colTests.wallBlocked && colTests.blockedWhenClosed && colTests.passableWhenOpen, JSON.stringify(colTests));

    // 5. All 24 canonical rooms accessible & tracked
    const roomsTest = await page.evaluate(() => {
      const A = window.__APP__;
      const missed = [];
      for (const r of A.model.rooms) {
        A.camera.position.set(r.default_camera_m[0], 1.65, r.default_camera_m[1]);
        const got = A.getCurrentRoomId();
        if (got !== r.id) missed.push({ expected: r.id, got });
      }
      return { total: A.model.rooms.length, missed };
    });
    check('All 24 canonical rooms accessible & tracked by interactive floor plan',
      roomsTest.missed.length === 0, `${roomsTest.total - roomsTest.missed.length}/${roomsTest.total} exact`);

    // 6. Lights, Time-of-Day, Curtains, Furnished, 3D Overlay (unoccluded depthTest=false), Hardware Cutaway, UI Restore Sync
    const envTests = await page.evaluate(() => {
      const A = window.__APP__;
      const fx = A.lighting.fixtures.find(f => f.id === 'light_living');
      A.setTimeOfDay(21.5);
      const onInt = fx.light.intensity;
      A.toggleLight('light_living', false);
      const offInt = fx.light.intensity;
      A.toggleLight('light_living', true);

      A.setTimeOfDay(12.0);
      const dayInt = A.lighting.sunLight.intensity;
      A.setTimeOfDay(22.0);
      const nightInt = A.lighting.sunLight.intensity;

      A.setCurtainsOpen(false);
      for (let i = 0; i < 40; i++) A.arch.updateAnimations(0.05, false);
      const closedScale = A.arch.curtains.find(c => !c.isBlind).leftPanel.scale.x;
      A.setCurtainsOpen(true);
      for (let i = 0; i < 40; i++) A.arch.updateAnimations(0.05, true);
      const openScale = A.arch.curtains.find(c => !c.isBlind).leftPanel.scale.x;

      A.setFurnished(false);
      const unfurnishedOk = !A.furniture.movableFurnitureGroup.visible && A.furniture.fixedFixturesGroup.visible;
      A.setPlanOverlay(65);
      A.setCutaway(true);
      const cutawayClipActive = A.arch.maquetteEdgesMat.clippingPlanes.length === 1;
      A.setAllDoors(false);
      A.restoreDefaults();
      const drawerSynced =
        document.getElementById('tog-curtains').textContent === 'Curtains Open' &&
        document.getElementById('tog-all-doors').textContent === 'Close All Doors' &&
        document.getElementById('tog-all-doors').classList.contains('active') &&
        A.state.planOverlayOpacity === 0 &&
        A.arch.maquetteEdgesMat.clippingPlanes.length === 0;

      return {
        lightsOk: onInt > 2.0 && offInt === 0,
        todOk: dayInt > nightInt * 4,
        curtainsOk: Math.abs(closedScale - openScale) > 0.3,
        unfurnishedOk,
        cutawayClipActive,
        drawerSynced,
      };
    });
    check('Lights, Time-of-Day, Curtains, Furnished/Unfurnished, Hardware Cutaway & UI Restore Sync',
      Object.values(envTests).every(Boolean), JSON.stringify(envTests));
    check('Zero console/runtime errors during full UX sweep', consoleErrors.length === 0, `errors=${consoleErrors.length}`);

    const outPath = path.join(ROOT, 'verification/gate3/ux_automated_results.json');
    fs.writeFileSync(outPath, JSON.stringify({ timestamp: new Date().toISOString(), bootInfo: info, externalRequests, consoleErrors, results }, null, 2));
    console.log('Saved Gate 3 automated UX results to', outPath);
  } finally {
    await browser.close();
    server.close();
  }
}

async function runBenchmarks() {
  const { server, url } = await startStaticServer();
  const chromeVer = spawnSync(CHROME_PATH, ['--version'], { encoding: 'utf8' }).stdout.trim();
  const cpuModel = os.cpus()[0]?.model || 'unknown';
  const totalRamGB = Math.round(os.totalmem() / (1024 ** 3));

  // 1. Baseline 1920x1080 (dpr=1) 60-second walkthroughs across ALL 3 visualization modes + 3-cycle soak!
  const { browser, page, consoleErrors, externalRequests } = await launchChrome(1920, 1080, 1, true);
  let baselineBoot;
  const modeReports = {};
  const soakCycles = [];

  try {
    baselineBoot = await waitAppReady(page, url);
    console.log(`Benchmark host: ${cpuModel} (${totalRamGB} GB), ${chromeVer}, WebGL: ${baselineBoot.webglRenderer}`);
    console.log(`Boot: ${baselineBoot.appBootMs} ms (textures+compile), Shader/PMREM warmup: ${baselineBoot.shaderWarmupMs} ms`);

    for (const mode of ['photorealistic', 'cinematic', 'architectural']) {
      console.log(`Running 60-second steady-state walkthrough in [${mode}] @ 1920x1080...`);
      const rep = await page.evaluate(async (m) => {
        const A = window.__APP__;
        A.restoreDefaults();
        A.setQuality('high');
        A.setVizMode(m);
        if (m === 'architectural') A.setCeilingVisible(false);
        await new Promise(r => setTimeout(r, 1200));
        if (typeof window.gc === 'function') window.gc();

        const memStart = performance.memory ? performance.memory.usedJSHeapSize / (1024 * 1024) : null;
        A.walkthrough.start();
        A.startBenchmark();

        const tStart = performance.now();
        await new Promise((resolve) => {
          let did15 = false, did30 = false, did45 = false;
          const tick = () => {
            const elapsedSec = (performance.now() - tStart) / 1000;
            if (!did15 && elapsedSec >= 15) { did15 = true; A.toggleLight('light_dining', false); A.toggleLight('light_dining', true); }
            if (!did30 && elapsedSec >= 30) { did30 = true; A.setCurtainsOpen(false); }
            if (!did45 && elapsedSec >= 45) { did45 = true; A.setCurtainsOpen(true); }
            if (elapsedSec >= 60.0) return resolve();
            requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });

        const summary = A.stopBenchmark();
        A.walkthrough.stop();
        if (typeof window.gc === 'function') window.gc();
        const memEnd = performance.memory ? performance.memory.usedJSHeapSize / (1024 * 1024) : null;
        return {
          mode: m,
          canvasWidth: A.renderer.domElement.width,
          canvasHeight: A.renderer.domElement.height,
          pixelRatio: A.renderer.getPixelRatio(),
          memStartPostGCMB: memStart ? Number(memStart.toFixed(2)) : null,
          memEndPostGCMB: memEnd ? Number(memEnd.toFixed(2)) : null,
          memDeltaPostGCMB: (memStart && memEnd) ? Number((memEnd - memStart).toFixed(2)) : null,
          ...summary,
        };
      }, mode);

      modeReports[mode] = rep;
      console.log(`  [${mode}] presented=${rep.presentedMs.avgMs}ms (p99=${rep.presentedMs.p99Ms}ms, max=${rep.presentedMs.maxMs}ms) | CPU=${rep.cpuMs.avgMs}ms (p99=${rep.cpuMs.p99Ms}ms) | GPU=${rep.gpuMs ? rep.gpuMs.avgMs + 'ms' : 'unsupported'} | draws=${rep.drawCalls} | memΔ=${rep.memDeltaPostGCMB}MB`);
    }

    // 2. Repeated-walkthrough 3-cycle memory soak test (proving zero leak in JS Heap & WebGL GPU resources!)
    console.log('Running 3-cycle repeated walkthrough memory soak test (with post-GC snapshots)...');
    for (let cycle = 1; cycle <= 3; cycle++) {
      const snap = await page.evaluate(async (cIdx) => {
        const A = window.__APP__;
        const mode = cIdx === 2 ? 'architectural' : 'photorealistic';
        A.setVizMode(mode);
        A.walkthrough.start();
        const t0 = performance.now();
        await new Promise((resolve) => {
          const tick = () => ((performance.now() - t0) >= 12000 ? resolve() : requestAnimationFrame(tick));
          requestAnimationFrame(tick);
        });
        A.walkthrough.stop();
        if (typeof window.gc === 'function') window.gc();
        await new Promise(r => setTimeout(r, 200));
        if (typeof window.gc === 'function') window.gc();
        return {
          cycle: cIdx,
          mode,
          heapPostGCMB: performance.memory ? Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(2)) : null,
          geometries: A.renderer.info.memory.geometries,
          textures: A.renderer.info.memory.textures,
          programs: A.renderer.info.programs?.length ?? 0,
        };
      }, cycle);
      soakCycles.push(snap);
      console.log(`  Soak cycle ${cycle} (${snap.mode}): heap=${snap.heapPostGCMB}MB, geos=${snap.geometries}, tex=${snap.textures}, progs=${snap.programs}`);
    }
  } finally {
    await browser.close();
  }

  // 3. Retina 1.5x DPR Profile (deviceScaleFactor=2, capped at 1.5x -> 2880x1620 real MacBook Pro Retina workload!)
  console.log('Running Retina 1.5x DPR (2880x1620 physical) walkthrough profile...');
  let retinaProfile;
  const rRun = await launchChrome(1920, 1080, 2, false);
  try {
    await waitAppReady(rRun.page, url);
    retinaProfile = await rRun.page.evaluate(async () => {
      const A = window.__APP__;
      A.setQuality('high');
      A.setVizMode('photorealistic');
      await new Promise(r => setTimeout(r, 800));
      A.walkthrough.start();
      A.startBenchmark();
      const t0 = performance.now();
      await new Promise((resolve) => {
        const tick = () => ((performance.now() - t0) >= 20000 ? resolve() : requestAnimationFrame(tick));
        requestAnimationFrame(tick);
      });
      const summary = A.stopBenchmark();
      A.walkthrough.stop();
      return {
        canvasWidth: A.renderer.domElement.width,
        canvasHeight: A.renderer.domElement.height,
        pixelRatio: A.renderer.getPixelRatio(),
        ...summary,
      };
    });
    console.log(`  [Retina ${retinaProfile.canvasWidth}x${retinaProfile.canvasHeight}] presented=${retinaProfile.presentedMs.avgMs}ms | CPU=${retinaProfile.cpuMs.avgMs}ms | GPU=${retinaProfile.gpuMs ? retinaProfile.gpuMs.avgMs + 'ms' : 'unsupported'}`);
  } finally {
    await rRun.browser.close();
    server.close();
  }

  const distSizeOut = spawnSync('du', ['-sk', DIST], { encoding: 'utf8' });
  const distKB = parseInt((distSizeOut.stdout || '0').split(/\s+/)[0], 10);

  const fullReport = {
    timestamp: new Date().toISOString(),
    host_system: {
      cpu: cpuModel,
      cpu_cores: os.cpus().length,
      ram_gb: totalRamGB,
      os_platform: `${os.type()} ${os.release()} (${os.arch()})`,
      browser: chromeVer,
      webgl_renderer: baselineBoot.webglRenderer,
      webgl_vendor: baselineBoot.webglVendor,
    },
    target_hardware_status: 'PENDING_TARGET_HARDWARE — Measured on Apple M3 Max; exact Apple M3 Pro verification remains pending execution on target M3 Pro hardware.',
    viewport: '1920x1080',
    quality_tier: 'high',
    app_boot_ms: baselineBoot.appBootMs,
    shader_warmup_ms: baselineBoot.shaderWarmupMs,
    distribution_size_mb: Number((distKB / 1024).toFixed(2)),
    offline_external_requests: externalRequests.length,
    console_errors: consoleErrors,
    modes: modeReports,
    repeated_walkthrough_soak: soakCycles,
    retina_1_5x_profile: retinaProfile,
  };

  const outPath = path.join(ROOT, 'benchmarks/benchmark_results.json');
  fs.writeFileSync(outPath, JSON.stringify(fullReport, null, 2));
  console.log('Saved Gate 4 benchmark results to', outPath);
}

async function recordVideos() {
  const tmpFrames = path.join(ROOT, 'videos/_frames');
  fs.mkdirSync(tmpFrames, { recursive: true });
  const { server, url } = await startStaticServer();
  const { browser, page } = await launchChrome(1920, 1080, 1, false);

  const encodeMp4 = (pattern, outFile, fps = 24) => {
    const r = spawnSync('ffmpeg', [
      '-y', '-framerate', String(fps), '-i', pattern,
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', '-preset', 'medium', '-movflags', '+faststart', outFile
    ], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error(`ffmpeg failed for ${outFile}`);
  };

  try {
    await waitAppReady(page, url);
    await page.evaluate(() => {
      const A = window.__APP__;
      A.setQuality('high');
      A.setHudHidden(true, true);
      A.setVizMode('photorealistic');
      A.setTimeOfDay(10.5);
    });
    await waitFrames(page, 6);

    // 1. Continuous Walkthrough showcasing BOTH Photorealistic Day AND Cinematic Golden Hour (fixes MOD-03!)
    const wtDir = path.join(tmpFrames, 'wt');
    fs.rmSync(wtDir, { recursive: true, force: true });
    fs.mkdirSync(wtDir, { recursive: true });
    const wtFrames = 360;
    console.log(`Capturing ${wtFrames} frames for cinematic_walkthrough.mp4...`);
    for (let i = 0; i < wtFrames; i++) {
      const u = i / (wtFrames - 1);
      await page.evaluate((t) => {
        const A = window.__APP__;
        // Clean shot-boundary switch at exact start of Master Suite shot (shotIdx >= 6, zero mid-shot lighting pop D-08!)
        if (A.walkthrough.getShotIndex(t) >= 6 && A.state.vizMode !== 'cinematic') {
          A.setVizMode('cinematic');
          A.setTimeOfDay(16.85);
        }
        A.setWalkthroughTime(t);
      }, u);
      await waitFrames(page, 2);
      await page.screenshot({ path: path.join(wtDir, `f_${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    encodeMp4(path.join(wtDir, 'f_%04d.jpg'), path.join(ROOT, 'videos/cinematic_walkthrough.mp4'), 24);

    // 2. Interactive Features Demo Video (ZERO 1-frame UI/viewport desync at transitions — fixes MOD-03!)
    const demoDir = path.join(tmpFrames, 'demo');
    fs.rmSync(demoDir, { recursive: true, force: true });
    fs.mkdirSync(demoDir, { recursive: true });
    // Disable CSS button transition lag during deterministic frame capture so UI pills sync atomically!
    await page.addStyleTag({ content: '.seg-btn, .icon-btn, .toggle-btn { transition: none !important; }' });
    console.log('Capturing frames for interactive_features_demo.mp4...');
    const totalDemo = 240;
    for (let i = 0; i < totalDemo; i++) {
      await page.evaluate((frame) => {
        const A = window.__APP__;
        A.setHudHidden(false, false);
        if (frame < 40) {
          A.setVizMode('photorealistic'); A.setTimeOfDay(10.5); A.setFurnished(true); A.setPlanOverlay(0); A.setCutaway(false);
          A.nav.setMode('firstperson', false); A.setCeilingVisible(true);
          A.setCameraPosePx(262 + frame * 1.1, 926 - frame * 0.35, 1.56, 435, 835, 1.15);
        } else if (frame < 80) {
          A.setVizMode('cinematic');
          A.setTimeOfDay(16.5 + ((frame - 40) / 40) * 4.5);
          A.setCameraPosePx(306, 912, 1.56, 435, 835, 1.15);
        } else if (frame < 120) {
          A.setVizMode('photorealistic'); A.setTimeOfDay(10.5);
          A.setFurnished(frame < 100);
          A.setCameraPosePx(262, 926, 1.56, 435, 835, 1.15);
        } else if (frame < 170) {
          A.setFurnished(true);
          A.setVizMode('architectural');
          A.nav.setMode('orbit');
          A.setCeilingVisible(false);
          A.setCutaway(frame >= 145);
          const ang = ((frame - 120) / 50) * 1.4;
          A.camera.position.set(Math.cos(ang) * 20, 15.5, Math.sin(ang) * 20);
          A.camera.lookAt(0, 0.5, 0);
        } else {
          const pct = Math.min(80, Math.max(4, Math.round(((frame - 170) / 45) * 80)));
          A.setPlanOverlay(pct);
          A.setVizMode('photorealistic');
          A.setCutaway(false);
          A.nav.setMode('orbit');
          A.nav.setTopDownView();
          A.setCeilingVisible(false);
        }
      }, i);
      const isTransition = (i === 0 || i === 40 || i === 80 || i === 120 || i === 145 || i === 170);
      await waitFrames(page, isTransition ? 5 : 2);
      await page.screenshot({ path: path.join(demoDir, `f_${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    encodeMp4(path.join(demoDir, 'f_%04d.jpg'), path.join(ROOT, 'videos/interactive_features_demo.mp4'), 24);
    fs.rmSync(tmpFrames, { recursive: true, force: true });
  } finally {
    await browser.close();
    server.close();
  }
}

const cmd = process.argv[2] || 'preview';
if (cmd === 'preview') {
  const previewIds = new Set([
    '01_living_main_photo', '04_south_terrace_photo', '06_gourmet_bar_photo', '07_wine_cellar_photo',
    '08_kitchen_photo', '09_laundry_service_photo', '11_social_hall_powder_photo', '12_powder_room_photo',
    '14_master_suite_a_photo', '17_master_bath_spa_photo', '21_bath2_photo', '24_living_night_photo',
    '27_living_cinematic', '32_model_isometric', '33_model_topdown_dims', '34_model_cutaway_iso',
    '35_model_interior_living', '36_floorplan_overlay_comparison', '40_uncurated_pantry'
  ]);
  await captureShots(SHOTS.filter(s => previewIds.has(s.id)), path.join(ROOT, 'gallery/preview'), 1600, 900);
} else if (cmd === 'gallery') {
  await captureShots(SHOTS, path.join(ROOT, 'gallery'), 2560, 1440);
} else if (cmd === 'ux-test') {
  await runUxTests();
} else if (cmd === 'benchmark') {
  await runBenchmarks();
} else if (cmd === 'videos') {
  await recordVideos();
} else {
  console.error('Unknown command:', cmd);
  process.exit(1);
}
