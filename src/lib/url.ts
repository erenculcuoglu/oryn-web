const RAW_BASE = import.meta.env.BASE_URL || '/';
const CLEAN_BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/**
 * Prefixes root-relative internal paths with Astro's configured `base`.
 * No-op when `base` is `/` (local dev & Cloudflare); prefixes `/oryn-web` on GitHub Pages.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!CLEAN_BASE) return path;
  if (path === '/') return `${CLEAN_BASE}/`;
  return `${CLEAN_BASE}${path}`;
}
