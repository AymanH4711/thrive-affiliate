import {
  SITE_ORIGIN,
  buildSitemap,
  readSitemapUrls,
} from './lib/route-registry.mjs';

const { entries } = buildSitemap();
const expectedBlogRoutes = entries
  .map((entry) => entry.path)
  .filter((routePath) => routePath.startsWith('/blog/'));
const expectedPaths = new Set(entries.map((entry) => entry.path));
const urls = readSitemapUrls();
const sitemapPaths = urls.map((url) => url.slice(SITE_ORIGIN.length));

const failures = [];

for (const routePath of expectedBlogRoutes) {
  if (!sitemapPaths.includes(routePath)) {
    failures.push(`missing registered blog route: ${routePath}`);
  }
}

for (const sitemapPath of sitemapPaths) {
  if (!expectedPaths.has(sitemapPath)) {
    failures.push(`sitemap URL is not a current canonical route (possible truncation/stale route): ${sitemapPath}`);
  }
}

for (const url of urls) {
  if (!url.startsWith(`${SITE_ORIGIN}/`)) {
    failures.push(`URL does not start with ${SITE_ORIGIN}/: ${url}`);
  }
}

const workplace = entries.find(
  (entry) => entry.path === '/blog/prediabetes-workplace-health-program-science-backed-guide'
);
if (!workplace) {
  failures.push('workplace article is missing from the route registry');
} else if (!sitemapPaths.includes(workplace.path)) {
  failures.push('workplace article is missing from the sitemap');
} else if (workplace.lastmod !== '2026-12-07') {
  failures.push(`workplace lastmod expected 2026-12-07, got ${workplace.lastmod || '(none)'}`);
}

if (sitemapPaths.includes('/blog/berberine-metformin')) {
  failures.push('redirect alias /blog/berberine-metformin must not be in the sitemap');
}
if (sitemapPaths.includes('/blog/ceylon-cinnamon-diabetes')) {
  failures.push('ComingSoon placeholder /blog/ceylon-cinnamon-diabetes must not be in the sitemap');
}

if (failures.length > 0) {
  console.error('Sitemap check FAILED');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(
  `Sitemap check PASSED: ${expectedBlogRoutes.length} registered blog routes present, ${urls.length} URLs, workplace lastmod ${workplace.lastmod}.`
);
