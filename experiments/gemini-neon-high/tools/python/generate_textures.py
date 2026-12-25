#!/usr/bin/env python3
"""
Phase 6 / Phase 9 Upgraded High-Resolution Procedural PBR Texture, Artwork & Skyline Generator
Generates:
  - Seamless PBR maps (albedo, normal, roughness): Calacatta Gold marble, European brushed oak,
    Roman travertine bath tile, flamed terrace stone, rich smoked walnut wood grain, warm oak
    furniture grain, architectural matte fluted walnut slats, satin veneer door wood,
    Venetian limewash plaster, geometric diamond rug, woven bouclé upholstery, rippled spa water.
  - 8 unique museum-quality abstract/botanical gallery artworks (zero cloning across suites/rooms!).
  - 3 high-resolution 360° equirectangular coastal/urban architectural skyline panoramas
    (day, golden hour, illuminated night city skyline with glowing windows & clouds).
100% locally generated, zero external dependencies, zero licensing restrictions.
"""

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parents[2] / "public/textures"
OUT.mkdir(parents=True, exist_ok=True)

def tileable_noise(size, freqs, weights, seed=0):
    r = np.random.default_rng(seed)
    y = np.linspace(0, 2 * np.pi, size, endpoint=False)
    x = np.linspace(0, 2 * np.pi, size, endpoint=False)
    X, Y = np.meshgrid(x, y)
    acc = np.zeros((size, size), dtype=np.float32)
    for f, w in zip(freqs, weights):
        for _ in range(4):
            kx = int(r.integers(-f, f + 1))
            ky = int(r.integers(-f, f + 1))
            if kx == 0 and ky == 0:
                kx = f
            phase = float(r.uniform(0, 2 * np.pi))
            acc += w * np.cos(kx * X + ky * Y + phase)
    acc = (acc - acc.min()) / (acc.max() - acc.min() + 1e-6)
    return acc

def height_to_normal(height, strength=2.0):
    gx = (np.roll(height, -1, axis=1) - np.roll(height, 1, axis=1)) * strength
    gy = (np.roll(height, -1, axis=0) - np.roll(height, 1, axis=0)) * strength
    nx, ny, nz = -gx, -gy, np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    rgb = np.stack([(nx / norm * 0.5 + 0.5), (ny / norm * 0.5 + 0.5), (nz / norm * 0.5 + 0.5)], axis=-1)
    return (np.clip(rgb, 0, 1) * 255).astype(np.uint8)

def save_rgb(arr, name):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(OUT / name, optimize=True)

def save_gray(arr, name):
    Image.fromarray(np.clip(arr * 255, 0, 255).astype(np.uint8)).save(OUT / name, optimize=True)

