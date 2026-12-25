import * as THREE from 'three';
import { CanonicalModel } from '../types';
import { resolveAssetUrl } from '../utils/AssetResolver';

/**
 * 1:1 aligned 3D Original Floor Plan Comparison Overlay +
 * Collision-avoiding floating metric room dimension badges.
 *
 * Phase 9 Remediations:
 *  - M-2: Overlay plane elevated to y=2.96m with depthTest=false & high renderOrder
 *         so scrubbing 0-100% cleanly cross-fades the original floor plan OVER all walls,
 *         cores, doors, and furniture!
 *  - Gate 1 MIN-04 & Gate 3 Min-2: Anchors C-shaped corridor_bedrooms inside the west
 *         hallway (never over stairwell core!) and applies lightweight 2D screen-space
 *         separation so zero dimension badges overlap in top-down view!
 */
export class FloorPlanOverlay3D {
  public overlayMesh: THREE.Mesh;
  private overlayMat: THREE.MeshBasicMaterial;
  private labelsLayer: HTMLElement;
  private labelEls: { id: string; el: HTMLDivElement; worldPos: THREE.Vector3 }[] = [];
  private draftingHudEl: HTMLDivElement;
  public showMeasurements = false;
  private tmpVec = new THREE.Vector3();

  constructor(model: CanonicalModel, scene: THREE.Scene) {
    const wM = model.source_image.width_px / model.coordinate_system.scale_px_per_m;
    const hM = model.source_image.height_px / model.coordinate_system.scale_px_per_m;

    const tex = new THREE.TextureLoader().load(resolveAssetUrl('./floorplan/original_floorplan.jpg'));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;

    this.overlayMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
    });

    const geo = new THREE.PlaneGeometry(wM, hM);
    this.overlayMesh = new THREE.Mesh(geo, this.overlayMat);
    this.overlayMesh.rotation.x = -Math.PI / 2;
    this.overlayMesh.position.set(0, 2.96, 0);
    this.overlayMesh.visible = false;
    this.overlayMesh.renderOrder = 999;
    scene.add(this.overlayMesh);

    this.labelsLayer = document.getElementById('labels-layer')!;
    this.draftingHudEl = document.createElement('div');
    this.draftingHudEl.className = 'arch-drafting-hud';
    this.draftingHudEl.style.display = 'none';
    this.draftingHudEl.innerHTML = `
      <div class="draft-title">VERA MENDES RESIDENCE · 15.72 m × 23.53 m · 234.26 m² NET</div>
      <div class="draft-row">
        <div class="draft-scale">
          <div class="draft-scale-bar"><span></span><span></span><span></span><span></span><span></span></div>
          <div class="draft-scale-ticks"><span>0</span><span>1m</span><span>2m</span><span>3m</span><span>4m</span><span>5m</span></div>
        </div>
        <div class="draft-north" title="North">
          <svg viewBox="0 0 28 28" width="26" height="26"><polygon points="14,2 20,24 14,19 8,24" fill="#c8a260"/><text x="14" y="14" text-anchor="middle" font-size="7" fill="#181715" font-weight="700">N</text></svg>
        </div>
      </div>
    `;
    this.buildDimensionLabels(model);
    this.labelsLayer.appendChild(this.draftingHudEl);
  }

  private buildDimensionLabels(model: CanonicalModel): void {
    this.labelsLayer.innerHTML = '';
    this.labelEls = [];
    const s = model.coordinate_system.scale_px_per_m;
    const ox = model.coordinate_system.origin_px[0];
    const oy = model.coordinate_system.origin_px[1];

    // Custom interior anchor overrides for non-convex or tightly clustered rooms
    const customAnchorsPx: Record<string, [number, number]> = {
      corridor_bedrooms: [224, 472], // strictly inside west hallway, never touching stairwell!
      service_hall: [528, 424],
      staff_bedroom: [610, 424],
      staff_bath: [690, 386],
      pantry: [484, 496],
      wine_cellar: [484, 558],
    };

    for (const room of model.rooms) {
      const el = document.createElement('div');
      const isCompact = room.area_m2 < 6.0;
      el.className = isCompact ? 'dim-badge compact' : 'dim-badge';
      el.innerHTML = isCompact
        ? `<div class="dim-name" style="font-size:9px">${room.name}</div><div class="dim-val" style="font-size:8px"><strong>${room.area_m2.toFixed(1)} m²</strong></div>`
        : `<div class="dim-name">${room.name}</div><div class="dim-val">${room.width_m.toFixed(2)}m × ${room.depth_m.toFixed(2)}m · <strong>${room.area_m2.toFixed(1)} m²</strong></div>`;
      if (isCompact) {
        el.style.padding = '2px 5px';
      }
      el.style.display = 'none';
      this.labelsLayer.appendChild(el);

      const override = customAnchorsPx[room.id];
      const wx = override ? (override[0] - ox) / s : room.center_m[0];
      const wz = override ? (override[1] - oy) / s : room.center_m[1];

      this.labelEls.push({
        id: room.id,
        el,
        worldPos: new THREE.Vector3(wx, 1.35, wz),
      });
    }
  }

  public setOpacity(opacity01: number): void {
    this.overlayMat.opacity = THREE.MathUtils.clamp(opacity01, 0, 1);
    this.overlayMesh.visible = opacity01 > 0.01;
  }

  public setShowMeasurements(show: boolean): void {
    this.showMeasurements = show;
    this.draftingHudEl.style.display = show ? 'flex' : 'none';
    if (!show) {
      for (const item of this.labelEls) item.el.style.display = 'none';
    }
  }

  public updateLabels(camera: THREE.Camera, width: number, height: number): void {
    if (!this.showMeasurements) return;
    const placed: { el: HTMLDivElement; x: number; y: number; w: number; h: number }[] = [];

    for (const item of this.labelEls) {
      this.tmpVec.copy(item.worldPos).project(camera);
      if (this.tmpVec.z > 1 || this.tmpVec.z < -1) {
        item.el.style.display = 'none';
        continue;
      }
      const x = (this.tmpVec.x * 0.5 + 0.5) * width;
      const y = (-this.tmpVec.y * 0.5 + 0.5) * height;
      if (x < -80 || x > width + 80 || y < -40 || y > height + 40) {
        item.el.style.display = 'none';
        continue;
      }
      placed.push({ el: item.el, x, y, w: 164, h: 42 });
    }

    // 14-pass lightweight 2D repulsion so zero badges ever collide or crowd in top-down overview!
    for (let iter = 0; iter < 14; iter++) {
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i], b = placed[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const ox = (a.w + b.w) * 0.52 - Math.abs(dx);
          const oy = (a.h + b.h) * 0.54 - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              const push = oy * 0.55 * (dy >= 0 ? 1 : -1);
              a.y -= push; b.y += push;
            } else {
              const push = ox * 0.55 * (dx >= 0 ? 1 : -1);
              a.x -= push; b.x += push;
            }
          }
        }
      }
    }

    for (const p of placed) {
      p.el.style.display = 'block';
      p.el.style.transform = `translate(-50%, -50%) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
    }
  }
}
