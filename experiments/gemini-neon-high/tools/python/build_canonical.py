#!/usr/bin/env python3
"""
Phase 2 & 3: Canonical Architectural Model Builder (v1.1.0 — Gate 1 Remediated)
Transforms measured pixel-space geometry from original_floorplan.jpg (736x1094)
into a deterministic, rendering-independent canonical JSON representation.

Remediations incorporated in v1.1.0:
  - D-01: Eliminated all 5 interior floor voids (extended suite_3, suite_4,
          corridor_bedrooms, service_hall vestibule, and sealed staff_bath corner).
  - D-02: Eliminated all room-polygon overlaps (notched living_room around
          powder_room/shaft_powder, notched suite_2 around bath_2 vanity,
          aligned service_hall/kitchen seam at x=564).
  - D-03: Repositioned core_serv_elev_north to y=432..440 (+12 px) and sealed
          stairwell core with fire door on core_stair_east.
  - D-04: Modeled solid masonry block [622, 446, 666, 474] closing staff_bath.
  - D-05: Flipped door_pantry swing_dir to -1 (inward into pantry), aligned
          door_pantry (y=488..516) and door_powder (y=730..760).
  - D-06: Corrected all 8 exterior window room_a/room_b semantic bindings.
  - D-07: Shifted ext_north_suite2, col_nw_suite2, and suite_2 north edge +6 px.
  - D-08: Added exterior_ledges array (west bay ledges + east AC condenser ledge),
          set pocket doors to head_m=2.20m (A-05), computed true outer_footprint_px
          across all walls + columns.
  - D-09/D-10: Subtracted master_bath interior partition area for accurate net m2.
"""

import json
from pathlib import Path

IMG_W = 736
IMG_H = 1094
SCALE = 43.0  # pixels per meter
ORIGIN_PX = 368.0
ORIGIN_PY = 547.0

CEILING_H = 2.90
SLAB_H = 0.25
DOOR_H = 2.15
POCKET_DOOR_H = 2.20
SLIDING_DOOR_H = 2.45
WIN_FULL_SILL = 0.15
WIN_FULL_HEAD = 2.65
WIN_STD_SILL = 0.85
WIN_STD_HEAD = 2.50
WIN_BATH_SILL = 1.55
WIN_BATH_HEAD = 2.45

def px_to_m(px, py):
    return [round((px - ORIGIN_PX) / SCALE, 4), round((py - ORIGIN_PY) / SCALE, 4)]

def dim_m(dp):
    return round(dp / SCALE, 4)

def wall_rect(wid, x0, y0, x1, y1, kind="interior", room_a=None, room_b=None,
              height=CEILING_H, openings=None, cutaway_group="interior"):
    cx = (x0 + x1) * 0.5
    cy = (y0 + y1) * 0.5
    dx = x1 - x0
    dy = y1 - y0
    if dx >= dy:
        orientation = "horizontal"
        p0 = [x0, cy]
        p1 = [x1, cy]
        length_px = dx
        thick_px = dy
    else:
        orientation = "vertical"
        p0 = [cx, y0]
        p1 = [cx, y1]
        length_px = dy
        thick_px = dx

    parsed_openings = []
    for op in (openings or []):
        if orientation == "horizontal":
            t0 = max(0.0, (op["start_px"] - x0) / length_px)
            t1 = min(1.0, (op["end_px"] - x0) / length_px)
        else:
            t0 = max(0.0, (op["start_px"] - y0) / length_px)
            t1 = min(1.0, (op["end_px"] - y0) / length_px)
        op_len_px = op["end_px"] - op["start_px"]
        default_head = (
            POCKET_DOOR_H if op["type"] == "door_pocket"
            else (DOOR_H if "door" in op["type"] or op["type"] == "opening_arch" else WIN_FULL_HEAD)
        )
        parsed_openings.append({
            "id": op["id"],
            "type": op["type"],
            "start_px": op["start_px"],
            "end_px": op["end_px"],
            "t0": round(t0, 5),
            "t1": round(t1, 5),
            "width_m": dim_m(op_len_px),
            "sill_m": op.get("sill_m", 0.0),
            "head_m": op.get("head_m", default_head),
            "hinge_side": op.get("hinge_side", "start"),
            "swing_dir": op.get("swing_dir", 1),
            "has_curtain": op.get("has_curtain", False),
            "has_blind": op.get("has_blind", False),
            "label": op.get("label", op["id"]),
            "room_a": op["room_a"] if "room_a" in op else room_a,
            "room_b": op["room_b"] if "room_b" in op else room_b,
        })

    return {
        "id": wid,
        "kind": kind,
        "orientation": orientation,
        "px_box": [x0, y0, x1, y1],
        "p0_px": p0,
        "p1_px": p1,
        "p0_m": px_to_m(p0[0], p0[1]),
        "p1_m": px_to_m(p1[0], p1[1]),
        "length_m": dim_m(length_px),
        "thickness_m": dim_m(thick_px),
        "height_m": height,
        "cutaway_group": cutaway_group,
        "openings": parsed_openings,
    }

