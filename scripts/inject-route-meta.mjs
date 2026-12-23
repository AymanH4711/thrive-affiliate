#!/usr/bin/env node
// Runs after `vite build`. Writes one HTML file per page (dist/about.html,
// dist/blog/….html) holding that page's own title, description, canonical,
// social tags and structured data.
//
// Why: the site is a single-page app, so every URL used to be served the same
// generic <head> and the right tags only appeared after JavaScript ran. Search
// engines may wait for that; Facebook, X, Pinterest and most other crawlers do
// not, so shared links all showed the same generic preview.
//
// Only the <head> changes. The page itself still renders in the browser as
// before. Nothing is hand-maintained here: each page is rendered once in Node
// and its own <SEO> component reports the values.
//
// A problem here never fails the build: affected pages simply keep the generic
// <head> they had before, and the reason is printed in the build log.
import fs from 'node:fs';
import path from 'node:path';
import { Writable } from 'node:stream';
import { parseRegistry, projectRoot } from './lib/route-registry.mjs';

// Production mode: no React/SEO development warnings in the build log.
process.env.NODE_ENV = 'production';

const dist = path.join(projectRoot, 'dist');
const RENDER_TIMEOUT_MS = 20000;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function setMeta(html, attribute, name, content) {
  const tag = `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`;
  const existing = new RegExp(`<meta ${attribute}="${name}"[^>]*>`);
  // Replacement functions keep "$" in titles from being read as a pattern.
  return existing.test(html)
    ? html.replace(existing, () => tag)
    : html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function buildHtml(template, seo) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(seo.title)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.robots);
  html = setMeta(html, 'name', 'author', seo.author);
  html = setMeta(html, 'property', 'og:type', seo.type);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:image', seo.image);
  html = setMeta(html, 'property', 'og:image:width', seo.imageWidth);
  html = setMeta(html, 'property', 'og:image:height', seo.imageHeight);
  html = setMeta(html, 'property', 'og:image:alt', seo.title);
  if (seo.canonical) html = setMeta(html, 'property', 'og:url', seo.canonical);
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', seo.image);
  html = setMeta(html, 'name', 'twitter:image:alt', seo.title);
  // The default image is a PNG, but articles use WebP.
  html = html.replace(/\s*<meta property="og:image:type"[^>]*>/, '');

  const schema = JSON.stringify(seo.schema).replace(/</g, '\\u003c');
  const extra = [
    seo.canonical && `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<script type="application/ld+json" data-seo-page-schema="true">${schema}</script>`,
  ].filter(Boolean);
  return html.replace('</head>', () => `    ${extra.join('\n    ')}\n  </head>`);
}

function renderRoute({ createElement, renderToPipeableStream, StaticRouter, AppShell }, location) {
  return new Promise((resolve, reject) => {
    let collected = null;
    globalThis.__collectSEO = (seo) => {
      collected = seo;
    };
    const timer = setTimeout(() => reject(new Error('timed out')), RENDER_TIMEOUT_MS);
    const sink = new Writable({ write: (_chunk, _encoding, done) => done() });
    sink.on('finish', () => {
      clearTimeout(timer);
      resolve(collected);
    });
    const stream = renderToPipeableStream(
      createElement(StaticRouter, { location }, createElement(AppShell)),
      {
        // Waits for lazy-loaded pages too.
        onAllReady: () => stream.pipe(sink),
        onError: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      }
    );
  });
}

async function main() {
  // Drop tags from an earlier run, so running this twice can't duplicate them.
  const template = fs
    .readFileSync(path.join(dist, 'index.html'), 'utf8')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json" data-seo-page-schema="true">[\s\S]*?<\/script>/g, '');
  const { createServer } = await import('vite');
  const server = await createServer({
    mode: 'production',
    root: projectRoot,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
  });

  let written = 0;
  const skipped = [];
  try {
    const { createElement } = await import('react');
    const { renderToPipeableStream } = await import('react-dom/server');
    const { StaticRouter } = await import('react-router-dom/server.js');
    const { AppShell } = await server.ssrLoadModule('/src/App.tsx');
    const tools = { createElement, renderToPipeableStream, StaticRouter, AppShell };

    const paths = new Set(
      parseRegistry()
        .filter((route) => route.path.startsWith('/') && !route.isDynamic && !route.isRedirect)
        .map((route) => route.path)
    );
    for (const routePath of paths) {
      try {
        const seo = await renderRoute(tools, routePath);
        if (!seo) throw new Error('page has no <SEO> component');
        const file = path.join(dist, routePath === '/' ? 'index.html' : `${routePath.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, buildHtml(template, seo), 'utf8');
        written += 1;
      } catch (error) {
        skipped.push(`${routePath}: ${error.message}`);
      }
    }
  } finally {
    await server.close();
  }

  console.log(`route metadata: ${written} HTML files written, ${skipped.length} skipped`);
  for (const line of skipped) console.warn(` - skipped ${line}`);
}

main()
  .catch((error) => console.warn(`route metadata: skipped, pages keep the generic head (${error.message})`))
  .finally(() => process.exit(0));
