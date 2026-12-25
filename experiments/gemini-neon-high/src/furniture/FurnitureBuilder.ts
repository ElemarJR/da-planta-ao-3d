import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { CanonicalModel } from '../types';
import { MaterialLibrary } from '../materials/MaterialLibrary';
import { FurnitureHelpers } from './FurnitureHelpers';
import { batchStaticGroup } from '../utils/BatchMerger';

export class FurnitureBuilder {
  public root = new THREE.Group();
  public fixedFixturesGroup = new THREE.Group();
  public movableFurnitureGroup = new THREE.Group();
  public ceilingFixturesGroup = new THREE.Group();
  public tallTreesGroup = new THREE.Group();
  public tallClosetUpperGroup = new THREE.Group();
  public fireplaceEmbers: THREE.Mesh[] = [];
  private planarMirrors: THREE.Object3D[] = [];
  private mirrorWorldPos = new THREE.Vector3();
  private isFurnished = true;
  private isCutaway = false;

  private H: FurnitureHelpers;
  private mats: MaterialLibrary;
  private scalePx: number;
  private origX: number;
  private origY: number;

  constructor(model: CanonicalModel, mats: MaterialLibrary) {
    this.mats = mats;
    this.H = new FurnitureHelpers(mats);
    this.scalePx = model.coordinate_system.scale_px_per_m;
    this.origX = model.coordinate_system.origin_px[0];
    this.origY = model.coordinate_system.origin_px[1];

    this.root.name = 'InteriorDesignRoot';
    this.fixedFixturesGroup.name = 'FixedArchitecturalFixtures';
    this.movableFurnitureGroup.name = 'MovableFurniture';
    this.ceilingFixturesGroup.name = 'CeilingMountedFixtures';
    this.tallTreesGroup.name = 'TallBotanicalTrees';
    this.tallClosetUpperGroup.name = 'TallClosetUpperForCutaway';
    this.root.add(this.fixedFixturesGroup, this.movableFurnitureGroup, this.ceilingFixturesGroup, this.tallTreesGroup, this.tallClosetUpperGroup);

    this.populateGrandLivingAndTVLounge();
    this.populateSouthTerrace();
    this.populateDiningAndGourmet();
    this.populateWineCellarAndPantry();
    this.populateKitchenAndService();
    this.populateSocialHallPowderAndCorridor();
    this.populateMasterSuiteClosetAndBath();
    this.populateWestSuitesAndBaths();

    batchStaticGroup(this.fixedFixturesGroup, this.mats, new Set([...this.fireplaceEmbers, ...this.planarMirrors]));
    batchStaticGroup(this.movableFurnitureGroup, this.mats);
    batchStaticGroup(this.ceilingFixturesGroup, this.mats);
    batchStaticGroup(this.tallTreesGroup, this.mats);
    batchStaticGroup(this.tallClosetUpperGroup, this.mats);
  }

  private pos(px: number, py: number, y = 0): THREE.Vector3 {
    return new THREE.Vector3((px - this.origX) / this.scalePx, y, (py - this.origY) / this.scalePx);
  }

  private dim(dp: number): number {
    return dp / this.scalePx;
  }

  private place(group: THREE.Object3D, px: number, py: number, rotY = 0, fixed = false, y = 0): void {
    group.position.copy(this.pos(px, py, y));
    group.rotation.y = rotY;
    (fixed ? this.fixedFixturesGroup : this.movableFurnitureGroup).add(group);
  }

  private placeCeilingFixture(group: THREE.Object3D, px: number, py: number, rotY = 0): void {
    group.position.copy(this.pos(px, py, 0));
    group.rotation.y = rotY;
    this.ceilingFixturesGroup.add(group);
  }

  private placeTallTree(group: THREE.Object3D, px: number, py: number, rotY = 0): void {
    group.position.copy(this.pos(px, py, 0));
    group.rotation.y = rotY;
    this.tallTreesGroup.add(group);
  }

  private addRug(px0: number, py0: number, px1: number, py1: number, matKey: string): void {
    const cx = (px0 + px1) * 0.5;
    const cy = (py0 + py1) * 0.5;
    const w = this.dim(px1 - px0);
    const d = this.dim(py1 - py0);
    this.H.addContactShadow(this.movableFurnitureGroup, w * 1.03, d * 1.03, this.pos(cx, cy).x, this.pos(cx, cy).z, 0.35, 0.002);
    const m = this.H.addBox(this.movableFurnitureGroup, w, 0.016, d,
      this.pos(cx, cy).x, 0.009, this.pos(cx, cy).z, matKey, false, true);
    m.receiveShadow = true;
  }

  // =========================================================================
  // 1. GRAND FORMAL LIVING ROOM & HOME THEATER / TV LOUNGE
  // =========================================================================
  private populateGrandLivingAndTVLounge(): void {
    this.addRug(88, 796, 244, 924, 'rug_geometric');

    const mediaGrp = new THREE.Group();
    // Real 3D fluted walnut timber slats on TV media feature wall!
    this.H.addFlutedPanel3D(mediaGrp, 3.22, 2.74, 0, 1.38, -0.20, 0.056, 0.034, 0.022);
    this.H.addBox(mediaGrp, 3.15, 0.42, 0.44, 0, 0.34, 0.02, 'walnut_smooth');
    this.H.addBox(mediaGrp, 3.18, 0.035, 0.46, 0, 0.56, 0.02, 'quartz_counter');
    this.H.addBox(mediaGrp, 1.92, 1.12, 0.045, 0, 1.38, -0.15, 'tv_screen');
    this.H.addBox(mediaGrp, 1.96, 1.16, 0.03, 0, 1.38, -0.17, 'metal_black');
    this.H.addCeramicVase(mediaGrp, 0.08, 0.26, -1.25, 0.58, 0.02, 'ceramic_white');
    this.H.addCeramicVase(mediaGrp, 0.07, 0.20, 1.25, 0.58, 0.05, 'terracotta');
    this.place(mediaGrp, 144, 780, 0);

    const secMain = this.H.createSofa(3.05, 0.98, 'fabric_taupe', 3, 'fabric_cream');
    this.place(secMain, 162, 924, Math.PI);
    const secChaise = new THREE.Group();
    this.H.addContactShadow(secChaise, 1.0, 1.55, 0, 0, 0.56);
    this.H.addBox(secChaise, 0.94, 0.08, 1.48, 0, 0.14, 0, 'walnut_smooth');
    this.H.addCushion(secChaise, 0.96, 0.22, 1.50, 0, 0.30, 0, 'fabric_taupe', 0.028);
    this.H.addCushion(secChaise, 0.18, 0.44, 1.50, -0.42, 0.42, 0, 'fabric_taupe', 0.018);
    this.place(secChaise, 102, 898, 0);

    // Distinct circular marble & oak coffee table in TV Lounge vs square walnut table in Formal Living!
    this.place(this.H.createCoffeeTable(0.95, 0.95, 'oak_furniture', 'lounge'), 166, 846, 0);
    this.place(this.H.createAccentChair('fabric_cream'), 238, 834, -Math.PI * 0.5);
    this.place(this.H.createAccentChair('fabric_cream'), 238, 872, -Math.PI * 0.5);

    // --- GRAND FORMAL LIVING ROOM ---
    this.addRug(290, 796, 448, 920, 'rug_oatmeal');
    this.place(this.H.createLoungeChairWithOttoman(), 302, 822, Math.PI * 0.5 + 0.08);
    this.place(this.H.createLoungeChairWithOttoman(), 302, 894, Math.PI * 0.5 - 0.08);

    const sideT = new THREE.Group();
    this.H.addContactShadow(sideT, 0.52, 0.52, 0, 0, 0.46);
    this.H.addBox(sideT, 0.46, 0.48, 0.46, 0, 0.24, 0, 'walnut_fluted');
    this.H.addBox(sideT, 0.50, 0.04, 0.50, 0, 0.50, 0, 'oak_furniture');
    this.place(sideT, 294, 858, 0);

    this.place(this.H.createCoffeeTable(1.05, 1.05, 'walnut_smooth', 'living'), 388, 858, 0);
    this.place(this.H.createSofa(2.65, 0.96, 'fabric_cream', 3, 'fabric_taupe'), 440, 860, -Math.PI * 0.5);

    const cred = new THREE.Group();
    this.H.addContactShadow(cred, 0.46, 2.38, 0, 0, 0.50);
    this.H.addBox(cred, 0.42, 0.74, 2.32, 0, 0.39, 0, 'walnut_fluted');
    this.H.addBox(cred, 0.46, 0.035, 2.36, 0, 0.77, 0, 'quartz_counter');
    this.H.addCyl(cred, 0.065, 0.085, 0.34, 0, 0.96, -0.78, 'metal_brass', 22);
    this.H.addCyl(cred, 0.14, 0.16, 0.22, 0, 1.18, -0.78, 'emissive_warm', 24);
    this.H.addCeramicVase(cred, 0.08, 0.30, 0, 0.79, 0.72, 'ceramic_white');
    this.place(cred, 470, 860, 0);

    this.placeCeilingFixture(this.H.createLinearPendant(1.85), 372, 858, 0);
  }

