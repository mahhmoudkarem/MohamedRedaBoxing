/**
 * بيولّد public/sitemap.xml و public/robots.txt تلقائيًا قبل كل build.
 * - الدومين بيتقري من src/app/core/config/site-config.ts (siteUrl) أو من SITE_URL
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

const siteUrl = (
  process.env.SITE_URL ||
  read('src/app/core/config/site-config.ts').match(/siteUrl:\s*'([^']+)'/)?.[1] ||
  ''
).replace(/\/+$/, '');
if (!siteUrl) throw new Error('siteUrl not found in site-config.ts');

const today = new Date().toISOString().slice(0, 10);

/** صفحات الـ QR (كل QR = صفحة). ضيف هنا أي برنامج جديد. */
const programs = JSON.parse(read('src/app/core/data/programs.json'));
const pages = [
  { path: '/about', priority: '1.0', freq: 'monthly' },
  ...programs.map((p) => ({ path: `/${p.path}`, priority: '0.9', freq: 'monthly' })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${siteUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(join(root, 'public/sitemap.xml'), sitemap);
writeFileSync(join(root, 'public/robots.txt'), robots);
console.log(`✔ sitemap.xml (${pages.length} pages) + robots.txt for ${siteUrl}`);