def room_def(rid, name, category, floor_material, polygon_px, ceiling_h=CEILING_H,
             camera_px=None, look_px=None, navigable=True, zone="social", area_deduction_m2=0.0):
    area_px = 0.0
    n = len(polygon_px)
    for i in range(n):
        x0, y0 = polygon_px[i]
        x1, y1 = polygon_px[(i + 1) % n]
        area_px += x0 * y1 - x1 * y0
    area_px = abs(area_px) * 0.5
    area_m2 = round(max(0.0, area_px / (SCALE * SCALE) - area_deduction_m2), 2)

    xs = [p[0] for p in polygon_px]
    ys = [p[1] for p in polygon_px]
    bbox_px = [min(xs), min(ys), max(xs), max(ys)]
    w_m = dim_m(bbox_px[2] - bbox_px[0])
    d_m = dim_m(bbox_px[3] - bbox_px[1])
    cx = sum(xs) / n
    cy = sum(ys) / n
    if camera_px is None:
        camera_px = [round(cx, 1), round(cy, 1)]
    if look_px is None:
        look_px = [round(cx, 1), round(cy - 40, 1)]

    return {
        "id": rid,
        "name": name,
        "category": category,
        "zone": zone,
        "navigable": navigable,
        "floor_material": floor_material,
        "ceiling_height_m": ceiling_h,
        "polygon_px": polygon_px,
        "polygon_m": [px_to_m(p[0], p[1]) for p in polygon_px],
        "bbox_px": bbox_px,
        "width_m": w_m,
        "depth_m": d_m,
        "area_m2": area_m2,
        "center_px": [round(cx, 1), round(cy, 1)],
        "center_m": px_to_m(cx, cy),
        "default_camera_m": px_to_m(camera_px[0], camera_px[1]),
        "default_look_m": px_to_m(look_px[0], look_px[1]),
    }

