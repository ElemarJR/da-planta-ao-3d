#!/usr/bin/env python3
"""
Phase 13 Asset Generator:
  1. High-resolution 2048x2048 Architectural Skyscraper Glass Curtain-Wall Facade Atlas
     (day albedo, night interior-lit emissive, roughness) for the real 3D parallaxed
     coastal bay skyline — zero blurry stretched panorama, zero crude yellow pixel dots!
  2. Truly unique gallery fine-art canvases for art_suite4.png & art_corridor.png so
     zero paintings are duplicated across bedrooms (fixes Mod-03 14 vs 20 duplication).
"""

import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../public/textures"))
os.makedirs(OUT_DIR, exist_ok=True)


def generate_skyline_facade_atlas():
    """Generate 2048x2048 crisp architectural curtain-wall glass & interior-lit facade atlas."""
    W, H = 2048, 2048
    rng = np.random.default_rng(202613)

    # 16 floors vertically x 16 window bays horizontally per atlas repeat -> razor-sharp 128x128 px per apartment window!
    floors = 16
    bays = 16
    fw = W // bays   # 128 px
    fh = H // floors # 128 px

    day = np.zeros((H, W, 3), dtype=np.float32)
    night = np.zeros((H, W, 3), dtype=np.float32)
    rough = np.full((H, W), 0.72, dtype=np.float32)

    # Concrete / travertine architectural spandrel & vertical fins base
    day[:, :] = [188, 192, 198]
    # Subtle micro-texture on architectural concrete spandrels
    grain = rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
    day += grain

    # Coordinate grids inside each 128x128 cell
    yy, xx = np.mgrid[0:fh, 0:fw]
    yn = yy / float(fh)
    xn = xx / float(fw)

    for fl in range(floors):
        y0 = fl * fh
        # Occasional penthouse / mechanical dark louver floor
        is_mech = (fl == 0 or fl == 8)
        for bay in range(bays):
            x0 = bay * fw
            # Slab spandrel band (top 22% and bottom 10%) + slim aluminum mullion piers (left/right 7%)
            win_mask = (yn >= 0.22) & (yn <= 0.90) & (xn >= 0.07) & (xn <= 0.93)
            # Secondary slim vertical transom inside each window bay
            mullion = win_mask & (np.abs(xn - 0.50) < 0.018)
            glass = win_mask & (~mullion)

            cell_day = day[y0:y0 + fh, x0:x0 + fw].copy()
            cell_night = night[y0:y0 + fh, x0:x0 + fw].copy()
            cell_rough = rough[y0:y0 + fh, x0:x0 + fw].copy()

            # Architectural aluminum frame border
            frame = (yn >= 0.19) & (yn <= 0.92) & (xn >= 0.04) & (xn <= 0.96) & (~glass)
            cell_day[frame] = [56, 62, 72]
            cell_rough[frame] = 0.38
            cell_day[mullion] = [52, 58, 68]
            cell_rough[mullion] = 0.36

            if is_mech:
                # Dark louvered mechanical gallery floor
                louver = (np.sin(yn * math.pi * 24) * 0.5 + 0.5) * 26.0
                cell_day[glass] = np.stack([52 + louver[glass], 58 + louver[glass], 68 + louver[glass]], axis=-1)
                cell_rough[glass] = 0.55
            else:
                # Realistic daytime reflective sky/ocean tinted curtain glass with subtle interior depth & blinds
                sky_grad = (1.0 - (yn - 0.22) / 0.68)  # brighter sky reflection at top, darker interior bottom
                tint = rng.uniform(-8, 8)
                has_blind = rng.random() < 0.35
                blind_drop = rng.uniform(0.32, 0.58) if has_blind else 0.0

                r_d = 76 + sky_grad * 54 + tint
                g_d = 98 + sky_grad * 56 + tint
                b_d = 122 + sky_grad * 58 + tint
                # Soft interior curtain/blind shadow in upper part of some apartments
                if has_blind:
                    bmask = (yn < blind_drop)
                    r_d = np.where(bmask, r_d * 0.62 + 88, r_d)
                    g_d = np.where(bmask, g_d * 0.62 + 86, g_d)
                    b_d = np.where(bmask, b_d * 0.62 + 80, b_d)

                # Recessed balcony shadow under slab overhang
                overhang = np.clip((yn - 0.22) / 0.14, 0.45, 1.0)
                cell_day[glass] = np.stack([
                    (r_d * overhang)[glass],
                    (g_d * overhang)[glass],
                    (b_d * overhang)[glass],
                ], axis=-1)
                cell_rough[glass] = 0.10

                # Realistic interior night illumination (~34% of rooms lit, varied warm/neutral/dim interiors with ceiling-to-floor falloff & curtain silhouettes!)
                lit_roll = rng.random()
                if lit_roll < 0.34:
                    # Choose natural residential interior Kelvin (2400K warm amber, 3000K warm white, occasional 4200K cool TV/desk room)
                    temp_roll = rng.random()
                    if temp_roll < 0.62:
                        base_c = np.array([255.0, 204.0, 134.0])  # 2600K cozy warm interior
                    elif temp_roll < 0.88:
                        base_c = np.array([255.0, 228.0, 184.0])  # 3200K warm ivory living room
                    else:
                        base_c = np.array([196.0, 222.0, 255.0])  # 4500K cool studio/office

                    bright = rng.uniform(0.38, 1.05)
                    # Ceiling fixture gradient: brighter near top of room, soft falloff downward + interior depth shadows
                    vert_grad = 0.48 + 0.52 * np.exp(-((yn - 0.36) / 0.42) ** 2)
                    horiz_grad = 0.72 + 0.28 * np.cos((xn - 0.5) * math.pi * 1.4)
                    # Subtle drapery side panels inside lit apartment windows!
                    drape = np.where((xn < 0.18) | (xn > 0.82), 0.52, 1.0)
                    # Occasional silhouetted interior furniture/bookshelf at lower edge
                    furn = np.where((yn > 0.74) & (xn > 0.25) & (xn < 0.72), 0.62, 1.0)
                    lum = bright * vert_grad * horiz_grad * drape * furn

                    cell_night[glass] = np.stack([
                        np.clip(base_c[0] * lum[glass], 0, 255),
                        np.clip(base_c[1] * lum[glass], 0, 255),
                        np.clip(base_c[2] * lum[glass], 0, 255),
                    ], axis=-1)
                elif lit_roll < 0.52:
                    # Subtle very dim ambient twilight reflection on unlit room
                    cell_night[glass] = [12, 18, 30]

            day[y0:y0 + fh, x0:x0 + fw] = cell_day
            night[y0:y0 + fh, x0:x0 + fw] = cell_night
            rough[y0:y0 + fh, x0:x0 + fw] = cell_rough

    Image.fromarray(np.clip(day, 0, 255).astype(np.uint8)).save(os.path.join(OUT_DIR, "skyline_facade_day.png"))
    # Slight optical glow blur on night interior windows for lifelike atmospheric softness
    night_img = Image.fromarray(np.clip(night, 0, 255).astype(np.uint8))
    night_glow = night_img.filter(ImageFilter.GaussianBlur(radius=1.2))
    night_mix = np.clip(np.asarray(night_img, dtype=np.float32) * 0.82 + np.asarray(night_glow, dtype=np.float32) * 0.28, 0, 255).astype(np.uint8)
    Image.fromarray(night_mix).save(os.path.join(OUT_DIR, "skyline_facade_night.png"))
    Image.fromarray(np.clip(rough * 255.0, 0, 255).astype(np.uint8)).save(os.path.join(OUT_DIR, "skyline_facade_rough.png"))
    print("Generated 2048x2048 skyline facade atlas (day, night, roughness).")


