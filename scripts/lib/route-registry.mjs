import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const projectRoot = path.resolve(__dirname, '..', '..');
export const appFile = path.join(projectRoot, 'src', 'App.tsx');
export const sitemapFile = path.join(projectRoot, 'public', 'sitemap.xml');
export const SITE_ORIGIN = 'https://thrivehealth360.org';

/**
 * Extract the App.tsx route table without executing TSX.
 *
 * We cannot `import` App.tsx from Node, so this is a small structural parser:
 * it walks each `<Route ... />` tag and tracks brace depth so the self-closing
 * `/>` inside `element={<Navigate ... />}` does not terminate the outer tag.
 */
// An article whose blogMeta says `isPublished: false` is only a "coming soon"
// page, so it stays out of the sitemap until it is published.
function isUnpublishedArticle(importPath) {
  if (!importPath) return false;
  const file = `${path.resolve(path.dirname(appFile), importPath)}.tsx`;
  return fs.existsSync(file) && /\bisPublished\s*:\s*false\b/.test(fs.readFileSync(file, 'utf8').split('export const blogMeta')[1] ?? '');
}

export function parseRegistry() {
  // Strip JSX comments first: App.tsx keeps placeholder routes inside `{/* ... */}`.
  const source = fs
    .readFileSync(appFile, 'utf8')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  const imports = new Map();
  const staticImport = /^\s*import\s+([A-Za-z0-9_$]+)\s+from\s+["'](\.\/[^"']+)["'];?/gm;
  for (const match of source.matchAll(staticImport)) imports.set(match[1], match[2]);

  const lazyImport = /const\s+([A-Za-z0-9_$]+)\s*=\s*lazy\(\(\)\s*=>\s*import\(\s*["'](\.\/[^"']+)["']\s*\)\s*\)/g;
  for (const match of source.matchAll(lazyImport)) imports.set(match[1], match[2]);

  const routes = [];
  let cursor = 0;
  while ((cursor = source.indexOf('<Route', cursor)) !== -1) {
    const nextChar = source[cursor + '<Route'.length];
    if (nextChar && /[A-Za-z0-9_]/.test(nextChar)) {
      cursor += '<Route'.length;
      continue;
    }

    let depth = 0;
    let inString = null;
    let escaped = false;
    let end = -1;
    for (let i = cursor + '<Route'.length; i < source.length - 1; i += 1) {
      const char = source[i];
      if (inString) {
        if (escaped) escaped = false;
        else if (char === '\\') escaped = true;
        else if (char === inString) inString = null;
        continue;
      }
      if (char === '"' || char === "'" || char === '`') {
        inString = char;
        continue;
      }
      if (char === '{') depth += 1;
      else if (char === '}') depth -= 1;
      else if (char === '/' && source[i + 1] === '>' && depth === 0) {
        end = i + 2;
        break;
      }
    }
    if (end === -1) break;

    const block = source.slice(cursor, end);
    cursor = end;

    const pathMatch = block.match(/\bpath\s*=\s*"([^"]+)"/);
    if (!pathMatch) continue;
    const routePath = pathMatch[1];
    const elementMatch = block.match(/element\s*=\s*\{\s*<([A-Za-z0-9_$]+)/);
    const component = elementMatch ? elementMatch[1] : null;

    routes.push({
      path: routePath,
      component,
      importPath: component ? imports.get(component) : undefined,
      isDynamic: routePath.includes(':') || routePath === '*',
      isRedirect: component === 'Navigate',
      isPlaceholder:
        component === 'ComingSoon' || isUnpublishedArticle(imports.get(component)),
    });
  }

  return routes;
}

export function isIndexableRoute(route) {
  return (
    typeof route.path === 'string' &&
    route.path.startsWith('/') &&
    !route.isDynamic &&
    !route.isRedirect &&
    !route.isPlaceholder
  );
}

/**
 * Read the article's explicit schema dateModified. Returns null when an
 * article does not declare one (we never invent a date just to fill lastmod).
 */
export function getDateModified(importPath) {
  if (!importPath) return null;
  let file = path.resolve(path.dirname(appFile), importPath);
  if (!path.extname(file)) {
    if (fs.existsSync(`${file}.tsx`)) file = `${file}.tsx`;
    else if (fs.existsSync(`${file}.ts`)) file = `${file}.ts`;
    else return null;
  }
  if (!fs.existsSync(file)) return null;

  const source = fs.readFileSync(file, 'utf8');
  const direct = source.match(/dateModified\s*:\s*["'](\d{4}-\d{2}-\d{2})["']/);
  if (direct) return direct[1];

  const identifier = source.match(/dateModified\s*:\s*([A-Za-z_$][\w$]*)/);
  if (identifier) {
    const constPattern = new RegExp(
      `const\\s+${identifier[1]}\\s*=\\s*["'](\\d{4}-\\d{2}-\\d{2})["']`
    );
    const constant = source.match(constPattern);
    if (constant) return constant[1];
  }

  return null;
}

export function buildSitemap() {
  const routes = parseRegistry().filter(isIndexableRoute);
  const seen = new Set();
  const entries = [];

  for (const route of routes) {
    if (seen.has(route.path)) continue;
    seen.add(route.path);

    const date = route.path.startsWith('/blog/') ? getDateModified(route.importPath) : null;
    entries.push({ path: route.path, lastmod: date });
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  for (const entry of entries) {
    const loc = `${SITE_ORIGIN}${entry.path}`;
    const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : '';
    lines.push(`  <url><loc>${loc}</loc>${lastmod}</url>`);
  }
  lines.push('</urlset>', '');

  return { entries, xml: lines.join('\n') };
}

export function readSitemapUrls() {
  const xml = fs.readFileSync(sitemapFile, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}
