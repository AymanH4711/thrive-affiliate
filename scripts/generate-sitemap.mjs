import fs from 'node:fs';
import path from 'node:path';
import { buildSitemap, projectRoot, sitemapFile } from './lib/route-registry.mjs';

const { entries, xml } = buildSitemap();
const existing = fs.existsSync(sitemapFile) ? fs.readFileSync(sitemapFile, 'utf8') : '';

fs.mkdirSync(path.dirname(sitemapFile), { recursive: true });
if (existing !== xml) fs.writeFileSync(sitemapFile, xml, 'utf8');

const blogCount = entries.filter((entry) => entry.path.startsWith('/blog/')).length;
const datedCount = entries.filter((entry) => entry.lastmod).length;
const action = existing === xml ? 'unchanged' : 'written';
console.log(
  `sitemap ${action}: ${entries.length} URLs (${blogCount} blog routes, ${datedCount} with lastmod) -> ${path.relative(projectRoot, sitemapFile)}`
);
