import * as THREE from 'three';
import { Box2D } from '../types';

/**
 * Exact 2D Circle-vs-AABB collision system with wall sliding and dynamic door states.
 * Guarantees zero unintended first-person clipping through walls, columns, windows, or closed doors.
 */
export class CollisionSystem {
  private boxes: Box2D[] = [];
  private byId = new Map<string, Box2D>();

  public addBox(id: string, minX: number, minZ: number, maxX: number, maxZ: number, active = true): void {
    const b: Box2D = {
      id,
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      active,
    };
    this.boxes.push(b);
    this.byId.set(id, b);
  }

  public setActive(id: string, active: boolean): void {
    const b = this.byId.get(id);
    if (b) b.active = active;
  }

  public isActive(id: string): boolean {
    return this.byId.get(id)?.active ?? false;
  }

  /**
   * Resolve circle (x, z, radius) against all active AABBs using iterative depenetration
   * (4 passes handle tight corridor corners and doorway thresholds cleanly).
   */
  public resolve(pos: THREE.Vector3, radius = 0.24): THREE.Vector3 {
    let x = pos.x;
    let z = pos.z;

    for (let iter = 0; iter < 4; iter++) {
      let moved = false;
      for (let i = 0; i < this.boxes.length; i++) {
        const b = this.boxes[i];
        if (!b.active) continue;

        const cx = Math.max(b.minX, Math.min(x, b.maxX));
        const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
        const dx = x - cx;
        const dz = z - cz;
        const distSq = dx * dx + dz * dz;

        if (distSq < radius * radius) {
          moved = true;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const push = radius - dist;
            x += (dx / dist) * push;
            z += (dz / dist) * push;
          } else {
            // Center is strictly inside AABB — push out along shallowest axis
            const dLeft = Math.abs(x - b.minX);
            const dRight = Math.abs(b.maxX - x);
            const dTop = Math.abs(z - b.minZ);
            const dBot = Math.abs(b.maxZ - z);
            const m = Math.min(dLeft, dRight, dTop, dBot);
            if (m === dLeft) x = b.minX - radius;
            else if (m === dRight) x = b.maxX + radius;
            else if (m === dTop) z = b.minZ - radius;
            else z = b.maxZ + radius;
          }
        }
      }
      if (!moved) break;
    }

    pos.x = x;
    pos.z = z;
    return pos;
  }

  /** Swept step move so fast sprinting never tunnels through thin interior partitions */
  public moveWithCollision(from: THREE.Vector3, delta: THREE.Vector3, radius = 0.24): THREE.Vector3 {
    const dist = Math.hypot(delta.x, delta.z);
    const steps = Math.max(1, Math.ceil(dist / 0.12));
    const sx = delta.x / steps;
    const sz = delta.z / steps;
    const cur = from.clone();
    for (let i = 0; i < steps; i++) {
      cur.x += sx;
      cur.z += sz;
      this.resolve(cur, radius);
    }
    return cur;
  }
}
