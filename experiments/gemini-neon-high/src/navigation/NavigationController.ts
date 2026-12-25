import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CanonicalModel, NavigationMode, RoomDef } from '../types';
import { CollisionSystem } from './CollisionSystem';

export const EYE_HEIGHT = 1.65;

/**
 * Unified 3-Mode Navigation Controller (Phase 9 / Gate 3 & Gate 4 Remediated):
 *  - Pointer-lock raycasts from crosshair center (0, 0), ignores non-canvas clicks when unlocked,
 *    suppresses click toggle on double-click.
 *  - Dynamically updates #controls-hint for First-Person, Free Cam (Q/E), and 3D Model Orbit.
 *  - Recovers cleanly into lastInteriorPose when switching Free Cam -> First-Person outside footprint.
 *  - Zero per-frame Vector3 allocations in update().
 */
export class NavigationController {
  public mode: NavigationMode = 'firstperson';
  public camera: THREE.PerspectiveCamera;
  public orbit: OrbitControls;

  public yaw = -0.68;
  public pitch = -0.05;
  private keys = new Set<string>();
  private isDragging = false;
  private isPointerLocked = false;
  private lastMouse = { x: 0, y: 0 };
  private velocity = new THREE.Vector3();

  // Reusable scratch vectors (zero per-frame GC pressure!)
  private tmpFwd = new THREE.Vector3();
  private tmpRight = new THREE.Vector3();
  private tmpTargetVel = new THREE.Vector3();
  private tmpDelta = new THREE.Vector3();
  private tmpDir = new THREE.Vector3();

  private transition: {
    active: boolean;
    t: number;
    duration: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startYaw: number;
    endYaw: number;
    startPitch: number;
    endPitch: number;
  } | null = null;

  private lastInteriorPose = {
    pos: new THREE.Vector3(-2.15, EYE_HEIGHT, 8.78),
    yaw: -0.78,
    pitch: -0.04,
  };

  private dom: HTMLCanvasElement;
  private collision: CollisionSystem;
  private model: CanonicalModel;
  private onInteractClick?: (ndc: THREE.Vector2) => void;
  private onModeChanged?: (mode: NavigationMode) => void;
  private pointerDownPos = { x: 0, y: 0 };
  private lastClickTime = 0;

  constructor(
    camera: THREE.PerspectiveCamera,
    dom: HTMLCanvasElement,
    collision: CollisionSystem,
    model: CanonicalModel
  ) {
    this.camera = camera;
    this.dom = dom;
    this.collision = collision;
    this.model = model;

    this.orbit = new OrbitControls(camera, dom);
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.08;
    this.orbit.maxPolarAngle = Math.PI * 0.49;
    this.orbit.minDistance = 4;
    this.orbit.maxDistance = 42;
    this.orbit.enabled = false;

    this.resetCamera();
    this.updateControlsHint();
    this.bindEvents();
  }

  public setCallbacks(onInteractClick: (ndc: THREE.Vector2) => void, onModeChanged: (m: NavigationMode) => void): void {
    this.onInteractClick = onInteractClick;
    this.onModeChanged = onModeChanged;
  }

  /** Sync yaw/pitch from current camera direction so stopping walkthrough never snaps orientation! */
  public syncAnglesFromCamera(): void {
    this.camera.getWorldDirection(this.tmpDir);
    this.yaw = Math.atan2(-this.tmpDir.x, -this.tmpDir.z);
    this.pitch = Math.asin(THREE.MathUtils.clamp(this.tmpDir.y, -0.98, 0.98));
    this.applyEuler();
  }

  public updateControlsHint(): void {
    const el = document.getElementById('controls-hint');
    if (!el) return;
    if (this.mode === 'firstperson') {
      el.textContent = 'WASD/Arrows: Move · Drag: Look · Dbl-Click: Pointer Lock (ESC exit) · Click Door · M: Controls · H: Hide UI';
    } else if (this.mode === 'freecam') {
      el.textContent = 'WASD: Move · Q/E: Down/Up · Shift: Sprint · Drag/Dbl-Click: Look · M: Controls · H: Hide UI';
    } else {
      el.textContent = 'Drag: Orbit · Right-Drag: Pan · Scroll: Zoom · Click Plan: Enter Room · M: Controls · H: Hide UI';
    }
  }

  private bindEvents(): void {
    window.addEventListener('keydown', (e) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;
      this.keys.add(e.code);
      if (e.code === 'Escape' && document.pointerLockElement) {
        document.exitPointerLock();
      }
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.dom;
      const ch = document.getElementById('crosshair');
      if (ch) ch.classList.toggle('hidden', !this.isPointerLocked);
    });

