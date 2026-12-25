import * as THREE from 'three';
import { VisualizationMode } from '../types';
import { MaterialLibrary } from '../materials/MaterialLibrary';
import { ArchitectureBuilder } from '../architecture/ArchitectureBuilder';
import { LightingRig } from './LightingRig';
import { PostProcessingPipeline } from './PostProcessing';

/**
 * Phase 13 Visualization Mode Manager:
 *  - Real interior CubeCamera -> PMREM probes for Day, Golden Hour, Night, and Studio Maquette.
 *  - Separate outdoor glass balustrade night calibration (eliminates murky tan night glass band M-06!).
 *  - Atomic skybox/drafting backdrop synchronization (eliminates 1-frame pop M-04!).
 */
export class VisualizationModeManager {
  public currentMode: VisualizationMode = 'photorealistic';
  public draftingBackdrop = false;
  private envCache: Partial<Record<'day' | 'golden' | 'night' | 'studio', THREE.Texture>> = {};

  constructor(
    private renderer: THREE.WebGLRenderer,
    private scene: THREE.Scene,
    private mats: MaterialLibrary,
    private arch: ArchitectureBuilder,
    private lighting: LightingRig,
    private post: PostProcessingPipeline
  ) {}

  public prewarmEnvironments(): void {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileCubemapShader();
    const cubeRT = new THREE.WebGLCubeRenderTarget(128, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const cubeCam = new THREE.CubeCamera(0.15, 240, cubeRT);
    cubeCam.position.set(1.2, 1.55, 6.2);

    const presets: { key: 'day' | 'golden' | 'night' | 'studio'; mode: VisualizationMode; hour: number }[] = [
      { key: 'day', mode: 'photorealistic', hour: 10.5 },
      { key: 'golden', mode: 'cinematic', hour: 16.85 },
      { key: 'night', mode: 'photorealistic', hour: 21.5 },
      { key: 'studio', mode: 'architectural', hour: 11.0 },
    ];

    for (const p of presets) {
      const seedEnv = this.mats.buildEnvironment(this.renderer, p.key);
      this.scene.environment = seedEnv;
      this.mats.setArchitecturalMaquette(p.mode === 'architectural');
      this.lighting.applyTimeAndMode(p.hour, p.mode, false);
      this.mats.setGiPreset(p.key === 'studio' ? 'model' : p.key, 0.85, 1.56);
      this.scene.background = p.mode === 'architectural' ? new THREE.Color('#ece8e0') : null;
      cubeCam.update(this.renderer, this.scene);
      const bakedEnv = pmrem.fromCubemap(cubeRT.texture).texture;
      seedEnv.dispose();
      this.envCache[p.key] = bakedEnv;
    }

    cubeRT.dispose();
    pmrem.dispose();
  }

  private getEnv(preset: 'day' | 'golden' | 'night' | 'studio'): THREE.Texture {
    if (!this.envCache[preset]) {
      this.envCache[preset] = this.mats.buildEnvironment(this.renderer, preset);
    }
    return this.envCache[preset]!;
  }

  public setDraftingBackdrop(enabled: boolean): void {
    if (this.draftingBackdrop === enabled) return;
    this.draftingBackdrop = enabled;
    this.apply(this.currentMode, this.lighting.timeOfDay);
  }

  public apply(mode: VisualizationMode, timeOfDay: number): void {
    this.currentMode = mode;
    const isArch = mode === 'architectural';

    this.mats.setArchitecturalMaquette(isArch);
    this.arch.maquetteEdgesGroup.visible = isArch;
    this.arch.maquettePlinth.visible = isArch;

    for (const s of this.arch.coveStrips) {
      s.visible = !isArch;
    }

    const envPreset = this.lighting.applyTimeAndMode(timeOfDay, mode, this.draftingBackdrop);
    this.scene.environment = this.getEnv(envPreset);

    // Calibrate indoor windows vs outdoor terrace glass balustrade cleanly at night (fixes M-06 murky tan band!)
    const glassMat = this.mats.materials.glass_clear as THREE.MeshStandardMaterial;
    if (glassMat) {
      glassMat.color.set(envPreset === 'night' ? '#1c2a3e' : '#cde0ea');
      glassMat.envMapIntensity = envPreset === 'night' ? 0.30 : 0.22;
      glassMat.opacity = envPreset === 'night' ? 0.16 : 0.13;
    }
    const railMat = this.mats.materials.glass_balustrade as THREE.MeshStandardMaterial;
    if (railMat) {
      railMat.color.set(envPreset === 'night' ? '#0d1624' : '#b8cedc');
      railMat.envMapIntensity = envPreset === 'night' ? 0.12 : 0.20;
      railMat.opacity = envPreset === 'night' ? 0.12 : 0.13;
    }

    if (isArch) {
      this.scene.environmentIntensity = 0.88;
      this.mats.setGiPreset('model', 0.90, 1.48);
      this.scene.background = new THREE.Color('#ece8e0');
      this.scene.fog = new THREE.Fog('#ece8e0', 55, 115);
      this.renderer.toneMappingExposure = 0.99;
    } else if (this.draftingBackdrop) {
      this.scene.environmentIntensity = 0.98;
      this.mats.setGiPreset(envPreset === 'night' ? 'night' : 'day', 0.85, 1.56);
      this.scene.background = new THREE.Color('#eae6de');
      this.scene.fog = null;
      this.renderer.toneMappingExposure = 1.02;
    } else if (mode === 'cinematic') {
      this.scene.environmentIntensity = envPreset === 'night' ? 0.24 : 0.94;
      this.mats.setGiPreset(envPreset === 'night' ? 'night' : 'golden', 0.90, envPreset === 'night' ? 0.58 : 1.56);
      this.scene.background = null;
      this.scene.fog = new THREE.FogExp2(envPreset === 'night' ? '#071122' : '#d8a67c', envPreset === 'night' ? 0.0028 : 0.0026);
      this.renderer.toneMappingExposure = envPreset === 'night' ? 0.86 : 1.02;
    } else {
      const giKey = envPreset === 'night' ? 'night' : (envPreset === 'golden' ? 'golden' : 'day');
      this.scene.environmentIntensity = envPreset === 'night' ? 0.22 : 1.02;
      this.mats.setGiPreset(giKey, 0.86, envPreset === 'night' ? 0.56 : 1.62);
      this.scene.background = null;
      this.scene.fog = new THREE.FogExp2(envPreset === 'night' ? '#071122' : '#c6dced', envPreset === 'night' ? 0.0028 : 0.0022);
      this.renderer.toneMappingExposure = envPreset === 'night' ? 0.86 : 1.04;
    }

    this.post.applyMode(mode);
  }
}
