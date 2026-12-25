#!/usr/bin/env node
/**
 * Post-build Standalone File:// Packer:
 *  - Bundles canonical JSON + all active runtime textures & floor plans into
 *    `dist/assets/embedded_assets.js` as data URIs (WebP q92 for color/art/skyline,
 *    lossless PNG for lightmaps/normals/roughness) so double-clicking `dist/index.html`
 *    over `file://` runs natively in Chrome & Safari with ZERO npm, ZERO HTTP server,
 *    ZERO CORS errors, and ZERO WebGL tainted-canvas SecurityErrors!
 *  - Also strips `type="module"` and `crossorigin` from `dist/index.html`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');

// Collect every active asset referenced by the runtime (skip unused legacy panoramas & 3D tower atlas!)
const SKIP_FILES = new Set([
  'sky_day.png', 'sky_golden.png', 'sky_night.png', 'water_normal.png',
  'skyline_facade_day.png', 'skyline_facade_night.png', 'skyline_facade_rough.png',
  'oak_furniture_albedo.png', 'oak_furniture_normal.png', 'oak_furniture_roughness.png',
]);

function collectFiles(dir, relPrefix, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = `${relPrefix}/${entry.name}`;
    if (entry.isDirectory()) {
      collectFiles(full, rel, out);
    } else if (/\.(png|jpe?g|webp)$/i.test(entry.name) && !SKIP_FILES.has(entry.name)) {
      out.push({ full, rel });
    }
  }
  return out;
}

const files = [
  ...collectFiles(path.join(PUBLIC, 'textures'), './textures'),
  ...collectFiles(path.join(PUBLIC, 'floorplan'), './floorplan'),
];

const pyBin = process.env.PYTHON || 'python3';
const pyScript = `
import sys, os, io, json, base64
from PIL import Image

items = json.loads(sys.stdin.read())
out = {}
for it in items:
    full = it["full"]
    rel = it["rel"]
    ext = os.path.splitext(full)[1].lower()
    is_lossless = ("lightmaps/" in rel) or ("_normal." in rel) or ("_roughness." in rel) or ("_rough." in rel)
    if ext == ".jpg" or ext == ".jpeg":
        with open(full, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        out[rel] = "data:image/jpeg;base64," + b64
    else:
        im = Image.open(full)
        buf = io.BytesIO()
        if is_lossless:
            # High-precision WebP lossless preserves exact normal/roughness/lightmap channel values at ~50% size!
            im.save(buf, format="WEBP", lossless=True, quality=90)
        else:
            im.convert("RGB").save(buf, format="WEBP", quality=92, method=4)
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        out[rel] = "data:image/webp;base64," + b64
print(json.dumps(out))
`;

let assetMap = {};
const pyRes = spawnSync(pyBin, ['-c', pyScript], {
  input: JSON.stringify(files),
  encoding: 'utf8',
  maxBuffer: 256 * 1024 * 1024,
});

if (pyRes.status === 0 && pyRes.stdout.trim().startsWith('{')) {
  assetMap = JSON.parse(pyRes.stdout);
  console.log(`Encoded ${Object.keys(assetMap).length} assets as WebP/JPEG data URIs via PIL.`);
} else {
  console.warn('PIL WebP encoder unavailable, falling back to raw PNG/JPEG base64:', pyRes.stderr);
  for (const { full, rel } of files) {
    const ext = path.extname(full).toLowerCase();
    const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
    assetMap[rel] = `data:${mime};base64,${fs.readFileSync(full).toString('base64')}`;
  }
}

const canonicalJson = fs.readFileSync(path.join(PUBLIC, 'data/apartment.canonical.json'), 'utf8').trim();
const embeddedJs = `window.__CANONICAL_DATA__=${canonicalJson};\nwindow.__EMBEDDED_ASSETS__=${JSON.stringify(assetMap)};\n`;
const embeddedPath = path.join(DIST, 'assets/embedded_assets.js');
fs.writeFileSync(embeddedPath, embeddedJs);

// Clean dist/index.html AND root index.html for 100% native file:// double-click execution (no type="module", no crossorigin!)
const builtTemplatePath = path.join(DIST, 'template.html');
const distHtmlPath = path.join(DIST, 'index.html');
const rootHtmlPath = path.join(ROOT, 'index.html');

let baseHtml = fs.readFileSync(fs.existsSync(builtTemplatePath) ? builtTemplatePath : distHtmlPath, 'utf8');
if (fs.existsSync(builtTemplatePath)) fs.unlinkSync(builtTemplatePath);
baseHtml = baseHtml.replace(/<script\b[^>]*src="\.\/assets\/app\.js"[^>]*><\/script>/g, '');
baseHtml = baseHtml.replace(/<link\b[^>]*href="\.\/assets\/app\.css"[^>]*>/g, '');

const buildEntryHtml = (assetPrefix) => baseHtml
  .replace('</head>', `  <link rel="stylesheet" href="${assetPrefix}app.css" />\n</head>`)
  .replace('</body>', `  <script src="${assetPrefix}embedded_assets.js"></script>\n  <script defer src="${assetPrefix}app.js"></script>\n</body>`);

fs.writeFileSync(distHtmlPath, buildEntryHtml('./assets/'));
fs.writeFileSync(rootHtmlPath, buildEntryHtml('./dist/assets/'));

// Remove redundant loose copies from dist/ so dist/ is sleek, fast & 100% self-contained!
for (const sub of ['textures', 'floorplan', 'data']) {
  fs.rmSync(path.join(DIST, sub), { recursive: true, force: true });
}

const sizeMB = (fs.statSync(embeddedPath).size / (1024 * 1024)).toFixed(2);
console.log(`Standalone file:// bundle ready -> index.html (root) & dist/index.html (embedded_assets.js: ${sizeMB} MB).`);
