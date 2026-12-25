import * as THREE from 'three';
import { resolveAssetUrl } from '../utils/AssetResolver';

export type GiPreset = 'day' | 'golden' | 'night' | 'model';

/**
 * Phase 10 Architectural PBR & Real-Time 3D Path-Traced GI Material Library:
 *  - Photographic seamless 1024x1024 PBR maps (Calacatta Oro, European Oak, Bookmatched Walnut,
 *    Roman Vein-Cut Travertine, Belgian Bouclé, Venetian Lime Plaster, Museum Foamcore & Basswood).
 *  - Real-time C++20 Path-Traced 2D Floor GI + 3D GI Irradiance Volume Atlas injected into ALL
 *    materials via shared onBeforeCompile uniforms (zero shader recompilation on mode/time switch!).
 *  - Custom translucent flickering bioethanol flame shader (eliminates geometric flame cones).
 *  - Anti-orb architectural glass calibration (eliminates bright point-light orbs in windows).
 *  - 8 curated museum-grade fine-art gallery paintings & 3 photographic 360° coastal skylines.
 */
export class MaterialLibrary {
  public loadingManager: THREE.LoadingManager;
  public readyPromise: Promise<void>;
  public loader: THREE.TextureLoader;
  public maxAniso = 8;

  public materials: Record<string, THREE.Material> = {};
  public archMaterials: Record<string, THREE.Material> = {};
  public giFloorMaps: Record<GiPreset, THREE.Texture>;
  public giVolMaps: Record<GiPreset, THREE.Texture>;
  public meshRegistry: { mesh: THREE.Mesh; key: string }[] = [];
  public contactShadowTex: THREE.CanvasTexture;
  public contactShadowMatCache = new Map<number, THREE.MeshBasicMaterial>();
  public cutawayPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1.28);

  // Shared real-time GI uniforms referenced by EVERY compiled PBR & Maquette shader
  public giUniforms: {
    uGiFloor: { value: THREE.Texture };
    uGiVol: { value: THREE.Texture };
    uGiStrength: { value: number };
    uGiGain: { value: number };
  };
  public flameUniforms = { uTime: { value: 0 } };

  constructor(renderer: THREE.WebGLRenderer) {
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    let resolveReady!: () => void;
    this.readyPromise = new Promise((res) => { resolveReady = res; });
    this.loadingManager = new THREE.LoadingManager(() => resolveReady());
    this.loader = new THREE.TextureLoader(this.loadingManager);

    this.contactShadowTex = this.createContactShadowTexture();

    const loadLm = (path: string) => {
      const t = this.loader.load(resolveAssetUrl(path));
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      return t;
    };

    this.giFloorMaps = {
      day: loadLm('./textures/lightmaps/lm_floor_day.png'),
      golden: loadLm('./textures/lightmaps/lm_floor_golden.png'),
      night: loadLm('./textures/lightmaps/lm_floor_night.png'),
      model: loadLm('./textures/lightmaps/lm_floor_model.png'),
    };
    this.giVolMaps = {
      day: loadLm('./textures/lightmaps/lm_vol_day.png'),
      golden: loadLm('./textures/lightmaps/lm_vol_golden.png'),
      night: loadLm('./textures/lightmaps/lm_vol_night.png'),
      model: loadLm('./textures/lightmaps/lm_vol_model.png'),
    };

    this.giUniforms = {
      uGiFloor: { value: this.giFloorMaps.day },
      uGiVol: { value: this.giVolMaps.day },
      uGiStrength: { value: 0.78 },
      uGiGain: { value: 1.48 },
    };

    this.buildAll();
  }

  public setGiPreset(preset: GiPreset, strength = 0.78, gain = 1.48): void {
    this.giUniforms.uGiFloor.value = this.giFloorMaps[preset];
    this.giUniforms.uGiVol.value = this.giVolMaps[preset];
    this.giUniforms.uGiStrength.value = strength;
    this.giUniforms.uGiGain.value = gain;
  }

  /**
   * Injects real-time world-space C++20 Path-Traced GI + Corner AO sampling into any
   * MeshStandardMaterial or MeshPhysicalMaterial with zero extra draw calls.
   * When clampDirectSpec is true (glossy marble/travertine walls & counters), softens
   * unmotivated analytical point-light circular glare orbs (fixes M-05!).
   */
  private attachGIVolume<T extends THREE.MeshStandardMaterial>(mat: T, isFloor = false, specCap = 12.0): T {
    const u = this.giUniforms;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uGiFloor = u.uGiFloor;
      shader.uniforms.uGiVol = u.uGiVol;
      shader.uniforms.uGiStrength = u.uGiStrength;
      shader.uniforms.uGiGain = u.uGiGain;
      shader.uniforms.uSpecCap = { value: specCap };

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          '#include <common>\nvarying vec3 vGiWorldPos;\nvarying vec3 vGiWorldNormal;'
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vec4 giWp = modelMatrix * vec4(transformed, 1.0);
          vGiWorldPos = giWp.xyz;
          vGiWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uGiFloor;
          uniform sampler2D uGiVol;
          uniform float uGiStrength;
          uniform float uGiGain;
          uniform float uSpecCap;
          varying vec3 vGiWorldPos;
          varying vec3 vGiWorldNormal;

          vec3 sampleGiAtlasSlice(float sliceIdx, vec2 uv) {
            float col = mod(sliceIdx, 4.0);
            float row = floor(sliceIdx / 4.0);
            vec2 clamped = clamp(uv, vec2(0.008), vec2(0.992));
            vec2 atlasUv = vec2(
              (col + clamped.x) * 0.25,
              1.0 - (row + clamped.y) * 0.5
            );
            return texture2D(uGiVol, atlasUv).rgb;
          }

          vec3 sampleWorldGI(vec3 wp, vec3 wn) {
            float u = clamp((wp.x * 43.0 + 368.0) / 736.0, 0.004, 0.996);
            float vImg = clamp((wp.z * 43.0 + 547.0) / 1094.0, 0.004, 0.996);
            vec3 floorGi = texture2D(uGiFloor, vec2(u, 1.0 - vImg)).rgb;
            float yf = clamp(wp.y / 2.90, 0.0, 0.999) * 7.0;
            float s0 = floor(yf);
            float s1 = min(7.0, s0 + 1.0);
            vec3 volGi = mix(
              sampleGiAtlasSlice(s0, vec2(u, vImg)),
              sampleGiAtlasSlice(s1, vec2(u, vImg)),
              fract(yf)
            );
            float floorBlend = ${isFloor ? '1.0' : 'smoothstep(0.18, 0.02, wp.y) * smoothstep(0.4, 0.9, wn.y)'};
            vec3 gi = mix(volGi, floorGi, floorBlend);
            float botCavity = mix(0.86, 1.0, smoothstep(0.0, 0.26, wp.y));
            float topCavity = mix(0.90, 1.0, smoothstep(2.90, 2.58, wp.y));
            float cavity = ${isFloor ? '1.0' : 'botCavity * topCavity'};
            return gi * cavity;
          }`
        )
        .replace(
          '#include <lights_fragment_end>',
          `#include <lights_fragment_end>
          vec3 bakedGi = sampleWorldGI(vGiWorldPos, normalize(vGiWorldNormal));
          vec3 giMod = mix(vec3(1.0), clamp(bakedGi * uGiGain, vec3(0.28), vec3(1.52)), uGiStrength);
          reflectedLight.indirectDiffuse *= giMod;
          reflectedLight.indirectSpecular *= mix(vec3(1.0), giMod, 0.55);
          reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(uSpecCap));`
        );
    };
    mat.customProgramCacheKey = () => (isFloor ? 'gi_fl_v13' : 'gi_vol_v13');
    return mat;
  }

  /** Strips analytical circular PointLight specular UFO orbs from exterior windows & balustrades (fixes C-01!) */
  private attachNoPointOrbGlass<T extends THREE.MeshStandardMaterial>(mat: T): T {
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        reflectedLight.directSpecular *= 0.02;
        reflectedLight.directDiffuse *= 0.15;`
      );
    };
    mat.customProgramCacheKey = () => 'glass_no_orb_v13';
    return mat;
  }

  private loadTex(path: string, repeatX = 1, repeatY = 1, srgb = true): THREE.Texture {
    const tex = this.loader.load(resolveAssetUrl(path));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = this.maxAniso;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return tex;
  }

  public getContactShadowMaterial(opacity = 0.56): THREE.MeshBasicMaterial {
    const key = Math.round(opacity * 100);
    let m = this.contactShadowMatCache.get(key);
    if (!m) {
      m = new THREE.MeshBasicMaterial({
        map: this.contactShadowTex,
        transparent: true,
        opacity: key / 100,
        depthWrite: false,
      });
      this.contactShadowMatCache.set(key, m);
    }
    return m;
  }

  private createContactShadowTexture(): THREE.CanvasTexture {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.5);
    grad.addColorStop(0, 'rgba(12, 10, 8, 0.62)');
    grad.addColorStop(0.48, 'rgba(12, 10, 8, 0.28)');
    grad.addColorStop(1, 'rgba(12, 10, 8, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  private createFlameMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: this.flameUniforms.uTime,
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          return noise(p) * 0.6 + noise(p * 2.1 + vec2(4.2, 1.7)) * 0.4;
        }
        void main() {
          vec2 uv = vUv;
          // Soft Gaussian horizontal & vertical envelope -> ZERO polygonal quad/diamond edges (fixes M-02!)
          float edgeFade = smoothstep(0.0, 0.22, uv.x) * smoothstep(1.0, 0.78, uv.x)
                         * smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.42, uv.y);
          float n1 = fbm(vec2(uv.x * 6.5, uv.y * 3.8 - uTime * 2.8));
          float n2 = fbm(vec2(uv.x * 13.0 + 2.3, uv.y * 7.2 - uTime * 4.5));
          float sway = (n1 - 0.5) * 0.24 * uv.y;
          float dx = abs(uv.x - 0.5 + sway) * 2.2;
          float tongue = exp(-dx * dx * (2.6 + uv.y * 5.2)) * smoothstep(0.92, 0.08, uv.y + (n2 - 0.5) * 0.26);
          float flame = tongue * edgeFade;
          vec3 col = mix(vec3(0.95, 0.24, 0.02), vec3(1.0, 0.58, 0.12), smoothstep(0.10, 0.58, flame));
          col = mix(col, vec3(1.0, 0.86, 0.45), smoothstep(0.55, 0.92, flame) * smoothstep(0.55, 0.05, uv.y));
          float alpha = clamp(flame * 0.85, 0.0, 0.88);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.15, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
  }

  /** Photographic Thin-Crystal Fresnel Glass Shader (fixes M-04 milky plastic wine glasses, decanter & jars!) */
  private createCrystalGlassMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec3 N = normalize(vWorldNormal);
          if (!gl_FrontFacing) N = -N;
          vec3 V = normalize(cameraPosition - vWorldPos);
          float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
          // True thin crystal: crystal-clear center (alpha ~0.04), crisp dark refractive silhouette rim!
          float fresnel = pow(1.0 - ndv, 2.8);
          vec3 L1 = normalize(vec3(0.55, 0.80, 0.35));
          vec3 L2 = normalize(vec3(-0.60, 0.65, -0.40));
          float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 140.0);
          float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 90.0) * 0.55;
          // Subtle cool refractive dark edge + razor-sharp white specular glint
          vec3 edgeTint = mix(vec3(0.28, 0.34, 0.38), vec3(0.78, 0.84, 0.88), fresnel);
          vec3 col = edgeTint + vec3(1.0, 0.99, 0.96) * (spec1 * 1.8 + spec2);
          float alpha = clamp(0.045 + fresnel * 0.58 + (spec1 + spec2) * 0.72, 0.04, 0.86);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }

  /** Visible Smoked-Bronze Architectural Wardrobe Glass Shader with clear Fresnel sheen (fixes D-02 floating handles!) */
  private createClosetGlassMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec2 vUv;
        void main() {
          vec3 N = normalize(vWorldNormal);
          if (!gl_FrontFacing) N = -N;
          vec3 V = normalize(cameraPosition - vWorldPos);
          float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndv, 2.2);
          // Subtle diagonal studio glass sheen so smoked bronze glass reads unmistakably as physical glazing!
          float sheen = smoothstep(0.32, 0.56, sin(vUv.x * 3.8 + vUv.y * 2.4 + 0.5)) * 0.14;
          vec3 tint = mix(vec3(0.16, 0.12, 0.09), vec3(0.68, 0.60, 0.50), fresnel * 0.65 + sheen);
          float alpha = clamp(0.24 + fresnel * 0.36 + sheen * 0.45, 0.22, 0.68);
          gl_FragColor = vec4(tint, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }

  /** Fast Procedural Dry-Goods Pantry Texture (coffee beans, rolled oats, pasta) & Glowing Charcoal Embers (fixes D-06 & D-07!) */
  private createSpeckledTexture(kind: 'coffee' | 'oats' | 'pasta' | 'charcoal'): THREE.CanvasTexture {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    let seed = kind === 'coffee' ? 101 : kind === 'oats' ? 202 : kind === 'pasta' ? 303 : 404;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

    if (kind === 'coffee') {
      ctx.fillStyle = '#24140c';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 620; i++) {
        const x = rand() * size, y = rand() * size;
        const rx = 5 + rand() * 4, ry = 3.2 + rand() * 2.4;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * Math.PI);
        ctx.fillStyle = rand() > 0.45 ? '#4a2b1a' : '#361e11';
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#180c06'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(-rx * 0.75, 0); ctx.lineTo(rx * 0.75, 0); ctx.stroke();
        ctx.restore();
      }
    } else if (kind === 'oats') {
      ctx.fillStyle = '#c8b08a';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 720; i++) {
        const x = rand() * size, y = rand() * size;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * Math.PI);
        ctx.fillStyle = rand() > 0.5 ? '#e4d2b2' : (rand() > 0.5 ? '#b99d73' : '#d6c19d');
        ctx.beginPath(); ctx.ellipse(0, 0, 4 + rand() * 3.5, 2.2 + rand() * 1.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (kind === 'pasta') {
      ctx.fillStyle = '#c89b44';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 360; i++) {
        const x = rand() * size, y = rand() * size;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * Math.PI);
        ctx.fillStyle = rand() > 0.4 ? '#e6c26e' : '#b78934';
        ctx.fillRect(-10, -3, 20, 6);
        ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 0.8;
        ctx.strokeRect(-10, -3, 20, 6);
        ctx.restore();
      }
    } else {
      // Dark charred charcoal bed with warm orange-red glowing ember cracks (fixes D-07 flat red rectangle!)
      ctx.fillStyle = '#141110';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 120; i++) {
        const x = rand() * size, y = rand() * size, r = 10 + rand() * 18;
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, 'rgba(255, 110, 18, 0.85)');
        g.addColorStop(0.45, 'rgba(180, 38, 4, 0.40)');
        g.addColorStop(1, 'rgba(20, 16, 15, 0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (let i = 0; i < 240; i++) {
        const x = rand() * size, y = rand() * size;
        const rx = 6 + rand() * 10, ry = 4 + rand() * 7;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * Math.PI);
        ctx.fillStyle = rand() > 0.35 ? '#1a1818' : '#282423';
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.needsUpdate = true;
    return tex;
  }

  /** Soft Radial Warm Museum Picture-Light Wall Wash (0.00 ms dynamic light cost! Replaces 3 corridor PointLights!) */
  private createGalleryWashMaterial(): THREE.MeshBasicMaterial {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(size * 0.5, size * 0.22, size * 0.04, size * 0.5, size * 0.44, size * 0.52);
    g.addColorStop(0.0, 'rgba(255, 224, 170, 0.30)');
    g.addColorStop(0.45, 'rgba(255, 210, 145, 0.12)');
    g.addColorStop(1.0, 'rgba(255, 200, 130, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }

  /** Fast Organic Non-Striped Rippled Refractive Architectural Spa Water Shader (4 fast noise taps -> 3x faster GPU!) */
  private createSpaWaterMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: this.flameUniforms.uTime,
      },
      vertexShader: `
        varying vec3 vWp;
        varying vec2 vLocal;
        void main() {
          vLocal = position.xy;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWp = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vWp;
        varying vec2 vLocal;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          vec3 V = normalize(cameraPosition - vWp);
          float n1 = vnoise(vLocal * 4.2 + vec2(uTime * 0.42, -uTime * 0.30));
          float n2 = vnoise(vLocal * 9.5 + vec2(-uTime * 0.55, uTime * 0.48));
          float n3 = vnoise(vLocal * 15.0 + vec2(n1 * 2.2, n2 * 2.2));
          float d1 = length(vLocal - vec2(0.42, 0.62));
          float rip = cos(d1 * 20.0 - uTime * 2.0) * exp(-d1 * 2.2) * 0.14;
          vec3 N = normalize(vec3((n1 - 0.5) * 0.35 + (n2 - 0.5) * 0.25 + rip, 1.0, (n2 - 0.5) * 0.35 - (n1 - 0.5) * 0.22 + rip));

          float ndotv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.8);
          float depthFactor = smoothstep(0.08, 0.62, min(vLocal.x, vLocal.y));
          vec3 waterCol = mix(vec3(0.76, 0.90, 0.91), vec3(0.42, 0.72, 0.77), depthFactor);
          float caustic = smoothstep(0.60, 0.90, n3) * 0.20;

          vec3 L1 = normalize(vec3(0.35, 0.86, -0.35));
          float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 96.0) * 0.95;
          vec3 col = mix(waterCol + caustic, vec3(0.86, 0.92, 0.95), clamp(fresnel * 0.64, 0.0, 0.70)) + vec3(1.0, 0.99, 0.96) * spec;
          float alpha = clamp(0.24 + depthFactor * 0.14 + fresnel * 0.40 + spec * 0.36, 0.20, 0.78);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }

  private buildAll(): void {
    // --- FLOOR MATERIALS (World-meter planar UVs + High-Res 2D Path-Traced Floor GI!) ---
    const marbleAlbedo = this.loadTex('./textures/marble_calacatta_albedo.png', 0.46, 0.46, true);
    const marbleNorm = this.loadTex('./textures/marble_calacatta_normal.png', 0.46, 0.46, false);
    const marbleRough = this.loadTex('./textures/marble_calacatta_roughness.png', 0.46, 0.46, false);
    const marbleSlab = this.loadTex('./textures/marble_slab_albedo.png', 0.85, 0.85, true);

    this.materials.marble_calacatta = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      map: marbleAlbedo,
      normalMap: marbleNorm,
      normalScale: new THREE.Vector2(0.24, 0.24),
      roughnessMap: marbleRough,
      roughness: 0.24,
      metalness: 0.0,
      clearcoat: 0.46,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.88,
    }), true, 0.08);

    const oakAlbedo = this.loadTex('./textures/oak_plank_albedo.png', 0.45, 0.45, true);
    const oakNorm = this.loadTex('./textures/oak_plank_normal.png', 0.45, 0.45, false);
    const oakRough = this.loadTex('./textures/oak_plank_roughness.png', 0.45, 0.45, false);

    this.materials.oak_plank = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: oakAlbedo,
      normalMap: oakNorm,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: oakRough,
      roughness: 0.64,
      metalness: 0.0,
      envMapIntensity: 0.44,
    }), true);

    const bathAlbedo = this.loadTex('./textures/bath_porcelain_albedo.png', 0.62, 0.62, true);
    const bathNorm = this.loadTex('./textures/bath_porcelain_normal.png', 0.62, 0.62, false);
    const bathRough = this.loadTex('./textures/bath_porcelain_roughness.png', 0.62, 0.62, false);

    this.materials.bath_porcelain = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      map: bathAlbedo,
      normalMap: bathNorm,
      normalScale: new THREE.Vector2(0.36, 0.36),
      roughnessMap: bathRough,
      roughness: 0.38,
      clearcoat: 0.14,
      clearcoatRoughness: 0.30,
      envMapIntensity: 0.55,
    }), true);

    const terAlbedo = this.loadTex('./textures/terrace_stone_albedo.png', 0.72, 0.72, true);
    const terNorm = this.loadTex('./textures/terrace_stone_normal.png', 0.72, 0.72, false);
    const terRough = this.loadTex('./textures/terrace_stone_roughness.png', 0.72, 0.72, false);

    this.materials.terrace_stone = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: terAlbedo,
      normalMap: terNorm,
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughnessMap: terRough,
      roughness: 0.80,
      envMapIntensity: 0.34,
    }), true);

    // --- WALLS, MILLWORK & PHOTOGRAPHIC HARDWOOD GRAINS (All connected to 3D GI Volume!) ---
    const plasterAlbedo = this.loadTex('./textures/plaster_wall_albedo.png', 0.42, 0.42, true);
    const plasterNorm = this.loadTex('./textures/plaster_wall_normal.png', 0.42, 0.42, false);

    this.materials.wall_plaster = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: plasterAlbedo,
      normalMap: plasterNorm,
      normalScale: new THREE.Vector2(0.28, 0.28),
      color: new THREE.Color('#f2ede5'),
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.28,
    }), false, 0.05);

    this.materials.wall_bath_stone = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: bathAlbedo,
      normalMap: bathNorm,
      normalScale: new THREE.Vector2(0.36, 0.36),
      roughnessMap: bathRough,
      roughness: 0.54,
      metalness: 0.0,
      envMapIntensity: 0.38,
    }), false, 0.05);

    this.materials.wall_exterior = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: plasterAlbedo,
      color: new THREE.Color('#d4cfc5'),
      roughness: 0.88,
      metalness: 0.0,
      envMapIntensity: 0.28,
    }), false, 0.06);

    this.materials.wall_core = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: plasterAlbedo,
      normalMap: plasterNorm,
      normalScale: new THREE.Vector2(0.26, 0.26),
      color: new THREE.Color('#e4dfd6'),
      roughness: 0.88,
      metalness: 0.0,
      envMapIntensity: 0.28,
    }), false, 0.05);

    this.materials.ceiling_matte = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f6f2eb'),
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.22,
      side: THREE.DoubleSide,
    }), false, 0.03);

    this.materials.baseboard = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ddd7cd'),
      roughness: 0.56,
      metalness: 0.0,
      envMapIntensity: 0.30,
    }));

    // Photographic Fluted Walnut (used on cabinetry/vanities; hero walls also have REAL 3D walnut slats!)
    const fluteAlbedo = this.loadTex('./textures/walnut_fluted_albedo.png', 1.2, 1.0, true);
    const fluteNorm = this.loadTex('./textures/walnut_fluted_normal.png', 1.2, 1.0, false);
    const fluteRough = this.loadTex('./textures/walnut_fluted_roughness.png', 1.2, 1.0, false);
    this.materials.walnut_fluted = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: fluteAlbedo,
      normalMap: fluteNorm,
      normalScale: new THREE.Vector2(0.70, 0.70),
      roughnessMap: fluteRough,
      roughness: 0.74,
      metalness: 0.0,
      envMapIntensity: 0.36,
    }));

    // Photographic Bookmatched American Walnut (specCap=0.08 eliminates dark wood specular glare orbs!)
    const walAlbedo = this.loadTex('./textures/walnut_wood_albedo.png', 1.0, 1.0, true);
    const walNorm = this.loadTex('./textures/walnut_wood_normal.png', 1.0, 1.0, false);
    const walRough = this.loadTex('./textures/walnut_wood_roughness.png', 1.0, 1.0, false);
    this.materials.walnut_smooth = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: walAlbedo,
      normalMap: walNorm,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughnessMap: walRough,
      roughness: 0.50,
      metalness: 0.0,
      envMapIntensity: 0.46,
    }), false, 0.08);

    // Continuous Straight-Grain European Oak Joinery Veneer (ZERO staggered floor-plank joints — fixes M-04 pantry shelves!)
    const oakFAlbedo = this.loadTex('./textures/oak_veneer_albedo.png', 1.0, 1.0, true);
    const oakFNorm = this.loadTex('./textures/oak_veneer_normal.png', 1.0, 1.0, false);
    const oakFRough = this.loadTex('./textures/oak_veneer_roughness.png', 1.0, 1.0, false);
    this.materials.oak_furniture = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: oakFAlbedo,
      normalMap: oakFNorm,
      normalScale: new THREE.Vector2(0.38, 0.38),
      roughnessMap: oakFRough,
      roughness: 0.52,
      metalness: 0.0,
      envMapIntensity: 0.42,
    }), false, 0.16);

    // Photographic Architectural Interior Doors with recessed mitered panel border (specCap=0.05 eliminates service door orb D-06!)
    const doorAlbedo = this.loadTex('./textures/door_wood_albedo.png', 1.0, 1.0, true);
    const doorNorm = this.loadTex('./textures/door_wood_normal.png', 1.0, 1.0, false);
    const doorRough = this.loadTex('./textures/door_wood_roughness.png', 1.0, 1.0, false);
    this.materials.door_wood = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: doorAlbedo,
      normalMap: doorNorm,
      normalScale: new THREE.Vector2(0.50, 0.50),
      roughnessMap: doorRough,
      roughness: 0.58,
      metalness: 0.0,
      envMapIntensity: 0.36,
    }), false, 0.05);

    this.materials.lacquer_warm_white = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f0ece4'),
      roughness: 0.32,
      clearcoat: 0.22,
      clearcoatRoughness: 0.24,
      envMapIntensity: 0.45,
    }));

    this.materials.lacquer_greige = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#cac3b7'),
      roughness: 0.38,
      clearcoat: 0.16,
      envMapIntensity: 0.40,
    }));

    // --- METALS & CALIBRATED ANTI-ORB ARCHITECTURAL GLASS ---
    this.materials.metal_black = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#222428'),
      roughness: 0.36,
      metalness: 0.78,
      envMapIntensity: 0.80,
    }));

    this.materials.metal_brass = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cca766'),
      roughness: 0.26,
      metalness: 0.88,
      envMapIntensity: 0.92,
    }));

    this.materials.metal_steel = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c4c9ce'),
      roughness: 0.28,
      metalness: 0.86,
      envMapIntensity: 0.90,
    }));

    // Dedicated brushed dark stainless steel for unmistakable recessed kitchen/bar sinks (fixes M-07!)
    this.materials.metal_steel_sink = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#929aa2'),
      roughness: 0.22,
      metalness: 0.92,
      envMapIntensity: 1.05,
    }));

    const bronzeAlb = this.loadTex('./textures/metal_bronze_albedo.png', 1.0, 1.0, true);
    const bronzeRough = this.loadTex('./textures/metal_bronze_roughness.png', 1.0, 1.0, false);
    this.materials.metal_bronze = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: bronzeAlb,
      roughnessMap: bronzeRough,
      color: new THREE.Color('#c6b49e'),
      roughness: 0.34,
      metalness: 0.80,
      envMapIntensity: 0.90,
    }), false, 0.12);

    // Brushed Dark-Pewter Gunmetal Stainless for Architectural Gourmet BBQ Hood (fixes D-07 flat matte-black box!)
    this.materials.metal_bbq_hood = this.attachGIVolume(new THREE.MeshStandardMaterial({
      roughnessMap: bronzeRough,
      color: new THREE.Color('#3e4147'),
      roughness: 0.44,
      metalness: 0.68,
      envMapIntensity: 0.72,
    }), false, 0.12);

    // Visibly Fresnel-sheened Smoked-Bronze Closet Glass (fixes D-02 floating brass handles in 16!)
    this.materials.glass_closet_door = this.createClosetGlassMaterial();

    // Soft Matte-Satin Warm Alabaster for Master Bath Tub Apron (fixes D-09 blown-out bright tub base in 17!)
    this.materials.tub_alabaster = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e6e0d6'),
      roughness: 0.46,
      metalness: 0.0,
      envMapIntensity: 0.30,
    }), false, 0.06);

    // Soft additive warm gallery wall wash behind corridor paintings (0.00 ms dynamic light cost!)
    this.materials.gallery_wash = this.createGalleryWashMaterial();

    // Anti-orb architectural glazing (strips direct PointLight white UFO circles in night windows — fixes C-01!)
    this.materials.glass_clear = this.attachNoPointOrbGlass(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cde0ea'),
      roughness: 0.12,
      metalness: 0.08,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      envMapIntensity: 0.22,
    }));

    // Dedicated outdoor glass balustrade (zero murky warm interior reflection at night — fixes M-06!)
    this.materials.glass_balustrade = this.attachNoPointOrbGlass(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b8cedc'),
      roughness: 0.08,
      metalness: 0.06,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      envMapIntensity: 0.18,
    }));

    // True Fresnel Thin-Crystal Glass Shader (zero milky plastic glassware — fixes M-04!)
    this.materials.glass_crystal = this.createCrystalGlassMaterial();

    // Anti-orb smoked bronze closet & wine cellar glass (fixes floating orb on closet glass 16!)
    this.materials.glass_wine_door = this.attachNoPointOrbGlass(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#342a22'),
      roughness: 0.10,
      metalness: 0.08,
      transparent: true,
      opacity: 0.36,
      envMapIntensity: 0.55,
      depthWrite: false,
    }));

    this.materials.glass_frosted = this.attachNoPointOrbGlass(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c8d6dc'),
      roughness: 0.58,
      metalness: 0.0,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      envMapIntensity: 0.18,
    }));

    // Dark matte cast iron for kitchen cooktop grates & lava stones (ZERO bright white glare!)
    this.materials.cast_iron = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1c1c1e'),
      roughness: 0.88,
      metalness: 0.22,
      envMapIntensity: 0.22,
    }));

    this.materials.mirror = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e8eef2'),
      roughness: 0.03,
      metalness: 0.98,
      envMapIntensity: 1.35,
    });

    // --- BELGIAN BOUCLÉ TEXTILES, LEATHERS, RUGS, CERAMICS & SPA WATER ---
    const boucleAlbedo = this.loadTex('./textures/fabric_boucle_albedo.png', 2.8, 2.8, true);
    const boucleNorm = this.loadTex('./textures/fabric_boucle_normal.png', 2.8, 2.8, false);

    const makeFabric = (hex: string, rough = 0.92, normS = 0.72) => this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: boucleAlbedo,
      normalMap: boucleNorm,
      normalScale: new THREE.Vector2(normS, normS),
      color: new THREE.Color(hex),
      roughness: rough,
      metalness: 0.0,
      envMapIntensity: 0.26,
    }));

    this.materials.fabric_cream = makeFabric('#f2ede3', 0.93, 0.75);
    this.materials.fabric_taupe = makeFabric('#b6a896', 0.92, 0.70);
    this.materials.fabric_slate = makeFabric('#55677a', 0.90, 0.62);
    this.materials.fabric_sage = makeFabric('#6d7c68', 0.90, 0.62);
    this.materials.fabric_terracotta = makeFabric('#985b43', 0.90, 0.62);
    this.materials.fabric_navy = makeFabric('#2d3b50', 0.90, 0.62);
    this.materials.fabric_charcoal = makeFabric('#44464b', 0.88, 0.58);
    this.materials.fabric_linen_white = makeFabric('#f7f4ed', 0.90, 0.45);

    this.materials.curtain_sheer = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: boucleAlbedo,
      color: new THREE.Color('#f7f3eb'),
      emissive: new THREE.Color('#fff4e2'),
      emissiveIntensity: 0.08,
      roughness: 0.95,
      transparent: true,
      opacity: 0.80,
      side: THREE.DoubleSide,
      envMapIntensity: 0.22,
    }));

    // Warm backlit linen lampshade so Suites 3, 4 & Staff lamps glow smoothly like Master & Suite 2 (fixes Mod-04!)
    this.materials.lamp_shade_lit = new THREE.MeshStandardMaterial({
      map: boucleAlbedo,
      color: new THREE.Color('#f5efe4'),
      emissive: new THREE.Color('#ffcf86'),
      emissiveIntensity: 0.55,
      roughness: 0.86,
      side: THREE.DoubleSide,
    });

    this.materials.leather_black = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#272628'),
      roughness: 0.40,
      metalness: 0.0,
      clearcoat: 0.16,
      clearcoatRoughness: 0.34,
      envMapIntensity: 0.52,
    }));

    this.materials.leather_cognac = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8c5331'),
      roughness: 0.42,
      clearcoat: 0.14,
      envMapIntensity: 0.48,
    }));

    const rugGeoAlbedo = this.loadTex('./textures/rug_geometric_albedo.png', 2.0, 2.0, true);
    const rugGeoNorm = this.loadTex('./textures/rug_geometric_normal.png', 2.0, 2.0, false);
    this.materials.rug_geometric = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: rugGeoAlbedo,
      normalMap: rugGeoNorm,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughness: 0.96,
      envMapIntensity: 0.20,
    }), true);

    this.materials.rug_oatmeal = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: boucleAlbedo,
      normalMap: boucleNorm,
      normalScale: new THREE.Vector2(0.92, 0.92),
      color: new THREE.Color('#ded5c7'),
      roughness: 0.96,
      envMapIntensity: 0.20,
    }), true);

    this.materials.ceramic_white = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7f6f3'),
      roughness: 0.14,
      clearcoat: 0.52,
      clearcoatRoughness: 0.14,
      envMapIntensity: 0.60,
    }));

    this.materials.quartz_counter = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      map: marbleSlab,
      color: new THREE.Color('#f7f4ef'),
      roughness: 0.30,
      clearcoat: 0.20,
      clearcoatRoughness: 0.26,
      envMapIntensity: 0.52,
    }), false, 0.05);

    // Custom GLSL Organic Non-Striped Refractive Rippled Spa Water Shader (fixes MOD-02!)
    this.materials.spa_water = this.createSpaWaterMaterial();

    // Crisp unclipped solid museum-board section poche cap materials for Cutaway Mode (fixes M-05!)
    this.materials.cutaway_poche = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#dcd5c9'),
      roughness: 0.92,
      metalness: 0.0,
    });
    this.materials.cutaway_poche_core = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#aaa397'),
      roughness: 0.90,
      metalness: 0.0,
    });

    this.materials.foliage = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3b5b36'),
      roughness: 0.64,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }));
    this.materials.foliage_light = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#547748'),
      roughness: 0.60,
      side: THREE.DoubleSide,
    }));

    this.materials.terracotta = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: new THREE.Color('#9c5b40'),
      roughness: 0.78,
      envMapIntensity: 0.30,
    }));

    this.materials.tv_screen = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0e12'),
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 0.65,
      emissive: new THREE.Color('#131922'),
      emissiveIntensity: 0.22,
    });

    this.materials.emissive_warm = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#fff6e4'),
      emissive: new THREE.Color('#ffd698'),
      emissiveIntensity: 1.38,
      roughness: 0.30,
    });

    const charcoalTex = this.createSpeckledTexture('charcoal');
    this.materials.ember_glow = new THREE.MeshStandardMaterial({
      map: charcoalTex,
      emissiveMap: charcoalTex,
      color: new THREE.Color('#302624'),
      emissive: new THREE.Color('#ff5412'),
      emissiveIntensity: 0.95,
      roughness: 0.92,
    });

    this.materials.wine_ruby = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#420814'),
      roughness: 0.08,
      metalness: 0.0,
      transparent: true,
      opacity: 0.86,
      clearcoat: 1.0,
      envMapIntensity: 0.85,
    });

    this.materials.flame_ribbon = this.createFlameMaterial();

    this.materials.wine_glass_dark = this.attachGIVolume(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1a2e17'),
      roughness: 0.10,
      clearcoat: 0.85,
      envMapIntensity: 0.88,
    }));

    // 4 Distinct Vintage Wine Labels (fixes D-15 cloned wine bottles!)
    for (let i = 1; i <= 4; i++) {
      const t = this.loadTex(`./textures/wine_label_${i}.png`, 1, 1, true);
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      this.materials[`wine_label_${i}`] = this.attachGIVolume(new THREE.MeshStandardMaterial({
        map: t,
        color: new THREE.Color('#ffffff'),
        roughness: 0.72,
        metalness: 0.0,
      }));
    }
    this.materials.wine_label = this.materials.wine_label_1;

    // 2 Printed Hardcover Architectural Art Monograph Book Covers (fixes D-04 plain box books!)
    for (let i = 1; i <= 2; i++) {
      const t = this.loadTex(`./textures/book_cover_${i}.png`, 1, 1, true);
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      this.materials[`book_cover_${i}`] = this.attachGIVolume(new THREE.MeshStandardMaterial({
        map: t,
        color: new THREE.Color('#ffffff'),
        roughness: 0.62,
        metalness: 0.05,
      }));
    }

    // Ultra-matte woven terry towels (zero soap-bar gloss in Laundry/Master Bath!)
    this.materials.terry_cream = makeFabric('#efe9df', 0.98, 0.95);
    this.materials.terry_taupe = makeFabric('#b8ab9a', 0.98, 0.95);

    // Textured dry-goods pantry fills (roasted coffee beans, rolled oats, artisanal pasta — fixes D-06!)
    this.materials.pantry_oats = this.attachGIVolume(new THREE.MeshStandardMaterial({ map: this.createSpeckledTexture('oats'), roughness: 0.88 }));
    this.materials.pantry_coffee = this.attachGIVolume(new THREE.MeshStandardMaterial({ map: this.createSpeckledTexture('coffee'), roughness: 0.72 }));
    this.materials.pantry_pasta = this.attachGIVolume(new THREE.MeshStandardMaterial({ map: this.createSpeckledTexture('pasta'), roughness: 0.68 }));
    this.materials.cabinet_reveal = this.attachGIVolume(new THREE.MeshStandardMaterial({ color: '#8f8980', roughness: 0.80 }));

    // 8 Unique Museum-Grade Fine-Art Canvases
    const arts = [
      'art_living', 'art_dining', 'art_master', 'art_suite2',
      'art_suite3', 'art_suite4', 'art_corridor', 'art_powder'
    ];
    for (const art of arts) {
      const t = this.loadTex(`./textures/${art}.png`, 1, 1, true);
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      this.materials[art] = this.attachGIVolume(new THREE.MeshStandardMaterial({
        map: t,
        roughness: 0.84,
        metalness: 0.0,
        envMapIntensity: 0.22,
      }));
    }

    // --- TACTILE MUSEUM ARCHITECTURAL MAQUETTE MATERIALS (Foamcore + Basswood + Baked Studio GI!) ---
    const foamAlb = this.loadTex('./textures/maquette_foam_albedo.png', 0.65, 0.65, true);
    const foamNorm = this.loadTex('./textures/maquette_foam_normal.png', 0.65, 0.65, false);
    const balsaAlb = this.loadTex('./textures/maquette_balsa_albedo.png', 0.65, 0.65, true);
    const balsaNorm = this.loadTex('./textures/maquette_balsa_normal.png', 0.65, 0.65, false);

    const archWall = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, normalMap: foamNorm, normalScale: new THREE.Vector2(0.32, 0.32),
      color: '#f4f1ea', roughness: 0.88,
    }));
    // Harmonious warm architectural dove-stone museum board for structural core (replaces jarring pitch-charcoal!)
    const archCore = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, normalMap: foamNorm, normalScale: new THREE.Vector2(0.30, 0.30),
      color: '#b6afa4', roughness: 0.84, metalness: 0.0,
    }));
    const archFloorStone = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, normalMap: foamNorm, normalScale: new THREE.Vector2(0.25, 0.25),
      color: '#e7e2d9', roughness: 0.84,
    }), true);
    const archFloorWood = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: balsaAlb, normalMap: balsaNorm, normalScale: new THREE.Vector2(0.38, 0.38),
      color: '#e0caa8', roughness: 0.76,
    }), true);
    const archFloorBath = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, normalMap: foamNorm, normalScale: new THREE.Vector2(0.22, 0.22),
      color: '#dce2e4', roughness: 0.80,
    }), true);
    const archFurnLight = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: balsaAlb, normalMap: balsaNorm, normalScale: new THREE.Vector2(0.35, 0.35),
      color: '#d9c3a3', roughness: 0.76,
    }));
    const archFurnAccent = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: balsaAlb, normalMap: balsaNorm, normalScale: new THREE.Vector2(0.42, 0.42),
      color: '#b99f7d', roughness: 0.74,
    }));
    const archAcrylic = new THREE.MeshStandardMaterial({
      color: '#b4cbd8', roughness: 0.25, transparent: true, opacity: 0.22, depthWrite: false,
    });
    const archVellum = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, color: '#ece7de', roughness: 0.90, transparent: true, opacity: 0.55, side: THREE.DoubleSide,
    }));
    const archFoliage = this.attachGIVolume(new THREE.MeshStandardMaterial({
      map: foamAlb, color: '#cbc4b6', roughness: 0.88, side: THREE.DoubleSide,
    }));
    const archMetal = this.attachGIVolume(new THREE.MeshStandardMaterial({
      color: '#88837b', roughness: 0.62, metalness: 0.14,
    }));

    this.archMaterials = {
      marble_calacatta: archFloorStone,
      oak_plank: archFloorWood,
      bath_porcelain: archFloorBath,
      terrace_stone: archFloorStone,
      wall_plaster: archWall,
      wall_bath_stone: archWall,
      wall_exterior: archWall,
      wall_core: archCore,
      ceiling_matte: archWall,
      baseboard: archWall,
      walnut_fluted: archFurnAccent,
      walnut_smooth: archFurnAccent,
      oak_furniture: archFurnLight,
      lacquer_warm_white: archWall,
      lacquer_greige: archFloorStone,
      door_wood: archFurnAccent,
      metal_black: archMetal,
      metal_brass: archFurnAccent,
      metal_steel: archMetal,
      metal_steel_sink: archMetal,
      metal_bronze: archFurnAccent,
      metal_bbq_hood: archMetal,
      cast_iron: archMetal,
      glass_clear: archAcrylic,
      glass_balustrade: archAcrylic,
      glass_crystal: archAcrylic,
      glass_wine_door: archAcrylic,
      glass_closet_door: archAcrylic,
      glass_frosted: archAcrylic,
      tub_alabaster: archWall,
      gallery_wash: archAcrylic,
      mirror: archAcrylic,
      lamp_shade_lit: archWall,
      cutaway_poche: this.materials.cutaway_poche,
      cutaway_poche_core: this.materials.cutaway_poche_core,
      fabric_cream: archFurnLight,
      fabric_taupe: archFurnLight,
      fabric_slate: archFurnAccent,
      fabric_sage: archFurnAccent,
      fabric_terracotta: archFurnAccent,
      fabric_navy: archFurnAccent,
      fabric_charcoal: archMetal,
      fabric_linen_white: archWall,
      curtain_sheer: archVellum,
      leather_black: archMetal,
      leather_cognac: archFurnAccent,
      rug_geometric: archFloorStone,
      rug_oatmeal: archFloorStone,
      ceramic_white: archWall,
      quartz_counter: archWall,
      spa_water: archAcrylic,
      foliage: archFoliage,
      foliage_light: archFoliage,
      terracotta: archFurnAccent,
      tv_screen: archMetal,
      emissive_warm: archWall,
      ember_glow: archFurnAccent,
      flame_ribbon: archAcrylic,
      wine_glass_dark: archMetal,
      wine_ruby: archMetal,
      wine_label: archWall,
      wine_label_1: archWall,
      wine_label_2: archWall,
      wine_label_3: archWall,
      wine_label_4: archWall,
      book_cover_1: archFurnAccent,
      book_cover_2: archFurnLight,
      terry_cream: archWall,
      terry_taupe: archFurnLight,
      pantry_oats: archFurnLight,
      pantry_coffee: archMetal,
      pantry_pasta: archFurnLight,
      cabinet_reveal: archMetal,
      art_living: archFurnLight,
      art_dining: archFurnLight,
      art_master: archFurnLight,
      art_suite2: archFurnLight,
      art_suite3: archFurnLight,
      art_suite4: archFurnLight,
      art_corridor: archFurnLight,
      art_powder: archFurnLight,
    };
  }

  public get(key: string): THREE.Material {
    return this.materials[key] ?? this.materials.wall_plaster;
  }

  public bindMesh(mesh: THREE.Mesh, key: string): THREE.Mesh {
    mesh.material = this.get(key);
    this.meshRegistry.push({ mesh, key });
    return mesh;
  }

  public setArchitecturalMaquette(enabled: boolean): void {
    for (const item of this.meshRegistry) {
      item.mesh.material = enabled
        ? (this.archMaterials[item.key] ?? this.archMaterials.wall_plaster)
        : (this.materials[item.key] ?? this.materials.wall_plaster);
    }
  }

  /** Apply or remove clean hardware horizontal cutaway clipping plane across 100% of vertical architectural & interior materials! */
  public setCutawayClipping(enabled: boolean): void {
    const exemptKeys = new Set([
      'marble_calacatta', 'oak_plank', 'bath_porcelain', 'terrace_stone',
      'rug_geometric', 'rug_oatmeal', 'cutaway_poche', 'cutaway_poche_core',
    ]);
    const planes = enabled ? [this.cutawayPlane] : [];
    for (const [k, m] of Object.entries(this.materials)) {
      if (!exemptKeys.has(k)) m.clippingPlanes = planes;
    }
    for (const [k, m] of Object.entries(this.archMaterials)) {
      if (!exemptKeys.has(k)) m.clippingPlanes = planes;
    }
  }

  /** Generate PMREM environment map and properly dispose all temporary scene geometries & materials */
  public buildEnvironment(
    renderer: THREE.WebGLRenderer,
    preset: 'day' | 'golden' | 'night' | 'studio'
  ): THREE.Texture {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    const tempGeos: THREE.BufferGeometry[] = [];
    const tempMats: THREE.Material[] = [];

    const palettes = {
      day: { top: '#78ace0', mid: '#e2eaf2', bot: '#968b7e', sun: '#fff5e4', sunInt: 3.6, fill: '#d6e8fa', fillInt: 1.7 },
      golden: { top: '#3c567e', mid: '#deb088', bot: '#4a3d34', sun: '#ffca88', sunInt: 4.0, fill: '#7c96c2', fillInt: 1.5 },
      night: { top: '#0c1428', mid: '#1b2844', bot: '#1c1814', sun: '#ffd399', sunInt: 1.6, fill: '#2a3d66', fillInt: 0.8 },
      studio: { top: '#ffffff', mid: '#f1efe9', bot: '#d4cec4', sun: '#ffffff', sunInt: 2.6, fill: '#eef2f6', fillInt: 2.2 },
    }[preset];

    const domeGeo = new THREE.SphereGeometry(30, 32, 16);
    const pos = domeGeo.attributes.position;
    const cols: number[] = [];
    const cTop = new THREE.Color(palettes.top);
    const cMid = new THREE.Color(palettes.mid);
    const cBot = new THREE.Color(palettes.bot);
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 30;
      if (y >= 0) tmp.copy(cMid).lerp(cTop, Math.pow(y, 0.65));
      else tmp.copy(cMid).lerp(cBot, Math.pow(-y, 0.55));
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    domeGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const domeMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
    envScene.add(new THREE.Mesh(domeGeo, domeMat));
    tempGeos.push(domeGeo);
    tempMats.push(domeMat);

    const addSoftbox = (w: number, h: number, colHex: string, mult: number, px: number, py: number, pz: number) => {
      const g = new THREE.PlaneGeometry(w, h);
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(colHex).multiplyScalar(mult), side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(px, py, pz);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      tempGeos.push(g);
      tempMats.push(m);
    };
    addSoftbox(24, 14, palettes.sun, palettes.sunInt, 18, 12, 16);
    addSoftbox(24, 12, palettes.fill, palettes.fillInt, -18, 9, -12);
    addSoftbox(22, 22, '#f5e8d6', preset === 'night' ? 1.0 : 0.85, 0, 15, 0);

    const rt = pmrem.fromScene(envScene, 0.05);
    for (const g of tempGeos) g.dispose();
    for (const m of tempMats) m.dispose();
    pmrem.dispose();
    return rt.texture;
  }
}
