declare global {
  interface Window {
    __EMBEDDED_ASSETS__?: Record<string, string>;
    __CANONICAL_DATA__?: unknown;
  }
}

/**
 * Resolves relative asset paths (`./textures/...`, `./floorplan/...`) to embedded
 * base64 data URIs when present (`dist/assets/embedded_assets.js`), enabling the app
 * to run natively via double-clicking `dist/index.html` over `file://` with ZERO
 * CORS or WebGL tainted-canvas errors, while remaining 100% compatible with HTTP/dev servers.
 */
export function resolveAssetUrl(relPath: string): string {
  const map = window.__EMBEDDED_ASSETS__;
  if (map && map[relPath]) return map[relPath];
  return relPath;
}