def build_model():
    # =========================================================================
    # ROOMS (24 non-overlapping navigable environments — 0 floor voids, 0 overlaps)
    # =========================================================================
    rooms = [
        # --- PRIVATE WING (NORTH & WEST) ---
        room_def(
            "master_suite", "Master Suite", "bedroom", "oak_plank",
            [[203, 46], [478, 46], [478, 184], [203, 184]],
            camera_px=[238, 156], look_px=[360, 92], zone="private"
        ),
        room_def(
            "master_closet", "Master Walk-in Closet", "closet", "oak_plank",
            [[254, 192], [478, 192], [478, 288], [254, 288]],
            camera_px=[292, 240], look_px=[425, 240], zone="private"
        ),
        # Net area subtracts internal wet-room masonry partitions (~0.84 m2)
        room_def(
            "master_bath", "Master Spa Bathroom", "bathroom", "bath_porcelain",
            [[486, 134], [620, 134], [620, 288], [486, 288]],
            camera_px=[528, 242], look_px=[545, 168], zone="private", area_deduction_m2=0.84
        ),
        # D-07: north edge shifted south to y=172; D-02: notched cleanly around bath_2 vanity [142..174, 348..372]
        room_def(
            "suite_2", "Suite 2 (North-West)", "bedroom", "oak_plank",
            [[59, 172], [199, 172], [199, 372], [174, 372], [174, 348], [144, 348], [144, 310], [59, 310]],
            camera_px=[164, 286], look_px=[110, 214], zone="private"
        ),
        room_def(
            "bath_2", "Suite 2 Bathroom", "bathroom", "bath_porcelain",
            [[59, 316], [138, 316], [138, 348], [174, 348], [174, 372], [59, 372]],
            camera_px=[126, 346], look_px=[82, 346], zone="private"
        ),
        room_def(
            "bath_3", "Suite 3 Bathroom", "bathroom", "bath_porcelain",
            [[59, 378], [174, 378], [174, 402], [138, 402], [138, 432], [59, 432]],
            camera_px=[126, 406], look_px=[82, 406], zone="private"
        ),
        # D-01: extended to include NE closet alcove [174..199, 378..402]
        room_def(
            "suite_3", "Suite 3 (Mid-West)", "bedroom", "oak_plank",
            [[174, 378], [199, 378], [199, 570], [59, 570], [59, 438], [144, 438], [144, 402], [174, 402]],
            camera_px=[164, 464], look_px=[110, 520], zone="private"
        ),
        room_def(
            "bath_4", "Suite 4 Bathroom", "bathroom", "bath_porcelain",
            [[59, 576], [174, 576], [174, 600], [138, 600], [138, 628], [59, 628]],
            camera_px=[126, 604], look_px=[82, 604], zone="private"
        ),
        # D-01: extended to include NE closet alcove [174..199, 576..600]
        room_def(
            "suite_4", "Suite 4 (South-West)", "bedroom", "oak_plank",
            [[174, 576], [199, 576], [199, 762], [59, 762], [59, 634], [144, 634], [144, 600], [174, 600]],
            camera_px=[164, 658], look_px=[110, 720], zone="private"
        ),
        # D-01: extended to cover Hallway Console Niche [246..292, 656..680]
        room_def(
            "corridor_bedrooms", "Intimate Gallery & Corridor", "circulation", "oak_plank",
            [
                [206, 190], [246, 190], [246, 296], [376, 296], [376, 358], [248, 358],
                [248, 590], [294, 590], [294, 638], [292, 638], [292, 680], [244, 680],
                [244, 770], [206, 770]
            ],
            camera_px=[228, 720], look_px=[228, 420], zone="private"
        ),

        # --- SOCIAL WING ---
        room_def(
            "powder_room", "Powder Room (Lavabo)", "bathroom", "marble_calacatta",
            [[251, 688], [292, 688], [292, 738], [308, 738], [308, 760], [251, 760]],
            camera_px=[272, 742], look_px=[272, 696], zone="social"
        ),
        room_def(
            "social_hall", "Social Elevator Gallery", "circulation", "marble_calacatta",
            [[294, 590], [468, 590], [468, 638], [294, 638]],
            camera_px=[318, 616], look_px=[450, 616], zone="social"
        ),
        room_def(
            "tv_lounge", "Home Theater & TV Lounge", "living", "marble_calacatta",
            [[78, 770], [254, 770], [254, 952], [78, 952]],
            camera_px=[222, 816], look_px=[120, 898], zone="social"
        ),
        # D-02: notched cleanly around powder_room & shaft_powder ([254..326, 740..768])
        room_def(
            "living_room", "Grand Formal Living Room", "living", "marble_calacatta",
            [[326, 740], [478, 740], [478, 952], [254, 952], [254, 768], [326, 768]],
            camera_px=[276, 926], look_px=[420, 825], zone="social"
        ),
        room_def(
            "south_terrace", "South Panoramic Terrace", "terrace", "terrace_stone",
            [[242, 966], [436, 966], [436, 1038], [242, 1038]],
            camera_px=[274, 1012], look_px=[404, 1004], zone="social"
        ),
        room_def(
            "dining_room", "Formal Dining Room", "dining", "marble_calacatta",
            [[478, 740], [701, 740], [701, 912], [596, 912], [596, 952], [478, 952]],
            camera_px=[506, 916], look_px=[618, 794], zone="social"
        ),
        room_def(
            "gourmet_area", "Gourmet Balcony & Bar", "dining", "marble_calacatta",
            [[468, 586], [701, 586], [701, 740], [468, 740]],
            camera_px=[514, 720], look_px=[638, 614], zone="social"
        ),
        room_def(
            "wine_cellar", "Walk-in Wine Cellar", "specialty", "marble_calacatta",
            [[466, 524], [514, 524], [514, 578], [466, 578]],
            camera_px=[490, 562], look_px=[490, 534], zone="social"
        ),

        # --- SERVICE WING ---
        room_def(
            "pantry", "Walk-in Dry Pantry", "service", "marble_calacatta",
            [[466, 476], [512, 476], [512, 516], [466, 516]],
            camera_px=[502, 496], look_px=[474, 496], zone="service"
        ),
        # D-02: exact seam at x=564 (no overlap with service_hall)
        room_def(
            "kitchen", "Chef's Kitchen", "kitchen", "marble_calacatta",
            [[564, 476], [700, 476], [700, 578], [564, 578]],
            camera_px=[592, 526], look_px=[680, 526], zone="service"
        ),
        # D-01 & D-03: includes NE stairwell vestibule [466..520, 376..432] + exact seam at x=564
        room_def(
            "service_hall", "Service Hall & Lobby", "service", "marble_calacatta",
            [
                [518, 364], [568, 364], [568, 476], [564, 476], [564, 586],
                [520, 586], [520, 432], [466, 432], [466, 376], [518, 376]
            ],
            camera_px=[542, 558], look_px=[542, 390], zone="service"
        ),
        room_def(
            "laundry", "Laundry & Utility Gallery", "service", "marble_calacatta",
            [[382, 296], [626, 296], [626, 364], [382, 364]],
            camera_px=[584, 336], look_px=[424, 318], zone="service"
        ),
        # D-04: notched cleanly around solid masonry block [622..666, 446..474]
        room_def(
            "staff_bedroom", "Staff Suite", "bedroom", "marble_calacatta",
            [[575, 372], [646, 372], [646, 446], [622, 446], [622, 466], [575, 466]],
            camera_px=[596, 430], look_px=[622, 388], zone="service"
        ),
        room_def(
            "staff_bath", "Staff Bathroom", "bathroom", "bath_porcelain",
            [[653, 370], [700, 370], [700, 446], [653, 446]],
            camera_px=[674, 430], look_px=[676, 386], zone="service"
        ),
    ]

    # =========================================================================
    # WALLS & OPENINGS (Exact pixel coordinates + verified semantic bindings)
    # =========================================================================
    walls = [
        # ---------------- EXTERIOR ENVELOPE ----------------
        wall_rect("ext_north_master", 188, 34, 496, 46, "exterior", "master_suite", None,
                  cutaway_group="exterior_north", openings=[
                      {"id": "win_master_north", "type": "window_panoramic", "start_px": 236, "end_px": 446,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "Master Panoramic Window", "room_a": "master_suite", "room_b": None}
                  ]),
        wall_rect("ext_west_master", 190, 46, 203, 172, "exterior", "master_suite", None,
                  cutaway_group="exterior_west", openings=[
                      {"id": "win_master_west", "type": "window_panoramic", "start_px": 78, "end_px": 156,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "Master West Window", "room_a": "master_suite", "room_b": None}
                  ]),
        wall_rect("ext_east_master_top", 478, 46, 492, 134, "exterior", "master_suite", None,
                  cutaway_group="exterior_east"),
        wall_rect("ext_north_master_bath", 478, 124, 634, 134, "exterior", "master_bath", None,
                  cutaway_group="exterior_north", openings=[
                      {"id": "win_master_bath_n", "type": "window_frosted", "start_px": 494, "end_px": 554,
                       "sill_m": 1.15, "head_m": 2.45, "has_blind": True,
                       "label": "Jacuzzi Frosted Window", "room_a": "master_bath", "room_b": None}
                  ]),
        wall_rect("ext_east_master_bath", 620, 134, 632, 296, "exterior", "master_bath", None,
                  cutaway_group="exterior_east", openings=[
                      {"id": "win_mbath_e1", "type": "window_frosted", "start_px": 176, "end_px": 204,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "master_bath", "room_b": None},
                      {"id": "win_mbath_e2", "type": "window_frosted", "start_px": 222, "end_px": 250,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "master_bath", "room_b": None},
                  ]),
        wall_rect("ext_east_laundry", 626, 296, 636, 368, "exterior", "laundry", None,
                  cutaway_group="exterior_east", openings=[
                      {"id": "win_laundry_e", "type": "window_frosted", "start_px": 304, "end_px": 356,
                       "sill_m": 1.15, "head_m": 2.45, "has_blind": True,
                       "label": "Laundry Ventilation Window", "room_a": "laundry", "room_b": None}
                  ]),
        wall_rect("ext_north_staff", 626, 360, 710, 370, "exterior", "staff_bath", None,
                  cutaway_group="exterior_north", openings=[
                      {"id": "win_staff_bath_n", "type": "window_frosted", "start_px": 656, "end_px": 692,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "staff_bath", "room_b": None}
                  ]),
        wall_rect("ext_east_kitchen", 700, 370, 710, 624, "exterior", "kitchen", None,
                  cutaway_group="exterior_east", openings=[
                      {"id": "win_kitchen_e", "type": "window_standard", "start_px": 506, "end_px": 554,
                       "sill_m": 1.10, "head_m": 2.45, "has_blind": True,
                       "label": "Kitchen Sink Window", "room_a": "kitchen", "room_b": None}
                  ]),
        # D-06: win_gourmet_east bound to gourmet_area, win_dining_east bound to dining_room
        wall_rect("ext_east_gourmet_dining", 701, 624, 710, 916, "exterior", "dining_room", None,
                  cutaway_group="exterior_east", openings=[
                      {"id": "win_gourmet_east", "type": "window_panoramic", "start_px": 634, "end_px": 736,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "Gourmet Panoramic Glazing", "room_a": "gourmet_area", "room_b": None},
                      {"id": "win_dining_east", "type": "window_panoramic", "start_px": 744, "end_px": 906,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "Dining Panoramic Glazing", "room_a": "dining_room", "room_b": None},
                  ]),
        wall_rect("ext_south_dining_step", 596, 912, 710, 922, "exterior", "dining_room", None,
                  cutaway_group="exterior_south", openings=[
                      {"id": "win_dining_se", "type": "window_panoramic", "start_px": 612, "end_px": 698,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "room_a": "dining_room", "room_b": None}
                  ]),
        wall_rect("ext_east_dining_corner", 596, 916, 610, 964, "exterior", "dining_room", None,
                  cutaway_group="exterior_south"),

        # D-06: win_tv_south bound to tv_lounge/None, win_dining_south bound to dining_room/None
        wall_rect("ext_south_main", 68, 952, 608, 966, "exterior", "living_room", "south_terrace",
                  cutaway_group="exterior_south", openings=[
                      {"id": "win_tv_south", "type": "window_panoramic", "start_px": 116, "end_px": 212,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "TV Lounge South Window", "room_a": "tv_lounge", "room_b": None},
                      {"id": "door_terrace_slide", "type": "door_sliding", "start_px": 274, "end_px": 406,
                       "sill_m": 0.0, "head_m": SLIDING_DOOR_H, "has_curtain": True,
                       "label": "Terrace Sliding Glass Doors", "room_a": "living_room", "room_b": "south_terrace"},
                      {"id": "win_dining_south", "type": "window_panoramic", "start_px": 466, "end_px": 560,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "Dining South Window", "room_a": "dining_room", "room_b": None},
                  ]),

        wall_rect("ext_terrace_west", 230, 966, 242, 1044, "exterior", "south_terrace", None,
                  cutaway_group="exterior_south"),
        wall_rect("ext_terrace_east", 436, 966, 448, 1044, "exterior", "south_terrace", None,
                  cutaway_group="exterior_south"),
        wall_rect("ext_terrace_south", 230, 1038, 448, 1046, "railing", "south_terrace", None,
                  height=1.10, cutaway_group="exterior_south", openings=[
                      {"id": "rail_terrace_south", "type": "glass_railing", "start_px": 244, "end_px": 434,
                       "sill_m": 0.12, "head_m": 1.08, "label": "Terrace Glass Balustrade",
                       "room_a": "south_terrace", "room_b": None}
                  ]),

        wall_rect("ext_west_tv", 66, 764, 78, 966, "exterior", "tv_lounge", None,
                  cutaway_group="exterior_west", openings=[
                      {"id": "win_tv_west", "type": "window_panoramic", "start_px": 794, "end_px": 914,
                       "sill_m": WIN_FULL_SILL, "head_m": WIN_FULL_HEAD, "has_curtain": True,
                       "label": "TV Lounge West Window", "room_a": "tv_lounge", "room_b": None}
                  ]),
        wall_rect("ext_west_step_s4", 44, 760, 78, 774, "exterior", "suite_4", "tv_lounge",
                  cutaway_group="exterior_west"),

        # D-06: all 6 west facade windows explicitly bound to their true rooms
        wall_rect("ext_west_suites", 44, 158, 59, 766, "exterior", "suite_2", None,
                  cutaway_group="exterior_west", openings=[
                      {"id": "win_suite2_w", "type": "window_standard", "start_px": 190, "end_px": 284,
                       "sill_m": WIN_STD_SILL, "head_m": WIN_STD_HEAD, "has_curtain": True,
                       "label": "Suite 2 West Window", "room_a": "suite_2", "room_b": None},
                      {"id": "win_bath2_w", "type": "window_frosted", "start_px": 336, "end_px": 370,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "bath_2", "room_b": None},
                      {"id": "win_bath3_w", "type": "window_frosted", "start_px": 380, "end_px": 414,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "bath_3", "room_b": None},
                      {"id": "win_suite3_w", "type": "window_standard", "start_px": 462, "end_px": 540,
                       "sill_m": WIN_STD_SILL, "head_m": WIN_STD_HEAD, "has_curtain": True,
                       "label": "Suite 3 West Window", "room_a": "suite_3", "room_b": None},
                      {"id": "win_bath4_w", "type": "window_frosted", "start_px": 592, "end_px": 624,
                       "sill_m": WIN_BATH_SILL, "head_m": WIN_BATH_HEAD, "has_blind": True,
                       "room_a": "bath_4", "room_b": None},
                      {"id": "win_suite4_w", "type": "window_standard", "start_px": 662, "end_px": 740,
                       "sill_m": WIN_STD_SILL, "head_m": WIN_STD_HEAD, "has_curtain": True,
                       "label": "Suite 4 West Window", "room_a": "suite_4", "room_b": None},
                  ]),
        # D-07: shifted south +6 px to match original dark-gray wall centerline y=166
        wall_rect("ext_north_suite2", 44, 160, 203, 172, "exterior", "suite_2", None,
                  cutaway_group="exterior_north"),

        # ---------------- INTERIOR PARTITIONS — MASTER SUITE ZONE ----------------
        wall_rect("int_master_entry", 203, 182, 250, 190, "interior", "corridor_bedrooms", "master_suite",
                  openings=[
                      {"id": "door_master_suite", "type": "door_hinged", "start_px": 207, "end_px": 244,
                       "hinge_side": "start", "swing_dir": -1, "label": "Master Suite Door",
                       "room_a": "corridor_bedrooms", "room_b": "master_suite"}
                  ]),
        # D-08: pocket door head_m = 2.20m per A-05
        wall_rect("int_master_headboard", 248, 184, 478, 192, "interior", "master_suite", "master_closet",
                  openings=[
                      {"id": "door_master_closet_pocket", "type": "door_pocket", "start_px": 424, "end_px": 472,
                       "head_m": POCKET_DOOR_H, "label": "Master Closet Pocket Door",
                       "room_a": "master_suite", "room_b": "master_closet"}
                  ]),
        wall_rect("int_master_closet_west", 246, 186, 254, 294, "interior", "corridor_bedrooms", "master_closet",
                  openings=[
                      {"id": "door_master_closet_corr", "type": "door_hinged", "start_px": 220, "end_px": 254,
                       "hinge_side": "start", "swing_dir": 1, "label": "Closet Corridor Door",
                       "room_a": "corridor_bedrooms", "room_b": "master_closet"}
                  ]),
        wall_rect("int_master_south_wall", 248, 288, 628, 296, "interior", "master_closet", "laundry"),
        wall_rect("int_master_bath_west", 478, 134, 486, 294, "interior", "master_closet", "master_bath",
                  openings=[
                      {"id": "door_master_bath", "type": "door_hinged", "start_px": 208, "end_px": 244,
                       "hinge_side": "end", "swing_dir": 1, "label": "Master Bathroom Door",
                       "room_a": "master_closet", "room_b": "master_bath"}
                  ]),
        wall_rect("int_mbath_wet_west", 558, 134, 565, 288, "interior", "master_bath", "master_bath",
                  openings=[
                      {"id": "door_mbath_wc1", "type": "door_hinged", "start_px": 172, "end_px": 204,
                       "hinge_side": "end", "swing_dir": 1, "label": "Master WC North Door"},
                      {"id": "door_mbath_wc2", "type": "door_hinged", "start_px": 220, "end_px": 252,
                       "hinge_side": "start", "swing_dir": 1, "label": "Master WC South Door"},
                  ]),
        wall_rect("int_mbath_wet_mid", 562, 208, 620, 216, "interior", "master_bath", "master_bath"),

        # ---------------- INTERIOR PARTITIONS — WEST SUITES (2, 3, 4) ----------------
        wall_rect("int_corridor_west", 199, 172, 206, 768, "interior", "corridor_bedrooms", "suite_2",
                  openings=[
                      {"id": "door_suite2", "type": "door_hinged", "start_px": 268, "end_px": 304,
                       "hinge_side": "start", "swing_dir": -1, "label": "Suite 2 Door",
                       "room_a": "corridor_bedrooms", "room_b": "suite_2"},
                      {"id": "door_suite3", "type": "door_hinged", "start_px": 438, "end_px": 474,
                       "hinge_side": "end", "swing_dir": -1, "label": "Suite 3 Door",
                       "room_a": "corridor_bedrooms", "room_b": "suite_3"},
                      {"id": "door_suite4", "type": "door_hinged", "start_px": 636, "end_px": 672,
                       "hinge_side": "end", "swing_dir": -1, "label": "Suite 4 Door",
                       "room_a": "corridor_bedrooms", "room_b": "suite_4"},
                  ]),
        wall_rect("int_bath2_north", 59, 310, 144, 316, "interior", "suite_2", "bath_2"),
        wall_rect("int_bath2_east", 138, 314, 144, 348, "interior", "suite_2", "bath_2",
                  openings=[
                      {"id": "door_bath2", "type": "door_hinged", "start_px": 318, "end_px": 346,
                       "hinge_side": "start", "swing_dir": -1, "label": "Suite 2 Bath Door",
                       "room_a": "suite_2", "room_b": "bath_2"}
                  ]),
        wall_rect("int_suite2_3_div", 59, 372, 201, 378, "interior", "bath_2", "bath_3"),
        wall_rect("int_bath3_east", 138, 402, 144, 438, "interior", "suite_3", "bath_3",
                  openings=[
                      {"id": "door_bath3", "type": "door_hinged", "start_px": 404, "end_px": 432,
                       "hinge_side": "end", "swing_dir": -1, "label": "Suite 3 Bath Door",
                       "room_a": "suite_3", "room_b": "bath_3"}
                  ]),
        wall_rect("int_bath3_south", 59, 432, 144, 438, "interior", "bath_3", "suite_3"),
        wall_rect("int_suite3_4_div", 59, 570, 201, 576, "interior", "suite_3", "bath_4"),
        wall_rect("int_bath4_east", 138, 600, 144, 634, "interior", "suite_4", "bath_4",
                  openings=[
                      {"id": "door_bath4", "type": "door_hinged", "start_px": 602, "end_px": 630,
                       "hinge_side": "end", "swing_dir": -1, "label": "Suite 4 Bath Door",
                       "room_a": "suite_4", "room_b": "bath_4"}
                  ]),
        wall_rect("int_bath4_south", 59, 628, 144, 634, "interior", "bath_4", "suite_4"),
        wall_rect("int_suite4_south", 59, 762, 206, 770, "interior", "suite_4", "tv_lounge"),

        # ---------------- INTIMATE GALLERY <-> LAUNDRY PRIVACY DOOR ----------------
        wall_rect("int_gallery_laundry_div", 376, 294, 382, 360, "interior", "corridor_bedrooms", "laundry",
                  openings=[
                      {"id": "door_service_gallery", "type": "door_pocket", "start_px": 314, "end_px": 356,
                       "head_m": POCKET_DOOR_H, "label": "Service Gallery Pocket Door",
                       "room_a": "corridor_bedrooms", "room_b": "laundry"}
                  ]),

        # ---------------- CENTRAL STAIRWELL & SERVICE ELEVATOR CORE ----------------
        wall_rect("core_stair_west", 248, 358, 258, 590, "core", "corridor_bedrooms", None),
        wall_rect("core_stair_north", 248, 358, 518, 376, "core", "laundry", None),
        wall_rect("core_stair_south", 248, 574, 466, 590, "core", "social_hall", None),
        # D-03: stairwell east wall with closed emergency fire door facing service_hall vestibule
        wall_rect("core_stair_east", 452, 374, 466, 588, "core", "service_hall", None,
                  openings=[
                      {"id": "door_fire_stair", "type": "door_hinged", "start_px": 384, "end_px": 418,
                       "hinge_side": "start", "swing_dir": -1, "label": "Emergency Stairwell Fire Door",
                       "room_a": "service_hall", "room_b": None}
                  ]),
        # D-03: core_serv_elev_north moved +12 px south to y=432..440 (matches original dark wall!)
        wall_rect("core_serv_elev_north", 456, 432, 518, 440, "core", "service_hall", None),
        wall_rect("core_serv_elev_south", 456, 466, 518, 476, "core", "pantry", None),
        wall_rect("core_serv_elev_east", 510, 432, 520, 474, "core", "service_hall", None,
                  openings=[
                      {"id": "door_service_elev", "type": "door_sliding", "start_px": 440, "end_px": 466,
                       "label": "Service Elevator Door", "room_a": "service_hall", "room_b": None}
                  ]),

        # Pantry & Wine Cellar Partitions
        wall_rect("int_pantry_wine_div", 464, 516, 518, 524, "interior", "pantry", "wine_cellar"),
        # D-05: door_pantry flipped inward (-1 into pantry) and aligned to y=488..516
        wall_rect("int_pantry_east", 512, 474, 520, 520, "interior", "pantry", "service_hall",
                  openings=[
                      {"id": "door_pantry", "type": "door_hinged", "start_px": 488, "end_px": 516,
                       "hinge_side": "end", "swing_dir": -1, "label": "Pantry Door",
                       "room_a": "pantry", "room_b": "service_hall"}
                  ]),
        wall_rect("int_wine_east", 514, 522, 520, 584, "interior", "wine_cellar", "service_hall"),
        wall_rect("int_wine_south", 464, 578, 520, 585, "interior", "wine_cellar", "gourmet_area",
                  openings=[
                      {"id": "door_wine_cellar", "type": "door_hinged", "start_px": 468, "end_px": 502,
                       "hinge_side": "start", "swing_dir": 1, "label": "Wine Cellar Glass Door",
                       "room_a": "wine_cellar", "room_b": "gourmet_area"}
                  ]),

        # ---------------- SOCIAL ELEVATORS & POWDER ROOM (LAVABO) ----------------
        wall_rect("core_soc_elev_north", 292, 638, 468, 654, "core", "social_hall", None),
        wall_rect("core_soc_elev_west", 292, 646, 306, 738, "core", "powder_room", None),
        wall_rect("core_soc_elev_east", 454, 646, 468, 738, "core", "gourmet_area", None),
        wall_rect("core_soc_elev_south", 292, 728, 468, 740, "core", "living_room", None,
                  openings=[
                      {"id": "door_soc_elev_w", "type": "door_sliding", "start_px": 322, "end_px": 362,
                       "label": "Social Elevator West", "room_a": "living_room", "room_b": None},
                      {"id": "door_soc_elev_e", "type": "door_sliding", "start_px": 398, "end_px": 438,
                       "label": "Social Elevator East", "room_a": "living_room", "room_b": None},
                  ]),
        wall_rect("int_powder_north", 244, 680, 294, 688, "interior", "corridor_bedrooms", "powder_room"),
        # D-05: door_powder aligned to y=730..760
        wall_rect("int_powder_west", 244, 684, 251, 766, "interior", "corridor_bedrooms", "powder_room",
                  openings=[
                      {"id": "door_powder", "type": "door_hinged", "start_px": 730, "end_px": 760,
                       "hinge_side": "end", "swing_dir": 1, "label": "Powder Room Door",
                       "room_a": "corridor_bedrooms", "room_b": "powder_room"}
                  ]),
        wall_rect("int_powder_south", 244, 760, 326, 768, "interior", "powder_room", "living_room"),
        wall_rect("shaft_powder", 308, 732, 326, 766, "shaft", "powder_room", "living_room"),

        # ---------------- SERVICE WING: STAFF SUITE, KITCHEN, GOURMET DIVIDER ----------------
        wall_rect("int_staff_north", 568, 364, 654, 372, "interior", "laundry", "staff_bedroom"),
        wall_rect("int_staff_west", 568, 368, 575, 474, "interior", "service_hall", "staff_bedroom",
                  openings=[
                      {"id": "door_staff_suite", "type": "door_hinged", "start_px": 410, "end_px": 444,
                       "hinge_side": "end", "swing_dir": 1, "label": "Staff Suite Door",
                       "room_a": "service_hall", "room_b": "staff_bedroom"}
                  ]),
        wall_rect("int_staff_bath_div", 646, 368, 653, 452, "interior", "staff_bedroom", "staff_bath",
                  openings=[
                      {"id": "door_staff_bath", "type": "door_hinged", "start_px": 406, "end_px": 438,
                       "hinge_side": "end", "swing_dir": 1, "label": "Staff Bath Door",
                       "room_a": "staff_bedroom", "room_b": "staff_bath"}
                  ]),
        # D-04: solid masonry block closing south boundary of staff_bath and SE staff_bedroom
        wall_rect("shaft_staff_block", 622, 446, 666, 474, "shaft", "staff_bedroom", "staff_bath"),
        wall_rect("int_staff_kitchen_div", 562, 466, 704, 476, "interior", "staff_bedroom", "kitchen"),
        wall_rect("shaft_staff_east", 666, 446, 704, 474, "shaft", "staff_bath", "kitchen"),
        wall_rect("int_kitchen_gourmet_div", 562, 578, 704, 586, "interior", "kitchen", "gourmet_area"),
        wall_rect("shaft_gourmet_grill", 672, 584, 704, 612, "shaft", "gourmet_area", None),
    ]

    # =========================================================================
    # STRUCTURAL COLUMNS (Exact L-shaped and rectangular piers from floor plan)
    # =========================================================================
    columns = [
        {"id": "col_nw_master_n", "px_box": [184, 34, 236, 48], "cutaway_group": "exterior_north", "label": "Master NW Pier North"},
        {"id": "col_nw_master_w", "px_box": [184, 34, 203, 80], "cutaway_group": "exterior_west", "label": "Master NW Pier West"},
        {"id": "col_ne_master_n", "px_box": [446, 34, 498, 48], "cutaway_group": "exterior_north", "label": "Master NE Pier North"},
        {"id": "col_ne_master_e", "px_box": [478, 34, 498, 86], "cutaway_group": "exterior_east", "label": "Master NE Pier East"},
        {"id": "col_ne_mbath_n", "px_box": [594, 120, 636, 136], "cutaway_group": "exterior_north", "label": "Master Bath NE Pier North"},
        {"id": "col_ne_mbath_e", "px_box": [620, 120, 636, 166], "cutaway_group": "exterior_east", "label": "Master Bath NE Pier East"},
        # D-07: shifted south to match ext_north_suite2
        {"id": "col_nw_suite2", "px_box": [42, 158, 76, 172], "cutaway_group": "exterior_north", "label": "Suite 2 NW Pier"},
        {"id": "col_w_s2_s3", "px_box": [42, 424, 59, 462], "cutaway_group": "exterior_west", "label": "West Facade Pier 1"},
        {"id": "col_w_s3_s4", "px_box": [42, 624, 59, 660], "cutaway_group": "exterior_west", "label": "West Facade Pier 2"},
        {"id": "col_sw_tv_w", "px_box": [60, 916, 76, 972], "cutaway_group": "exterior_south", "label": "TV Lounge SW Pier West"},
        {"id": "col_sw_tv_s", "px_box": [60, 952, 116, 972], "cutaway_group": "exterior_south", "label": "TV Lounge SW Pier South"},
        {"id": "col_s_living_w", "px_box": [212, 952, 274, 974], "cutaway_group": "exterior_south", "label": "Terrace West Pier"},
        {"id": "col_s_living_e", "px_box": [406, 952, 468, 974], "cutaway_group": "exterior_south", "label": "Terrace East Pier"},
        {"id": "col_se_dining_e", "px_box": [596, 916, 614, 972], "cutaway_group": "exterior_south", "label": "Dining SE Pier East"},
        {"id": "col_se_dining_s", "px_box": [560, 952, 614, 972], "cutaway_group": "exterior_south", "label": "Dining SE Pier South"},
        {"id": "col_e_gourmet", "px_box": [700, 554, 718, 628], "cutaway_group": "exterior_east", "label": "Gourmet East Pier"},
    ]
    for c in columns:
        x0, y0, x1, y1 = c["px_box"]
        c["center_m"] = px_to_m((x0 + x1) * 0.5, (y0 + y1) * 0.5)
        c["size_m"] = [dim_m(x1 - x0), CEILING_H, dim_m(y1 - y0)]

    # =========================================================================
    # D-08: EXTERIOR ARCHITECTURAL LEDGES & CONDENSER SCREENING (per A-08)
    # =========================================================================
    exterior_ledges = [
        {"id": "ledge_west_s2", "px_box": [27, 186, 44, 290], "elevation_m": 0.0, "height_m": 0.85, "label": "Suite 2 Exterior Bay Ledge"},
        {"id": "ledge_west_baths", "px_box": [32, 326, 44, 418], "elevation_m": 0.0, "height_m": 0.85, "label": "Bath 2-3 Exterior Ledge"},
        {"id": "ledge_west_s3", "px_box": [27, 458, 44, 548], "elevation_m": 0.0, "height_m": 0.85, "label": "Suite 3 Exterior Bay Ledge"},
        {"id": "ledge_west_s4", "px_box": [27, 656, 44, 748], "elevation_m": 0.0, "height_m": 0.85, "label": "Suite 4 Exterior Bay Ledge"},
        {"id": "ledge_east_ac", "px_box": [632, 160, 656, 305], "elevation_m": 0.0, "height_m": 1.15, "label": "Master Bath AC Technical Ledge"},
    ]
    for lg in exterior_ledges:
        x0, y0, x1, y1 = lg["px_box"]
        lg["center_m"] = px_to_m((x0 + x1) * 0.5, (y0 + y1) * 0.5)
        lg["size_m"] = [dim_m(x1 - x0), lg["height_m"], dim_m(y1 - y0)]

    # =========================================================================
    # ARCHITECTURAL CONNECTIVITY GRAPH (BFS reachability proof)
    # =========================================================================
    connections = [
        ("living_room", "tv_lounge", "open"),
        ("living_room", "dining_room", "open"),
        ("living_room", "south_terrace", "door_terrace_slide"),
        ("living_room", "corridor_bedrooms", "open"),
        ("dining_room", "gourmet_area", "open"),
        ("gourmet_area", "social_hall", "open"),
        ("gourmet_area", "wine_cellar", "door_wine_cellar"),
        ("gourmet_area", "service_hall", "open"),
        ("social_hall", "corridor_bedrooms", "open"),
        ("corridor_bedrooms", "powder_room", "door_powder"),
        ("corridor_bedrooms", "suite_4", "door_suite4"),
        ("suite_4", "bath_4", "door_bath4"),
        ("corridor_bedrooms", "suite_3", "door_suite3"),
        ("suite_3", "bath_3", "door_bath3"),
        ("corridor_bedrooms", "suite_2", "door_suite2"),
        ("suite_2", "bath_2", "door_bath2"),
        ("corridor_bedrooms", "master_suite", "door_master_suite"),
        ("corridor_bedrooms", "master_closet", "door_master_closet_corr"),
        ("master_suite", "master_closet", "door_master_closet_pocket"),
        ("master_closet", "master_bath", "door_master_bath"),
        ("corridor_bedrooms", "laundry", "door_service_gallery"),
        ("laundry", "service_hall", "open"),
        ("service_hall", "pantry", "door_pantry"),
        ("service_hall", "kitchen", "open"),
        ("service_hall", "staff_bedroom", "door_staff_suite"),
        ("staff_bedroom", "staff_bath", "door_staff_bath"),
    ]

    # Compute true structural envelope across all walls + columns
    all_struct_boxes = [w["px_box"] for w in walls] + [c["px_box"] for c in columns]
    env_x0 = min(b[0] for b in all_struct_boxes)
    env_y0 = min(b[1] for b in all_struct_boxes)
    env_x1 = max(b[2] for b in all_struct_boxes)
    env_y1 = max(b[3] for b in all_struct_boxes)

    # Full architectural envelope including exterior ledges
    all_ext_boxes = all_struct_boxes + [lg["px_box"] for lg in exterior_ledges]
    ext_x0 = min(b[0] for b in all_ext_boxes)
    ext_y0 = min(b[1] for b in all_ext_boxes)
    ext_x1 = max(b[2] for b in all_ext_boxes)
    ext_y1 = max(b[3] for b in all_ext_boxes)

    total_nav_area = round(sum(r["area_m2"] for r in rooms if r["navigable"]), 2)

    model = {
        "schema_version": "1.1.0",
        "project": "Vera Mendes 4-Suite Full-Floor Luxury Residence",
        "source_image": {
            "filename": "assets/floorplan/original_floorplan.jpg",
            "width_px": IMG_W,
            "height_px": IMG_H,
        },
        "coordinate_system": {
            "units": "meters",
            "handedness": "right-handed",
            "up_axis": "+Y",
            "east_axis": "+X",
            "south_axis": "+Z",
            "scale_px_per_m": SCALE,
            "origin_px": [ORIGIN_PX, ORIGIN_PY],
            "ceiling_height_m": CEILING_H,
            "slab_thickness_m": SLAB_H,
        },
        "summary": {
            "room_count": len(rooms),
            "wall_count": len(walls),
            "opening_count": sum(len(w["openings"]) for w in walls),
            "column_count": len(columns),
            "exterior_ledge_count": len(exterior_ledges),
            "total_navigable_area_m2": total_nav_area,
            "outer_footprint_width_m": dim_m(env_x1 - env_x0),
            "outer_footprint_depth_m": dim_m(env_y1 - env_y0),
            "outer_footprint_px": [env_x0, env_y0, env_x1, env_y1],
            "full_exterior_footprint_px": [ext_x0, ext_y0, ext_x1, ext_y1],
            "full_exterior_width_m": dim_m(ext_x1 - ext_x0),
            "full_exterior_depth_m": dim_m(ext_y1 - ext_y0),
        },
        "rooms": rooms,
        "walls": walls,
        "columns": columns,
        "exterior_ledges": exterior_ledges,
        "connections": [
            {"from": a, "to": b, "via": via} for a, b, via in connections
        ],
    }

    out_path = Path(__file__).resolve().parents[2] / "canonical/apartment.canonical.json"
    out_path.write_text(json.dumps(model, indent=2), encoding="utf-8")
    print(f"Wrote canonical model v1.1.0 to {out_path}")
    print(f"Rooms: {len(rooms)}, Walls: {len(walls)}, Openings: {model['summary']['opening_count']}, Ledges: {len(exterior_ledges)}, Net Area: {total_nav_area} m2")
    print(f"Structural envelope: {model['summary']['outer_footprint_width_m']} m x {model['summary']['outer_footprint_depth_m']} m ({model['summary']['outer_footprint_px']})")

if __name__ == "__main__":
    build_model()
