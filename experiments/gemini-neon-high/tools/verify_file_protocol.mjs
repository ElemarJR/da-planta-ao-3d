#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CHROME_PATH = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const targets = [
  { name: 'root index.html', url: pathToFileURL(path.join(ROOT, 'index.html')).href },
  { name: 'dist/index.html', url: pathToFileURL(path.join(ROOT, 'dist/index.html')).href },
];

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--window-size=1600,900'],
});

try {
  for (const t of targets) {
    const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto(t.url, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__APP__ && window.__APP__.ready === true, { timeout: 25000 });
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));

    const status = await page.evaluate(() => ({
      protocol: window.location.protocol,
      ready: window.__APP__.ready,
      appBootMs: window.__APP__.appBootMs,
      rooms: window.__APP__.model.rooms.length,
      texturesLoaded: window.__APP__.renderer.info.memory.textures,
    }));
    console.log(`[PASS] ${t.name} ->`, JSON.stringify({ ...status, errors }));
    await context.close();
    if (errors.length > 0 || !status.ready || status.protocol !== 'file:') process.exit(1);
  }
} finally {
  await browser.close();
}