    this.dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      if (this.mode !== 'orbit' && e.button === 0) {
        this.isDragging = true;
        this.lastMouse = { x: e.clientX, y: e.clientY };
      }
    });

    this.dom.addEventListener('dblclick', () => {
      if (this.mode !== 'orbit' && document.pointerLockElement !== this.dom) {
        this.dom.requestPointerLock?.();
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (this.mode === 'orbit') return;
      if (this.isPointerLocked) {
        this.yaw -= e.movementX * 0.0022;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * 0.0022, -1.42, 1.42);
        this.transition = null;
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.lastMouse = { x: e.clientX, y: e.clientY };
        this.yaw -= dx * 0.0032;
        this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0032, -1.42, 1.42);
        this.transition = null;
      }
    });

    window.addEventListener('pointerup', (e) => {
      const moved = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      this.isDragging = false;
      if (e.button !== 0 || !this.onInteractClick) return;
      // Ignore clicks on HUD buttons when unlocked
      if (!this.isPointerLocked && e.target !== this.dom) return;
      if (moved >= 6) return;
      // Suppress rapid double-click second firing
      const now = performance.now();
      if (now - this.lastClickTime < 280) {
        this.lastClickTime = now;
        return;
      }
      this.lastClickTime = now;

      if (this.isPointerLocked) {
        // Raycast accurately from crosshair screen center (0, 0)!
        this.onInteractClick(new THREE.Vector2(0, 0));
      } else {
        const rect = this.dom.getBoundingClientRect();
        this.onInteractClick(new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        ));
      }
    });

    this.dom.addEventListener('wheel', (e) => {
      if (this.mode === 'orbit') return;
      e.preventDefault();
      this.tmpFwd.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const step = -THREE.MathUtils.clamp(e.deltaY * 0.004, -0.45, 0.45);
      this.tmpDelta.copy(this.tmpFwd).multiplyScalar(step);
      if (this.mode === 'firstperson') {
        const resolved = this.collision.moveWithCollision(this.camera.position, this.tmpDelta);
        this.camera.position.set(resolved.x, EYE_HEIGHT, resolved.z);
      } else {
        this.camera.position.add(this.tmpDelta);
      }
    }, { passive: false });
  }

  public setMode(newMode: NavigationMode, preservePose = true): void {
    if (this.mode === newMode) return;
    if (document.pointerLockElement) document.exitPointerLock();

    if (this.mode !== 'orbit' && this.getCurrentRoom() !== null) {
      this.lastInteriorPose = {
        pos: this.camera.position.clone(),
        yaw: this.yaw,
        pitch: this.pitch,
      };
    }

    this.mode = newMode;
    this.transition = null;

    if (newMode === 'orbit') {
      this.orbit.enabled = true;
      this.setIsometricView();
    } else {
      this.orbit.enabled = false;
      const outside = this.getCurrentRoom() === null;
      if (!preservePose || this.camera.position.y > 5.0 || (newMode === 'firstperson' && outside)) {
        this.camera.position.copy(this.lastInteriorPose.pos);
        this.yaw = this.lastInteriorPose.yaw;
        this.pitch = this.lastInteriorPose.pitch;
      }
      if (newMode === 'firstperson') {
        this.camera.position.y = EYE_HEIGHT;
        this.collision.resolve(this.camera.position);
      }
      this.applyEuler();
    }
    this.updateControlsHint();
    this.onModeChanged?.(newMode);
  }

  public setIsometricView(): void {
    this.orbit.target.set(0.2, 0.3, 0.6);
    this.camera.position.set(12.2, 12.6, 13.6);
    this.orbit.update();
  }

  public setTopDownView(): void {
    // Pulled slightly higher (y=29.8) so Master Suite top edge clears top UI bar comfortably (fixes Min-03!)
    this.orbit.target.set(0.2, 0.0, 0.45);
    this.camera.position.set(0.2, 29.8, 0.70);
    this.orbit.update();
  }

  public resetCamera(): void {
    const lr = this.model.rooms.find(r => r.id === 'living_room')!;
    this.jumpToPose(
      new THREE.Vector3(lr.default_camera_m[0], EYE_HEIGHT, lr.default_camera_m[1]),
      new THREE.Vector3(lr.default_look_m[0], EYE_HEIGHT - 0.12, lr.default_look_m[1])
    );
    this.lastInteriorPose = {
      pos: this.camera.position.clone(),
      yaw: this.yaw,
      pitch: this.pitch,
    };
  }

  public jumpToPose(pos: THREE.Vector3, lookAt: THREE.Vector3): void {
    this.transition = null;
    this.camera.position.copy(pos);
    this.tmpDir.subVectors(lookAt, pos).normalize();
    this.yaw = Math.atan2(-this.tmpDir.x, -this.tmpDir.z);
    this.pitch = Math.asin(THREE.MathUtils.clamp(this.tmpDir.y, -0.98, 0.98));
    if (this.mode === 'orbit') {
      this.orbit.target.copy(lookAt);
      this.orbit.update();
    } else {
      this.applyEuler();
    }
  }

  public flyToRoom(room: RoomDef): void {
    if (this.mode === 'orbit') {
      this.setMode('firstperson', false);
    }
    const endPos = new THREE.Vector3(room.default_camera_m[0], EYE_HEIGHT, room.default_camera_m[1]);
    const look = new THREE.Vector3(room.default_look_m[0], EYE_HEIGHT - 0.08, room.default_look_m[1]);
    this.tmpDir.subVectors(look, endPos).normalize();
    const endYaw = Math.atan2(-this.tmpDir.x, -this.tmpDir.z);
    const endPitch = Math.asin(THREE.MathUtils.clamp(this.tmpDir.y, -0.95, 0.95));

    let dyaw = endYaw - this.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;

    this.transition = {
      active: true,
      t: 0,
      duration: 0.85,
      startPos: this.camera.position.clone(),
      endPos,
      startYaw: this.yaw,
      endYaw: this.yaw + dyaw,
      startPitch: this.pitch,
      endPitch,
    };
  }

  public applyEuler(): void {
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.camera.rotation.z = 0;
  }

  public update(dt: number, walkthroughActive: boolean): void {
    if (walkthroughActive) return;

    if (this.transition?.active) {
      this.transition.t += dt / this.transition.duration;
      const u = Math.min(1, this.transition.t);
      const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      this.camera.position.lerpVectors(this.transition.startPos, this.transition.endPos, ease);
      this.yaw = THREE.MathUtils.lerp(this.transition.startYaw, this.transition.endYaw, ease);
      this.pitch = THREE.MathUtils.lerp(this.transition.startPitch, this.transition.endPitch, ease);
      this.applyEuler();
      if (u >= 1) {
        this.transition = null;
        if (this.mode === 'firstperson') this.collision.resolve(this.camera.position);
      }
      return;
    }

    if (this.mode === 'orbit') {
      this.orbit.update();
      return;
    }

    const speed = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) ? 4.8 : 2.55;
    let fwdInput = 0, rightInput = 0, upInput = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwdInput += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwdInput -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) rightInput += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) rightInput -= 1;
    if (this.mode === 'freecam') {
      if (this.keys.has('KeyE')) upInput += 1;
      if (this.keys.has('KeyQ')) upInput -= 1;
    }

    this.tmpFwd.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    this.tmpRight.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.tmpTargetVel.set(0, 0, 0)
      .addScaledVector(this.tmpFwd, fwdInput)
      .addScaledVector(this.tmpRight, rightInput);
    if (this.tmpTargetVel.lengthSq() > 0) this.tmpTargetVel.normalize().multiplyScalar(speed);
    this.tmpTargetVel.y = upInput * speed * 0.75;

    const damp = Math.min(1, dt * 11);
    this.velocity.lerp(this.tmpTargetVel, damp);

    if (this.velocity.lengthSq() > 1e-5) {
      this.tmpDelta.copy(this.velocity).multiplyScalar(dt);
      if (this.mode === 'firstperson') {
        const nextPos = this.collision.moveWithCollision(this.camera.position, this.tmpDelta, 0.24);
        this.camera.position.set(nextPos.x, EYE_HEIGHT, nextPos.z);
      } else {
        this.camera.position.add(this.tmpDelta);
        this.camera.position.y = THREE.MathUtils.clamp(this.camera.position.y, 0.35, 32);
      }
    }

    this.applyEuler();
  }

  public getCurrentRoom(): RoomDef | null {
    const x = this.camera.position.x;
    const z = this.camera.position.z;
    for (const r of this.model.rooms) {
      const poly = r.polygon_m;
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i][0], zi = poly[i][1];
        const xj = poly[j][0], zj = poly[j][1];
        const intersect = ((zi > z) !== (zj > z)) && (x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-9) + xi);
        if (intersect) inside = !inside;
      }
      if (inside) return r;
    }
    return null;
  }
}
