import * as THREE from 'three';
import { MaterialLibrary } from '../materials/MaterialLibrary';

export type HeadboardStyle = 'fluted' | 'tufted' | 'oak_ledge' | 'arched_walnut' | 'oak_slat';

/**
 * Phase 11 High-Detail Parametric Luxury Furniture & Architectural Prop Library:
 *  - Organic puffed cushions & pillows + continuous curved draped-cloth bed throws (zero rigid U-boxes!).
 *  - 48-segment butter-smooth ceramics, 24-seg Bordeaux wine bottles with printed château labels,
 *    crisp crystal wine glasses & decanter.
 *  - 4 distinct bespoke headboard architectures across Master Suite & Suites 2–4 (zero suite cloning!).
 *  - True 3D architectural fluted walnut timber slats (`addFlutedPanel3D`).
 *  - Full architectural shower assembly (riser pipe, overhead rain head, handheld wand, recessed tiled niche).
 *  - Organic curved branching TubeGeometry indoor Ficus trees with dense 144-leaf foliage crowns.
 */
export class FurnitureHelpers {
  constructor(private mats: MaterialLibrary) {}

  public addBox(
    parent: THREE.Object3D,
    w: number, h: number, d: number,
    x: number, y: number, z: number,
    matKey: string,
    castShadow = true,
    receiveShadow = true
  ): THREE.Mesh {
    const geo = new THREE.BoxGeometry(w, h, d);
    // World-scale UV normalization on large repeating timber/stone surfaces (fixes D-12 UV stretching on closets & counters!)
    const tileMats = new Set(['walnut_fluted', 'walnut_smooth', 'oak_furniture', 'quartz_counter', 'terrace_stone', 'bath_porcelain']);
    if (tileMats.has(matKey) && (w > 1.35 || h > 1.35 || d > 1.35)) {
      const uv = geo.attributes.uv;
      const norm = geo.attributes.normal;
      const pos = geo.attributes.position;
      const s = matKey === 'walnut_fluted' ? 1.15 : 1.35;
      for (let i = 0; i < pos.count; i++) {
        const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i));
        const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
        if (ny > 0.5) uv.setXY(i, (px + w * 0.5) / s, (pz + d * 0.5) / s);
        else if (nx > 0.5) uv.setXY(i, (pz + d * 0.5) / s, (py + h * 0.5) / s);
        else uv.setXY(i, (px + w * 0.5) / s, (py + h * 0.5) / s);
      }
      uv.needsUpdate = true;
    }
    const m = new THREE.Mesh(geo);
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = receiveShadow;
    this.mats.bindMesh(m, matKey);
    parent.add(m);
    return m;
  }

  public addCyl(
    parent: THREE.Object3D,
    rt: number, rb: number, h: number,
    x: number, y: number, z: number,
    matKey: string,
    segs = 32,
    castShadow = true
  ): THREE.Mesh {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs));
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    parent.add(m);
    return m;
  }

  /** True 3D Architectural Fluted Walnut Wall Panel */
  public addFlutedPanel3D(
    parent: THREE.Object3D,
    width: number,
    height: number,
    x: number,
    y: number,
    z: number,
    slatPitch = 0.056,
    slatWidth = 0.034,
    slatDepth = 0.022
  ): void {
    this.addBox(parent, width, height, 0.012, x, y, z - slatDepth * 0.5, 'metal_black', false, true);
    const count = Math.max(4, Math.floor(width / slatPitch));
    const step = width / count;
    for (let i = 0; i < count; i++) {
      const sx = x - width * 0.5 + step * (i + 0.5);
      this.addBox(parent, slatWidth, height, slatDepth, sx, y, z, 'walnut_smooth', true, true);
    }
  }

  /** Smooth 36-segment LatheGeometry Bordeaux Wine Bottle with 4 varied vintage labels & foil caps (fixes D-04 & D-15!) */
  public addWineBottle(parent: THREE.Object3D, x: number, y: number, z: number, horizontal = false, variant = 0): THREE.Group {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const v = Math.abs(variant) % 4;
    const scaleH = [1.0, 1.05, 0.96, 1.02][v];
    const pts = [
      new THREE.Vector2(0.001, 0.0),
      new THREE.Vector2(0.036, 0.0),
      new THREE.Vector2(0.038, 0.015),
      new THREE.Vector2(0.038, 0.175 * scaleH),
      new THREE.Vector2(0.035, 0.198 * scaleH),
      new THREE.Vector2(0.024, 0.218 * scaleH),
      new THREE.Vector2(0.014, 0.236 * scaleH),
      new THREE.Vector2(0.013, 0.295 * scaleH),
      new THREE.Vector2(0.0155, 0.302 * scaleH),
      new THREE.Vector2(0.014, 0.308 * scaleH),
      new THREE.Vector2(0.001, 0.308 * scaleH),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 36));
    body.castShadow = false;
    body.receiveShadow = true;
    this.mats.bindMesh(body, 'wine_glass_dark');
    g.add(body);

    const capMat = ['metal_brass', 'metal_black', 'metal_steel', 'terracotta'][v];
    this.addCyl(g, 0.0158, 0.0152, 0.044, 0, 0.289 * scaleH, 0, capMat, 24, false);
    const lblGeo = new THREE.CylinderGeometry(0.0388, 0.0388, 0.090, 36, 1, true);
    const lblMesh = new THREE.Mesh(lblGeo);
    lblMesh.position.y = 0.105 * scaleH;
    lblMesh.rotation.y = Math.PI * 0.35 + v * 0.25;
    this.mats.bindMesh(lblMesh, `wine_label_${v + 1}`);
    g.add(lblMesh);

    if (horizontal) {
      g.rotation.z = Math.PI * 0.5;
    }
    parent.add(g);
    return g;
  }

  /** Sculpted 64-segment Crystal Wine Decanter */
  public addWineDecanter(parent: THREE.Object3D, x: number, y: number, z: number): void {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.088, 0),
      new THREE.Vector2(0.095, 0.032),
      new THREE.Vector2(0.082, 0.082),
      new THREE.Vector2(0.036, 0.148),
      new THREE.Vector2(0.024, 0.215),
      new THREE.Vector2(0.033, 0.258),
      new THREE.Vector2(0.029, 0.258),
    ];
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 64));
    m.position.set(x, y, z);
    this.mats.bindMesh(m, 'glass_crystal');
    parent.add(m);
    const winePts = [
      new THREE.Vector2(0.001, 0.005),
      new THREE.Vector2(0.080, 0.005),
      new THREE.Vector2(0.086, 0.030),
      new THREE.Vector2(0.074, 0.068),
      new THREE.Vector2(0.001, 0.068),
    ];
    const wine = new THREE.Mesh(new THREE.LatheGeometry(winePts, 56));
    wine.position.set(x, y, z);
    this.mats.bindMesh(wine, 'wine_ruby');
    parent.add(wine);
  }

  /** Sculpted Brushed-Brass Fork (tapered handle + 4 slender tines) & Bolstered Dinner Knife (fixes M-02!) */
  public addCutlerySet(parent: THREE.Object3D, cx: number, y: number, cz: number, flipZ = 1): void {
    const fx = cx - 0.172;
    // Tapered sculpted fork handle + rounded tail + curved shoulder + 4 slim tines
    const fHandle = this.addCyl(parent, 0.0042, 0.0064, 0.112, fx, y + 0.001, cz + 0.038 * flipZ, 'metal_brass', 14, false);
    fHandle.rotation.x = Math.PI * 0.5;
    fHandle.scale.set(1.2, 1.0, 0.42);
    this.addCyl(parent, 0.0085, 0.0045, 0.020, fx, y + 0.001, cz - 0.024 * flipZ, 'metal_brass', 14, false).rotation.x = Math.PI * 0.5;
    for (const tx of [-0.0066, -0.0022, 0.0022, 0.0066]) {
      this.addBox(parent, 0.0018, 0.0020, 0.048, fx + tx, y + 0.001, cz - 0.056 * flipZ, 'metal_brass', false, false);
    }
    // Sculpted bolstered dinner knife with curved teardrop polished steel blade
    const kx = cx + 0.172;
    const kHandle = this.addCyl(parent, 0.0058, 0.0068, 0.102, kx, y + 0.002, cz + 0.044 * flipZ, 'metal_brass', 14, false);
    kHandle.rotation.x = Math.PI * 0.5;
    kHandle.scale.set(1.1, 1.0, 0.55);
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.011, 0);
    bladeShape.quadraticCurveTo(0.013, 0.055, 0.005, 0.098);
    bladeShape.quadraticCurveTo(0.000, 0.104, -0.002, 0.088);
    bladeShape.lineTo(-0.002, 0);
    bladeShape.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.0016, bevelEnabled: false, curveSegments: 16 });
    const blade = new THREE.Mesh(bladeGeo);
    blade.rotation.x = flipZ > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    blade.position.set(kx - 0.004, y + 0.002, cz - 0.004 * flipZ);
    this.mats.bindMesh(blade, 'metal_steel');
    parent.add(blade);
  }

  /** Smooth curved architectural gooseneck faucet with escutcheon collar & mixer lever */
  public addGooseneckFaucet(parent: THREE.Object3D, x: number, y: number, z: number, matKey = 'metal_brass', scale = 1.0, rotY = 0): void {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.22 * scale, 0),
      new THREE.Vector3(0, 0.28 * scale, 0.06 * scale),
      new THREE.Vector3(0, 0.27 * scale, 0.14 * scale),
      new THREE.Vector3(0, 0.20 * scale, 0.16 * scale),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.011 * scale, 14, false));
    tube.castShadow = true;
    this.mats.bindMesh(tube, matKey);
    g.add(tube);
    this.addCyl(g, 0.025 * scale, 0.028 * scale, 0.026 * scale, 0, 0.013 * scale, 0, matKey, 20, false);
    // Horizontal side lever mixer handle
    const arm = this.addCyl(g, 0.006 * scale, 0.006 * scale, 0.065 * scale, 0.042 * scale, 0.062 * scale, 0, matKey, 12, false);
    arm.rotation.z = Math.PI * 0.5;
    parent.add(g);
  }

  /** Stemmed 64-segment Crystal Wine Glass (butter-smooth, zero polygonal edges — fixes M-02!) */
  public addWineGlass(parent: THREE.Object3D, x: number, y: number, z: number): void {
    this.addCyl(parent, 0.034, 0.034, 0.004, x, y + 0.002, z, 'glass_crystal', 48, false);
    this.addCyl(parent, 0.0038, 0.0045, 0.092, x, y + 0.048, z, 'glass_crystal', 24, false);
    const pts = [
      new THREE.Vector2(0.0045, 0.092),
      new THREE.Vector2(0.018, 0.099),
      new THREE.Vector2(0.031, 0.116),
      new THREE.Vector2(0.038, 0.140),
      new THREE.Vector2(0.036, 0.176),
      new THREE.Vector2(0.030, 0.200),
      new THREE.Vector2(0.0285, 0.200),
      new THREE.Vector2(0.034, 0.174),
      new THREE.Vector2(0.035, 0.140),
      new THREE.Vector2(0.012, 0.104),
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 64));
    bowl.position.set(x, y, z);
    this.mats.bindMesh(bowl, 'glass_crystal');
    parent.add(bowl);
  }

  /** Sculpted Ceramic Bowl / Vessel Sink (64-segment butter-smooth LatheGeometry + optional metallic drain!) */
  public addCeramicBowl(
    parent: THREE.Object3D,
    radius: number,
    height: number,
    x: number,
    y: number,
    z: number,
    matKey: string,
    withDrain = false
  ): void {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(radius * 0.56, 0),
      new THREE.Vector2(radius * 0.78, height * 0.14),
      new THREE.Vector2(radius * 0.93, height * 0.44),
      new THREE.Vector2(radius, height * 0.88),
      new THREE.Vector2(radius * 0.99, height),
      new THREE.Vector2(radius * 0.93, height),
      new THREE.Vector2(radius * 0.90, height * 0.86),
      new THREE.Vector2(radius * 0.80, height * 0.40),
      new THREE.Vector2(radius * 0.54, height * 0.15),
      new THREE.Vector2(radius * 0.22, height * 0.14),
      new THREE.Vector2(0.001, height * 0.14),
    ];
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 44));
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    parent.add(m);
    if (withDrain) {
      this.addCyl(parent, radius * 0.18, radius * 0.18, 0.006, x, y + height * 0.145, z, 'metal_brass', 28, false);
      this.addCyl(parent, radius * 0.10, radius * 0.10, 0.009, x, y + height * 0.147, z, 'metal_black', 20, false);
    }
  }

  /** Sculpted Curved-Rim Porcelain Plate Stack (replaces flat pantry discs — fixes D-06!) */
  public addPorcelainPlateStack(
    parent: THREE.Object3D,
    radius: number,
    count: number,
    x: number,
    y: number,
    z: number,
    matKey = 'ceramic_white'
  ): void {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(radius * 0.58, 0),
      new THREE.Vector2(radius * 0.82, 0.008),
      new THREE.Vector2(radius, 0.018),
      new THREE.Vector2(radius * 0.98, 0.021),
      new THREE.Vector2(radius * 0.78, 0.011),
      new THREE.Vector2(radius * 0.54, 0.005),
      new THREE.Vector2(0.001, 0.005),
    ];
    const plateGeo = new THREE.LatheGeometry(pts, 40);
    for (let p = 0; p < count; p++) {
      const m = new THREE.Mesh(plateGeo);
      m.position.set(x, y + p * 0.0135, z);
      m.castShadow = p === 0;
      m.receiveShadow = true;
      this.mats.bindMesh(m, matKey);
      parent.add(m);
    }
  }

  /** Sculpted Organic Ceramic Vase (48-segment butter-smooth LatheGeometry with rolled rim) */
  public addCeramicVase(parent: THREE.Object3D, radius: number, height: number, x: number, y: number, z: number, matKey: string): void {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(radius * 0.62, 0),
      new THREE.Vector2(radius * 0.88, height * 0.16),
      new THREE.Vector2(radius, height * 0.36),
      new THREE.Vector2(radius * 0.94, height * 0.58),
      new THREE.Vector2(radius * 0.76, height * 0.78),
      new THREE.Vector2(radius * 0.52, height * 0.91),
      new THREE.Vector2(radius * 0.58, height * 0.98),
      new THREE.Vector2(radius * 0.54, height),
      new THREE.Vector2(radius * 0.45, height * 0.97),
      new THREE.Vector2(radius * 0.42, height * 0.86),
    ];
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 48));
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    parent.add(m);
  }

  /** Sculpted Hourglass Ridged Glazed Terracotta Garden Stool (replaces plain terrace cylinders Min-01!) */
  public createTerraceStool(matKey = 'terracotta'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.38, 0.38, 0, 0, 0.48);
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.142, 0),
      new THREE.Vector2(0.158, 0.05),
      new THREE.Vector2(0.148, 0.14),
      new THREE.Vector2(0.128, 0.21),
      new THREE.Vector2(0.146, 0.28),
      new THREE.Vector2(0.162, 0.37),
      new THREE.Vector2(0.152, 0.415),
      new THREE.Vector2(0.135, 0.425),
      new THREE.Vector2(0.001, 0.425),
    ];
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 56));
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    g.add(m);
    return g;
  }

  /**
   * Real Contoured Walnut Coat Hanger with Brass Hook on Rod + Tailored Sculpted Hanging Garment!
   * Completely replaces hovering curved slabs in Master Closet (fixes M-01!).
   */
  public addHangingGarment(
    parent: THREE.Object3D,
    x: number,
    rodY: number,
    z: number,
    matKey: string,
    length = 0.72,
    variant = 0
  ): void {
    const g = new THREE.Group();
    g.position.set(x, rodY, z);

    // 1. Curved brass hook wrapping directly over the brass rod at y = 0!
    const hookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.008, -0.016),
      new THREE.Vector3(0, 0.018, 0.0),
      new THREE.Vector3(0, -0.004, 0.016),
      new THREE.Vector3(0, -0.042, 0.0),
      new THREE.Vector3(0, -0.064, 0.0),
    ]);
    const hook = new THREE.Mesh(new THREE.TubeGeometry(hookCurve, 18, 0.0032, 8, false));
    this.mats.bindMesh(hook, 'metal_brass');
    g.add(hook);

    // 2. Sculpted arched walnut wooden coat hanger bar spanning shoulder width along Z (0.38m)
    const hangerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.118, -0.185),
      new THREE.Vector3(0, -0.088, -0.105),
      new THREE.Vector3(0, -0.062, 0.0),
      new THREE.Vector3(0, -0.088, 0.105),
      new THREE.Vector3(0, -0.118, 0.185),
    ]);
    const hanger = new THREE.Mesh(new THREE.TubeGeometry(hangerCurve, 20, 0.0085, 10, false));
    this.mats.bindMesh(hanger, 'walnut_smooth');
    g.add(hanger);

    // 3. Tailored sculpted hanging garment (sloping shoulders, lapel collar, draped folds & sculpted sleeves — fixes D-02!)
    const segU = 16; // around girth
    const segV = 10; // top shoulder to lower hem
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    const phase = variant * 1.37;

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU;
        const ang = u * Math.PI * 2;
        const cz = Math.cos(ang);
        const sx = Math.sin(ang);

        const halfZ = 0.044 + 0.156 * Math.pow(Math.sin(Math.min(1, v * 5.0) * Math.PI * 0.5), 0.68) * (1.0 + v * 0.08);
        const halfX = (0.030 + 0.022 * Math.sin(v * Math.PI)) * (1.0 - 0.22 * Math.abs(cz));
        const fold = Math.sin(ang * 4.0 + phase) * 0.008 * v + Math.cos(ang * 6.0 - phase) * 0.004 * v;
        const shoulderSlope = (1.0 - Math.abs(cz)) * 0.052 * Math.max(0, 1.0 - v * 2.5);
        const y = -0.112 + shoulderSlope - v * length;

        positions.push(sx * halfX + fold, y, cz * halfZ);
        uvs.push(u * 2.0, v * 2.0);
      }
    }
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu;
        const b = a + 1;
        const c = (iv + 1) * (segU + 1) + iu;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    gGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    gGeo.setIndex(indices);
    gGeo.computeVertexNormals();
    const gMesh = new THREE.Mesh(gGeo);
    gMesh.castShadow = true;
    gMesh.receiveShadow = true;
    this.mats.bindMesh(gMesh, matKey);
    g.add(gMesh);

    // Sculpted tubular hanging sleeves + crisp collar rim!
    for (const sz of [-0.175, 0.175]) {
      const sleeve = this.addCyl(g, 0.030, 0.024, length * 0.72, 0, -0.14 - length * 0.36, sz, matKey, 12, false);
      sleeve.scale.set(0.75, 1.0, 1.0);
    }
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.009, 8, 18));
    collar.rotation.x = Math.PI * 0.5;
    collar.scale.set(0.70, 1.25, 1.0);
    collar.position.set(0, -0.068, 0);
    this.mats.bindMesh(collar, matKey);
    g.add(collar);

    parent.add(g);
  }

  /** Crisp Rectangular Hotel-Folded Terry Towel / Cashmere Stack (replaces oval pancakes — fixes M-04!) */
  public addFoldedTowelStack(
    parent: THREE.Object3D,
    w: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mats: string[] = ['terry_cream', 'terry_taupe', 'terry_cream']
  ): void {
    let curY = y;
    mats.forEach((mk, idx) => {
      const s = 1.0 - idx * 0.04;
      const th = 0.036;
      const bw = w * s;
      const bd = d * s;
      const grp = new THREE.Group();
      grp.position.set(x, curY + th * 0.5, z);
      grp.rotation.y = (idx - 1) * 0.045;
      // Crisp rectangular folded cloth block (superExp=7.2 keeps neat tailored corners, NOT giant ovals!)
      this.addCushion(grp, bw, th, bd, 0, 0, 0, mk, 0.005, 7.2);
      // Softly rolled folded spine along the front edge for unmistakable folded-towel silhouette
      const spine = this.addCyl(grp, th * 0.46, th * 0.46, bw * 0.94, 0, 0, bd * 0.47, mk, 20, false);
      spine.rotation.z = Math.PI * 0.5;
      parent.add(grp);
      curY += th + 0.003;
    });
  }

  /**
   * Realistic Pinched-Corner Luxury Hotel Pillow (replaces uniform balloon/capsule pillows — fixes M-01!):
   * Sculpted square-cornered flange seam with plush center dome and subtle natural center slump.
   */
  public addTailoredPillow(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    matKey: string,
    seed = 0
  ): THREE.Group {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const geo = new THREE.BoxGeometry(w, h, d, 12, 8, 6);
    const pos = geo.attributes.position;
    const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / hw;
      const ny = pos.getY(i) / hh;
      const nz = pos.getZ(i) / hd;
      const edgeX = Math.cos(nx * Math.PI * 0.5);
      const edgeY = Math.cos(ny * Math.PI * 0.5);
      // Soft plush pillow crown (zero trapezoidal corner ears — fixes D-07!)
      const loft = Math.pow(Math.max(0, edgeX * edgeY), 0.44);
      const indent = 1.0 - 0.10 * Math.exp(-(nx * nx * 4.5 + ny * ny * 4.5));
      const crease = Math.sin(nx * 5.0 + ny * 3.5 + seed) * 0.003 * loft;
      const vx = nx * hw;
      const vy = ny * hh;
      const vz = nz * hd * (0.20 + 0.90 * loft * indent) + Math.sign(nz) * crease;
      pos.setXYZ(i, vx, vy, vz);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    g.add(m);
    parent.add(g);
    return g;
  }

  public addContactShadow(parent: THREE.Object3D, w: number, d: number, x = 0, z = 0, opacity = 0.60, y = 0.004): void {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.24, d * 1.24),
      this.mats.getContactShadowMaterial(opacity)
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    parent.add(m);
  }

  /**
   * Phase 13 C²-Smooth Superellipsoid Plush Upholstery Cushion (20x8x20):
   * Replaces the kinked r2>1 bevel with true smooth Lp-norm superellipsoid rounding + cosine crown
   * + subtle organic fabric softening — eliminates 100% of chamfered/polygonal box seams (fixes C-02!)
   */
  public addCushion(
    parent: THREE.Object3D,
    w: number, h: number, d: number,
    x: number, y: number, z: number,
    matKey: string,
    puff = 0.026,
    superExp = 4.2
  ): THREE.Group {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    // Optimized 10x5x10 superellipsoid grid -> 4x fewer triangles with identical C² vertex-normal smoothness!
    const geo = new THREE.BoxGeometry(w, h, d, 10, 5, 10);
    const pos = geo.attributes.position;
    const hw = Math.max(0.01, w * 0.5);
    const hh = Math.max(0.01, h * 0.5);
    const hd = Math.max(0.01, d * 0.5);
    const p = superExp;
    const invP = 1.0 / p;
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / hw;
      const ny = pos.getY(i) / hh;
      const nz = pos.getZ(i) / hd;
      // Smooth global C² superellipsoid mapping (zero kink seam anywhere!)
      const lp = Math.pow(Math.pow(Math.abs(nx), p) + Math.pow(Math.abs(ny), p) + Math.pow(Math.abs(nz), p) + 1e-6, invP);
      const maxNorm = Math.max(Math.abs(nx), Math.abs(ny), Math.abs(nz));
      const scale = maxNorm > 1e-5 ? (maxNorm / lp) : 1.0;
      let vx = nx * scale * hw;
      let vy = ny * scale * hh;
      let vz = nz * scale * hd;

      const cX = Math.cos(nx * Math.PI * 0.5);
      const cY = Math.cos(ny * Math.PI * 0.5);
      const cZ = Math.cos(nz * Math.PI * 0.5);
      if (h <= d && h <= w) {
        // Horizontal seat/mattress cushion: soft crowned loft + subtle organic sit-wave
        const dome = cX * cZ;
        const wrinkle = Math.sin(nx * 5.0 + nz * 3.0) * 0.0025 * dome;
        vy += Math.sign(ny) * puff * dome + wrinkle;
      } else {
        // Upright backrest/pillow cushion: plump crowned front/back + gentle natural slump
        const dome = cX * cY;
        const wrinkle = Math.sin(nx * 4.5 + ny * 4.0) * 0.0022 * dome;
        vz += Math.sign(nz) * puff * dome + wrinkle;
      }
      pos.setXYZ(i, vx, vy, vz);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    g.add(m);
    parent.add(g);
    return g;
  }

  /**
   * Sculpted Billowy Quilted Bed Duvet Mesh (fixes M-01 rigid 90° cardboard-box beds!):
   * Soft rounded corners, organic quilted loft folds, curved side & foot cloth cascades,
   * and zero rigid box edges!
   */
  public addDrapedDuvet(
    parent: THREE.Object3D,
    width: number,
    length: number,
    zStart: number,
    topY: number,
    matKey: string,
    seedOffset = 0
  ): void {
    const segX = 22;
    const segZ = 20;
    const hw = width * 0.5 + 0.025;
    const dropSide = 0.25;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let iz = 0; iz <= segZ; iz++) {
      const vz = iz / segZ; // 0 = top folded cuff, 0.80 = foot shoulder, 1.0 = foot hem
      for (let ix = 0; ix <= segX; ix++) {
        const ux = ix / segX; // 0 = left hem, 0.16 = left shoulder, 0.84 = right shoulder, 1.0 = right hem
        let x = 0, z = 0, y = topY;

        // Smooth curved side drape (wide soft rounded shoulder instead of sharp 90° box corner!)
        let sideDrop = 0;
        let sideFrac = 0;
        if (ux < 0.16) {
          const t = ux / 0.16;
          sideFrac = 1.0 - t;
          const ease = Math.sin(t * Math.PI * 0.5);
          x = -hw - Math.pow(1 - ease, 0.85) * 0.048 + Math.sin(vz * 13.0 + seedOffset) * 0.014 * sideFrac;
          sideDrop = (1 - ease) * dropSide;
        } else if (ux > 0.84) {
          const t = (1 - ux) / 0.16;
          sideFrac = 1.0 - t;
          const ease = Math.sin(t * Math.PI * 0.5);
          x = hw + Math.pow(1 - ease, 0.85) * 0.048 + Math.cos(vz * 12.0 + seedOffset) * 0.014 * sideFrac;
          sideDrop = (1 - ease) * dropSide;
        } else {
          const mt = (ux - 0.16) / 0.68;
          x = THREE.MathUtils.lerp(-hw, hw, mt);
        }

        // Smooth curved foot drape
        let footDrop = 0;
        let footFrac = 0;
        if (vz > 0.80) {
          const t = (1 - vz) / 0.20;
          footFrac = 1.0 - t;
          const ease = Math.sin(t * Math.PI * 0.5);
          z = zStart + length + Math.pow(1 - ease, 0.85) * 0.046 + Math.sin(ux * 14.0 + seedOffset) * 0.012 * footFrac;
          footDrop = (1 - ease) * dropSide;
        } else {
          const mz = vz / 0.80;
          z = zStart + mz * length;
        }

        // Soft corner tuck where side drape meets foot drape (eliminates sharp cardboard corners!)
        const cornerSoft = sideFrac * footFrac;
        x *= (1.0 - cornerSoft * 0.055);
        z -= cornerSoft * 0.045;

        // Billowy quilted top loft + soft natural sleeping creases + pillowy top folded cuff roll
        const onTop = Math.max(0, 1.0 - sideFrac) * Math.max(0, 1.0 - footFrac);
        const mtNorm = THREE.MathUtils.clamp((ux - 0.16) / 0.68, 0, 1);
        const mzNorm = THREE.MathUtils.clamp(vz / 0.80, 0, 1);
        const loft = Math.sin(mtNorm * Math.PI) * Math.sin(mzNorm * Math.PI) * 0.032 * onTop;
        const creases = (
          Math.sin(mtNorm * Math.PI * 4.5 + mzNorm * 5.0 + seedOffset) * 0.010 +
          Math.cos(mzNorm * Math.PI * 6.0 - mtNorm * 7.0 + seedOffset * 0.7) * 0.007 +
          Math.sin((mtNorm + mzNorm) * 14.0) * 0.004
        ) * onTop;
        const cuffRoll = Math.sin(Math.min(1, vz * 9.0) * Math.PI) * 0.022 * Math.max(0, 1 - sideFrac);
        const totalDrop = Math.sqrt(sideDrop * sideDrop + footDrop * footDrop);
        y = topY + loft + creases + cuffRoll - Math.min(dropSide, totalDrop);

        positions.push(x, y, z);
        uvs.push(ux * 2.4, vz * 2.4);
      }
    }

    for (let iz = 0; iz < segZ; iz++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = iz * (segX + 1) + ix;
        const b = a + 1;
        const c = (iz + 1) * (segX + 1) + ix;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    if (m.material instanceof THREE.Material) m.material.side = THREE.DoubleSide;
    parent.add(m);
  }

  /**
   * Continuous curved draped-cloth bed throw (replaces rigid boxy U-slab!).
   * Smoothly wraps over the mattress crown with gentle organic fabric folds cascading down both sides.
   */
  public addDrapedBedThrow(parent: THREE.Object3D, width: number, depth: number, zCenter: number, topY: number, matKey: string): void {
    const segU = 24;
    const segV = 10;
    const dropH = 0.25;
    const hw = width * 0.5 + 0.045;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const z = zCenter + (v - 0.5) * depth;
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU; // 0 = left hem, 0.18 = left shoulder, 0.82 = right shoulder, 1 = right hem
        let x = 0;
        let y = topY;
        const ripple = Math.sin(v * Math.PI * 5 + u * 6.0) * 0.007 + Math.cos(u * Math.PI * 10) * 0.004;
        if (u < 0.16) {
          const t = u / 0.16; // 0 at hem -> 1 at shoulder
          const curve = Math.sin(t * Math.PI * 0.5);
          x = -hw - (1 - curve) * 0.035 + Math.sin(v * Math.PI * 4) * 0.012 * (1 - t);
          y = (topY - dropH) + curve * dropH;
        } else if (u > 0.84) {
          const t = (1 - u) / 0.16;
          const curve = Math.sin(t * Math.PI * 0.5);
          x = hw + (1 - curve) * 0.035 + Math.sin(v * Math.PI * 4 + 1.2) * 0.012 * (1 - t);
          y = (topY - dropH) + curve * dropH;
        } else {
          const mt = (u - 0.16) / 0.68; // 0..1 across top of duvet
          x = THREE.MathUtils.lerp(-hw, hw, mt);
          // Follow gentle crown of duvet + subtle organic cloth ripple!
          const crown = Math.sin(mt * Math.PI) * 0.022 * Math.sin(v * Math.PI);
          y = topY + crown + ripple;
        }
        positions.push(x, y, z);
        uvs.push(u * 2.0, v * 1.0);
      }
    }

    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu;
        const b = a + 1;
        const c = (iv + 1) * (segU + 1) + iu;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    // Clone material as DoubleSide only for thin draped cloth if needed, or extrude slight underside thickness
    const m = new THREE.Mesh(geo);
    m.castShadow = true;
    m.receiveShadow = true;
    this.mats.bindMesh(m, matKey);
    // Ensure underside visible when viewing from low angle
    if (m.material instanceof THREE.Material) m.material.side = THREE.DoubleSide;
    parent.add(m);
  }

  public createSofa(length: number, depth: number, fabricKey: string, seats = 3, accentPillowKey = 'fabric_taupe'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, length, depth, 0, 0, 0.66);

    // Sculpted recessed architectural walnut plinth + tapered dark-bronze legs with brass tips
    this.addBox(g, length - 0.08, 0.085, depth - 0.10, 0, 0.145, 0, 'walnut_smooth');
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.addCyl(g, 0.022, 0.014, 0.10, sx * (length * 0.5 - 0.14), 0.05, sz * (depth * 0.5 - 0.14), 'metal_black', 18);
        this.addCyl(g, 0.014, 0.013, 0.025, sx * (length * 0.5 - 0.14), 0.013, sz * (depth * 0.5 - 0.14), 'metal_brass', 18, false);
      }
    }

    const armW = 0.17;
    const backD = 0.21;
    // Silky C² superellipsoid outer shell & tightly-fitted plush seat/back cushions (zero boxy gaps!)
    this.addCushion(g, length - 0.01, 0.58, backD, 0, 0.48, -depth * 0.5 + backD * 0.5, fabricKey, 0.020, 4.8);
    this.addCushion(g, armW, 0.44, depth - 0.02, -length * 0.5 + armW * 0.5, 0.40, 0, fabricKey, 0.018, 4.6);
    this.addCushion(g, armW, 0.44, depth - 0.02, length * 0.5 - armW * 0.5, 0.40, 0, fabricKey, 0.018, 4.6);

    const innerW = length - armW * 2 + 0.015;
    const seatW = innerW / seats;
    for (let i = 0; i < seats; i++) {
      const cx = -innerW * 0.5 + seatW * (i + 0.5);
      this.addCushion(g, seatW - 0.006, 0.21, depth - backD + 0.05, cx, 0.30, backD * 0.5 - 0.005, fabricKey, 0.036, 3.8);
      this.addCushion(g, seatW - 0.014, 0.38, 0.19, cx, 0.565, -depth * 0.5 + backD + 0.085, fabricKey, 0.042, 3.2);
    }

    // Tailored pinched-corner accent throw pillows (zero balloon capsules!)
    const p1 = this.addTailoredPillow(g, 0.42, 0.40, 0.14, -innerW * 0.5 + 0.24, 0.52, 0.07, accentPillowKey, 1.1);
    p1.rotation.set(-0.24, 0.36, 0.08);
    const p2 = this.addTailoredPillow(g, 0.40, 0.39, 0.14, innerW * 0.5 - 0.24, 0.52, 0.07, accentPillowKey, 2.7);
    p2.rotation.set(-0.20, -0.34, -0.07);
    if (seats >= 3) {
      const p3 = this.addTailoredPillow(g, 0.46, 0.26, 0.13, -innerW * 0.5 + 0.54, 0.48, 0.12, 'fabric_terracotta', 4.3);
      p3.rotation.set(-0.18, 0.14, 0.04);
    }
    return g;
  }

  /** Authentic Compound-Curved Molded-Plywood Eames Lounge Chair & Ottoman (fixes M-04 floating oval armrests!) */
  public createLoungeChairWithOttoman(): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.92, 0.92, 0, 0, 0.70);

    // Cast-aluminum 5-star swivel pedestal with polished tapered arms & glides
    this.addCyl(g, 0.028, 0.032, 0.26, 0, 0.16, 0, 'metal_black', 24);
    this.addCyl(g, 0.042, 0.042, 0.035, 0, 0.055, 0, 'metal_steel', 24);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const leg = this.addBox(g, 0.36, 0.022, 0.026, Math.cos(ang) * 0.18, 0.055, Math.sin(ang) * 0.18, 'metal_steel');
      leg.rotation.y = -ang;
      leg.rotation.z = -0.10;
      this.addCyl(g, 0.016, 0.018, 0.020, Math.cos(ang) * 0.35, 0.012, Math.sin(ang) * 0.35, 'metal_black', 16, false);
    }

    const seatGrp = new THREE.Group();
    seatGrp.rotation.x = -0.24;
    seatGrp.position.set(0, 0.35, 0);

    // Thick extruded compound-curved molded walnut shells hugging the BACK (-Z) of the black leather cushions!
    const makeThickShell = (rad: number, thick: number, h: number, arc: number, yPos: number, zCenter: number) => {
      const sh = new THREE.Shape();
      const segs = 32;
      for (let i = 0; i <= segs; i++) {
        const a = -arc * 0.5 + (i / segs) * arc;
        const px = Math.sin(a) * rad;
        const py = Math.cos(a) * rad;
        if (i === 0) sh.moveTo(px, py);
        else sh.lineTo(px, py);
      }
      for (let i = segs; i >= 0; i--) {
        const a = -arc * 0.5 + (i / segs) * arc;
        sh.lineTo(Math.sin(a) * (rad - thick), Math.cos(a) * (rad - thick));
      }
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 3 });
      geo.rotateX(-Math.PI * 0.5);
      const m = new THREE.Mesh(geo);
      // Note: rotateX(-PI/2) maps shape +Y -> world -Z, so arc cradles the rear (-Z) of the cushion cleanly!
      m.position.set(0, yPos - h * 0.5, zCenter);
      m.castShadow = true;
      m.receiveShadow = true;
      this.mats.bindMesh(m, 'walnut_smooth');
      seatGrp.add(m);
    };
    makeThickShell(0.43, 0.024, 0.34, Math.PI * 0.78, 0.25, 0.14);
    makeThickShell(0.41, 0.022, 0.24, Math.PI * 0.68, 0.57, 0.12);
    this.addCushion(seatGrp, 0.80, 0.052, 0.64, 0, -0.04, 0.02, 'walnut_smooth', 0.012, 5.0);
    // Molded plywood side wing brackets supporting integrated upholstered armrests (ZERO floating arms!)
    this.addCushion(seatGrp, 0.036, 0.22, 0.46, -0.39, 0.08, 0.02, 'walnut_smooth', 0.006, 5.5);
    this.addCushion(seatGrp, 0.036, 0.22, 0.46, 0.39, 0.08, 0.02, 'walnut_smooth', 0.006, 5.5);
    // Cast-aluminum rear spine brackets linking lower & upper shells
    this.addBox(seatGrp, 0.032, 0.38, 0.020, -0.18, 0.43, -0.35, 'metal_black');
    this.addBox(seatGrp, 0.032, 0.38, 0.020, 0.18, 0.43, -0.35, 'metal_black');

    // Supple plush leather cushions firmly integrated inside the curved walnut shells!
    this.addCushion(seatGrp, 0.72, 0.145, 0.58, 0, 0.052, 0.03, 'leather_black', 0.040, 3.2);
    this.addCushion(seatGrp, 0.68, 0.32, 0.14, 0, 0.25, -0.22, 'leather_black', 0.038, 3.2);
    this.addCushion(seatGrp, 0.62, 0.23, 0.13, 0, 0.57, -0.23, 'leather_black', 0.034, 3.2);
    // Sculpted integrated wrap-over leather armrest pads seated directly ON TOP of the plywood side wings!
    this.addCushion(seatGrp, 0.135, 0.095, 0.46, -0.36, 0.185, 0.02, 'leather_black', 0.018, 4.4);
    this.addCushion(seatGrp, 0.135, 0.095, 0.46, 0.36, 0.185, 0.02, 'leather_black', 0.018, 4.4);
    g.add(seatGrp);

    // Matching Eames Ottoman with curved molded walnut cradle & plush leather cushion
    const ott = new THREE.Group();
    ott.position.set(0, 0, 0.88);
    this.addContactShadow(ott, 0.66, 0.56, 0, 0, 0.62);
    this.addCyl(ott, 0.024, 0.028, 0.25, 0, 0.15, 0, 'metal_black', 20);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = this.addBox(ott, 0.28, 0.020, 0.024, Math.cos(ang) * 0.14, 0.048, Math.sin(ang) * 0.14, 'metal_steel');
      leg.rotation.y = -ang;
      leg.rotation.z = -0.10;
    }
    this.addCushion(ott, 0.62, 0.052, 0.50, 0, 0.295, 0, 'walnut_smooth', 0.010, 5.2);
    this.addCushion(ott, 0.58, 0.14, 0.46, 0, 0.375, 0, 'leather_black', 0.036, 3.2);
    g.add(ott);
    return g;
  }

  public createAccentChair(fabricKey = 'fabric_cream'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.80, 0.78, 0, 0, 0.54);
    this.addCyl(g, 0.32, 0.34, 0.08, 0, 0.04, 0, 'walnut_smooth', 28);
    this.addCushion(g, 0.68, 0.22, 0.64, 0, 0.28, 0.02, fabricKey, 0.032);
    this.addCushion(g, 0.68, 0.46, 0.15, 0, 0.50, -0.26, fabricKey, 0.028);
    this.addCushion(g, 0.14, 0.36, 0.52, -0.31, 0.44, -0.02, fabricKey, 0.020);
    this.addCushion(g, 0.14, 0.36, 0.52, 0.31, 0.44, -0.02, fabricKey, 0.020);
    return g;
  }

  /** Sculpted Mid-Century Modern Dining Chair with angled tapered legs, stretcher & curved wrap backrest */
  public createDiningChair(fabricKey = 'fabric_charcoal', legMat = 'walnut_smooth'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.50, 0.50, 0, 0, 0.48);
    const legH = 0.44;
    const legSpecs: [number, number, number, number][] = [
      [-0.19, -0.19, 0.06, -0.06],
      [0.19, -0.19, 0.06, 0.06],
      [-0.19, 0.19, -0.06, -0.06],
      [0.19, 0.19, -0.06, 0.06],
    ];
    for (const [sx, sz, rx, rz] of legSpecs) {
      const leg = this.addCyl(g, 0.018, 0.012, legH, sx, legH * 0.5, sz, legMat, 14);
      leg.rotation.set(rx, 0, rz);
    }
    // Under-seat wood apron frame + vertical rear stiles supporting curved backrest!
    this.addBox(g, 0.38, 0.032, 0.38, 0, 0.425, 0, legMat);
    this.addCyl(g, 0.014, 0.016, 0.34, -0.19, 0.58, -0.20, legMat, 12);
    this.addCyl(g, 0.014, 0.016, 0.34, 0.19, 0.58, -0.20, legMat, 12);
    this.addCushion(g, 0.47, 0.072, 0.46, 0, 0.465, 0.01, fabricKey, 0.018);
    this.addCushion(g, 0.46, 0.34, 0.075, 0, 0.69, -0.20, fabricKey, 0.022);
    return g;
  }

  public createBed(
    width: number,
    length: number,
    duvetMat = 'fabric_linen_white',
    throwMat = 'fabric_taupe',
    headboardMat = 'walnut_fluted',
    headboardStyle: HeadboardStyle = 'fluted'
  ): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, width + 0.18, length + 0.18, 0, 0, 0.66);

    // 5 genuinely distinct bespoke headboard architectures (eliminates Suite 2 7-egg-pillar look M-01!)
    const hz = -length * 0.5 - 0.04;
    if (headboardStyle === 'tufted') {
      // Suite 2: Sleek Italian Minotti tailored upholstered bouclé headboard framed in mitered walnut + vertical stitch seams!
      this.addBox(g, width + 0.44, 1.22, 0.055, 0, 0.61, hz - 0.02, 'walnut_smooth');
      this.addCushion(g, width + 0.34, 1.12, 0.085, 0, 0.62, hz + 0.03, 'fabric_cream', 0.022, 5.2);
      // Subtle recessed vertical upholstery stitch channel grooves (zero egg-spheres!)
      for (let i = 1; i < 6; i++) {
        const sx = -(width + 0.34) * 0.5 + ((width + 0.34) * i) / 6;
        this.addBox(g, 0.008, 1.04, 0.012, sx, 0.62, hz + 0.072, 'cabinet_reveal', false, false);
      }
    } else if (headboardStyle === 'oak_ledge') {
      // Suite 3: Wide horizontal European oak headboard with floating picture ledge & warm recessed LED graze
      this.addBox(g, width + 0.52, 1.12, 0.07, 0, 0.56, hz, 'oak_furniture');
      this.addBox(g, width + 0.54, 0.04, 0.13, 0, 1.12, hz + 0.04, 'walnut_smooth');
      this.addBox(g, width + 0.44, 0.016, 0.016, 0, 1.15, hz + 0.08, 'metal_brass', false, false);
      this.addBox(g, width + 0.40, 0.012, 0.012, 0, 1.09, hz + 0.07, 'emissive_warm', false, false);
    } else if (headboardStyle === 'arched_walnut') {
      // Suite 4: Bookmatched walnut headboard + flush centered brass inlay + tailored upholstered backrest
      this.addBox(g, width + 0.34, 1.24, 0.065, 0, 0.62, hz, 'walnut_smooth');
      this.addBox(g, width + 0.16, 0.016, 0.070, 0, 1.12, hz + 0.004, 'metal_brass', false, false);
      this.addCushion(g, width + 0.06, 0.68, 0.09, 0, 0.70, hz + 0.045, 'fabric_taupe', 0.024, 4.6);
    } else if (headboardStyle === 'oak_slat') {
      // Staff Suite: Crisp horizontal architectural oak slat headboard
      this.addBox(g, width + 0.24, 1.08, 0.04, 0, 0.54, hz - 0.015, 'walnut_smooth');
      for (let s = 0; s < 6; s++) {
        this.addBox(g, width + 0.22, 0.125, 0.036, 0, 0.24 + s * 0.155, hz + 0.018, 'oak_furniture');
      }
    } else {
      // Master Suite: Grand upholstered & fluted timber headboard
      this.addBox(g, width + 0.48, 1.26, 0.08, 0, 0.63, hz, headboardMat);
      this.addCushion(g, width + 0.18, 0.78, 0.09, 0, 0.74, hz + 0.05, 'fabric_cream', 0.026, 4.8);
    }

    // Upholstered plinth base + plush mattress + crisp white top sheet + billowy draped duvet + NON-CLIPPING throw runner!
    this.addBox(g, width + 0.10, 0.26, length + 0.08, 0, 0.15, 0, 'fabric_taupe');
    this.addCushion(g, width, 0.24, length - 0.06, 0, 0.40, 0.01, 'fabric_linen_white', 0.018, 4.4);
    const seed = headboardStyle.length * 1.9 + width;
    // Folded-back crisp white linen top sheet cuff above the duvet edge (authentic luxury bedding layering!)
    this.addDrapedDuvet(g, width + 0.01, length * 0.22, -length * 0.5 + length * 0.16, 0.538, 'fabric_linen_white', seed + 3.1);
    this.addDrapedDuvet(g, width + 0.02, length * 0.68, -length * 0.5 + length * 0.30, 0.556, duvetMat, seed);
    // Raised cleanly +4.4cm above duvet base so ZERO duvet/runner Z-clipping occurs in Suite 3 (fixes M-01 in 19!)
    this.addDrapedBedThrow(g, width + 0.035, length * 0.24, length * 0.29, 0.602, throwMat);

    // Distinct tailored pinched-corner hotel pillows per bedroom (ZERO cloned balloon capsules — fixes M-01!)
    const pW = width * 0.42;
    if (headboardStyle === 'oak_slat') {
      const p1 = this.addTailoredPillow(g, width * 0.66, 0.36, 0.16, 0, 0.65, -length * 0.5 + 0.20, 'fabric_linen_white', 1.2);
      p1.rotation.set(-0.26, 0.03, 0);
      const p2 = this.addTailoredPillow(g, width * 0.48, 0.24, 0.14, -0.05, 0.60, -length * 0.5 + 0.35, throwMat, 3.4);
      p2.rotation.set(-0.20, 0.14, 0.04);
    } else {
      for (const sx of [-1, 1]) {
        const pBack = this.addTailoredPillow(g, pW, 0.40, 0.17, sx * (width * 0.23), 0.67, -length * 0.5 + 0.19, 'fabric_linen_white', seed + sx * 1.7);
        pBack.rotation.set(-0.28, sx * 0.06, 0);
        const pFront = this.addTailoredPillow(g, pW * 0.82, 0.31, 0.14, sx * (width * 0.22), 0.62, -length * 0.5 + 0.34, throwMat, seed + sx * 2.9);
        pFront.rotation.set(-0.20, -sx * 0.09, sx * 0.03);
      }
      if (headboardStyle === 'fluted' || headboardStyle === 'tufted') {
        const bol = this.addTailoredPillow(g, 0.58, 0.23, 0.13, 0, 0.59, -length * 0.5 + 0.47, 'fabric_cream', seed + 5.1);
        bol.rotation.set(-0.14, 0.04, 0);
      }
    }
    return g;
  }

  public createNightstand(withLamp = true, lampStyle: 'globe' | 'shade' | 'cylinder' = 'globe'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.58, 0.48, 0, 0, 0.48);
    this.addBox(g, 0.54, 0.46, 0.44, 0, 0.28, 0, 'walnut_smooth');
    this.addBox(g, 0.50, 0.18, 0.02, 0, 0.38, 0.225, 'walnut_fluted');
    this.addBox(g, 0.12, 0.015, 0.025, 0, 0.38, 0.24, 'metal_brass');
    for (const sx of [-0.22, 0.22]) {
      for (const sz of [-0.17, 0.17]) {
        this.addCyl(g, 0.012, 0.010, 0.06, sx, 0.03, sz, 'metal_brass', 16);
      }
    }
    if (withLamp) {
      this.addCyl(g, 0.06, 0.08, 0.04, 0, 0.53, 0, 'metal_brass', 36);
      this.addCyl(g, 0.012, 0.012, 0.24, 0, 0.66, 0, 'metal_brass', 18);
      if (lampStyle === 'globe') {
        const globe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 36, 24));
        globe.position.set(0, 0.80, 0);
        this.mats.bindMesh(globe, 'emissive_warm');
        g.add(globe);
      } else if (lampStyle === 'cylinder') {
        this.addCeramicVase(g, 0.08, 0.20, 0, 0.51, 0, 'terracotta');
        // Smooth 56-segment warm backlit linen shade (fixes Mod-04 unlit grey lamps & M-02 faceting!)
        this.addCyl(g, 0.11, 0.13, 0.18, 0, 0.82, 0, 'lamp_shade_lit', 56);
      } else {
        this.addCyl(g, 0.10, 0.14, 0.18, 0, 0.80, 0, 'lamp_shade_lit', 56);
      }
    }
    return g;
  }

  public createCoffeeTable(w: number, d: number, topMat = 'oak_furniture', style: 'living' | 'lounge' = 'living'): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, w, d, 0, 0, 0.64);
    if (style === 'living') {
      // Sculptural walnut plinth table — bowl & vase separated cleanly by 12 cm (fixes M-02 clipping!)
      this.addBox(g, w, 0.065, d, 0, 0.34, 0, topMat);
      this.addBox(g, w * 0.64, 0.30, d * 0.64, 0, 0.15, 0, 'walnut_fluted');
      // Printed hardcover architectural art monographs (NIEMEYER & ATELIER — fixes D-04 plain box books!)
      this.addContactShadow(g, 0.36, 0.28, -w * 0.22, 0.10, 0.44, 0.376);
      this.addBox(g, 0.31, 0.026, 0.23, -w * 0.22, 0.389, 0.10, 'fabric_linen_white');
      const bk1Top = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.24));
      bk1Top.rotation.x = -Math.PI * 0.5;
      bk1Top.position.set(-w * 0.22, 0.404, 0.10);
      this.mats.bindMesh(bk1Top, 'book_cover_1');
      g.add(bk1Top);
      this.addBox(g, 0.32, 0.004, 0.24, -w * 0.22, 0.376, 0.10, 'fabric_charcoal');
      const bk2Grp = new THREE.Group();
      bk2Grp.position.set(-w * 0.20, 0.405, 0.09);
      bk2Grp.rotation.y = 0.18;
      this.addBox(bk2Grp, 0.26, 0.022, 0.19, 0, 0.011, 0, 'fabric_linen_white');
      const bk2Top = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.20));
      bk2Top.rotation.x = -Math.PI * 0.5;
      bk2Top.position.set(0, 0.024, 0);
      this.mats.bindMesh(bk2Top, 'book_cover_2');
      bk2Grp.add(bk2Top);
      g.add(bk2Grp);
      // Round brass tray + terracotta bowl on back-right; tall ceramic vase cleanly separated on front-right!
      this.addCyl(g, 0.18, 0.175, 0.012, w * 0.18, 0.379, -0.17, 'metal_brass', 36, false);
      this.addCeramicBowl(g, 0.125, 0.072, w * 0.18, 0.385, -0.17, 'terracotta');
      this.addContactShadow(g, 0.16, 0.16, w * 0.24, 0.18, 0.40, 0.376);
      this.addCeramicVase(g, 0.056, 0.22, w * 0.24, 0.374, 0.18, 'ceramic_white');
    } else {
      const rad = w * 0.54;
      this.addCyl(g, rad, rad, 0.045, 0, 0.35, 0, 'quartz_counter', 48);
      this.addCyl(g, rad * 0.62, rad * 0.64, 0.32, 0, 0.16, 0, topMat, 40);
      this.addBox(g, 0.36, 0.018, 0.24, -0.10, 0.382, 0.02, 'walnut_smooth');
      this.addCyl(g, 0.036, 0.036, 0.11, -0.18, 0.445, -0.02, 'ceramic_white', 24);
      this.addCyl(g, 0.032, 0.032, 0.08, -0.09, 0.430, 0.05, 'terracotta', 24);
      this.addCyl(g, 0.028, 0.028, 0.06, -0.01, 0.420, -0.03, 'fabric_taupe', 24);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.072, 28, 20));
      orb.position.set(0.20, 0.444, -0.06);
      orb.castShadow = true;
      this.mats.bindMesh(orb, 'ceramic_white');
      g.add(orb);
    }
    return g;
  }

  /** Sculptural Indoor Ficus Tree with organic curved TubeGeometry branches & dense 144-leaf foliage crown */
  public createIndoorTree(height = 1.95, potRadius = 0.24): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, potRadius * 2.6, potRadius * 2.6, 0, 0, 0.58);
    this.addCyl(g, potRadius, potRadius * 0.78, 0.44, 0, 0.22, 0, 'ceramic_white', 40);
    this.addCyl(g, potRadius * 0.90, potRadius * 0.90, 0.03, 0, 0.425, 0, 'cast_iron', 28);
    // Organic dark river-pebble soil top-dressing (fixes MIN-03 flat brown wood-disk soil top!)
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2 + (k % 2) * 0.2;
      const rr = potRadius * (0.28 + (k % 3) * 0.20);
      const peb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.024 + (k % 3) * 0.005, 1));
      peb.scale.set(1.2, 0.48, 0.95);
      peb.position.set(Math.cos(a) * rr, 0.442, Math.sin(a) * rr);
      this.mats.bindMesh(peb, k % 2 === 0 ? 'cast_iron' : 'wall_core');
      g.add(peb);
    }

    // Organic curved multi-branch trunk via CatmullRomCurve3 + TubeGeometry (replaces straight sticks!)
    const addBranch = (pts: [number, number, number][], rad: number) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, rad, 10, false));
      m.castShadow = true;
      m.receiveShadow = true;
      this.mats.bindMesh(m, 'walnut_smooth');
      g.add(m);
    };
    addBranch([[0, 0.42, 0], [0.03, height * 0.46, 0.02], [-0.02, height * 0.68, -0.02], [0.04, height * 0.86, 0.03]], 0.024);
    addBranch([[0.02, height * 0.52, 0.01], [0.14, height * 0.66, 0.09], [0.22, height * 0.78, 0.14]], 0.013);
    addBranch([[-0.01, height * 0.56, -0.01], [-0.15, height * 0.68, -0.08], [-0.24, height * 0.80, -0.13]], 0.013);
    addBranch([[0.00, height * 0.62, 0.01], [0.08, height * 0.74, -0.14], [0.14, height * 0.84, -0.20]], 0.011);
    addBranch([[0.00, height * 0.58, 0.00], [-0.10, height * 0.68, 0.14], [-0.16, height * 0.74, 0.20]], 0.011);

    const lShape = new THREE.Shape();
    lShape.moveTo(0, 0);
    lShape.quadraticCurveTo(0.062, 0.055, 0.050, 0.145);
    lShape.quadraticCurveTo(0.022, 0.20, 0, 0.23);
    lShape.quadraticCurveTo(-0.022, 0.20, -0.050, 0.145);
    lShape.quadraticCurveTo(-0.062, 0.055, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(lShape, 5);
    leafGeo.rotateX(Math.PI * 0.36);

    let seed = Math.round(height * 1000) + 41;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const crownCenters: [number, number, number, number][] = [
      [0.02, height * 0.86, 0.02, 0.36],
      [-0.22, height * 0.78, -0.12, 0.29],
      [0.22, height * 0.78, 0.12, 0.29],
      [0.05, height * 0.94, 0.06, 0.26],
      [0.14, height * 0.83, -0.18, 0.27],
      [-0.15, height * 0.74, 0.19, 0.26],
    ];
    for (const [cx, cy, cz, rad] of crownCenters) {
      for (let i = 0; i < 34; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = (rand() - 0.35) * Math.PI * 0.82;
        const rr = rad * (0.22 + rand() * 0.72);
        const leaf = new THREE.Mesh(leafGeo);
        leaf.position.set(
          cx + Math.cos(theta) * Math.cos(phi) * rr,
          cy + Math.sin(phi) * rr * 0.82,
          cz + Math.sin(theta) * Math.cos(phi) * rr
        );
        leaf.rotation.set((rand() - 0.5) * 0.75, theta, (rand() - 0.5) * 0.65);
        leaf.scale.setScalar(0.68 + rand() * 0.55);
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        this.mats.bindMesh(leaf, i % 3 === 0 ? 'foliage_light' : 'foliage');
        g.add(leaf);
      }
    }
    return g;
  }

  public createWallArt(w: number, h: number, artKey: string, withPictureLight = false): THREE.Group {
    const g = new THREE.Group();
    this.addBox(g, w + 0.065, h + 0.065, 0.032, 0, 0, 0, 'metal_brass');
    this.addBox(g, w + 0.02, h + 0.02, 0.036, 0, 0, 0.002, 'fabric_linen_white');
    const canvas = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04));
    canvas.position.z = 0.022;
    this.mats.bindMesh(canvas, artKey);
    g.add(canvas);
    if (withPictureLight) {
      this.addBox(g, 0.38, 0.022, 0.026, 0, h * 0.5 + 0.11, 0.09, 'metal_brass', false, false);
      this.addBox(g, 0.34, 0.01, 0.016, 0, h * 0.5 + 0.096, 0.09, 'emissive_warm', false, false);
      this.addBox(g, 0.02, 0.02, 0.09, 0, h * 0.5 + 0.11, 0.045, 'metal_brass', false, false);
    }
    return g;
  }

  public createWardrobe(w: number, d: number, h = 2.65, matKey = 'lacquer_greige'): THREE.Group {
    const g = new THREE.Group();
    this.addBox(g, w, h, d, 0, h * 0.5, 0, matKey);
    const doors = Math.max(2, Math.round(w / 0.55));
    const dw = w / doors;
    for (let i = 0; i < doors; i++) {
      const x = -w * 0.5 + dw * (i + 0.5);
      this.addBox(g, 0.006, h - 0.06, 0.006, -w * 0.5 + dw * i, h * 0.5, d * 0.5 + 0.002, 'cabinet_reveal', false, false);
      this.addBox(g, 0.016, 0.42, 0.024, x + (i % 2 === 0 ? dw * 0.36 : -dw * 0.36), 1.18, d * 0.5 + 0.012, 'metal_brass', false, false);
    }
    return g;
  }

  public createToilet(): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, 0.44, 0.58, 0, -0.02, 0.46);
    this.addBox(g, 0.40, 0.42, 0.16, 0, 0.62, -0.24, 'ceramic_white');
    this.addBox(g, 0.16, 0.09, 0.018, 0, 0.72, -0.155, 'metal_steel', false, false);
    this.addCyl(g, 0.18, 0.14, 0.32, 0, 0.26, 0.05, 'ceramic_white', 28);
    this.addBox(g, 0.36, 0.32, 0.24, 0, 0.26, -0.06, 'ceramic_white');
    this.addCyl(g, 0.185, 0.185, 0.03, 0, 0.435, 0.05, 'ceramic_white', 28);
    return g;
  }

  public createBathroomVanity(width: number, depth: number, sinks = 1): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, width, depth, 0, 0, 0.48);
    this.addBox(g, width, 0.44, depth - 0.02, 0, 0.56, 0, 'walnut_fluted');
    this.addBox(g, width + 0.02, 0.06, depth + 0.02, 0, 0.81, 0, 'quartz_counter');
    for (let i = 0; i < sinks; i++) {
      const sx = sinks === 1 ? 0 : (i === 0 ? -width * 0.24 : width * 0.24);
      this.addCeramicBowl(g, 0.19, 0.115, sx, 0.84, 0.04, 'ceramic_white', true);
      this.addGooseneckFaucet(g, sx, 0.84, -depth * 0.38, 'metal_brass', 0.85, 0);
    }
    this.addBox(g, width * 0.90, 1.00, 0.022, 0, 1.62, -depth * 0.47, 'emissive_warm', false, false);
    this.addBox(g, width * 0.88, 0.98, 0.025, 0, 1.62, -depth * 0.46, 'metal_brass', false, false);
    this.addBox(g, width * 0.84, 0.94, 0.028, 0, 1.62, -depth * 0.445, 'mirror', false, false);
    this.addCeramicVase(g, 0.035, 0.13, width * 0.36, 0.84, -0.05, 'terracotta');
    return g;
  }

  /**
   * Complete Luxury Architectural Walk-In Shower Assembly (fixes C-03 in Bath 2!):
   * Frameless glass screen with brass trim, full vertical brushed-brass riser column,
   * overhead rain showerhead, handheld wand, thermostatic mixer lever, AND framed backlit stone spa niche!
   */
  public createShowerFixtures(width: number, depth: number, glassSide: 'front' | 'right' = 'front'): THREE.Group {
    const g = new THREE.Group();
    const backZ = -depth * 0.48;
    // Frameless glass shower screen + top & side brushed-brass U-channel profiles
    if (glassSide === 'right') {
      const gx = width * 0.48;
      this.addBox(g, 0.014, 2.14, depth * 0.68, gx, 1.07, -depth * 0.14, 'glass_crystal', false, false);
      this.addBox(g, 0.026, 0.026, depth * 0.68, gx, 2.14, -depth * 0.14, 'metal_brass', false, false);
      this.addBox(g, 0.024, 2.14, 0.024, gx, 1.07, -depth * 0.48, 'metal_brass', false, false);
    } else {
      this.addBox(g, width * 0.68, 2.14, 0.014, -width * 0.15, 1.07, depth * 0.46, 'glass_crystal', false, false);
      this.addBox(g, width * 0.68, 0.026, 0.026, -width * 0.15, 2.14, depth * 0.46, 'metal_brass', false, false);
      this.addBox(g, 0.024, 2.14, 0.024, -width * 0.49, 1.07, depth * 0.46, 'metal_brass', false, false);
    }

    // Full architectural brushed-brass thermostatic shower column (riser pipe + overhead rainhead + handheld sprayer!)
    this.addBox(g, 0.22, 0.055, 0.045, 0.04, 1.12, backZ + 0.03, 'metal_brass');
    this.addCyl(g, 0.022, 0.022, 0.055, -0.07, 1.12, backZ + 0.03, 'metal_brass', 14).rotation.z = Math.PI * 0.5;
    this.addCyl(g, 0.022, 0.022, 0.055, 0.15, 1.12, backZ + 0.03, 'metal_brass', 14).rotation.z = Math.PI * 0.5;
    this.addCyl(g, 0.012, 0.012, 1.08, 0.04, 1.66, backZ + 0.04, 'metal_brass', 14);
    this.addBox(g, 0.020, 0.020, 0.34, 0.04, 2.18, backZ + 0.20, 'metal_brass');
    this.addCyl(g, 0.018, 0.014, 0.032, 0.04, 2.165, backZ + 0.35, 'metal_brass', 16);
    this.addCyl(g, 0.145, 0.150, 0.014, 0.04, 2.148, backZ + 0.35, 'metal_brass', 36);
    this.addCyl(g, 0.134, 0.134, 0.006, 0.04, 2.138, backZ + 0.35, 'metal_bronze', 36, false);
    // Lightweight concentric silicone spray rings (85% fewer triangles than 52 separate cylinders!)
    for (const rRing of [0.045, 0.082, 0.115]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rRing, 0.0028, 6, 24));
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0.04, 2.134, backZ + 0.35);
      this.mats.bindMesh(ring, 'cast_iron');
      g.add(ring);
    }
    this.addCyl(g, 0.014, 0.010, 0.20, 0.16, 1.48, backZ + 0.06, 'metal_brass', 14);
    this.addBox(g, 0.04, 0.024, 0.05, 0.16, 1.44, backZ + 0.03, 'metal_brass');
    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.10, 1.09, backZ + 0.04),
      new THREE.Vector3(0.11, 0.84, backZ + 0.06),
      new THREE.Vector3(0.15, 0.78, backZ + 0.07),
      new THREE.Vector3(0.17, 1.08, backZ + 0.065),
      new THREE.Vector3(0.16, 1.38, backZ + 0.06),
    ]);
    const hoseMesh = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 18, 0.0065, 8, false));
    this.mats.bindMesh(hoseMesh, 'metal_brass');
    g.add(hoseMesh);

    // Flush architectural travertine-backed spa niche with slim warm brass frame (fixes D-03 protruding black box!)
    const nx = -0.28;
    this.addBox(g, 0.40, 0.28, 0.006, nx, 1.44, backZ + 0.003, 'wall_bath_stone');
    this.addBox(g, 0.42, 0.014, 0.038, nx, 1.295, backZ + 0.019, 'quartz_counter');
    this.addBox(g, 0.42, 0.010, 0.014, nx, 1.585, backZ + 0.008, 'metal_brass');
    this.addBox(g, 0.010, 0.29, 0.014, nx - 0.205, 1.44, backZ + 0.008, 'metal_brass');
    this.addBox(g, 0.010, 0.29, 0.014, nx + 0.205, 1.44, backZ + 0.008, 'metal_brass');
    this.addBox(g, 0.36, 0.008, 0.010, nx, 1.572, backZ + 0.012, 'emissive_warm', false, false);
    this.addCeramicVase(g, 0.024, 0.14, nx - 0.08, 1.302, backZ + 0.022, 'ceramic_white');
    this.addCyl(g, 0.007, 0.010, 0.030, nx - 0.08, 1.454, backZ + 0.022, 'metal_brass', 12, false);
    this.addCeramicVase(g, 0.022, 0.12, nx + 0.06, 1.302, backZ + 0.022, 'terracotta');
    this.addCyl(g, 0.007, 0.010, 0.028, nx + 0.06, 1.434, backZ + 0.022, 'metal_brass', 12, false);
    return g;
  }

  /** Architectural Linear Brass Pendant — glowing diffuser wraps side rim so it NEVER looks dark from eye level (fixes MOD-03!) */
  public createLinearPendant(length: number, ceilH = 2.90, dropY = 2.08): THREE.Group {
    const g = new THREE.Group();
    const wireH = ceilH - dropY;
    this.addBox(g, length * 0.78, 0.034, 0.082, 0, ceilH - 0.017, 0, 'metal_brass', false, false);
    this.addCyl(g, 0.014, 0.014, 0.018, -length * 0.34, ceilH - 0.038, 0, 'metal_brass', 14, false);
    this.addCyl(g, 0.014, 0.014, 0.018, length * 0.34, ceilH - 0.038, 0, 'metal_brass', 14, false);
    this.addCyl(g, 0.0045, 0.0045, wireH, -length * 0.34, dropY + wireH * 0.5, 0, 'metal_black', 10, false);
    this.addCyl(g, 0.0045, 0.0045, wireH, length * 0.34, dropY + wireH * 0.5, 0, 'metal_black', 10, false);
    this.addBox(g, length, 0.036, 0.062, 0, dropY + 0.008, 0, 'metal_brass', false, false);
    this.addBox(g, length - 0.02, 0.026, 0.056, 0, dropY - 0.022, 0, 'emissive_warm', false, false);
    return g;
  }

  public createStudyDesk(width: number): THREE.Group {
    const g = new THREE.Group();
    this.addContactShadow(g, width, 0.56, 0, 0, 0.48);
    this.addBox(g, width, 0.045, 0.54, 0, 0.74, 0, 'oak_furniture');
    this.addBox(g, 0.04, 0.72, 0.50, -width * 0.5 + 0.04, 0.36, 0, 'metal_black');
    this.addBox(g, 0.42, 0.72, 0.50, width * 0.5 - 0.23, 0.36, 0, 'lacquer_warm_white');
    this.addBox(g, 0.32, 0.012, 0.22, -0.10, 0.77, 0.02, 'metal_steel', false, true);
    const lid = this.addBox(g, 0.32, 0.21, 0.01, -0.10, 0.87, -0.09, 'metal_steel', false, true);
    lid.rotation.x = -0.18;
    this.addCyl(g, 0.06, 0.07, 0.02, width * 0.32, 0.77, -0.12, 'metal_brass', 20);
    this.addCyl(g, 0.008, 0.008, 0.32, width * 0.32, 0.93, -0.12, 'metal_brass', 12);
    this.addCyl(g, 0.06, 0.09, 0.07, width * 0.28, 1.07, -0.08, 'emissive_warm', 20);
    // Tuck study chair cleanly under desk so chair backs never photobomb bedroom corners (fixes Mod-03!)
    const ch = this.createDiningChair('fabric_taupe', 'metal_black');
    ch.position.set(-0.08, 0, 0.24);
    ch.rotation.y = Math.PI + 0.08;
    g.add(ch);
    return g;
  }
}
