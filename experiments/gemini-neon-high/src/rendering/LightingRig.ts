import * as THREE from 'three';
import { CanonicalModel, VisualizationMode } from '../types';
import { MaterialLibrary } from '../materials/MaterialLibrary';
import { CoastalSkylineBuilder } from './CoastalSkylineBuilder';

export interface LightFixture {
  id: string;
  label: string;
  roomId: string;
  light: THREE.PointLight;
  bulbMesh: THREE.Mesh;
  baseIntensity: number;
  isOn: boolean;
}

/**
 * Phase 13 Dramatic Architectural Lighting Rig + Real 3D Parallaxed Coastal Skyline:
 *  - Replaces stretched 2D sky panorama with crisp 3D instanced coastal skyline + ocean + atmospheric sky dome!
 *  - Centers interior fixtures safely away from glossy marble/travertine walls so ZERO unmotivated
 *    circular point-light specular orbs appear (fixes M-05!).
 *  - Brighter luminous sunlit daytime interior balance + dramatic chiaroscuro night mode + warm backlit bedroom lamps!
 */
export class LightingRig {
  public sunLight: THREE.DirectionalLight;
  public fillLight: THREE.DirectionalLight;
  public hemiLight: THREE.HemisphereLight;
  public socialKeySpot: THREE.SpotLight;
  public masterKeySpot: THREE.SpotLight;
  public skyline: CoastalSkylineBuilder;
  public fixtures: LightFixture[] = [];

  public timeOfDay = 10.5;
  private vizMode: VisualizationMode = 'photorealistic';
  private scalePx: number;
  private origX: number;
  private origY: number;
  private mats: MaterialLibrary;

  constructor(scene: THREE.Scene, model: CanonicalModel, mats: MaterialLibrary) {
    this.mats = mats;
    this.scalePx = model.coordinate_system.scale_px_per_m;
    this.origX = model.coordinate_system.origin_px[0];
    this.origY = model.coordinate_system.origin_px[1];

    // Primary Sun / Studio Key Light (tight apartment frustum for crisp soft shadows!)
    this.sunLight = new THREE.DirectionalLight('#fff5e4', 3.6);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 55;
    this.sunLight.shadow.camera.left = -12.0;
    this.sunLight.shadow.camera.right = 12.0;
    this.sunLight.shadow.camera.top = 14.0;
    this.sunLight.shadow.camera.bottom = -14.0;
    this.sunLight.shadow.bias = -0.00025;
    this.sunLight.shadow.normalBias = 0.018;
    this.sunLight.shadow.radius = 2.8;
    this.sunLight.shadow.autoUpdate = false;
    this.sunLight.shadow.needsUpdate = true;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    // Shadow-casting interior architectural downlight for Grand Social Wing
    this.socialKeySpot = new THREE.SpotLight('#ffe8c6', 18.0, 14.0, Math.PI * 0.44, 0.72, 1.35);
    this.socialKeySpot.position.copy(this.pxToW(470, 828, 2.78));
    this.socialKeySpot.target.position.copy(this.pxToW(470, 842, 0.0));
    this.socialKeySpot.castShadow = true;
    this.socialKeySpot.shadow.mapSize.set(1024, 1024);
    this.socialKeySpot.shadow.bias = -0.0004;
    this.socialKeySpot.shadow.normalBias = 0.025;
    this.socialKeySpot.shadow.radius = 3.2;
    this.socialKeySpot.shadow.autoUpdate = false;
    this.socialKeySpot.shadow.needsUpdate = true;
    scene.add(this.socialKeySpot, this.socialKeySpot.target);

    // Shadow-casting interior architectural key for Master Suite
    this.masterKeySpot = new THREE.SpotLight('#ffe5c0', 14.0, 10.5, Math.PI * 0.46, 0.75, 1.40);
    this.masterKeySpot.position.copy(this.pxToW(340, 110, 2.78));
    this.masterKeySpot.target.position.copy(this.pxToW(340, 124, 0.0));
    this.masterKeySpot.castShadow = true;
    this.masterKeySpot.shadow.mapSize.set(1024, 1024);
    this.masterKeySpot.shadow.bias = -0.0004;
    this.masterKeySpot.shadow.normalBias = 0.025;
    this.masterKeySpot.shadow.radius = 3.2;
    this.masterKeySpot.shadow.autoUpdate = false;
    this.masterKeySpot.shadow.needsUpdate = true;
    scene.add(this.masterKeySpot, this.masterKeySpot.target);

    // Soft sky bounce fill
    this.fillLight = new THREE.DirectionalLight('#b8d6f6', 0.28);
    this.fillLight.position.set(-14, 11, -12);
    scene.add(this.fillLight);

    // Luminous warm-neutral hemisphere bounce (modulated by C++20 3D GI Volume + Normal-Oriented SSAO!)
    this.hemiLight = new THREE.HemisphereLight('#dcebfd', '#9a8c7b', 0.48);
    scene.add(this.hemiLight);

    // Real 3D Parallaxed Coastal Skyline + Bay Ocean + Atmospheric Sky Dome!
    this.skyline = new CoastalSkylineBuilder(mats.loader, mats.maxAniso);
    scene.add(this.skyline.root);

    this.buildFixtures(scene);
    this.applyTimeAndMode(this.timeOfDay, this.vizMode);
  }