  // =========================================================================
  // 2. SOUTH PANORAMIC TERRACE (Cleared loveseats + sculpted stools + organic hearth!)
  // =========================================================================
  private populateSouthTerrace(): void {
    // Sized & shifted cleanly inward (>=20cm clearance from wall & glass balustrade post — fixes D-07!)
    this.place(this.H.createSofa(1.22, 0.68, 'fabric_cream', 2, 'fabric_taupe'), 264, 1001, Math.PI * 0.5);
    this.place(this.H.createSofa(1.22, 0.68, 'fabric_cream', 2, 'fabric_taupe'), 414, 1001, -Math.PI * 0.5);

    // Sculpted hourglass terracotta garden stools (fixes Min-01 plain cylinders!)
    for (const [px, py] of [[296, 976], [314, 976], [364, 976], [382, 976]]) {
      this.place(this.H.createTerraceStool('terracotta'), px, py, 0);
    }

    // Sculpted travertine bioethanol hearth: organic volcanic river stones + soft Gaussian shader flames!
    const fp = new THREE.Group();
    this.H.addContactShadow(fp, 1.54, 0.46, 0, 0, 0.55);
    this.H.addBox(fp, 1.46, 0.42, 0.42, 0, 0.21, 0, 'terrace_stone');
    this.H.addBox(fp, 1.24, 0.055, 0.22, 0, 0.43, 0, 'cast_iron');
    this.H.addBox(fp, 0.96, 0.012, 0.045, 0, 0.460, 0, 'ember_glow', false, false);
    // Smooth organic volcanic river pebbles (subdiv=2, zero octagonal faceted rocks M-02!)
    for (let i = 0; i < 24; i++) {
      const rx = -0.54 + i * 0.047;
      const rz = ((i % 3) - 1) * 0.042 + ((i * 7) % 5 - 2) * 0.008;
      const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.025 + (i % 3) * 0.005, 2));
      rock.scale.set(1.25, 0.52 + (i % 2) * 0.14, 0.92);
      rock.rotation.set(i * 0.7, i * 1.1, i * 0.4);
      rock.position.set(rx, 0.458, rz);
      this.mats.bindMesh(rock, 'cast_iron');
      fp.add(rock);
    }
    // Multi-angle crossed volumetric gas flame layers strictly inside glass wind guard (fixes M-02 flat billboard!)
    const ribbonConfigs: [number, number, number, number][] = [
      [-0.38, 0.24, 0.16, 0.0],
      [-0.38, 0.14, 0.15, Math.PI * 0.45],
      [-0.18, 0.28, 0.18, 0.18],
      [-0.18, 0.14, 0.16, -Math.PI * 0.40],
      [0.02, 0.30, 0.19, -0.08],
      [0.02, 0.15, 0.17, Math.PI * 0.48],
      [0.22, 0.28, 0.17, 0.15],
      [0.22, 0.14, 0.15, -Math.PI * 0.42],
      [0.39, 0.24, 0.15, -0.10],
      [0.0, 0.92, 0.15, 0.0],
    ];
    for (const [fx, fw, fh, rotY] of ribbonConfigs) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh));
      plane.position.set(fx, 0.455 + fh * 0.5, 0);
      plane.rotation.y = rotY;
      this.mats.bindMesh(plane, 'flame_ribbon');
      fp.add(plane);
      this.fireplaceEmbers.push(plane);
    }
    this.H.addBox(fp, 1.26, 0.20, 0.010, 0, 0.53, 0.12, 'glass_balustrade', false, false);
    this.H.addBox(fp, 1.26, 0.20, 0.010, 0, 0.53, -0.12, 'glass_balustrade', false, false);
    this.place(fp, 339, 1024, 0, true);
  }

  // =========================================================================
  // 3. FORMAL 10-SEAT DINING ROOM & GOURMET BALCONY
  // =========================================================================
  private populateDiningAndGourmet(): void {
    const diningGrp = new THREE.Group();
    const tw = 3.00, td = 1.32;
    this.H.addContactShadow(diningGrp, tw, td, 0, 0, 0.60);
    this.H.addBox(diningGrp, tw, 0.065, td, 0, 0.76, 0, 'walnut_smooth');
    this.H.addBox(diningGrp, 0.24, 0.72, 0.86, -0.92, 0.36, 0, 'walnut_fluted');
    this.H.addBox(diningGrp, 0.24, 0.72, 0.86, 0.92, 0.36, 0, 'walnut_fluted');

    // Full formal place settings: woven linen placemat, porcelain charger, dinner plate, folded napkin, brass cutlery, crystal wine glasses!
    for (let i = 0; i < 4; i++) {
      const px = -1.02 + i * 0.68;
      for (const side of [-1, 1]) {
        const pz = side * 0.44;
        this.H.addBox(diningGrp, 0.40, 0.006, 0.30, px, 0.796, pz, 'fabric_taupe', false, true);
        this.H.addCyl(diningGrp, 0.135, 0.125, 0.012, px, 0.805, pz, 'ceramic_white', 28, false);
        this.H.addCyl(diningGrp, 0.10, 0.09, 0.012, px, 0.816, pz, 'fabric_linen_white', 24, false);
        // Matte folded linen napkin & sculpted 4-tine fork + curved steel dinner knife!
        this.H.addCushion(diningGrp, 0.088, 0.011, 0.16, px, 0.826, pz, 'terry_taupe', 0.003, 5.2);
        this.H.addCutlerySet(diningGrp, px, 0.801, pz, side);
        this.H.addWineGlass(diningGrp, px + 0.13 * side, 0.796, pz - 0.14 * side);
      }
    }
    // Sculpted ceramic centerpiece bowls + tabletop contact shadows
    this.H.addContactShadow(diningGrp, 0.38, 0.38, -0.48, 0, 0.42, 0.795);
    this.H.addContactShadow(diningGrp, 0.38, 0.38, 0.48, 0, 0.42, 0.795);
    this.H.addCeramicBowl(diningGrp, 0.17, 0.09, -0.48, 0.794, 0, 'terracotta');
    this.H.addCeramicBowl(diningGrp, 0.17, 0.09, 0.48, 0.794, 0, 'ceramic_white');

    for (let i = 0; i < 4; i++) {
      const cx = -1.02 + i * 0.68;
      const cn = this.H.createDiningChair('fabric_charcoal');
      cn.position.set(cx, 0, -0.78);
      diningGrp.add(cn);
      const cs = this.H.createDiningChair('fabric_charcoal');
      cs.position.set(cx, 0, 0.78); cs.rotation.y = Math.PI;
      diningGrp.add(cs);
    }
    const cw = this.H.createDiningChair('fabric_charcoal');
    cw.position.set(-1.66, 0, 0); cw.rotation.y = Math.PI * 0.5;
    diningGrp.add(cw);
    const ce = this.H.createDiningChair('fabric_charcoal');
    ce.position.set(1.66, 0, 0); ce.rotation.y = -Math.PI * 0.5;
    diningGrp.add(ce);

    this.place(diningGrp, 597, 808, 0);
    this.placeCeilingFixture(this.H.createLinearPendant(2.30), 597, 808, 0);
    this.placeTallTree(this.H.createIndoorTree(2.15, 0.25), 680, 892, 0);
    this.placeTallTree(this.H.createIndoorTree(1.85, 0.22), 574, 932, 0.8);

    // --- GOURMET BALCONY COUNTER & ARCHITECTURAL CHURRASQUEIRA (TRUE DEEP UNDERMOUNT SINK + CHARCOAL BED — fixes D-04 & D-07!) ---
    const gCounter = new THREE.Group();
    // Base cabinet lowered cleanly underneath sink cutout x=-0.96..-0.40 (y=0..0.68) so 20cm stainless basin is 100% hollow & visible!
    this.H.addBox(gCounter, 0.30, 0.88, 0.58, -1.10, 0.44, 0, 'lacquer_warm_white');
    this.H.addBox(gCounter, 1.66, 0.88, 0.58, 0.42, 0.44, 0, 'lacquer_warm_white');
    this.H.addBox(gCounter, 0.58, 0.68, 0.58, -0.68, 0.34, 0, 'lacquer_warm_white');
    this.H.addBox(gCounter, 0.58, 0.88, 0.03, -0.68, 0.44, 0.275, 'lacquer_warm_white'); // full-height front cabinet door
    for (let i = 0; i < 4; i++) {
      const dx = -0.94 + i * 0.62;
      if (i < 3) this.H.addBox(gCounter, 0.006, 0.80, 0.006, dx + 0.30, 0.44, 0.291, 'cabinet_reveal', false, false);
      this.H.addBox(gCounter, 0.14, 0.014, 0.014, dx, 0.76, 0.294, 'metal_brass', false, false);
    }
    // Split marble counter cleanly around TRUE 20cm deep undermount stainless bar sink at x=-0.68!
    this.H.addBox(gCounter, 0.32, 0.05, 0.62, -1.11, 0.90, 0, 'quartz_counter');   // left slab
    this.H.addBox(gCounter, 1.68, 0.05, 0.62, 0.43, 0.90, 0, 'quartz_counter');    // right slab
    this.H.addBox(gCounter, 0.58, 0.05, 0.12, -0.68, 0.90, 0.25, 'quartz_counter');// front lip
    this.H.addBox(gCounter, 0.58, 0.05, 0.14, -0.68, 0.90, -0.24, 'quartz_counter');// back faucet deck
    // True recessed 20cm deep stainless undermount bar sink + gleaming chrome basket drain!
    this.H.addBox(gCounter, 0.54, 0.016, 0.38, -0.68, 0.72, 0.01, 'metal_steel_sink');
    this.H.addBox(gCounter, 0.54, 0.18, 0.018, -0.68, 0.81, -0.17, 'metal_steel_sink');
    this.H.addBox(gCounter, 0.54, 0.18, 0.018, -0.68, 0.81, 0.19, 'metal_steel_sink');
    this.H.addBox(gCounter, 0.018, 0.18, 0.38, -0.94, 0.81, 0.01, 'metal_steel_sink');
    this.H.addBox(gCounter, 0.018, 0.18, 0.38, -0.42, 0.81, 0.01, 'metal_steel_sink');
    this.H.addCyl(gCounter, 0.044, 0.044, 0.008, -0.68, 0.732, 0.01, 'metal_steel', 24, false);
    this.H.addCyl(gCounter, 0.026, 0.026, 0.010, -0.68, 0.734, 0.01, 'metal_black', 20, false);
    this.H.addGooseneckFaucet(gCounter, -0.68, 0.925, -0.22, 'metal_steel', 1.0, 0);
    // Full-height Calacatta backsplash rising cleanly to ceiling/hood alignment
    this.H.addBox(gCounter, 1.38, 1.94, 0.028, -0.58, 1.898, -0.29, 'quartz_counter', false, true);
    // Sculpted Architectural Brushed Gunmetal Churrasqueira + 3D Glowing Charcoal Bed (fixes D-07!)
    this.H.addBox(gCounter, 0.76, 0.72, 0.04, 0.56, 1.30, -0.26, 'terrace_stone');
    this.H.addBox(gCounter, 0.07, 0.74, 0.54, 0.17, 1.30, -0.02, 'metal_bbq_hood');
    this.H.addBox(gCounter, 0.07, 0.74, 0.54, 0.95, 1.30, -0.02, 'metal_bbq_hood');
    this.H.addBox(gCounter, 0.86, 0.07, 0.56, 0.56, 1.65, -0.01, 'metal_steel');
    this.H.addBox(gCounter, 0.70, 0.014, 0.08, 0.56, 1.608, -0.06, 'emissive_warm', false, false);
    this.H.addBox(gCounter, 0.72, 0.05, 0.44, 0.56, 0.955, -0.02, 'cast_iron');
    this.H.addBox(gCounter, 0.62, 0.016, 0.34, 0.56, 0.985, -0.02, 'ember_glow', false, false);
    // 3D sculpted charred volcanic charcoal chunks sitting over glowing ember crevices!
    for (let k = 0; k < 20; k++) {
      const cx = 0.28 + (k % 5) * 0.135 + ((k * 7) % 3 - 1) * 0.016;
      const cz = -0.14 + Math.floor(k / 5) * 0.078 + ((k * 5) % 3 - 1) * 0.012;
      const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.028 + (k % 3) * 0.006, 0));
      chunk.scale.set(1.25, 0.55, 0.95);
      chunk.rotation.set(k * 0.8, k * 1.3, k * 0.5);
      chunk.position.set(cx, 1.002, cz);
      this.mats.bindMesh(chunk, 'cast_iron');
      gCounter.add(chunk);
    }
    for (let gx = -0.30; gx <= 0.301; gx += 0.045) {
      this.H.addCyl(gCounter, 0.0055, 0.0055, 0.42, 0.56 + gx, 1.09, -0.02, 'metal_steel', 8, false).rotation.x = Math.PI * 0.5;
      this.H.addCyl(gCounter, 0.0055, 0.0055, 0.36, 0.56 + gx, 1.25, -0.04, 'metal_steel', 8, false).rotation.x = Math.PI * 0.5;
    }
    this.H.addBox(gCounter, 0.74, 0.020, 0.026, 0.56, 1.09, 0.19, 'metal_steel');
    this.H.addBox(gCounter, 0.74, 0.020, 0.026, 0.56, 1.25, 0.14, 'metal_steel');
    this.H.addBox(gCounter, 0.88, 1.18, 0.56, 0.56, 2.28, -0.02, 'metal_bbq_hood');
    this.H.addBox(gCounter, 0.89, 0.016, 0.57, 0.56, 1.71, -0.02, 'metal_brass', false, false);
    this.H.addBox(gCounter, 0.90, 0.032, 0.58, 0.56, 2.86, -0.02, 'metal_steel');
    this.place(gCounter, 618, 600, 0, true);

    const island = new THREE.Group();
    this.H.addContactShadow(island, 2.78, 1.08, 0, 0, 0.56);
    this.H.addBox(island, 2.68, 0.07, 0.96, 0, 0.78, 0, 'oak_furniture');
    this.H.addBox(island, 1.08, 0.78, 0.64, 0.56, 0.39, -0.14, 'lacquer_warm_white');
    this.H.addBox(island, 1.12, 0.05, 0.66, 0.56, 0.80, -0.14, 'quartz_counter');
    // Detailed induction glass cooktop with subtle glowing heating-zone rings + brushed steel espresso pot (fixes D-11!)
    this.H.addBox(island, 0.60, 0.016, 0.44, 0.72, 0.828, -0.14, 'tv_screen');
    for (const [ix, iz, ir] of [[0.56, -0.22, 0.075], [0.88, -0.22, 0.062], [0.56, -0.05, 0.062], [0.88, -0.05, 0.080]]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(ir - 0.005, ir, 28));
      ring.rotation.x = -Math.PI * 0.5;
      ring.position.set(ix, 0.838, iz);
      this.mats.bindMesh(ring, 'metal_steel');
      island.add(ring);
    }
    this.H.addBox(island, 0.14, 0.75, 0.76, -1.16, 0.375, 0, 'oak_furniture');
    this.H.addCeramicBowl(island, 0.14, 0.07, -0.45, 0.815, 0.05, 'ceramic_white');
    for (let i = 0; i < 4; i++) {
      const c = this.H.createDiningChair('fabric_cream', 'oak_furniture');
      c.position.set(-0.88 + i * 0.58, 0, 0.62); c.rotation.y = Math.PI;
      island.add(c);
    }
    const cTop = this.H.createDiningChair('fabric_cream', 'oak_furniture');
    cTop.position.set(-0.56, 0, -0.62); island.add(cTop);
    const cSide = this.H.createDiningChair('fabric_cream', 'oak_furniture');
    cSide.position.set(-1.52, 0, 0); cSide.rotation.y = Math.PI * 0.5; island.add(cSide);
    this.place(island, 614, 670, 0);
    this.placeCeilingFixture(this.H.createLinearPendant(1.75), 614, 670, 0);
  }

  // =========================================================================
  // 4. STOCKED WALK-IN WINE CELLAR (ADEGA) & VARIED DRY PANTRY
  // =========================================================================
  private populateWineCellarAndPantry(): void {
    // Walk-in Wine Cellar (x=466..514, y=524..578): Strict >=18cm clearance between east bottles & north counter (fixes C-03!)
    const cellar = new THREE.Group();
    this.H.addBox(cellar, 0.04, 2.50, 1.18, 0.50, 1.25, 0, 'walnut_smooth');
    for (let row = 0; row < 6; row++) {
      const ry = 0.38 + row * 0.34;
      // Shelves run strictly south of the north tasting counter (z = -0.24..+0.56) -> ZERO bottle/glass/cabinet clipping!
      this.H.addBox(cellar, 0.30, 0.025, 0.84, 0.35, ry, 0.16, 'oak_furniture');
      this.H.addBox(cellar, 0.015, 0.012, 0.80, 0.46, ry - 0.02, 0.16, 'emissive_warm', false, false);
      for (let b = 0; b < 5; b++) {
        const bz = -0.18 + b * 0.17;
        this.H.addBox(cellar, 0.24, 0.022, 0.018, 0.36, ry + 0.022, bz - 0.048, 'walnut_smooth', false, true);
        this.H.addBox(cellar, 0.24, 0.022, 0.018, 0.36, ry + 0.022, bz + 0.048, 'walnut_smooth', false, true);
        this.H.addWineBottle(cellar, 0.46, ry + 0.056, bz, true, (row * 3 + b) % 4);
      }
    }
    // North marble tasting counter shifted cleanly west (x = -0.50..+0.08), 100% clear of east wine racks!
    this.H.addBox(cellar, 0.56, 0.88, 0.34, -0.22, 0.44, -0.44, 'walnut_fluted');
    this.H.addBox(cellar, 0.60, 0.04, 0.38, -0.22, 0.90, -0.44, 'quartz_counter');
    this.H.addWineDecanter(cellar, -0.37, 0.92, -0.44);
    this.H.addWineBottle(cellar, -0.22, 0.92, -0.48, false, 1);
    this.H.addWineGlass(cellar, -0.09, 0.92, -0.41);
    this.H.addWineGlass(cellar, 0.01, 0.92, -0.45);
    this.place(cellar, 490, 552, 0, true);

    // Walk-in Dry Pantry (strict >=10cm clearance between west run z>=-0.04 & north run x>=0.04 -> ZERO D-02 clipping!)
    const pantry = new THREE.Group();
    const addGlassCanister = (x: number, y: number, z: number, h: number, fillMat: string) => {
      this.H.addCyl(pantry, 0.054, 0.054, h, x, y + h * 0.5, z, 'glass_crystal', 36, false);
      this.H.addCyl(pantry, 0.046, 0.046, h * 0.76, x, y + h * 0.40, z, fillMat, 32, false);
      this.H.addCyl(pantry, 0.056, 0.056, 0.020, x, y + h + 0.010, z, 'oak_furniture', 36, false);
      this.H.addCyl(pantry, 0.016, 0.016, 0.018, x, y + h + 0.026, z, 'metal_brass', 20, false);
    };
    for (let s = 0; s < 5; s++) {
      const sy = 0.40 + s * 0.42;
      this.H.addBox(pantry, 0.30, 0.032, 0.88, -0.34, sy, 0.0, 'oak_furniture');
      this.H.addBox(pantry, 0.64, 0.032, 0.28, 0.13, sy, -0.30, 'oak_furniture');
      if (s === 0) {
        // Woven pantry bins strictly south of north shelf (z=+0.02 & z=+0.30 -> ZERO shelf intersection!)
        this.H.addCushion(pantry, 0.24, 0.20, 0.24, -0.34, sy + 0.116, 0.02, 'fabric_taupe', 0.008);
        this.H.addBox(pantry, 0.008, 0.036, 0.08, -0.215, sy + 0.14, 0.02, 'metal_brass', false, false);
        this.H.addCushion(pantry, 0.24, 0.20, 0.24, -0.34, sy + 0.116, 0.30, 'fabric_taupe', 0.008);
        this.H.addBox(pantry, 0.008, 0.036, 0.08, -0.215, sy + 0.14, 0.30, 'metal_brass', false, false);
      } else if (s === 1) {
        // Sculpted curved-rim stacked porcelain plates + smooth ceramic bowl (fixes D-06!)
        this.H.addPorcelainPlateStack(pantry, 0.105, 5, -0.34, sy + 0.016, 0.24, 'ceramic_white');
        this.H.addCeramicBowl(pantry, 0.11, 0.088, -0.34, sy + 0.016, -0.02, 'ceramic_white');
        this.H.addBox(pantry, 0.28, 0.15, 0.20, 0.22, sy + 0.092, -0.30, 'walnut_smooth');
      } else if (s === 2) {
        // Sculpted stoneware olive-oil & balsamic cruets + terracotta pitcher + filled glass canisters!
        this.H.addCeramicVase(pantry, 0.044, 0.22, -0.34, sy + 0.016, 0.02, 'ceramic_white');
        this.H.addCeramicVase(pantry, 0.040, 0.19, -0.34, sy + 0.016, 0.16, 'terracotta');
        this.H.addCeramicVase(pantry, 0.068, 0.17, -0.34, sy + 0.016, 0.32, 'terracotta');
        addGlassCanister(0.06, sy + 0.016, -0.30, 0.18, 'pantry_coffee');
        addGlassCanister(0.24, sy + 0.016, -0.30, 0.21, 'pantry_oats');
      } else if (s === 3) {
        addGlassCanister(-0.34, sy + 0.016, -0.02, 0.22, 'pantry_pasta');
        addGlassCanister(-0.34, sy + 0.016, 0.15, 0.18, 'pantry_oats');
        addGlassCanister(-0.34, sy + 0.016, 0.31, 0.15, 'pantry_coffee');
        this.H.addCeramicBowl(pantry, 0.095, 0.075, 0.18, sy + 0.016, -0.30, 'ceramic_white');
      } else {
        this.H.addCushion(pantry, 0.24, 0.18, 0.36, -0.34, sy + 0.106, 0.14, 'terry_cream', 0.008);
      }
    }
    this.place(pantry, 489, 496, 0, true);
  }

  // =========================================================================
  // 5. CHEF'S KITCHEN, LAUNDRY GALLERY & STAFF SUITE/BATH (Fully Detailed!)
  // =========================================================================
  private populateKitchenAndService(): void {
    const kit = new THREE.Group();
    // Recessed built-in walnut millwork refrigerator housing tucked cleanly inside kitchen (zero D-19 white corridor box!)
    this.H.addBox(kit, 0.94, 2.68, 0.68, -0.58, 1.34, -0.84, 'walnut_smooth');
    this.H.addBox(kit, 0.86, 2.08, 0.64, -0.58, 1.05, -0.80, 'metal_steel');
    this.H.addBox(kit, 0.010, 2.04, 0.01, -0.58, 1.05, -0.475, 'metal_black', false, false);
    this.H.addBox(kit, 0.016, 0.92, 0.032, -0.63, 1.48, -0.46, 'metal_black', false, false);
    this.H.addBox(kit, 0.016, 0.92, 0.032, -0.53, 1.48, -0.46, 'metal_black', false, false);

    // North Counter with subtle cabinet reveals, brass pulls, marble backsplash, espresso bar & ceramic cups!
    this.H.addBox(kit, 1.80, 0.88, 0.62, 0.64, 0.44, -0.86, 'lacquer_warm_white');
    for (let i = 0; i < 3; i++) {
      const dx = 0.06 + i * 0.58;
      this.H.addBox(kit, 0.005, 0.82, 0.006, dx + 0.28, 0.44, -0.548, 'cabinet_reveal', false, false);
      this.H.addBox(kit, 0.14, 0.014, 0.018, dx, 0.76, -0.542, 'metal_brass', false, false);
    }
    this.H.addBox(kit, 1.84, 0.045, 0.65, 0.64, 0.90, -0.86, 'quartz_counter');
    this.H.addBox(kit, 1.82, 0.72, 0.03, 0.64, 1.28, -1.16, 'quartz_counter', false, true);
    this.H.addBox(kit, 1.80, 0.72, 0.36, 0.64, 2.02, -0.99, 'lacquer_greige');
    this.H.addBox(kit, 1.72, 0.018, 0.022, 0.64, 1.65, -0.96, 'emissive_warm', false, false);
    // Authentic Sculpted Italian La Marzocco / Rocket Chrome & Walnut Espresso Machine (fixes D-04!)
    this.H.addBox(kit, 0.28, 0.036, 0.30, 0.26, 0.940, -0.88, 'metal_black');       // recessed rubber plinth
    this.H.addBox(kit, 0.28, 0.30, 0.24, 0.26, 1.108, -0.94, 'metal_steel');       // polished stainless boiler chassis
    this.H.addBox(kit, 0.29, 0.018, 0.25, 0.26, 1.266, -0.94, 'walnut_smooth');    // walnut cup-warmer deck
    this.H.addBox(kit, 0.28, 0.008, 0.008, 0.26, 1.300, -1.055, 'metal_brass', false, false); // cup-warmer guard rail
    this.H.addBox(kit, 0.27, 0.044, 0.14, 0.26, 0.944, -0.75, 'metal_steel');      // front drip basin
    this.H.addBox(kit, 0.24, 0.008, 0.11, 0.26, 0.968, -0.75, 'cast_iron', false, false);
    this.H.addCyl(kit, 0.036, 0.036, 0.085, 0.26, 1.135, -0.785, 'metal_steel', 28);// chrome E61 grouphead
    this.H.addCyl(kit, 0.032, 0.026, 0.032, 0.26, 1.078, -0.785, 'metal_brass', 24);// brass portafilter basket
    this.H.addCyl(kit, 0.006, 0.005, 0.024, 0.248, 1.052, -0.785, 'metal_steel', 12, false); // left spout
    this.H.addCyl(kit, 0.006, 0.005, 0.024, 0.272, 1.052, -0.785, 'metal_steel', 12, false); // right spout
    this.H.addCyl(kit, 0.011, 0.009, 0.125, 0.26, 1.078, -0.70, 'walnut_smooth', 16).rotation.x = Math.PI * 0.5;
    // Curved chrome steam wand + steam knob
    const wandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.36, 1.17, -0.82),
      new THREE.Vector3(0.37, 1.11, -0.77),
      new THREE.Vector3(0.35, 1.01, -0.75),
    ]);
    const wandMesh = new THREE.Mesh(new THREE.TubeGeometry(wandCurve, 14, 0.0045, 8, false));
    this.mats.bindMesh(wandMesh, 'metal_steel');
    kit.add(wandMesh);
    this.H.addCyl(kit, 0.016, 0.016, 0.018, 0.36, 1.19, -0.815, 'metal_black', 16, false).rotation.x = Math.PI * 0.5;
    this.H.addCyl(kit, 0.021, 0.021, 0.010, 0.175, 1.18, -0.818, 'ceramic_white', 20, false).rotation.x = Math.PI * 0.5;
    // Sculpted LatheGeometry porcelain espresso cups with loop handles on beveled saucers!
    for (const [cx, cz] of [[0.54, -0.84], [0.66, -0.82]]) {
      this.H.addCeramicBowl(kit, 0.052, 0.012, cx, 0.922, cz, 'ceramic_white');
      this.H.addCeramicBowl(kit, 0.032, 0.056, cx, 0.930, cz, 'ceramic_white');
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.0032, 8, 16, Math.PI * 1.4));
      handle.position.set(cx + 0.031, 0.962, cz);
      handle.rotation.z = -Math.PI * 0.7;
      this.mats.bindMesh(handle, 'ceramic_white');
      kit.add(handle);
    }
    this.H.addCeramicVase(kit, 0.055, 0.16, 0.96, 0.922, -0.92, 'ceramic_white');

    // East Counter under panoramic window + TRUE 22cm DEEP HOLLOW DOUBLE UNDERMOUNT STAINLESS SINK (fixes D-04!)
    // Split/lower base cabinet strictly underneath sink well (z=-0.33..+0.41 -> y=0..0.64) while keeping full-height front doors!
    this.H.addBox(kit, 0.62, 0.88, 0.28, 1.24, 0.44, -0.47, 'lacquer_warm_white');
    this.H.addBox(kit, 0.62, 0.88, 0.28, 1.24, 0.44, 0.55, 'lacquer_warm_white');
    this.H.addBox(kit, 0.62, 0.64, 0.76, 1.24, 0.32, 0.04, 'lacquer_warm_white');
    this.H.addBox(kit, 0.03, 0.88, 0.76, 0.945, 0.44, 0.04, 'lacquer_warm_white'); // full-height front cabinet doors
    this.H.addBox(kit, 0.006, 0.82, 0.006, 0.928, 0.44, 0.04, 'cabinet_reveal', false, false);
    this.H.addBox(kit, 0.018, 0.014, 0.14, 0.922, 0.76, -0.22, 'metal_brass', false, false);
    this.H.addBox(kit, 0.018, 0.014, 0.14, 0.922, 0.76, 0.30, 'metal_brass', false, false);
    this.H.addBox(kit, 0.65, 0.045, 0.30, 1.24, 0.90, -0.48, 'quartz_counter');
    this.H.addBox(kit, 0.65, 0.045, 0.30, 1.24, 0.90, 0.56, 'quartz_counter');
    this.H.addBox(kit, 0.11, 0.045, 0.76, 0.97, 0.90, 0.04, 'quartz_counter');
    this.H.addBox(kit, 0.14, 0.045, 0.76, 1.49, 0.90, 0.04, 'quartz_counter');
    // True 22cm deep brushed stainless double basin + chrome basket strainers (100% unobstructed!)
    this.H.addBox(kit, 0.41, 0.016, 0.74, 1.22, 0.68, 0.04, 'metal_steel_sink');
    this.H.addBox(kit, 0.41, 0.22, 0.030, 1.22, 0.79, 0.04, 'metal_steel_sink');
    this.H.addBox(kit, 0.018, 0.22, 0.74, 1.025, 0.79, 0.04, 'metal_steel_sink');
    this.H.addBox(kit, 0.018, 0.22, 0.74, 1.415, 0.79, 0.04, 'metal_steel_sink');
    this.H.addBox(kit, 0.41, 0.22, 0.018, 1.22, 0.79, -0.32, 'metal_steel_sink');
    this.H.addBox(kit, 0.41, 0.22, 0.018, 1.22, 0.79, 0.40, 'metal_steel_sink');
    this.H.addCyl(kit, 0.048, 0.048, 0.008, 1.22, 0.692, -0.15, 'metal_steel', 28, false);
    this.H.addCyl(kit, 0.028, 0.028, 0.010, 1.22, 0.694, -0.15, 'metal_black', 20, false);
    this.H.addCyl(kit, 0.048, 0.048, 0.008, 1.22, 0.692, 0.23, 'metal_steel', 28, false);
    this.H.addCyl(kit, 0.028, 0.028, 0.010, 1.22, 0.694, 0.23, 'metal_black', 20, false);
    this.H.addGooseneckFaucet(kit, 1.47, 0.922, 0.04, 'metal_steel', 1.15, -Math.PI * 0.5);

    // South Counter + 5-Burner Cast-Iron Spider-Grate Cooktop + Authentic Built-in Glass Oven (fixes M-07!)
    this.H.addBox(kit, 2.86, 0.88, 0.62, 0.10, 0.44, 0.84, 'lacquer_warm_white');
    for (let i = 0; i < 4; i++) {
      const dx = -0.96 + i * 0.66;
      this.H.addBox(kit, 0.005, 0.82, 0.006, dx + 0.32, 0.44, 0.528, 'cabinet_reveal', false, false);
      if (Math.abs(dx - 0.56) > 0.35) {
        this.H.addBox(kit, 0.14, 0.014, 0.018, dx, 0.76, 0.522, 'metal_brass', false, false);
      }
    }
    // Authentic built-in stainless & smoked-glass oven proudly facing -z into kitchen (z=0.520 proud of 0.530 cabinet!)
    this.H.addBox(kit, 0.64, 0.60, 0.026, 0.56, 0.48, 0.518, 'metal_steel');       // brushed stainless surround
    this.H.addBox(kit, 0.60, 0.10, 0.016, 0.56, 0.72, 0.506, 'metal_black');       // top control bezel
    this.H.addBox(kit, 0.11, 0.036, 0.012, 0.56, 0.72, 0.498, 'emissive_warm', false, false); // digital clock readout
    this.H.addCyl(kit, 0.018, 0.020, 0.024, 0.36, 0.72, 0.496, 'metal_steel', 20, false).rotation.x = Math.PI * 0.5;
    this.H.addCyl(kit, 0.018, 0.020, 0.024, 0.76, 0.72, 0.496, 'metal_steel', 20, false).rotation.x = Math.PI * 0.5;
    this.H.addBox(kit, 0.56, 0.44, 0.018, 0.56, 0.43, 0.506, 'tv_screen');         // smoked reflective glass oven door
    this.H.addBox(kit, 0.50, 0.022, 0.026, 0.56, 0.61, 0.486, 'metal_steel');      // tubular stainless oven handle
    this.H.addBox(kit, 0.020, 0.020, 0.028, 0.34, 0.61, 0.498, 'metal_steel');
    this.H.addBox(kit, 0.020, 0.020, 0.028, 0.78, 0.61, 0.498, 'metal_steel');
    this.H.addBox(kit, 2.90, 0.045, 0.65, 0.10, 0.90, 0.84, 'quartz_counter');
    this.H.addBox(kit, 2.86, 0.95, 0.03, 0.10, 1.40, 1.14, 'quartz_counter', false, true);
    // Detailed 5-burner gas cooktop with matte dark cast-iron grates (ZERO white X-cross specular glare D-11!)
    this.H.addBox(kit, 0.82, 0.018, 0.52, 0.56, 0.928, 0.84, 'metal_steel');
    this.H.addBox(kit, 0.76, 0.020, 0.46, 0.56, 0.934, 0.84, 'cast_iron');
    for (const [bx, bz, r] of [[0.30, 0.73, 0.052], [0.82, 0.73, 0.044], [0.30, 0.95, 0.044], [0.82, 0.95, 0.052], [0.56, 0.84, 0.064]]) {
      this.H.addCyl(kit, r, r * 1.05, 0.016, bx, 0.950, bz, 'cast_iron', 24, false);
      this.H.addCyl(kit, r * 0.72, r * 0.72, 0.019, bx, 0.952, bz, 'metal_brass', 20, false);
      this.H.addBox(kit, r * 2.7, 0.008, 0.010, bx, 0.962, bz, 'cast_iron', false, false);
      this.H.addBox(kit, 0.010, 0.008, r * 2.7, bx, 0.962, bz, 'cast_iron', false, false);
    }
    for (let k = 0; k < 5; k++) {
      this.H.addCyl(kit, 0.015, 0.017, 0.016, 0.34 + k * 0.11, 0.948, 0.62, 'metal_brass', 16, false);
    }
    // Sculpted tapered architectural brushed-stainless extractor chimney hood with grease baffle ribs
    this.H.addBox(kit, 0.90, 0.08, 0.54, 0.56, 1.94, 0.84, 'metal_steel');
    this.H.addBox(kit, 0.62, 0.14, 0.42, 0.56, 2.04, 0.88, 'metal_steel');
    this.H.addBox(kit, 0.76, 0.014, 0.36, 0.56, 1.898, 0.84, 'emissive_warm', false, false);
    this.H.addBox(kit, 0.34, 0.82, 0.30, 0.56, 2.50, 0.94, 'metal_steel');
    // Butcher-block cutting board + olive oil + sculpted stoneware fruit bowl with organic citrus!
    this.H.addBox(kit, 0.44, 0.028, 0.30, -0.26, 0.936, 0.84, 'oak_furniture');
    this.H.addWineBottle(kit, -0.02, 0.922, 0.98, false);
    this.H.addCeramicBowl(kit, 0.155, 0.085, -0.82, 0.922, 0.82, 'terracotta');
    const citrusItems: [number, number, string][] = [
      [-0.86, 0.80, 'foliage_light'], [-0.79, 0.85, 'terracotta'], [-0.82, 0.77, 'pantry_pasta']
    ];
    for (const [fx, fz, mat] of citrusItems) {
      const fr = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 14));
      fr.position.set(fx, 0.975, fz);
      this.mats.bindMesh(fr, mat);
      kit.add(fr);
    }
    this.place(kit, 632, 528, 0, true);

    // --- LAUNDRY & UTILITY GALLERY (TRUE DEEP 20cm HOLLOW UTILITY SINK — fixes D-04 in 09!) ---
    const laun = new THREE.Group();
    // Split/lower base cabinet under utility sink x=-1.88..-1.32 -> y=0..0.66 while keeping front door intact!
    this.H.addBox(laun, 0.66, 0.88, 0.58, -2.21, 0.44, -0.46, 'lacquer_warm_white');
    this.H.addBox(laun, 2.63, 0.88, 0.58, 0.00, 0.44, -0.46, 'lacquer_warm_white');
    this.H.addBox(laun, 0.56, 0.66, 0.58, -1.60, 0.33, -0.46, 'lacquer_warm_white');
    this.H.addBox(laun, 0.56, 0.88, 0.03, -1.60, 0.44, -0.185, 'lacquer_warm_white');
    for (let i = 0; i < 4; i++) {
      const lx = -2.25 + i * 0.55;
      this.H.addBox(laun, 0.005, 0.82, 0.006, lx + 0.27, 0.44, -0.168, 'cabinet_reveal', false, false);
      this.H.addBox(laun, 0.12, 0.014, 0.018, lx, 0.76, -0.162, 'metal_brass', false, false);
    }
    // Split Laundry marble countertop cleanly around TRUE 20cm deep recessed stainless utility tank at x=-1.60!
    this.H.addBox(laun, 0.70, 0.045, 0.60, -2.21, 0.90, -0.46, 'quartz_counter'); // left slab
    this.H.addBox(laun, 2.66, 0.045, 0.60, 0.01, 0.90, -0.46, 'quartz_counter');  // right slab
    this.H.addBox(laun, 0.56, 0.045, 0.11, -1.60, 0.90, -0.215, 'quartz_counter');// front lip
    this.H.addBox(laun, 0.56, 0.045, 0.12, -1.60, 0.90, -0.70, 'quartz_counter'); // back faucet deck
    this.H.addBox(laun, 3.85, 0.74, 0.03, -0.62, 1.29, -0.74, 'quartz_counter', false, true);
    // Detailed luxury front-load washer & dryer (TorusGeometry chrome bezel + recessed glass + stainless drum + LED display!)
    for (const wx of [0.18, 0.86]) {
      this.H.addBox(laun, 0.62, 0.85, 0.60, wx, 0.43, -0.44, 'ceramic_white');
      // Brushed stainless control fascia + sleek dark LED touch bar + detergent dispenser seam + chrome selector dial
      this.H.addBox(laun, 0.60, 0.13, 0.016, wx, 0.78, -0.136, 'lacquer_greige', false, false);
      this.H.addBox(laun, 0.16, 0.055, 0.020, wx + 0.17, 0.78, -0.132, 'metal_black', false, false);
      this.H.addBox(laun, 0.08, 0.012, 0.022, wx + 0.17, 0.78, -0.128, 'emissive_warm', false, false);
      this.H.addCyl(laun, 0.028, 0.030, 0.026, wx, 0.78, -0.122, 'metal_steel', 24, false).rotation.x = Math.PI * 0.5;
      // Sculpted 32-segment chrome Torus bezel + recessed dark glass porthole + visible inner stainless drum ring!
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.024, 16, 36));
      bezel.position.set(wx, 0.44, -0.132);
      this.mats.bindMesh(bezel, 'metal_steel');
      laun.add(bezel);
      const innerDrum = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 12, 32));
      innerDrum.position.set(wx, 0.44, -0.145);
      this.mats.bindMesh(innerDrum, 'metal_steel');
      laun.add(innerDrum);
      this.H.addCyl(laun, 0.175, 0.175, 0.014, wx, 0.44, -0.142, 'glass_wine_door', 32).rotation.x = Math.PI * 0.5;
    }
    // Plush tailored folded terry towel stack + TRUE 20cm deep recessed stainless utility tank with chrome basket drain!
    this.H.addFoldedTowelStack(laun, 0.34, 0.26, 0.50, 0.925, -0.44, ['terry_cream', 'terry_taupe', 'terry_cream']);
    this.H.addBox(laun, 0.54, 0.016, 0.38, -1.60, 0.72, -0.46, 'metal_steel_sink');
    this.H.addBox(laun, 0.54, 0.18, 0.018, -1.60, 0.81, -0.64, 'metal_steel_sink');
    this.H.addBox(laun, 0.54, 0.18, 0.018, -1.60, 0.81, -0.28, 'metal_steel_sink');
    this.H.addBox(laun, 0.018, 0.18, 0.38, -1.86, 0.81, -0.46, 'metal_steel_sink');
    this.H.addBox(laun, 0.018, 0.18, 0.38, -1.34, 0.81, -0.46, 'metal_steel_sink');
    this.H.addCyl(laun, 0.044, 0.044, 0.008, -1.60, 0.732, -0.46, 'metal_steel', 28, false);
    this.H.addCyl(laun, 0.026, 0.026, 0.010, -1.60, 0.734, -0.46, 'metal_black', 24, false);
    this.H.addGooseneckFaucet(laun, -1.60, 0.925, -0.68, 'metal_steel', 1.0, 0);
    this.H.addBox(laun, 3.80, 0.68, 0.36, -0.62, 2.08, -0.58, 'lacquer_greige');
    this.H.addBox(laun, 3.65, 0.018, 0.022, -0.62, 1.73, -0.55, 'emissive_warm', false, false);
    this.place(laun, 504, 330, 0, true);

    // --- STAFF SUITE & STAFF BATHROOM (Distinct horizontal oak-slat bed style!) ---
    this.addRug(584, 382, 640, 444, 'rug_oatmeal');
    const staffBed = this.H.createBed(0.94, 1.76, 'fabric_linen_white', 'fabric_sage', 'oak_furniture', 'oak_slat');
    this.place(staffBed, 602, 412, 0);
    this.place(this.H.createNightstand(true, 'shade'), 634, 386, 0);
    this.place(this.H.createWallArt(0.68, 0.86, 'art_corridor', true), 602, 374, 0, false, 1.72);
    this.place(this.H.createWardrobe(0.88, 0.42, 2.55, 'lacquer_warm_white'), 598, 456, Math.PI, true);

    this.place(this.H.createToilet(), 686, 408, -Math.PI * 0.5, true);
    this.place(this.H.createBathroomVanity(0.54, 0.38, 1), 688, 434, -Math.PI * 0.5, true);
    this.place(this.H.createShowerFixtures(0.92, 0.72), 676, 384, 0, true);
  }

  // =========================================================================
  // 6. SOCIAL GALLERY, JEWEL-BOX POWDER ROOM & ART-DRESSED CORRIDOR GALLERY
  // =========================================================================
  private populateSocialHallPowderAndCorridor(): void {
    // Social Elevator Bar Console (clean plinth, ZERO black floor protrusion — fixes Gate 2 #8!)
    const bar = new THREE.Group();
    this.H.addContactShadow(bar, 3.55, 0.40, 0, 0, 0.48);
    this.H.addBox(bar, 3.55, 0.86, 0.36, 0, 0.43, 0, 'walnut_fluted');
    this.H.addBox(bar, 3.60, 0.04, 0.39, 0, 0.88, 0, 'quartz_counter');
    this.H.addCeramicVase(bar, 0.075, 0.28, -1.25, 0.90, 0, 'ceramic_white');
    this.H.addCeramicBowl(bar, 0.14, 0.07, 1.15, 0.90, 0, 'terracotta');
    this.place(bar, 380, 598, 0, true);
    this.place(this.H.createWallArt(1.50, 0.95, 'art_dining', true), 380, 591, 0, false, 1.62);

    const elevCred = new THREE.Group();
    this.H.addContactShadow(elevCred, 0.42, 1.78, 0, 0, 0.46);
    this.H.addBox(elevCred, 0.38, 0.80, 1.75, 0, 0.40, 0, 'walnut_smooth');
    this.H.addCeramicVase(elevCred, 0.075, 0.28, 0, 0.80, -0.42, 'ceramic_white');
    this.H.addCeramicVase(elevCred, 0.06, 0.22, 0, 0.80, 0.38, 'metal_brass');
    this.place(elevCred, 474, 688, 0);
    this.place(this.H.createWallArt(0.95, 1.15, 'art_living', true), 469, 688, Math.PI * 0.5, false, 1.62);

    const hallNiche = new THREE.Group();
    this.H.addBox(hallNiche, 0.88, 0.78, 0.42, 0, 0.39, 0, 'walnut_fluted');
    this.H.addBox(hallNiche, 0.90, 0.035, 0.44, 0, 0.80, 0, 'quartz_counter');
    this.H.addCeramicVase(hallNiche, 0.07, 0.24, 0, 0.82, 0, 'terracotta');
    this.place(hallNiche, 270, 670, Math.PI, true);

    // --- JEWEL-BOX POWDER ROOM / LAVABO (TRUE PLANAR REFLECTOR MIRROR + FLUSH CONCENTRIC BACKLIGHT D-06!) ---
    this.place(this.H.createToilet(), 290, 748, Math.PI, true);
    this.place(this.H.createWallArt(0.54, 0.70, 'art_powder', true), 270, 689, 0, false, 1.62);
    const lav = new THREE.Group();
    this.H.addContactShadow(lav, 0.78, 0.40, 0, 0, 0.48);
    this.H.addBox(lav, 0.76, 0.78, 0.38, 0, 0.39, 0, 'walnut_fluted');
    this.H.addBox(lav, 0.80, 0.05, 0.42, 0, 0.805, 0, 'quartz_counter');
    this.H.addCeramicBowl(lav, 0.145, 0.105, -0.03, 0.83, 0.055, 'ceramic_white', true);
    this.H.addGooseneckFaucet(lav, -0.03, 0.83, -0.145, 'metal_brass', 0.86, 0);
    this.H.addCeramicVase(lav, 0.038, 0.14, 0.25, 0.83, -0.04, 'terracotta');
    // Concentric flush warm LED halo + 64-seg brass frame + REAL PLANAR REFLECTOR MIRROR reflecting the interior room!
    this.H.addCyl(lav, 0.325, 0.325, 0.010, 0.02, 1.54, -0.186, 'emissive_warm', 64, false).rotation.x = Math.PI * 0.5;
    this.H.addCyl(lav, 0.308, 0.308, 0.020, 0.02, 1.54, -0.178, 'metal_brass', 64, false).rotation.x = Math.PI * 0.5;
    const mirrorRefl = new Reflector(new THREE.CircleGeometry(0.288, 48), {
      clipBias: 0.003,
      textureWidth: 512,
      textureHeight: 512,
      color: 0xd8d5ce,
    });
    mirrorRefl.name = 'planar_mirror';
    mirrorRefl.position.set(0.02, 1.54, -0.165);
    lav.add(mirrorRefl);
    this.planarMirrors.push(mirrorRefl);
    this.mirrorWorldPos.copy(this.pos(283, 714, 1.54));
    // Wall-mounted brushed brass backplate + bracket arm cleanly spaced away from mirror rim (fixes Mod-03!)
    this.H.addCyl(lav, 0.042, 0.042, 0.016, -0.40, 1.66, -0.185, 'metal_brass', 28, false).rotation.x = Math.PI * 0.5;
    this.H.addBox(lav, 0.014, 0.014, 0.11, -0.40, 1.66, -0.125, 'metal_brass', false, false);
    this.H.addCyl(lav, 0.026, 0.026, 0.028, -0.40, 1.595, -0.07, 'metal_brass', 24, false);
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.060, 32, 24));
    drop.position.set(-0.40, 1.66, -0.07);
    this.mats.bindMesh(drop, 'emissive_warm');
    lav.add(drop);
    this.place(lav, 283, 714, -Math.PI * 0.5, true);

    // --- INTIMATE GALLERY & CORRIDOR (True art gallery with brass picture lights & runner — fixes Gate 2 #2!) ---
    this.addRug(214, 340, 240, 660, 'rug_oatmeal');
    // 3 Curated gallery canvases with distinct art (no Powder Room duplicate D-09!) + zero-cost warm wall light washes!
    const galleryItems: [number, string][] = [[420, 'art_corridor'], [495, 'art_living'], [562, 'art_suite2']];
    for (const [py, artKey] of galleryItems) {
      this.place(this.H.createWallArt(0.84, 1.08, artKey, true), 247, py, -Math.PI * 0.5, false, 1.56);
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.48));
      wash.position.copy(this.pos(245.5, py, 1.62));
      wash.rotation.y = -Math.PI * 0.5;
      this.mats.bindMesh(wash, 'gallery_wash');
      this.fixedFixturesGroup.add(wash);
    }

    const galCred = new THREE.Group();
    this.H.addContactShadow(galCred, 2.75, 0.44, 0, 0, 0.45);
    this.H.addBox(galCred, 2.75, 0.76, 0.40, 0, 0.38, 0, 'lacquer_warm_white');
    this.H.addBox(galCred, 2.78, 0.035, 0.42, 0, 0.78, 0, 'oak_furniture');
    this.H.addCeramicVase(galCred, 0.075, 0.28, -0.85, 0.80, 0, 'ceramic_white');
    this.H.addCeramicBowl(galCred, 0.14, 0.075, 0.75, 0.80, 0, 'terracotta');
    this.place(galCred, 314, 306, 0, true);
    this.place(this.H.createWallArt(1.18, 0.86, 'art_master', true), 314, 297, 0, false, 1.60);
  }

  // =========================================================================
  // 7. MASTER SUITE, MASTER CLOSET & MASTER SPA BATHROOM
  // =========================================================================
  private populateMasterSuiteClosetAndBath(): void {
    this.addRug(276, 72, 404, 178, 'rug_oatmeal');

    const masterWallAccent = new THREE.Group();
    // True 3D architectural fluted walnut slats offset strictly north of int_master_headboard (ZERO z-fighting!)
    this.H.addFlutedPanel3D(masterWallAccent, 3.82, 2.74, 0, 1.38, 0, 0.058, 0.036, 0.024);
    this.place(masterWallAccent, 340, 181.5, Math.PI, true);
    this.place(this.H.createWallArt(1.20, 1.45, 'art_master', true), 476, 104, -Math.PI * 0.5, false, 1.58);

    const masterBed = this.H.createBed(1.94, 2.04, 'fabric_taupe', 'fabric_charcoal', 'walnut_fluted');
    this.place(masterBed, 340, 134, Math.PI);
    this.place(this.H.createNightstand(true, 'globe'), 278, 170, Math.PI);
    this.place(this.H.createNightstand(true, 'globe'), 402, 170, Math.PI);

    const mCons = new THREE.Group();
    this.H.addContactShadow(mCons, 2.46, 0.48, 0, 0, 0.48);
    this.H.addBox(mCons, 2.40, 0.46, 0.42, 0, 0.28, 0, 'oak_furniture');
    this.H.addBox(mCons, 2.44, 0.035, 0.45, 0, 0.53, 0, 'walnut_smooth');
    this.H.addCeramicVase(mCons, 0.08, 0.28, -0.82, 0.55, 0, 'ceramic_white');
    this.H.addCeramicVase(mCons, 0.065, 0.20, 0.85, 0.55, 0, 'terracotta');
    this.place(mCons, 340, 58, 0);

    this.place(this.H.createAccentChair('fabric_cream'), 224, 68, Math.PI * 0.28);
    this.place(this.H.createAccentChair('fabric_cream'), 454, 68, -Math.PI * 0.28);
    this.place(this.H.createAccentChair('fabric_cream'), 454, 138, -Math.PI * 0.72);
    const teaT = new THREE.Group();
    this.H.addContactShadow(teaT, 0.48, 0.48, 0, 0, 0.42);
    this.H.addCyl(teaT, 0.22, 0.22, 0.03, 0, 0.50, 0, 'quartz_counter', 24);
    this.H.addCyl(teaT, 0.02, 0.02, 0.48, 0, 0.24, 0, 'metal_brass', 12);
    this.H.addCyl(teaT, 0.16, 0.16, 0.02, 0, 0.01, 0, 'metal_brass', 20);
    this.place(teaT, 460, 103, 0);

    // Master Boutique Walk-in Closet: separate upper hanging/glass showcase into tallClosetUpperGroup so Cutaway Mode (34) stays razor-clean (fixes M-05!)
    this.addRug(300, 218, 404, 264, 'rug_oatmeal');
    this.place(this.H.createWardrobe(3.45, 0.48, 2.60, 'lacquer_warm_white'), 332, 204, 0, true);
    const closetSouthBase = new THREE.Group();
    const closetSouthUpper = new THREE.Group();
    this.H.addBox(closetSouthBase, 5.05, 1.24, 0.05, 0, 0.62, -0.23, 'walnut_smooth');
    this.H.addBox(closetSouthBase, 5.05, 0.08, 0.50, 0, 0.04, 0, 'walnut_smooth');
    this.H.addBox(closetSouthUpper, 5.05, 1.42, 0.05, 0, 1.94, -0.23, 'walnut_smooth');
    this.H.addBox(closetSouthUpper, 5.05, 0.05, 0.50, 0, 2.625, 0, 'walnut_smooth');
    for (let bay = 0; bay <= 5; bay++) {
      const bx = -2.50 + bay * 1.00;
      this.H.addBox(closetSouthBase, 0.04, 1.24, 0.50, bx, 0.62, 0, 'walnut_smooth');
      this.H.addBox(closetSouthUpper, 0.04, 1.38, 0.50, bx, 1.94, 0, 'walnut_smooth');
      if (bay < 5) {
        const cx = bx + 0.50;
        this.H.addBox(closetSouthBase, 0.94, 0.03, 0.44, cx, 0.78, 0, 'oak_furniture');
        this.H.addBox(closetSouthBase, 0.94, 0.03, 0.44, cx, 0.42, 0, 'oak_furniture');
        this.H.addFoldedTowelStack(closetSouthBase, 0.34, 0.28, cx - 0.22, 0.795, 0, bay % 2 === 0 ? ['terry_cream', 'fabric_slate', 'terry_taupe'] : ['terry_taupe', 'terry_cream', 'fabric_navy']);
        this.H.addFoldedTowelStack(closetSouthBase, 0.34, 0.28, cx + 0.22, 0.435, 0, ['terry_cream', 'terry_taupe']);

        this.H.addBox(closetSouthUpper, 0.92, 0.016, 0.018, cx, 2.54, -0.14, 'emissive_warm', false, false);
        this.H.addBox(closetSouthUpper, 0.94, 0.03, 0.44, cx, 2.08, 0, 'oak_furniture');
        this.H.addCyl(closetSouthUpper, 0.011, 0.011, 0.92, cx, 1.94, 0, 'metal_brass', 14).rotation.z = Math.PI * 0.5;
        for (let g = 0; g < 4; g++) {
          const gx = cx - 0.27 + g * 0.18;
          const gMat = ['fabric_charcoal', 'fabric_taupe', 'fabric_navy', 'fabric_cream'][(bay + g) % 4];
          const gLen = [0.76, 0.68, 0.80, 0.72][(bay + g) % 4];
          this.H.addHangingGarment(closetSouthUpper, gx, 1.94, 0, gMat, gLen, bay * 4 + g);
        }
        // Slim 4-sided dark-bronze aluminum door frame + visibly Fresnel-sheened smoked bronze glass anchoring brass handles (fixes D-02!)
        this.H.addBox(closetSouthUpper, 0.90, 2.48, 0.008, cx, 1.32, 0.245, 'glass_closet_door', false, false);
        this.H.addBox(closetSouthUpper, 0.94, 0.026, 0.022, cx, 2.55, 0.245, 'metal_black', false, false);
        this.H.addBox(closetSouthUpper, 0.94, 0.026, 0.022, cx, 0.09, 0.245, 'metal_black', false, false);
        this.H.addBox(closetSouthUpper, 0.026, 2.48, 0.022, cx - 0.457, 1.32, 0.245, 'metal_black', false, false);
        this.H.addBox(closetSouthUpper, 0.026, 2.48, 0.022, cx + 0.457, 1.32, 0.245, 'metal_black', false, false);
        this.H.addBox(closetSouthUpper, 0.016, 0.36, 0.026, cx + 0.415, 1.18, 0.262, 'metal_brass', false, false);
      }
    }
    this.place(closetSouthBase, 366, 275, Math.PI, true);
    closetSouthUpper.position.copy(this.pos(366, 275, 0));
    closetSouthUpper.rotation.y = Math.PI;
    this.tallClosetUpperGroup.add(closetSouthUpper);
    const otto = new THREE.Group();
    this.H.addContactShadow(otto, 1.50, 0.58, 0, 0, 0.48);
    this.H.addBox(otto, 1.44, 0.12, 0.50, 0, 0.08, 0, 'walnut_smooth');
    for (const ox of [-0.46, 0, 0.46]) this.H.addCushion(otto, 0.44, 0.28, 0.48, ox, 0.28, 0, 'fabric_cream');
    this.place(otto, 348, 240, 0);

    // --- MASTER SPA BATHROOM (Generous Whirlpool Tub + Rippled Water + Curved Brass Filler + Rolled Towels + Twin Wet Rooms) ---
    const jac = new THREE.Group();
    const tubR = 1.54;
    const baseShape = new THREE.Shape();
    baseShape.moveTo(0, 0); baseShape.lineTo(tubR, 0);
    baseShape.absarc(0, 0, tubR, 0, Math.PI * 0.5, false); baseShape.closePath();
    const baseMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(baseShape, { depth: 0.34, bevelEnabled: false, curveSegments: 64 }));
    baseMesh.rotation.x = Math.PI * 0.5; baseMesh.position.y = 0.34;
    baseMesh.castShadow = true; baseMesh.receiveShadow = true;
    this.mats.bindMesh(baseMesh, 'tub_alabaster');
    jac.add(baseMesh);

    const rimShape = new THREE.Shape();
    rimShape.moveTo(0, 0); rimShape.lineTo(tubR, 0);
    rimShape.absarc(0, 0, tubR, 0, Math.PI * 0.5, false); rimShape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(0.20, 0.20); hole.lineTo(tubR - 0.16, 0.20);
    hole.absarc(0.20, 0.20, tubR - 0.36, 0, Math.PI * 0.5, false); hole.closePath();
    rimShape.holes.push(hole);
    const rimMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(rimShape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.016, bevelSegments: 4, curveSegments: 64 }));
    rimMesh.rotation.x = Math.PI * 0.5; rimMesh.position.y = 0.58;
    rimMesh.castShadow = true; rimMesh.receiveShadow = true;
    this.mats.bindMesh(rimMesh, 'quartz_counter');
    jac.add(rimMesh);

    // Rippled spa water surface (64-segment smooth curve!)
    const waterShape = new THREE.Shape();
    waterShape.moveTo(0.18, 0.18); waterShape.lineTo(tubR - 0.15, 0.18);
    waterShape.absarc(0.18, 0.18, tubR - 0.33, 0, Math.PI * 0.5, false); waterShape.closePath();
    const water = new THREE.Mesh(new THREE.ShapeGeometry(waterShape, 64));
    water.rotation.x = Math.PI * 0.5;
    water.position.y = 0.50;
    this.mats.bindMesh(water, 'spa_water');
    jac.add(water);

    // Flush recessed stainless hydro-jets + chrome tub floor drain + sculpted brass freestanding filler with mixer & wand (fixes M-07!)
    this.H.addCyl(jac, 0.044, 0.044, 0.008, 0.46, 0.346, 0.46, 'metal_steel', 32, false);
    this.H.addCyl(jac, 0.026, 0.026, 0.010, 0.46, 0.348, 0.46, 'metal_black', 24, false);
    for (const [jx, jz, rotY] of [[0.205, 0.56, Math.PI * 0.5], [0.205, 0.92, Math.PI * 0.5], [0.56, 0.205, 0], [0.92, 0.205, 0]]) {
      const jet = this.H.addCyl(jac, 0.028, 0.028, 0.010, jx, 0.42, jz, 'metal_steel', 24, false);
      jet.rotation.x = Math.PI * 0.5;
      jet.rotation.z = rotY;
    }
    this.H.addCyl(jac, 0.056, 0.062, 0.032, 0.14, 0.596, 0.14, 'metal_brass', 32);
    this.H.addCyl(jac, 0.026, 0.028, 0.46, 0.14, 0.82, 0.14, 'metal_brass', 28);
    const spout = this.H.addBox(jac, 0.044, 0.024, 0.26, 0.23, 1.03, 0.23, 'metal_brass');
    spout.rotation.y = Math.PI * 0.25;
    // Sculpted thermostatic mixer lever + handheld brass wand cradle!
    this.H.addCyl(jac, 0.020, 0.020, 0.055, 0.09, 0.90, 0.16, 'metal_brass', 20).rotation.z = Math.PI * 0.5;
    this.H.addCyl(jac, 0.007, 0.007, 0.075, 0.06, 0.93, 0.16, 'metal_brass', 14);
    this.H.addCyl(jac, 0.013, 0.011, 0.19, 0.19, 0.88, 0.08, 'metal_brass', 20);
    // Plush 3-layer folded matte terry bath towels (zero soapy block look M-02!) + walnut spa tray
    this.H.addFoldedTowelStack(jac, 0.34, 0.26, 0.20, 0.585, 1.24, ['terry_cream', 'terry_taupe', 'terry_cream']);
    this.H.addBox(jac, 0.34, 0.022, 0.22, 1.18, 0.592, 0.18, 'walnut_smooth');
    this.H.addCeramicVase(jac, 0.042, 0.11, 1.12, 0.603, 0.18, 'ceramic_white');
    this.H.addCyl(jac, 0.032, 0.032, 0.075, 1.24, 0.640, 0.17, 'terracotta', 32);
    this.place(jac, 489, 137, 0, true);

    this.place(this.H.createBathroomVanity(1.56, 0.50, 2), 522, 276, Math.PI, true);
    this.place(this.H.createToilet(), 608, 188, -Math.PI * 0.5, true);
    this.place(this.H.createShowerFixtures(1.18, 0.80), 592, 152, 0, true);
    this.place(this.H.createToilet(), 608, 234, -Math.PI * 0.5, true);
    this.place(this.H.createShowerFixtures(1.18, 0.80), 592, 270, Math.PI, true);
  }

  // =========================================================================
  // 8. WEST WING SUITES 2, 3, 4 (Unique Art, Palettes, No Overlap!) & BATHS
  // =========================================================================
  private populateWestSuitesAndBaths(): void {
    // --- SUITE 2 (Coastal Indigo & Channel-Tufted Bouclé Headboard) ---
    this.addRug(72, 186, 158, 272, 'rug_oatmeal');
    this.place(this.H.createBed(1.58, 1.96, 'fabric_linen_white', 'fabric_slate', 'walnut_fluted', 'tufted'), 114, 218, 0);
    this.place(this.H.createNightstand(true, 'globe'), 70, 184, 0);
    this.place(this.H.createNightstand(true, 'globe'), 156, 184, 0);
    this.place(this.H.createWardrobe(2.10, 0.52, 2.65, 'lacquer_warm_white'), 188, 218, -Math.PI * 0.5, true);
    this.place(this.H.createWardrobe(1.42, 0.52, 2.65, 'lacquer_warm_white'), 188, 340, -Math.PI * 0.5, true);
    this.place(this.H.createStudyDesk(1.75), 100, 300, Math.PI);
    this.place(this.H.createWallArt(0.86, 0.96, 'art_suite2', true), 114, 173, 0, false, 1.94);
    this.place(this.H.createBathroomVanity(0.74, 0.44, 1), 158, 362, Math.PI, true);
    this.place(this.H.createToilet(), 116, 360, Math.PI, true);
    this.place(this.H.createShowerFixtures(1.16, 0.90, 'right'), 84, 344, 0, true);

    // --- SUITE 3 (Botanical Olive Sage & Architectural Oak Ledge Headboard) ---
    this.addRug(72, 474, 158, 558, 'rug_geometric');
    this.place(this.H.createBed(1.58, 1.96, 'fabric_cream', 'fabric_sage', 'oak_furniture', 'oak_ledge'), 114, 522, Math.PI);
    this.place(this.H.createNightstand(true, 'shade'), 70, 556, Math.PI);
    this.place(this.H.createNightstand(true, 'shade'), 156, 556, Math.PI);
    this.place(this.H.createWardrobe(2.15, 0.52, 2.65, 'lacquer_greige'), 188, 522, -Math.PI * 0.5, true);
    this.place(this.H.createWardrobe(1.38, 0.52, 2.65, 'lacquer_greige'), 188, 410, -Math.PI * 0.5, true);
    this.place(this.H.createStudyDesk(1.75), 100, 448, 0);
    this.place(this.H.createWallArt(0.86, 0.96, 'art_suite3', true), 114, 569, Math.PI, false, 1.94);
    this.place(this.H.createBathroomVanity(0.74, 0.44, 1), 158, 388, 0, true);
    this.place(this.H.createToilet(), 116, 390, 0, true);
    this.place(this.H.createShowerFixtures(0.95, 1.08), 86, 405, Math.PI, true);

    // --- SUITE 4 (Warm Sienna Terracotta & Bookmatched Walnut + Brass Inlay Headboard) ---
    this.addRug(72, 670, 158, 752, 'rug_oatmeal');
    this.place(this.H.createBed(1.58, 1.96, 'fabric_linen_white', 'fabric_terracotta', 'walnut_smooth', 'arched_walnut'), 114, 718, Math.PI);
    this.place(this.H.createNightstand(true, 'cylinder'), 70, 750, Math.PI);
    this.place(this.H.createNightstand(true, 'cylinder'), 156, 750, Math.PI);
    this.place(this.H.createWardrobe(2.10, 0.52, 2.65, 'lacquer_warm_white'), 188, 718, -Math.PI * 0.5, true);
    this.place(this.H.createWardrobe(1.35, 0.52, 2.65, 'lacquer_warm_white'), 188, 606, -Math.PI * 0.5, true);
    this.place(this.H.createStudyDesk(1.75), 100, 644, 0);
    this.place(this.H.createWallArt(0.86, 0.96, 'art_suite4', true), 114, 761, Math.PI, false, 1.94);
    this.place(this.H.createBathroomVanity(0.74, 0.44, 1), 158, 586, 0, true);
    this.place(this.H.createToilet(), 116, 588, 0, true);
    this.place(this.H.createShowerFixtures(0.95, 1.08), 86, 602, Math.PI, true);
  }

  public setFurnished(furnished: boolean): void {
    this.isFurnished = furnished;
    this.movableFurnitureGroup.visible = furnished;
    this.tallTreesGroup.visible = this.isFurnished && !this.isCutaway;
  }

  public setCutaway(cutaway: boolean): void {
    this.isCutaway = cutaway;
    this.tallTreesGroup.visible = this.isFurnished && !this.isCutaway;
    this.tallClosetUpperGroup.visible = !this.isCutaway;
  }

  /** Distance-cull expensive planar Reflector mirror render pass whenever camera is away from Powder Room! */
  public updateMirrorVisibility(cameraPos: THREE.Vector3): void {
    const nearPowder = cameraPos.distanceToSquared(this.mirrorWorldPos) < 20.25; // 4.5m radius
    for (const m of this.planarMirrors) {
      m.visible = nearPowder;
    }
  }
}
