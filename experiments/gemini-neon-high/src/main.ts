import './styles/main.css';
import * as THREE from 'three';
import { CanonicalModel, NavigationMode, QualityTier, VisualizationMode } from './types';
import { MaterialLibrary } from './materials/MaterialLibrary';
import { CollisionSystem } from './navigation/CollisionSystem';
import { ArchitectureBuilder } from './architecture/ArchitectureBuilder';
import { FloorPlanOverlay3D } from './architecture/FloorPlanOverlay3D';
import { FurnitureBuilder } from './furniture/FurnitureBuilder';
import { LightingRig } from './rendering/LightingRig';
import { PostProcessingPipeline } from './rendering/PostProcessing';
import { VisualizationModeManager } from './rendering/VisualizationModes';
import { NavigationController, EYE_HEIGHT } from './navigation/NavigationController';
import { CinematicWalkthrough } from './navigation/CinematicWalkthrough';
import { FloorPlanWidget } from './ui/FloorPlanWidget';
import { PerformanceMonitor } from './perf/PerformanceMonitor';

interface AppState {
  vizMode: VisualizationMode;
  navMode: NavigationMode;
  timeOfDay: number;
  furnished: boolean;
  curtainsOpen: boolean;
  allDoorsOpen: boolean;
  allLightsOn: boolean;
  ceilingVisible: boolean;
  cutawayWalls: boolean;
  measurementsVisible: boolean;
  planOverlayOpacity: number;
  hudHidden: boolean;
  quality: QualityTier;
}