def gen_calacatta_marble(size=1024):
    n1 = tileable_noise(size, [2, 4, 8, 16], [1.0, 0.6, 0.35, 0.15], seed=101)
    n2 = tileable_noise(size, [3, 6, 12, 24], [1.0, 0.5, 0.25, 0.12], seed=102)
    y = np.linspace(0, 2 * np.pi, size, endpoint=False)
    x = np.linspace(0, 2 * np.pi, size, endpoint=False)
    X, Y = np.meshgrid(x, y)

    v_primary = np.abs(np.sin(X * 1.0 + Y * 1.0 + 4.8 * n1 + 1.8 * n2))
    vein_soft = np.power(1.0 - v_primary, 7.0)
    vein_fine = np.power(1.0 - np.abs(np.sin(X * 2.0 - Y * 1.0 + 6.0 * n2)), 14.0)
    gold_vein = np.power(1.0 - np.abs(np.sin(X * 1.0 + Y * 2.0 + 5.2 * n1)), 18.0)

    base = np.zeros((size, size, 3), dtype=np.float32)
    base[:, :, 0] = 240 - 15 * n1
    base[:, :, 1] = 236 - 15 * n1
    base[:, :, 2] = 230 - 16 * n1
    gray_c = np.array([158, 154, 148], dtype=np.float32)
    gold_c = np.array([192, 162, 118], dtype=np.float32)
    for c in range(3):
        base[:, :, c] = base[:, :, c] * (1 - 0.58 * vein_soft) + gray_c[c] * (0.58 * vein_soft)
        base[:, :, c] = base[:, :, c] * (1 - 0.42 * vein_fine) + gray_c[c] * (0.42 * vein_fine)
        base[:, :, c] = base[:, :, c] * (1 - 0.48 * gold_vein) + gold_c[c] * (0.48 * gold_vein)

    height = 0.85 + 0.08 * n2 - 0.06 * vein_soft
    rough = 0.16 + 0.09 * vein_soft + 0.05 * n2
    # Grout lines for floor marble
    base_floor = base.copy()
    for idx in [0, size // 2]:
        base_floor[idx:idx+3, :, :] *= 0.80
        base_floor[:, idx:idx+3, :] *= 0.80
        height[idx:idx+3, :] = 0.25
        height[:, idx:idx+3] = 0.25
        rough[idx:idx+3, :] = 0.72
        rough[:, idx:idx+3] = 0.72

    save_rgb(base_floor, "marble_calacatta_albedo.png")
    save_rgb(height_to_normal(height, 1.4), "marble_calacatta_normal.png")
    save_gray(np.clip(rough, 0.08, 0.9), "marble_calacatta_roughness.png")
    # Seamless slab marble without grout (for curved Jacuzzi deck & countertops — zero stretched grout seams!)
    save_rgb(base, "marble_slab_albedo.png")

def gen_oak_plank(size=1024):
    n_grain = tileable_noise(size, [4, 10, 24], [1.0, 0.5, 0.25], seed=201)
    n_fine = tileable_noise(size, [16, 40], [0.7, 0.3], seed=202)
    num_planks = 8
    plank_w = size // num_planks
    base = np.zeros((size, size, 3), dtype=np.float32)
    height = np.ones((size, size), dtype=np.float32) * 0.8
    rough = np.ones((size, size), dtype=np.float32) * 0.56
    r = np.random.default_rng(203)
    for p in range(num_planks):
        x0, x1 = p * plank_w, (p + 1) * plank_w
        stagger = int(r.integers(0, size))
        for seg in range(2):
            y_start = (stagger + seg * (size // 2)) % size
            tone = float(r.uniform(-14, 14))
            tint_r = float(r.uniform(-6, 6))
            yy = (np.arange(size // 2) + y_start) % size
            sub_g, sub_f = n_grain[yy, x0:x1], n_fine[yy, x0:x1]
            col_x = np.linspace(0, 2 * np.pi * 6, x1 - x0)[None, :]
            row_y = np.linspace(0, 2 * np.pi * 0.7, size // 2)[:, None]
            rings = 0.5 + 0.5 * np.sin(col_x + 3.4 * sub_g + 0.4 * np.sin(row_y))
            fibers = 0.65 * rings + 0.35 * sub_f
            base[yy, x0:x1, 0] = 178 + tone + tint_r - 32 * fibers
            base[yy, x0:x1, 1] = 138 + tone * 0.85 - 26 * fibers
            base[yy, x0:x1, 2] = 94 + tone * 0.65 - 20 * fibers
            height[yy, x0:x1] = 0.78 - 0.16 * fibers
            rough[yy, x0:x1] = 0.52 + 0.16 * fibers
            end_y = y_start % size
            base[end_y:min(size, end_y+2), x0:x1, :] *= 0.52
            height[end_y:min(size, end_y+2), x0:x1] = 0.2
            rough[end_y:min(size, end_y+2), x0:x1] = 0.86
        base[:, x0:x0+2, :] *= 0.54
        height[:, x0:x0+2] = 0.22
        rough[:, x0:x0+2] = 0.86

    save_rgb(base, "oak_plank_albedo.png")
    save_rgb(height_to_normal(height, 1.9), "oak_plank_normal.png")
    save_gray(np.clip(rough, 0.25, 0.92), "oak_plank_roughness.png")

def gen_wood_grain_set(name, base_rgb, grain_delta, seed, size=512, rough_base=0.46):
    """Realistic organic cathedral hardwood grain PBR set (walnut, oak furniture, satin door veneer)."""
    n1 = tileable_noise(size, [2, 6, 14], [1.0, 0.55, 0.25], seed=seed)
    n2 = tileable_noise(size, [10, 28, 56], [0.6, 0.3, 0.15], seed=seed + 1)
    y = np.linspace(0, 2 * np.pi, size, endpoint=False)
    x = np.linspace(0, 2 * np.pi, size, endpoint=False)
    X, Y = np.meshgrid(x, y)
    # Stretched organic wood grain rings + fine wood pores
    rings = 0.5 + 0.5 * np.sin(X * 14.0 + 5.5 * n1 + 0.8 * np.sin(Y * 2.0))
    fine_pores = np.power(n2, 2.2)
    pat = 0.62 * rings + 0.26 * n1 + 0.12 * fine_pores

    base = np.zeros((size, size, 3), dtype=np.float32)
    for c in range(3):
        base[:, :, c] = base_rgb[c] - grain_delta[c] * pat
    height = 0.72 - 0.18 * rings - 0.12 * fine_pores
    rough = rough_base + 0.18 * pat + 0.08 * fine_pores
    save_rgb(base, f"{name}_albedo.png")
    save_rgb(height_to_normal(height, 2.0), f"{name}_normal.png")
    save_gray(np.clip(rough, 0.28, 0.90), f"{name}_roughness.png")

def gen_walnut_fluted(size=512):
    """Matte natural architectural fluted walnut slats (soft organic wood shadow grooves, zero metallic foil!)."""
    n = tileable_noise(size, [3, 10, 24], [1.0, 0.5, 0.25], seed=501)
    n_pore = tileable_noise(size, [16, 48], [0.6, 0.4], seed=502)
    x = np.linspace(0, 2 * np.pi * 16, size, endpoint=False)
    # Crisp architectural rectangular/rounded wood slats with deep shadow gap grooves
    wave = np.cos(x)[None, :]
    slat = np.clip((wave + 0.55) / 0.85, 0.0, 1.0)
    slat_2d = np.repeat(slat, size, axis=0)
    # Subtle grain along vertical slats
    shade = 0.28 + 0.72 * slat_2d
    base = np.zeros((size, size, 3), dtype=np.float32)
    base[:, :, 0] = (124 - 24 * n - 10 * n_pore) * shade
    base[:, :, 1] = (86 - 18 * n - 8 * n_pore) * shade
    base[:, :, 2] = (58 - 14 * n - 6 * n_pore) * shade
    height = 0.18 + 0.78 * slat_2d - 0.05 * n_pore
    rough = 0.68 + 0.20 * (1.0 - slat_2d) + 0.06 * n_pore
    save_rgb(base, "walnut_fluted_albedo.png")
    save_rgb(height_to_normal(height, 2.4), "walnut_fluted_normal.png")
    save_gray(np.clip(rough, 0.55, 0.96), "walnut_fluted_roughness.png")

def gen_bath_travertine(size=1024):
    n1 = tileable_noise(size, [2, 6, 16], [1.0, 0.5, 0.25], seed=301)
    y = np.linspace(0, 2 * np.pi, size, endpoint=False)
    x = np.linspace(0, 2 * np.pi, size, endpoint=False)
    X, Y = np.meshgrid(x, y)
    bands = 0.5 + 0.5 * np.sin(Y * 6.0 + 2.4 * n1)
    base = np.zeros((size, size, 3), dtype=np.float32)
    base[:, :, 0] = 224 - 18 * bands - 10 * n1
    base[:, :, 1] = 219 - 18 * bands - 10 * n1
    base[:, :, 2] = 210 - 18 * bands - 10 * n1
    height = 0.82 - 0.09 * bands
    rough = 0.38 + 0.12 * bands
    for iy in [0, size // 4, size // 2, 3 * size // 4]:
        base[iy:iy+2, :, :] *= 0.78
        height[iy:iy+2, :] = 0.28
        rough[iy:iy+2, :] = 0.80
    for ix in [0, size // 2]:
        base[:, ix:ix+2, :] *= 0.78
        height[:, ix:ix+2] = 0.28
        rough[:, ix:ix+2] = 0.80
    save_rgb(base, "bath_porcelain_albedo.png")
    save_rgb(height_to_normal(height, 1.4), "bath_porcelain_normal.png")
    save_gray(np.clip(rough, 0.22, 0.90), "bath_porcelain_roughness.png")

def gen_terrace_stone(size=512):
    n1 = tileable_noise(size, [4, 12, 28], [1.0, 0.55, 0.35], seed=401)
    base = np.zeros((size, size, 3), dtype=np.float32)
    base[:, :, 0] = 194 - 24 * n1
    base[:, :, 1] = 187 - 24 * n1
    base[:, :, 2] = 176 - 22 * n1
    height = 0.78 - 0.18 * n1
    rough = 0.76 + 0.14 * n1
    for i in [0, size // 2]:
        base[i:i+3, :, :] *= 0.70
        base[:, i:i+3, :] *= 0.70
        height[i:i+3, :] = 0.2
        height[:, i:i+3] = 0.2
    save_rgb(base, "terrace_stone_albedo.png")
    save_rgb(height_to_normal(height, 2.2), "terrace_stone_normal.png")
    save_gray(np.clip(rough, 0.55, 0.95), "terrace_stone_roughness.png")

def gen_plaster_and_water(size=512):
    n1 = tileable_noise(size, [3, 8, 20], [1.0, 0.55, 0.30], seed=601)
    base = np.zeros((size, size, 3), dtype=np.float32)
    base[:, :, 0] = 236 - 9 * n1
    base[:, :, 1] = 232 - 9 * n1
    base[:, :, 2] = 225 - 10 * n1
    save_rgb(base, "plaster_wall_albedo.png")
    save_rgb(height_to_normal(0.5 + 0.15 * n1, 1.2), "plaster_wall_normal.png")

    # Gentle spa water ripples normal map
    nw = tileable_noise(size, [4, 10, 22], [1.0, 0.6, 0.3], seed=650)
    save_rgb(height_to_normal(nw, 1.8), "water_normal.png")

def gen_rugs_and_fabrics(size=512):
    img = Image.new("RGB", (size, size), (212, 202, 188))
    draw = ImageDraw.Draw(img)
    step = size // 8
    for gy in range(-1, 9):
        for gx in range(-1, 9):
            cx, cy = gx * step, gy * step
            pts = [(cx, cy - step // 2), (cx + step // 2, cy), (cx, cy + step // 2), (cx - step // 2, cy)]
            draw.polygon(pts, outline=(240, 236, 228), width=5)
    arr = np.array(img, dtype=np.float32)
    weave = tileable_noise(size, [24, 64], [0.6, 0.4], seed=701)
    arr = np.clip(arr - 16 * weave[:, :, None], 0, 255)
    save_rgb(arr, "rug_geometric_albedo.png")
    save_rgb(height_to_normal(weave, 1.7), "rug_geometric_normal.png")

    n1 = tileable_noise(size, [8, 24, 64], [0.5, 0.3, 0.2], seed=702)
    y = np.arange(size)[:, None]
    x = np.arange(size)[None, :]
    wpat = 0.5 * (np.sin(x * 0.9) * np.cos(y * 0.9) * 0.5 + 0.5) + 0.5 * n1
    fab = np.zeros((size, size, 3), dtype=np.float32)
    fab[:, :, 0] = 228 - 22 * wpat
    fab[:, :, 1] = 221 - 22 * wpat
    fab[:, :, 2] = 209 - 21 * wpat
    save_rgb(fab, "fabric_boucle_albedo.png")
    save_rgb(height_to_normal(wpat, 2.4), "fabric_boucle_normal.png")

def gen_8_unique_artworks():
    """Generate 8 genuinely distinct contemporary gallery canvases (zero cloning across rooms!)."""
    W, H = 512, 640
    specs = [
        ("art_living.png", (236, 230, 220), "terracotta_horizon"),
        ("art_dining.png", (228, 224, 218), "ink_calligraphy"),
        ("art_master.png", (238, 234, 226), "ochre_monolith"),
        ("art_suite2.png", (230, 234, 238), "coastal_indigo"),
        ("art_suite3.png", (235, 233, 224), "botanical_olive"),
        ("art_suite4.png", (232, 226, 220), "sienna_arches"),
        ("art_corridor.png", (238, 236, 232), "minimal_line_study"),
        ("art_powder.png", (226, 222, 214), "gold_leaf_zen"),
    ]
    for idx, (fname, bg, style) in enumerate(specs):
        im = Image.new("RGB", (W, H), bg)
        dr = ImageDraw.Draw(im, "RGBA")
        r = np.random.default_rng(1000 + idx * 37)
        if style == "terracotta_horizon":
            dr.rectangle([0, 340, W, H], fill=(176, 108, 76, 230))
            dr.ellipse([120, 120, 390, 390], fill=(214, 174, 124, 220))
            dr.rectangle([50, 320, 460, 355], fill=(48, 44, 42, 220))
        elif style == "ink_calligraphy":
            for k in range(5):
                y0 = 100 + k * 92
                dr.arc([60 + k * 14, y0, 440 - k * 12, y0 + 170], start=190, end=355, fill=(38, 40, 46, 235), width=22 - k * 2)
            dr.ellipse([330, 420, 410, 500], fill=(184, 142, 86, 235))
        elif style == "ochre_monolith":
            dr.rounded_rectangle([76, 80, 270, 550], radius=16, fill=(186, 152, 106, 230))
            dr.rounded_rectangle([240, 160, 438, 520], radius=16, fill=(68, 62, 58, 225))
            dr.ellipse([180, 220, 350, 390], fill=(224, 214, 198, 210))
        elif style == "coastal_indigo":
            dr.rectangle([0, 0, W, 300], fill=(168, 190, 212, 190))
            dr.rectangle([0, 300, W, 470], fill=(56, 78, 106, 235))
            dr.rectangle([0, 470, W, H], fill=(208, 194, 172, 235))
            dr.ellipse([320, 90, 420, 190], fill=(244, 236, 222, 230))
        elif style == "botanical_olive":
            dr.ellipse([70, 90, 440, 460], fill=(216, 212, 198, 230))
            dr.line([(256, 580), (256, 140)], fill=(78, 92, 66, 240), width=10)
            for ly in range(180, 480, 62):
                dr.ellipse([145, ly - 24, 250, ly + 22], fill=(92, 114, 78, 225))
                dr.ellipse([262, ly - 38, 368, ly + 8], fill=(116, 134, 96, 225))
        elif style == "sienna_arches":
            dr.pieslice([60, 120, 320, 380], start=180, end=360, fill=(148, 86, 62, 235))
            dr.rectangle([60, 250, 320, 540], fill=(148, 86, 62, 235))
            dr.pieslice([220, 220, 450, 450], start=180, end=360, fill=(54, 52, 54, 235))
            dr.rectangle([220, 335, 450, 540], fill=(54, 52, 54, 235))
        elif style == "minimal_line_study":
            for i in range(7):
                dr.rectangle([75 + i * 52, 90 + (i % 2) * 50, 106 + i * 52, 540 - (i % 3) * 40], fill=(58 + i * 14, 56 + i * 12, 54 + i * 10, 225))
            dr.line([(60, 340), (452, 280)], fill=(196, 158, 96, 245), width=12)
        else:  # gold_leaf_zen
            dr.ellipse([96, 140, 416, 460], outline=(196, 160, 92, 245), width=26)
            dr.ellipse([156, 200, 356, 400], fill=(46, 44, 42, 220))
            dr.line([(120, 490), (392, 490)], fill=(196, 160, 92, 220), width=8)

        arr = np.array(im, dtype=np.float32)
        arr = np.clip(arr + r.normal(0, 4.2, (H, W, 1)), 0, 255)
        save_rgb(arr, fname)

def gen_skyline_panoramas():
    """
    Generate 3 high-resolution 2048x1024 360-degree equirectangular architectural skyline & sky domes
    (Day, Golden Hour, Illuminated Night City Skyline) with realistic clouds, coastal horizon,
    and articulated glass high-rises with individual window grids & warm interior lights!
    """
    W, H = 2048, 1024
    horizon = int(H * 0.54)

    modes = [
        ("sky_day.png",    (76, 134, 204), (194, 218, 240), (132, 152, 174), (248, 250, 254), (156, 172, 190), (212, 228, 242), False),
        ("sky_golden.png", (42, 68, 118),  (238, 174, 122), (96, 90, 96),    (255, 212, 166), (92, 92, 108),   (248, 204, 150), True),
        ("sky_night.png",  (10, 18, 38),   (28, 42, 74),    (16, 22, 34),    (38, 52, 82),    (22, 28, 42),    (255, 214, 136), True),
    ]

    # Pre-generate deterministic cloud field
    y_norm = np.linspace(0, 1, H)[:, None]
    x_norm = np.linspace(0, 1, W)[None, :]
    cloud_noise = tileable_noise(512, [3, 7, 15, 28], [1.0, 0.65, 0.35, 0.18], seed=888)
    cloud_img = np.array(Image.fromarray((cloud_noise * 255).astype(np.uint8)).resize((W, H), Image.Resampling.BILINEAR), dtype=np.float32) / 255.0

    for fname, c_top, c_hor, c_gnd, c_cloud, bldg_base, win_lit, has_lights in modes:
        arr = np.zeros((H, W, 3), dtype=np.float32)
        for c in range(3):
            sky_grad = np.where(
                y_norm < horizon / H,
                c_hor[c] + (c_top[c] - c_hor[c]) * np.power(np.clip(1.0 - y_norm / (horizon / H), 0, 1), 0.65),
                c_hor[c] + (c_gnd[c] - c_hor[c]) * np.power(np.clip((y_norm - horizon / H) / (1.0 - horizon / H), 0, 1), 0.38)
            )
            arr[:, :, c] = sky_grad

        # Soft atmospheric clouds above horizon
        cloud_mask = np.clip((cloud_img - 0.46) * 2.4, 0, 1) * np.clip(1.0 - np.abs(y_norm - 0.30) * 3.8, 0, 1)
        for c in range(3):
            arr[:, :, c] = arr[:, :, c] * (1 - 0.65 * cloud_mask) + c_cloud[c] * (0.65 * cloud_mask)

        # Glowing warm sun disk in Golden Hour / Day
        if fname == "sky_golden.png":
            sx, sy = int(W * 0.72), int(horizon - 62)
            yy, xx = np.ogrid[:H, :W]
            d = np.sqrt(((xx - sx) / 140.0) ** 2 + ((yy - sy) / 80.0) ** 2)
            glow = np.exp(-d * d * 1.4)
            arr[:, :, 0] = np.clip(arr[:, :, 0] + 95 * glow, 0, 255)
            arr[:, :, 1] = np.clip(arr[:, :, 1] + 62 * glow, 0, 255)
            arr[:, :, 2] = np.clip(arr[:, :, 2] + 25 * glow, 0, 255)

        im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
        dr = ImageDraw.Draw(im)
        r = np.random.default_rng(2026)

        # Distant coastal bay / skyline silhouette layer (far background)
        for i in range(95):
            bx = int(r.integers(0, W - 30))
            bw = int(r.integers(14, 48))
            bh = int(r.integers(24, 125))
            tone = float(r.uniform(0.85, 1.15))
            col = tuple(int(np.clip(bldg_base[c] * tone + (c_hor[c] - bldg_base[c]) * 0.35, 0, 255)) for c in range(3))
            dr.rectangle([bx, horizon - bh, bx + bw, horizon + 120], fill=col)

        # Articulated mid-ground architectural towers with realistic glass window bands & warm lit apartments!
        for i in range(68):
            bx = int((i / 68.0) * W + r.integers(-12, 12)) % (W - 40)
            bw = int(r.integers(22, 64))
            bh = int(r.integers(45, 205))
            tone = float(r.uniform(0.75, 1.18))
            col = tuple(int(np.clip(bldg_base[c] * tone, 0, 255)) for c in range(3))
            top_y = horizon - bh
            dr.rectangle([bx, top_y, bx + bw, horizon + 180], fill=col)
            # Subtle rooftop crown parapet
            crown = tuple(int(np.clip(c * 1.12, 0, 255)) for c in col)
            dr.rectangle([bx, top_y, bx + bw, top_y + 4], fill=crown)

            # Articulated horizontal facade mullions & individual apartment windows
            cols_w = max(2, bw // 9)
            rows_h = max(4, (bh + 80) // 11)
            for ry in range(rows_h):
                wy = top_y + 8 + ry * 11
                if wy > horizon + 140:
                    break
                for cx_i in range(cols_w):
                    wx = bx + 4 + cx_i * 9
                    if wx + 5 >= bx + bw - 2:
                        continue
                    lit_prob = 0.42 if fname == "sky_night.png" else (0.28 if fname == "sky_golden.png" else 0.72)
                    if r.random() < lit_prob:
                        if has_lights and fname == "sky_night.png":
                            wscale = float(r.uniform(0.65, 1.05))
                            wc = tuple(int(np.clip(win_lit[c] * wscale, 0, 255)) for c in range(3))
                        else:
                            wc = win_lit
                        dr.rectangle([wx, wy, wx + 5, wy + 5], fill=wc)

        # Subtle atmospheric mist along lower skyline base
        final = np.array(im, dtype=np.float32)
        haze = np.exp(-((y_norm - horizon / H) / 0.09) ** 2) * 0.28
        for c in range(3):
            final[:, :, c] = final[:, :, c] * (1 - haze) + c_hor[c] * haze
        save_rgb(final, fname)

if __name__ == "__main__":
    gen_calacatta_marble()
    gen_oak_plank()
    gen_wood_grain_set("walnut_wood", (112, 78, 52), (48, 36, 24), seed=510, rough_base=0.44)
    gen_wood_grain_set("oak_furniture", (192, 154, 108), (44, 36, 26), seed=520, rough_base=0.50)
    gen_wood_grain_set("door_wood", (184, 166, 142), (24, 22, 18), seed=530, rough_base=0.54)
    gen_walnut_fluted()
    gen_bath_travertine()
    gen_terrace_stone()
    gen_plaster_and_water()
    gen_rugs_and_fabrics()
    gen_8_unique_artworks()
    gen_skyline_panoramas()
    print("Generated all upgraded PBR maps, 8 unique artworks & 3 skyline panoramas in", OUT)
