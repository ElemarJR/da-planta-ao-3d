import * as THREE from 'three';
import { resolveAssetUrl } from '../utils/AssetResolver';

export type SkyMood = 'day' | 'golden' | 'night';

/**
 * Phase 14 Ultra-Crisp 6K (6144x2048) Seamless 360° Photographic Coastal Bay Backdrop:
 *  - Uses 4x mirror-blended 14th-floor coastal bay penthouse photographs (Day, Golden Hour, Night)
 *    with genuine lower-hemisphere beachfront promenade, golden sand, turquoise surf, palm avenues,
 *    coastal luxury towers, and Serra do Mar mountains — ZERO floating box towers and ZERO empty
 *    ground voids from any window or terrace downward angle (fixes C-01!).
 */
export class CoastalSkylineBuilder {
  public root = new THREE.Group();
  private skyDome: THREE.Mesh;
  private skyMat: THREE.MeshBasicMaterial;
  private textures: Record<SkyMood, THREE.Texture>;

  constructor(loader: THREE.TextureLoader, maxAniso: number) {
    this.root.name = 'CoastalSkyline6K';

    const loadSky = (relPath: string) => {
      const t = loader.load(resolveAssetUrl(relPath));
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.anisotropy = maxAniso;
      return t;
    };

    this.textures = {
      day: loadSky('./textures/sky14_day.png'),
      golden: loadSky('./textures/sky14_golden.png'),
      night: loadSky('./textures/sky14_night.png'),
    };

    this.skyMat = new THREE.MeshBasicMaterial({
      map: this.textures.day,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });

    // High-subdivision equirectangular sphere positioned cleanly at eye height around the residence
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(180, 72, 36), this.skyMat);
    this.skyDome.rotation.y = 0.58;
    this.root.add(this.skyDome);
  }

  public applyMood(mood: SkyMood, _sunDir: THREE.Vector3): void {
    this.skyMat.map = this.textures[mood];
    this.skyMat.needsUpdate = true;
  }

  public update(_elapsedSec: number): void {
    // Pure static 6K photographic panorama -> zero per-frame shader or draw overhead!
  }

  public setVisible(vis: boolean): void {
    this.root.visible = vis;
  }
}
