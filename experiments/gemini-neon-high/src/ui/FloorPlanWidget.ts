import * as THREE from 'three';
import { CanonicalModel, RoomDef } from '../types';
import { resolveAssetUrl } from '../utils/AssetResolver';

/**
 * Interactive 2D Floor Plan Widget (Phase 9 Optimized):
 *  - Reuses scratch Vector3 and skips redundant 2D canvas redraws when HUD is hidden
 *    or when camera pose, hover state, and active tab haven't changed.
 */
export class FloorPlanWidget {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private origImg = new Image();
  private genImg = new Image();
  private showGenerated = false;
  private hoveredRoom: RoomDef | null = null;
  private scaleX: number;
  private scaleY: number;

  private tmpDir = new THREE.Vector3();
  private lastKey = '';
  private dirty = true;

  constructor(
    private model: CanonicalModel,
    private onSelectRoom: (room: RoomDef) => void
  ) {
    this.canvas = document.getElementById('fp-canvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.scaleX = this.canvas.width / model.source_image.width_px;
    this.scaleY = this.canvas.height / model.source_image.height_px;

    this.origImg.onload = () => { this.dirty = true; };
    this.genImg.onload = () => { this.dirty = true; };
    this.origImg.src = resolveAssetUrl('./floorplan/original_floorplan.jpg');
    this.genImg.src = resolveAssetUrl('./floorplan/generated_ortho.png');

    this.bindEvents();
  }

  public setShowGenerated(gen: boolean): void {
    this.showGenerated = gen;
    this.dirty = true;
    document.getElementById('fp-tab-orig')?.classList.toggle('active', !gen);
    document.getElementById('fp-tab-gen')?.classList.toggle('active', gen);
  }

  private canvasToImagePx(clientX: number, clientY: number): [number, number] {
    const rect = this.canvas.getBoundingClientRect();
    const cx = ((clientX - rect.left) / rect.width) * this.canvas.width;
    const cy = ((clientY - rect.top) / rect.height) * this.canvas.height;
    return [cx / this.scaleX, cy / this.scaleY];
  }

  private hitTestRoom(px: number, py: number): RoomDef | null {
    for (const r of this.model.rooms) {
      const poly = r.polygon_px;
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i][0], yi = poly[i][1];
        const xj = poly[j][0], yj = poly[j][1];
        const inter = ((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi);
        if (inter) inside = !inside;
      }
      if (inside) return r;
    }
    return null;
  }

  private bindEvents(): void {
    this.canvas.addEventListener('pointermove', (e) => {
      const [px, py] = this.canvasToImagePx(e.clientX, e.clientY);
      const hit = this.hitTestRoom(px, py);
      if (hit !== this.hoveredRoom) {
        this.hoveredRoom = hit;
        this.dirty = true;
      }
      this.canvas.style.cursor = this.hoveredRoom ? 'pointer' : 'default';
    });
    this.canvas.addEventListener('pointerleave', () => {
      if (this.hoveredRoom !== null) {
        this.hoveredRoom = null;
        this.dirty = true;
      }
    });
    this.canvas.addEventListener('click', (e) => {
      const [px, py] = this.canvasToImagePx(e.clientX, e.clientY);
      const room = this.hitTestRoom(px, py);
      if (room) this.onSelectRoom(room);
    });
  }

  public draw(camera: THREE.PerspectiveCamera, activeRoom: RoomDef | null, hudHidden = false): void {
    if (hudHidden) return;

    camera.getWorldDirection(this.tmpDir);
    const angle = Math.atan2(this.tmpDir.z, this.tmpDir.x);
    const key = `${camera.position.x.toFixed(2)},${camera.position.z.toFixed(2)},${angle.toFixed(2)},${activeRoom?.id ?? ''},${this.hoveredRoom?.id ?? ''},${this.showGenerated ? 1 : 0}`;
    if (!this.dirty && key === this.lastKey) return;
    this.lastKey = key;
    this.dirty = false;

    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    const img = this.showGenerated ? this.genImg : this.origImg;
    if (img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, 0, 0, W, H);
    } else {
      ctx.fillStyle = '#22242a';
      ctx.fillRect(0, 0, W, H);
    }

    const drawPoly = (r: RoomDef, fill: string, stroke: string) => {
      ctx.beginPath();
      r.polygon_px.forEach(([px, py], i) => {
        const x = px * this.scaleX;
        const y = py * this.scaleY;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    if (activeRoom) drawPoly(activeRoom, 'rgba(207, 169, 104, 0.22)', 'rgba(207, 169, 104, 0.90)');
    if (this.hoveredRoom && this.hoveredRoom !== activeRoom) {
      drawPoly(this.hoveredRoom, 'rgba(92, 184, 240, 0.26)', 'rgba(92, 184, 240, 0.95)');
    }

    const scalePx = this.model.coordinate_system.scale_px_per_m;
    const ox = this.model.coordinate_system.origin_px[0];
    const oy = this.model.coordinate_system.origin_px[1];
    const cx = THREE.MathUtils.clamp((camera.position.x * scalePx + ox) * this.scaleX, 6, W - 6);
    const cy = THREE.MathUtils.clamp((camera.position.z * scalePx + oy) * this.scaleY, 6, H - 6);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 26, angle - 0.52, angle + 0.52);
    ctx.closePath();
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
    grad.addColorStop(0, 'rgba(220, 174, 96, 0.72)');
    grad.addColorStop(1, 'rgba(220, 174, 96, 0.0)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#cfa968';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();

    if (this.hoveredRoom) {
      const txt = `${this.hoveredRoom.name} (${this.hoveredRoom.area_m2.toFixed(1)} m²)`;
      ctx.font = '600 10px -apple-system, BlinkMacSystemFont, sans-serif';
      const tw = ctx.measureText(txt).width + 12;
      const bx = Math.min(W - tw - 4, Math.max(4, this.hoveredRoom.center_px[0] * this.scaleX - tw * 0.5));
      const by = Math.max(4, this.hoveredRoom.center_px[1] * this.scaleY - 22);
      ctx.fillStyle = 'rgba(16, 18, 22, 0.88)';
      ctx.fillRect(bx, by, tw, 17);
      ctx.fillStyle = '#f5efe6';
      ctx.fillText(txt, bx + 6, by + 12);
    }
  }
}