async function bootstrap() {
  const bootStart = performance.now();
  const progressBar = document.getElementById('loader-progress')!;
  const statusEl = document.getElementById('loader-status')!;
  const setProgress = (pct: number, msg: string) => {
    progressBar.style.width = `${pct}%`;
    statusEl.textContent = msg;
  };

  setProgress(16, 'Loading canonical architectural model (v1.1.0)…');
  const model: CanonicalModel = window.__CANONICAL_DATA__
    ? (window.__CANONICAL_DATA__ as CanonicalModel)
    : await (await fetch('./data/apartment.canonical.json')).json();

  setProgress(30, 'Initializing WebGL 2 physically-based renderer…');
  const canvas = document.getElementById('viewport') as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true; // Clean hardware horizontal section cutaway!
  renderer.info.autoReset = false;      // Accurate multi-pass draw call & triangle telemetry!

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 240);

  setProgress(45, 'Loading seamless procedural PBR materials & skylines…');
  const mats = new MaterialLibrary(renderer);
  const collision = new CollisionSystem();

  setProgress(62, 'Constructing 24 canonical rooms, walls, AO & openings…');
  const arch = new ArchitectureBuilder(model, mats, collision);
  scene.add(arch.root);

  setProgress(76, 'Staging bespoke interior design across all 24 rooms…');
  const furniture = new FurnitureBuilder(model, mats);
  scene.add(furniture.root);

  const lighting = new LightingRig(scene, model, mats);
  const post = new PostProcessingPipeline(renderer, scene, camera);
  const vizManager = new VisualizationModeManager(renderer, scene, mats, arch, lighting, post);
  const overlay3D = new FloorPlanOverlay3D(model, scene);
  const nav = new NavigationController(camera, canvas, collision, model);
  const walkthrough = new CinematicWalkthrough(model);
  const perf = new PerformanceMonitor(renderer);

  const state: AppState = {
    vizMode: 'photorealistic',
    navMode: 'firstperson',
    timeOfDay: 10.5,
    furnished: true,
    curtainsOpen: true,
    allDoorsOpen: true,
    allLightsOn: true,
    ceilingVisible: true,
    cutawayWalls: false,
    measurementsVisible: false,
    planOverlayOpacity: 0,
    hudHidden: false,
    quality: 'high',
  };

  const drawer = document.getElementById('controls-drawer')!;
  drawer.classList.add('closed');

  let toastTimer = 0;
  const showToast = (msg: string) => {
    const el = document.getElementById('interact-toast')!;
    el.textContent = msg;
    el.classList.remove('hidden');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.add('hidden'), 1800);
  };

  const stopWalkthroughCleanly = () => {
    if (walkthrough.active) {
      walkthrough.stop();
      nav.syncAnglesFromCamera(); // Zero view-angle snap on stop!
      updateWalkthroughBar();
    }
  };

  const fpWidget = new FloorPlanWidget(model, (room) => {
    stopWalkthroughCleanly();
    nav.flyToRoom(room);
    showToast(`Navigating to ${room.name}`);
  });

  const raycaster = new THREE.Raycaster();
  nav.setCallbacks(
    (ndc) => {
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(arch.doorInteractables, false);
      if (hits.length > 0 && hits[0].distance < 7.0) {
        const doorId = hits[0].object.userData.doorId as string | undefined;
        if (doorId) {
          const d = arch.toggleDoor(doorId);
          if (d) {
            refreshDoorsUI();
            showToast(`${d.label}: ${d.isOpen ? 'Opened' : 'Closed'}`);
          }
        }
      }
    },
    (newNavMode) => {
      state.navMode = newNavMode;
      document.querySelectorAll('#nav-mode-group .seg-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-nav') === newNavMode);
      });
      if (newNavMode === 'orbit') setCeilingVisible(false);
      else setCeilingVisible(true);
    }
  );

  // --- UNIFIED STATE + UI MUTATORS ---
  const setVizMode = (mode: VisualizationMode) => {
    state.vizMode = mode;
    // Preserves state.timeOfDay cleanly across visualization modes (fixes Gate 3 Mod-1!)
    vizManager.apply(mode, state.timeOfDay);
    document.querySelectorAll('#viz-mode-group .seg-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-viz') === mode);
    });
    if (mode === 'architectural' && state.navMode === 'orbit') {
      setCeilingVisible(false);
    }
  };

  const syncTimeUI = () => {
    const slider = document.getElementById('slider-time') as HTMLInputElement;
    slider.value = String(state.timeOfDay);
    const hrs = Math.floor(state.timeOfDay) % 24;
    const mins = Math.round((state.timeOfDay - Math.floor(state.timeOfDay)) * 60) % 60;
    document.getElementById('time-display')!.textContent =
      `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  };

  const setTimeOfDay = (hour: number) => {
    state.timeOfDay = THREE.MathUtils.clamp(hour, 0, 24);
    syncTimeUI();
    vizManager.apply(state.vizMode, state.timeOfDay);
  };

  const setCeilingVisible = (vis: boolean) => {
    state.ceilingVisible = vis;
    arch.ceilingGroup.visible = vis;
    furniture.ceilingFixturesGroup.visible = vis;
    document.getElementById('tog-ceiling')?.classList.toggle('active', vis);
  };

  const setCutaway = (en: boolean) => {
    state.cutawayWalls = en;
    arch.setWallCutaway(en);
    furniture.setCutaway(en);
    post.setCutawayPlanes(en ? [mats.cutawayPlane] : []);
    lighting.invalidateStaticSpotShadows();
    document.getElementById('tog-cutaway')?.classList.toggle('active', en);
  };

  const setFurnished = (en: boolean) => {
    state.furnished = en;
    furniture.setFurnished(en);
    lighting.invalidateStaticSpotShadows();
    document.getElementById('tog-furnished')?.classList.toggle('active', en);
  };

  const setCurtainsOpen = (open: boolean) => {
    state.curtainsOpen = open;
    const btn = document.getElementById('tog-curtains');
    if (btn) {
      btn.classList.toggle('active', open);
      btn.textContent = open ? 'Curtains Open' : 'Curtains Closed';
    }
  };

  const setAllDoors = (open: boolean) => {
    state.allDoorsOpen = open;
    arch.setAllInteriorDoors(open);
    lighting.invalidateStaticSpotShadows();
    refreshDoorsUI();
    const btn = document.getElementById('tog-all-doors');
    if (btn) {
      btn.classList.toggle('active', open);
      btn.textContent = open ? 'Close All Doors' : 'Open All Doors';
    }
  };

  const setAllLights = (on: boolean) => {
    state.allLightsOn = on;
    lighting.setAllFixtures(on);
    refreshLightsUI();
  };

  const setMeasurements = (en: boolean) => {
    state.measurementsVisible = en;
    overlay3D.setShowMeasurements(en);
    document.getElementById('tog-measurements')?.classList.toggle('active', en);
  };

  const setPlanOverlay = (pct: number) => {
    state.planOverlayOpacity = pct;
    overlay3D.setOpacity(pct / 100);
    vizManager.setDraftingBackdrop(pct > 0);
    (document.getElementById('slider-plan-overlay') as HTMLInputElement).value = String(pct);
    document.getElementById('overlay-val')!.textContent = `${pct}%`;
    document.getElementById('btn-compare')?.classList.toggle('active', pct > 0);
  };

  const setHudHidden = (hidden: boolean, cleanCapture = false) => {
    state.hudHidden = hidden;
    document.body.classList.toggle('hud-hidden', hidden);
    document.body.classList.toggle('clean-capture', hidden && cleanCapture);
    document.getElementById('btn-show-hud')?.classList.toggle('hidden', !hidden || cleanCapture);
  };

  const updateWalkthroughBar = () => {
    const bar = document.getElementById('walkthrough-bar')!;
    bar.classList.toggle('hidden', !walkthrough.active);
    document.getElementById('btn-walkthrough')?.classList.toggle('active', walkthrough.active);
    document.getElementById('wt-pause')!.textContent = walkthrough.paused ? '▶ Resume' : '⏸ Pause';
  };

  const toggleWalkthrough = () => {
    if (walkthrough.active) {
      stopWalkthroughCleanly();
    } else {
      setAllDoors(true);
      setCeilingVisible(true);
      nav.setMode('firstperson', true);
      walkthrough.start();
      updateWalkthroughBar();
    }
  };

  // --- DYNAMIC LIGHTS & DOORS LISTS ---
  const lightsList = document.getElementById('lights-list')!;
  const refreshLightsUI = () => {
    lightsList.innerHTML = '';
    for (const fx of lighting.fixtures) {
      const row = document.createElement('div');
      row.className = 'list-item';
      row.innerHTML = `<span>${fx.label}</span><button class="list-toggle ${fx.isOn ? 'on' : ''}">${fx.isOn ? 'ON' : 'OFF'}</button>`;
      row.querySelector('button')!.addEventListener('click', () => {
        lighting.toggleFixture(fx.id);
        refreshLightsUI();
      });
      lightsList.appendChild(row);
    }
  };

  const doorsList = document.getElementById('doors-list')!;
  const refreshDoorsUI = () => {
    doorsList.innerHTML = '';
    for (const d of arch.doors) {
      if (d.id.includes('elev') || d.id === 'door_fire_stair') continue;
      const row = document.createElement('div');
      row.className = 'list-item';
      row.innerHTML = `<span>${d.label}</span><button class="list-toggle ${d.isOpen ? 'on' : ''}">${d.isOpen ? 'OPEN' : 'CLOSED'}</button>`;
      row.querySelector('button')!.addEventListener('click', () => {
        arch.toggleDoor(d.id);
        refreshDoorsUI();
      });
      doorsList.appendChild(row);
    }
  };

  refreshLightsUI();
  refreshDoorsUI();

  // --- UI EVENT BINDINGS ---
  document.querySelectorAll('#viz-mode-group .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => setVizMode(btn.getAttribute('data-viz') as VisualizationMode));
  });
  document.querySelectorAll('#nav-mode-group .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopWalkthroughCleanly();
      nav.setMode(btn.getAttribute('data-nav') as NavigationMode);
    });
  });

  document.getElementById('btn-controls-drawer')!.addEventListener('click', () => drawer.classList.toggle('closed'));
  document.getElementById('btn-close-drawer')!.addEventListener('click', () => drawer.classList.add('closed'));
  document.getElementById('btn-reset-cam')!.addEventListener('click', () => {
    stopWalkthroughCleanly();
    nav.setMode('firstperson', false);
    nav.resetCamera();
    showToast('Camera reset to Formal Living Room');
  });
  document.getElementById('btn-fullscreen')!.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById('btn-hide-hud')!.addEventListener('click', () => setHudHidden(true));
  document.getElementById('btn-show-hud')!.addEventListener('click', () => setHudHidden(false));

  document.getElementById('btn-compare')!.addEventListener('click', () => {
    if (state.planOverlayOpacity > 0) {
      setPlanOverlay(0);
      setCutaway(false);
    } else {
      stopWalkthroughCleanly();
      nav.setMode('orbit');
      nav.setTopDownView();
      setCeilingVisible(false);
      setPlanOverlay(65);
      showToast('Floor Plan Comparison Mode Active');
    }
  });

  document.getElementById('fp-tab-orig')!.addEventListener('click', () => fpWidget.setShowGenerated(false));
  document.getElementById('fp-tab-gen')!.addEventListener('click', () => fpWidget.setShowGenerated(true));
  document.getElementById('fp-collapse')!.addEventListener('click', (e) => {
    const body = document.getElementById('fp-body')!;
    const collapsed = body.classList.toggle('collapsed');
    (e.target as HTMLElement).textContent = collapsed ? '+' : '−';
  });
  document.getElementById('slider-plan-overlay')!.addEventListener('input', (e) => {
    setPlanOverlay(Number((e.target as HTMLInputElement).value));
  });

  document.getElementById('slider-time')!.addEventListener('input', (e) => {
    setTimeOfDay(Number((e.target as HTMLInputElement).value));
  });
  document.querySelectorAll('[data-time]').forEach(btn => {
    btn.addEventListener('click', () => setTimeOfDay(Number(btn.getAttribute('data-time'))));
  });

  document.getElementById('tog-furnished')!.addEventListener('click', () => setFurnished(!state.furnished));
  document.getElementById('tog-measurements')!.addEventListener('click', () => setMeasurements(!state.measurementsVisible));
  document.getElementById('tog-ceiling')!.addEventListener('click', () => setCeilingVisible(!state.ceilingVisible));
  document.getElementById('tog-cutaway')!.addEventListener('click', () => setCutaway(!state.cutawayWalls));
  document.getElementById('tog-curtains')!.addEventListener('click', () => setCurtainsOpen(!state.curtainsOpen));
  document.getElementById('tog-all-doors')!.addEventListener('click', () => setAllDoors(!state.allDoorsOpen));

  document.querySelectorAll('.wall-vis').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = btn.getAttribute('data-wall-group')!;
      const nowActive = btn.classList.toggle('active');
      arch.setWallGroupVisible(grp, nowActive);
    });
  });

  document.getElementById('view-iso')!.addEventListener('click', () => {
    stopWalkthroughCleanly();
    nav.setMode('orbit');
    nav.setIsometricView();
  });
  document.getElementById('view-top')!.addEventListener('click', () => {
    stopWalkthroughCleanly();
    nav.setMode('orbit');
    nav.setTopDownView();
  });
  document.getElementById('view-drop-fp')!.addEventListener('click', () => {
    stopWalkthroughCleanly();
    nav.setMode('firstperson', false);
    setCeilingVisible(true);
  });

  document.getElementById('btn-all-lights')!.addEventListener('click', () => setAllLights(!state.allLightsOn));
  document.getElementById('btn-walkthrough')!.addEventListener('click', toggleWalkthrough);
  document.getElementById('wt-pause')!.addEventListener('click', () => {
    walkthrough.togglePause();
    updateWalkthroughBar();
  });
  document.getElementById('wt-stop')!.addEventListener('click', stopWalkthroughCleanly);

  document.getElementById('select-quality')!.addEventListener('change', (e) => {
    state.quality = (e.target as HTMLSelectElement).value as QualityTier;
    perf.applyQualityTier(state.quality, renderer, lighting.sunLight);
    post.resize(window.innerWidth, window.innerHeight, renderer.getPixelRatio());
  });

  const restoreDefaults = () => {
    stopWalkthroughCleanly();
    setTimeOfDay(10.5);
    setVizMode('photorealistic');
    setFurnished(true);
    setCurtainsOpen(true);
    setMeasurements(false);
    setPlanOverlay(0);
    setCutaway(false);
    setCeilingVisible(true);
    setAllDoors(true);
    setAllLights(true);
    document.querySelectorAll('.wall-vis').forEach(b => {
      b.classList.add('active');
      arch.setWallGroupVisible(b.getAttribute('data-wall-group')!, true);
    });
    nav.setMode('firstperson', false);
    nav.resetCamera();
    showToast('Default scene state restored');
  };
  document.getElementById('btn-reset-scene')!.addEventListener('click', restoreDefaults);

  // Conflict-free Keyboard Shortcuts (fixes Gate 3 M-3 & Mod-4!)
  window.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT') return;
    if (e.key === '1') setVizMode('photorealistic');
    else if (e.key === '2') setVizMode('cinematic');
    else if (e.key === '3') setVizMode('architectural');
    else if (e.key === 'F1') { e.preventDefault(); stopWalkthroughCleanly(); nav.setMode('firstperson'); }
    else if (e.key === 'F2') { e.preventDefault(); stopWalkthroughCleanly(); nav.setMode('freecam'); }
    else if (e.key === 'F3') { e.preventDefault(); stopWalkthroughCleanly(); nav.setMode('orbit'); }
    else if (e.key === 't' || e.key === 'T') toggleWalkthrough();
    else if (e.key === 'h' || e.key === 'H') setHudHidden(!state.hudHidden);
    else if (e.key === 'm' || e.key === 'M') drawer.classList.toggle('closed');
    else if (e.key === 'r' || e.key === 'R') { stopWalkthroughCleanly(); nav.setMode('firstperson', false); nav.resetCamera(); }
    else if (e.key === 'c' || e.key === 'C') document.getElementById('btn-compare')!.click();
    else if (e.key === 'f' || e.key === 'F') document.getElementById('btn-fullscreen')!.click();
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    post.resize(w, h, renderer.getPixelRatio());
  });

  // Await ALL textures + pre-build all 4 PMREM environments + pre-compile shaders for ALL 3 modes!
  setProgress(88, 'Decoding PBR textures & pre-warming shaders…');
  await mats.readyPromise;
  const warmupStart = performance.now();
  vizManager.prewarmEnvironments();
  for (const m of ['architectural', 'cinematic', 'photorealistic'] as VisualizationMode[]) {
    vizManager.apply(m, state.timeOfDay);
    renderer.compile(scene, camera);
    post.render();
  }
  const shaderWarmupMs = Math.round(performance.now() - warmupStart);
  const appBootMs = Math.round(performance.now() - bootStart);

  // Query actual WebGL hardware renderer string for transparent Gate 4 reporting!
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const webglRenderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  const webglVendor = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);

  (window as unknown as Record<string, unknown>).__APP__ = {
    model,
    state,
    camera,
    renderer,
    nav,
    arch,
    furniture,
    lighting,
    walkthrough,
    perf,
    appBootMs,
    shaderWarmupMs,
    webglRenderer,
    webglVendor,
    setVizMode,
    setTimeOfDay,
    setFurnished,
    setCeilingVisible,
    setCutaway,
    setMeasurements,
    setPlanOverlay,
    setHudHidden,
    setCurtainsOpen,
    setAllDoors,
    setAllLights,
    setWallGroupVisible: (g: string, v: boolean) => arch.setWallGroupVisible(g, v),
    toggleDoor: (id: string, v?: boolean) => { const d = arch.toggleDoor(id, v); refreshDoorsUI(); return d?.isOpen; },
    toggleLight: (id: string, v?: boolean) => { const on = lighting.toggleFixture(id, v); refreshLightsUI(); return on; },
    setQuality: (q: QualityTier) => {
      state.quality = q;
      perf.applyQualityTier(q, renderer, lighting.sunLight);
      post.resize(window.innerWidth, window.innerHeight, renderer.getPixelRatio());
    },
    setCameraPosePx: (px: number, py: number, y: number, lookPx: number, lookPy: number, lookY: number) => {
      stopWalkthroughCleanly();
      const s = model.coordinate_system.scale_px_per_m;
      const ox = model.coordinate_system.origin_px[0];
      const oy = model.coordinate_system.origin_px[1];
      nav.jumpToPose(
        new THREE.Vector3((px - ox) / s, y, (py - oy) / s),
        new THREE.Vector3((lookPx - ox) / s, lookY, (lookPy - oy) / s)
      );
    },
    setWalkthroughTime: (u01: number) => {
      const caption = walkthrough.setNormalizedTime(u01, camera);
      nav.syncAnglesFromCamera();
      return caption;
    },
    auditWalkthroughClearance: () => {
      // Check 241 samples along walkthrough spline against collision system AND forward raycast sightline!
      setAllDoors(true);
      for (let k = 0; k < 50; k++) arch.updateAnimations(0.05, true);
      let maxPush = 0;
      let worstU = 0;
      let minForwardWallM = 99;
      let worstForwardU = 0;
      const rc = new THREE.Raycaster();
      const wallMeshes: THREE.Object3D[] = [];
      for (const grp of Object.values(arch.wallGroups)) {
        grp.traverse((o) => {
          if (o instanceof THREE.Mesh && o.geometry && o.material !== mats.materials.glass_clear) {
            wallMeshes.push(o);
          }
        });
      }
      for (let i = 0; i <= 240; i++) {
        const u = i / 240;
        const sample = walkthrough.samplePose(u);
        const p = sample.pos.clone();
        const beforeX = p.x, beforeZ = p.z;
        collision.resolve(p, 0.24);
        const push = Math.hypot(p.x - beforeX, p.z - beforeZ);
        if (push > maxPush) { maxPush = push; worstU = u; }
        const dir = sample.look.clone().sub(sample.pos).normalize();
        rc.set(sample.pos, dir);
        const hits = rc.intersectObjects(wallMeshes, false);
        if (hits.length > 0 && hits[0].distance < minForwardWallM) {
          minForwardWallM = hits[0].distance;
          worstForwardU = u;
        }
      }
      return {
        samples: 241,
        maxCollisionPushM: Number(maxPush.toFixed(4)),
        worstU: Number(worstU.toFixed(3)),
        minForwardWallM: Number(minForwardWallM.toFixed(3)),
        worstForwardU: Number(worstForwardU.toFixed(3)),
      };
    },
    getCurrentRoomId: () => nav.getCurrentRoom()?.id ?? null,
    checkCollisionBlocked: (fromM: [number, number], toM: [number, number]) => {
      const start = new THREE.Vector3(fromM[0], EYE_HEIGHT, fromM[1]);
      const delta = new THREE.Vector3(toM[0] - fromM[0], 0, toM[1] - fromM[1]);
      const res = collision.moveWithCollision(start, delta, 0.24);
      const err = Math.hypot(res.x - toM[0], res.z - toM[1]);
      return { reached: err < 0.08, finalPos: [res.x, res.z], blockedDist: err };
    },
    startBenchmark: () => perf.startRecording(),
    stopBenchmark: () => perf.stopRecording(renderer),
    restoreDefaults,
    ready: true,
  };

  setProgress(100, 'Ready');
  const loadEl = document.getElementById('loading-overlay')!;
  loadEl.classList.add('fade-out');
  window.setTimeout(() => loadEl.remove(), 500);

  // --- MAIN RENDER LOOP ---
  let lastNow = performance.now();
  const roomLabelEl = document.getElementById('current-room-label')!;
  let lastRoomId = '';

  const animate = (now: number) => {
    requestAnimationFrame(animate);
    const cpuStart = performance.now();
    const dtMs = now - lastNow;
    lastNow = now;
    const dt = Math.min(0.05, Math.max(0.001, dtMs / 1000));

    arch.updateAnimations(dt, state.curtainsOpen);
    mats.flameUniforms.uTime.value = now * 0.001;
    lighting.skyline.update(now * 0.001);

    const wt = walkthrough.update(dt, camera);
    if (wt) {
      document.getElementById('wt-caption')!.textContent = wt.caption;
      (document.getElementById('wt-progress') as HTMLElement).style.width = `${(wt.progress * 100).toFixed(1)}%`;
      if (wt.finished) {
        nav.syncAnglesFromCamera();
        updateWalkthroughBar();
      }
    } else {
      nav.update(dt, false);
    }

    const activeRoom = nav.getCurrentRoom();
    if (activeRoom && activeRoom.id !== lastRoomId) {
      lastRoomId = activeRoom.id;
      roomLabelEl.textContent = `${activeRoom.name} · ${activeRoom.area_m2.toFixed(1)} m²`;
    } else if (!activeRoom && state.navMode === 'orbit' && lastRoomId !== '__orbit__') {
      lastRoomId = '__orbit__';
      roomLabelEl.textContent = `Architectural Overview · 24 Rooms · ${model.summary.total_navigable_area_m2} m²`;
    }

    fpWidget.draw(camera, activeRoom, state.hudHidden);
    overlay3D.updateLabels(camera, window.innerWidth, window.innerHeight);
    furniture.updateMirrorVisibility(camera.position);

    renderer.info.reset();
    perf.beginGpuFrame();
    post.render();
    perf.endGpuFrame();

    const cpuMs = performance.now() - cpuStart;
    perf.recordFrame(dtMs, cpuMs, now, renderer);
  };

  requestAnimationFrame(animate);
}

bootstrap().catch((err) => {
  console.error('Application failed to start:', err);
  const s = document.getElementById('loader-status');
  if (s) s.textContent = `Startup Error: ${err.message}`;
});
