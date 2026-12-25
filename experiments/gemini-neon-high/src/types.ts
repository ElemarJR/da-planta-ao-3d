export type VisualizationMode = 'photorealistic' | 'cinematic' | 'architectural';
export type NavigationMode = 'firstperson' | 'freecam' | 'orbit';
export type QualityTier = 'balanced' | 'high' | 'max';

export interface OpeningDef {
  id: string;
  type:
    | 'door_hinged'
    | 'door_sliding'
    | 'door_pocket'
    | 'window_panoramic'
    | 'window_standard'
    | 'window_frosted'
    | 'opening_arch'
    | 'glass_railing';
  start_px: number;
  end_px: number;
  t0: number;
  t1: number;
  width_m: number;
  sill_m: number;
  head_m: number;
  hinge_side: 'start' | 'end';
  swing_dir: number;
  has_curtain: boolean;
  has_blind: boolean;
  label: string;
  room_a: string | null;
  room_b: string | null;
}

export interface WallDef {
  id: string;
  kind: 'exterior' | 'interior' | 'core' | 'shaft' | 'column' | 'railing';
  orientation: 'horizontal' | 'vertical';
  px_box: [number, number, number, number];
  p0_px: [number, number];
  p1_px: [number, number];
  p0_m: [number, number];
  p1_m: [number, number];
  length_m: number;
  thickness_m: number;
  height_m: number;
  cutaway_group: string;
  openings: OpeningDef[];
}

export interface RoomDef {
  id: string;
  name: string;
  category: string;
  zone: string;
  navigable: boolean;
  floor_material: 'oak_plank' | 'marble_calacatta' | 'bath_porcelain' | 'terrace_stone';
  ceiling_height_m: number;
  polygon_px: [number, number][];
  polygon_m: [number, number][];
  bbox_px: [number, number, number, number];
  width_m: number;
  depth_m: number;
  area_m2: number;
  center_px: [number, number];
  center_m: [number, number];
  default_camera_m: [number, number];
  default_look_m: [number, number];
}

export interface ColumnDef {
  id: string;
  px_box: [number, number, number, number];
  cutaway_group: string;
  label: string;
  center_m: [number, number];
  size_m: [number, number, number];
}

export interface ExteriorLedgeDef {
  id: string;
  px_box: [number, number, number, number];
  elevation_m: number;
  height_m: number;
  label: string;
  center_m: [number, number];
  size_m: [number, number, number];
}

export interface CanonicalModel {
  schema_version: string;
  project: string;
  source_image: {
    filename: string;
    width_px: number;
    height_px: number;
  };
  coordinate_system: {
    units: string;
    handedness: string;
    up_axis: string;
    east_axis: string;
    south_axis: string;
    scale_px_per_m: number;
    origin_px: [number, number];
    ceiling_height_m: number;
    slab_thickness_m: number;
  };
  summary: {
    room_count: number;
    wall_count: number;
    opening_count: number;
    column_count: number;
    exterior_ledge_count: number;
    total_navigable_area_m2: number;
    outer_footprint_width_m: number;
    outer_footprint_depth_m: number;
    outer_footprint_px: [number, number, number, number];
    full_exterior_footprint_px: [number, number, number, number];
  };
  rooms: RoomDef[];
  walls: WallDef[];
  columns: ColumnDef[];
  exterior_ledges: ExteriorLedgeDef[];
  connections: { from: string; to: string; via: string }[];
}

export interface Box2D {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  active: boolean;
}