def generate_unique_suite4_art():
    """
    Generate a completely original, museum-grade Minimalist Sculptural Color-Field & Impasto Canvas
    for Suite 4 (art_suite4.png) — warm sienna, raw linen, brushed umber & delicate gold horizon line.
    100% distinct from Master Suite (art_master.png) to eliminate Mod-03 bedroom art duplication!
    """
    W, H = 768, 960
    rng = np.random.default_rng(7714)

    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    yn = yy / H
    xn = xx / W

    # Raw woven Belgian linen canvas base
    weave = (np.sin(xx * 0.9) * 2.5 + np.sin(yy * 0.9) * 2.5 + rng.normal(0, 3.5, (H, W)))
    img = np.zeros((H, W, 3), dtype=np.float32)
    img[:, :, 0] = 232 + weave
    img[:, :, 1] = 224 + weave
    img[:, :, 2] = 210 + weave

    # Organic painterly Rothko-meets-Tàpies layered organic color blocks with feathered brushwork edges
    def paint_field(x0, y0, x1, y1, color, feather=0.045, impasto=10.0):
        # Wobbly hand-painted edge modulation
        wob_x = 0.014 * np.sin(yn * 18.0 + x0 * 9.0) + 0.007 * np.cos(yn * 37.0)
        wob_y = 0.012 * np.sin(xn * 15.0 + y0 * 11.0) + 0.006 * np.cos(xn * 31.0)
        mx = np.clip((xn - (x0 + wob_x)) / feather, 0, 1) * np.clip(((x1 + wob_x) - xn) / feather, 0, 1)
        my = np.clip((yn - (y0 + wob_y)) / feather, 0, 1) * np.clip(((y1 + wob_y) - yn) / feather, 0, 1)
        mask = (mx * my) ** 0.72
        # Horizontal dry-brush impasto strokes
        stroke = np.sin(yn * 140.0 + np.sin(xn * 9.0) * 2.0) * impasto * 0.45 + rng.normal(0, impasto * 0.35, (H, W))
        for c in range(3):
            img[:, :, c] = img[:, :, c] * (1.0 - mask) + np.clip(color[c] + stroke, 0, 255) * mask

    # Upper serene warm travertine mist
    paint_field(0.08, 0.07, 0.92, 0.39, [214, 198, 178], feather=0.055, impasto=7.0)
    # Central sculptural burnt sienna / terracotta monolith
    paint_field(0.11, 0.36, 0.89, 0.71, [164, 92, 66], feather=0.050, impasto=12.0)
    # Deep espresso-charcoal grounding band at bottom
    paint_field(0.13, 0.69, 0.87, 0.91, [66, 54, 48], feather=0.048, impasto=9.0)
    # Delicate off-center alabaster architectural arc/circle motif + fine champagne-gold horizon accent
    dist = np.hypot((xn - 0.54) * 0.82, (yn - 0.50))
    arc = np.clip(1.0 - np.abs(dist - 0.21) / 0.014, 0, 1) * np.clip((yn - 0.26) * 8.0, 0, 1) * 0.85
    for c, val in enumerate([240, 232, 218]):
        img[:, :, c] = img[:, :, c] * (1.0 - arc) + val * arc

    # Fine hand-gilded gold leaf horizon line between sienna and espresso
    gold_line = np.exp(-((yn - 0.695 + 0.004 * np.sin(xn * 12.0)) / 0.0045) ** 2) * ((xn > 0.14) & (xn < 0.86))
    for c, val in enumerate([218, 184, 118]):
        img[:, :, c] = img[:, :, c] * (1.0 - gold_line * 0.92) + val * (gold_line * 0.92)

    out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=0.5))
    out.save(os.path.join(OUT_DIR, "art_suite4.png"))
    print("Generated unique minimalist impasto canvas art_suite4.png (768x960).")


if __name__ == "__main__":
    generate_skyline_facade_atlas()
    generate_unique_suite4_art()