  private pxToW(px: number, py: number, y: number): THREE.Vector3 {
    return new THREE.Vector3((px - this.origX) / this.scalePx, y, (py - this.origY) / this.scalePx);
  }

  private buildFixtures(scene: THREE.Scene): void {
    // All point lights centered well away from vertical marble/travertine walls (zero wall glare orbs M-05!)
    const specs: { id: string; label: string; roomId: string; px: number; py: number; y: number; color: string; intensity: number; dist: number }[] = [
      { id: 'light_living', label: 'Formal Living Chandelier', roomId: 'living_room', px: 372, py: 858, y: 2.28, color: '#ffdfb0', intensity: 4.8, dist: 9.0 },
      { id: 'light_tv', label: 'TV Lounge Cove', roomId: 'tv_lounge', px: 164, py: 856, y: 2.55, color: '#ffdaa6', intensity: 3.8, dist: 7.5 },
      { id: 'light_terrace', label: 'Terrace Hearth & Sconces', roomId: 'south_terrace', px: 339, py: 1006, y: 1.48, color: '#ffb462', intensity: 3.6, dist: 6.5 },
      { id: 'light_dining', label: 'Dining Table Pendant', roomId: 'dining_room', px: 597, py: 808, y: 2.18, color: '#ffdfb2', intensity: 5.0, dist: 9.0 },
      { id: 'light_gourmet', label: 'Gourmet Island Bar', roomId: 'gourmet_area', px: 614, py: 684, y: 2.24, color: '#ffe3bc', intensity: 4.2, dist: 8.2 },
      { id: 'light_wine', label: 'Wine Cellar Accent', roomId: 'wine_cellar', px: 490, py: 556, y: 2.42, color: '#ffc87a', intensity: 2.6, dist: 4.0 },
      { id: 'light_kitchen', label: "Chef's Kitchen Task", roomId: 'kitchen', px: 622, py: 526, y: 2.58, color: '#fff1d8', intensity: 4.0, dist: 6.8 },
      { id: 'light_laundry', label: 'Laundry & Service', roomId: 'laundry', px: 504, py: 354, y: 2.58, color: '#fff1da', intensity: 3.4, dist: 6.8 },
      { id: 'light_staff', label: 'Staff Suite & Bath', roomId: 'staff_bedroom', px: 604, py: 422, y: 2.55, color: '#ffe8c6', intensity: 2.8, dist: 5.2 },
      { id: 'light_corridor', label: 'Gallery & Social Hall', roomId: 'corridor_bedrooms', px: 280, py: 616, y: 2.58, color: '#ffe0b4', intensity: 3.6, dist: 8.2 },
      { id: 'light_master', label: 'Master Suite Sconces', roomId: 'master_suite', px: 340, py: 122, y: 2.46, color: '#ffddb0', intensity: 4.8, dist: 8.5 },
      { id: 'light_closet', label: 'Master Walk-in Closet', roomId: 'master_closet', px: 356, py: 240, y: 2.52, color: '#ffe5c0', intensity: 3.4, dist: 6.2 },
      { id: 'light_mbath', label: 'Master Spa Bathroom', roomId: 'master_bath', px: 534, py: 222, y: 2.56, color: '#ffeed6', intensity: 3.8, dist: 6.8 },
      { id: 'light_suites_w', label: 'West Suites 2–4 & Baths', roomId: 'suite_3', px: 128, py: 470, y: 2.55, color: '#ffebd0', intensity: 5.4, dist: 15.5 },
    ];

    const bulbGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.012, 16);
    for (const sp of specs) {
      const p = this.pxToW(sp.px, sp.py, sp.y);
      const pt = new THREE.PointLight(sp.color, sp.intensity, sp.dist, 1.9);
      pt.position.copy(p);
      pt.castShadow = false;
      scene.add(pt);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: '#fff4df',
        emissive: sp.color,
        emissiveIntensity: 1.0,
        roughness: 0.35,
      });
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(p.x, 2.888, p.z);
      scene.add(bulb);

      this.fixtures.push({
        id: sp.id,
        label: sp.label,
        roomId: sp.roomId,
        light: pt,
        bulbMesh: bulb,
        baseIntensity: sp.intensity,
        isOn: true,
      });
    }
  }

  public invalidateStaticSpotShadows(): void {
    this.sunLight.shadow.needsUpdate = true;
    this.socialKeySpot.shadow.needsUpdate = true;
    this.masterKeySpot.shadow.needsUpdate = true;
  }

  public toggleFixture(id: string, forceState?: boolean): boolean {
    const f = this.fixtures.find(item => item.id === id);
    if (!f) return false;
    f.isOn = forceState !== undefined ? forceState : !f.isOn;
    this.syncFixtureIntensities();
    return f.isOn;
  }

  public setAllFixtures(on: boolean): void {
    for (const f of this.fixtures) f.isOn = on;
    this.syncFixtureIntensities();
  }

  private syncFixtureIntensities(): void {
    const isNight = this.timeOfDay < 6.0 || this.timeOfDay > 18.4;
    const isGolden = (this.timeOfDay >= 15.8 && this.timeOfDay <= 18.4) || (this.timeOfDay >= 6.0 && this.timeOfDay <= 8.2);
    // Very restrained daytime point-light fill (0.09) prevents unmotivated wall hotspots while preserving crisp fixture pools at night!
    let mult = isNight ? 1.15 : (isGolden ? 0.50 : 0.09);
    if (this.vizMode === 'cinematic') mult = isNight ? 1.18 : 0.52;
    if (this.vizMode === 'architectural') mult = 0.0;

    for (const f of this.fixtures) {
      // Lift west suites warm headboard wall bounce cleanly during daytime (fixes D-07 dim Suites 2-4 walls!)
      const roomMult = (f.id === 'light_suites_w' && !isNight && !isGolden && this.vizMode === 'photorealistic')
        ? 0.24
        : mult;
      f.light.intensity = f.isOn ? f.baseIntensity * roomMult : 0;
      const mat = f.bulbMesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = f.isOn && this.vizMode !== 'architectural' ? (isNight ? 2.2 : 0.85) : 0.0;
    }

    // Keep bedroom backlit linen shades glowing warmly and consistently across ALL suites (fixes Mod-04!)
    const shadeMat = this.mats.materials.lamp_shade_lit as THREE.MeshStandardMaterial | undefined;
    if (shadeMat) {
      shadeMat.emissiveIntensity = this.vizMode === 'architectural' ? 0.0 : (isNight ? 1.55 : (isGolden ? 0.88 : 0.42));
    }

    const livingOn = this.fixtures.find(f => f.id === 'light_living')?.isOn ?? true;
    const masterOn = this.fixtures.find(f => f.id === 'light_master')?.isOn ?? true;
    if (this.vizMode === 'architectural') {
      this.socialKeySpot.intensity = 0;
      this.masterKeySpot.intensity = 0;
    } else if (isNight) {
      this.socialKeySpot.color.set('#ffcb82');
      this.socialKeySpot.intensity = livingOn ? 42.0 : 0;
      this.masterKeySpot.position.copy(this.pxToW(340, 110, 2.78));
      this.masterKeySpot.target.position.copy(this.pxToW(340, 124, 0.0));
      this.masterKeySpot.color.set('#ffc97e');
      this.masterKeySpot.intensity = masterOn ? 32.0 : 0;
    } else if (isGolden || this.vizMode === 'cinematic') {
      this.socialKeySpot.color.set('#ffe2b8');
      this.socialKeySpot.intensity = livingOn ? 18.0 : 0;
      // Gently rake warm sunset light from Master West window without blowing out cream fabrics (fixes D-05 + saves 1 forward SpotLight!)
      this.masterKeySpot.position.copy(this.pxToW(210, 114, 2.55));
      this.masterKeySpot.target.position.copy(this.pxToW(356, 124, 0.35));
      this.masterKeySpot.color.set('#ffd096');
      this.masterKeySpot.intensity = masterOn ? 17.0 : 0;
    } else {
      this.socialKeySpot.color.set('#fff4e2');
      this.socialKeySpot.intensity = livingOn ? 13.0 : 0;
      this.masterKeySpot.position.copy(this.pxToW(340, 110, 2.78));
      this.masterKeySpot.target.position.copy(this.pxToW(340, 124, 0.0));
      this.masterKeySpot.color.set('#fff3e0');
      this.masterKeySpot.intensity = masterOn ? 10.5 : 0;
    }
    this.masterKeySpot.shadow.needsUpdate = true;
  }

  public applyTimeAndMode(hour: number, mode: VisualizationMode, hideSkyForDrafting = false): 'day' | 'golden' | 'night' | 'studio' {
    this.timeOfDay = THREE.MathUtils.clamp(hour, 0, 24);
    this.vizMode = mode;

    if (mode === 'architectural') {
      this.skyline.setVisible(false);
      this.sunLight.position.set(15, 19, 14);
      this.sunLight.color.set('#fffaf2');
      this.sunLight.intensity = 2.65;
      this.sunLight.shadow.radius = 4.6;
      this.fillLight.color.set('#d2e2f6');
      this.fillLight.intensity = 0.54;
      this.hemiLight.color.set('#ffffff');
      this.hemiLight.groundColor.set('#c4bcb0');
      this.hemiLight.intensity = 0.68;
      this.sunLight.shadow.needsUpdate = true;
      this.syncFixtureIntensities();
      return 'studio';
    }

    this.sunLight.shadow.radius = 2.8;
    this.skyline.setVisible(!hideSkyForDrafting);
    const isNight = this.timeOfDay < 5.75 || this.timeOfDay > 18.5;
    const isGolden = !isNight && (this.timeOfDay < 8.2 || this.timeOfDay > 15.8);

    if (isNight) {
      this.sunLight.position.set(-14, 18, 16);
      this.sunLight.color.set('#3858a0');
      this.sunLight.intensity = 0.06;
      this.fillLight.color.set('#12203e');
      this.fillLight.intensity = 0.03;
      this.hemiLight.color.set('#162648');
      this.hemiLight.groundColor.set('#0e0b08');
      this.hemiLight.intensity = 0.04;
      this.skyline.applyMood('night', this.sunLight.position);
      this.sunLight.shadow.needsUpdate = true;
      this.syncFixtureIntensities();
      return 'night';
    }

    if (isGolden || mode === 'cinematic') {
      this.sunLight.position.set(24.0, 6.8, 12.5);
      this.sunLight.color.set(mode === 'cinematic' ? '#ffc98a' : '#ffd29c');
      this.sunLight.intensity = mode === 'cinematic' ? 3.55 : 3.30;
      this.fillLight.color.set('#6a8ec4');
      this.fillLight.intensity = 0.28;
      this.hemiLight.color.set('#84a4d4');
      this.hemiLight.groundColor.set('#5a4b3d');
      this.hemiLight.intensity = 0.34;
      this.skyline.applyMood('golden', this.sunLight.position);
      this.sunLight.shadow.needsUpdate = true;
      this.syncFixtureIntensities();
      return 'golden';
    }

    // Crisp luminous sunlit architectural morning with bright warm bounce (fixes Mod-04 flat muddy daytime walls!)
    this.sunLight.position.set(21.5, 11.2, 11.5);
    this.sunLight.color.set('#fff5e6');
    this.sunLight.intensity = 3.75;
    this.fillLight.color.set('#b4d4f6');
    this.fillLight.intensity = 0.28;
    this.hemiLight.color.set('#dcebfd');
    this.hemiLight.groundColor.set('#968876');
    this.hemiLight.intensity = 0.48;
    this.skyline.applyMood('day', this.sunLight.position);
    this.sunLight.shadow.needsUpdate = true;
    this.syncFixtureIntensities();
    return 'day';
  }
}
