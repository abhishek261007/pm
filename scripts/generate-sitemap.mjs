import fs from 'node:fs';
import { SITE_URL as SITE } from '../src/components/seoConstants.js';
import { designImageUrls } from '../src/utils/imageUrl.js';

const API = 'https://apis.27012610.xyz';
const MAX_PER_SITEMAP = 5000;

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry({ loc, priority, changefreq, lastmod, images = [] }) {
  let xml = `  <url>\n    <loc>${escapeXml(loc)}</loc>\n`;
  if (lastmod) xml += `    <lastmod>${escapeXml(lastmod)}</lastmod>\n`;
  xml += `    <priority>${priority}</priority>\n    <changefreq>${changefreq}</changefreq>\n`;
  for (const image of images) {
    xml += `    <image:image>\n      <image:loc>${escapeXml(image)}</image:loc>\n    </image:image>\n`;
  }
  return `${xml}  </url>`;
}

function wrapUrlset(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`;
}

function wrapSitemapIndex(files, lastmod) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files.map(file => `  <sitemap>
    <loc>${SITE}/${file}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;
}

async function fetchList(path) {
  const response = await fetch(`${API}${path}`);
  if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error(`${path} returned invalid data`);
  return data;
}

async function main() {
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    ['/', 1.0, 'daily'],
    ['/listing', 0.9, 'daily'],
    ['/about', 0.6, 'monthly'],
    ['/downloads', 0.7, 'monthly'],
    ['/contact', 0.6, 'monthly'],
    ['/privacy', 0.3, 'yearly'],
  ].map(([path, priority, changefreq]) => ({ loc: `${SITE}${path}`, priority, changefreq, lastmod: today }));

  const catalogs = await fetchList('/public/catalogs');
  for (const catalog of catalogs) {
    urls.push({
      loc: `${SITE}/catalog/${catalog._id}`,
      priority: 0.7,
      changefreq: 'weekly',
      lastmod: catalog.updatedAt?.split('T')[0] || today,
    });

    const designs = await fetchList(`/public/designs?catalogId=${catalog._id}`);
    for (const design of designs.filter(({ status }) => status === 'available')) {
      urls.push({
        loc: `${SITE}/design/${design._id}`,
        priority: 0.6,
        changefreq: 'weekly',
        lastmod: design.updatedAt?.split('T')[0] || today,
        images: designImageUrls(design),
      });
    }
  }

  const files = [];
  for (let offset = 0; offset < urls.length; offset += MAX_PER_SITEMAP) {
    const file = offset === 0 ? 'sitemap.xml' : `sitemap-${files.length + 1}.xml`;
    const entries = urls.slice(offset, offset + MAX_PER_SITEMAP).map(urlEntry);
    fs.writeFileSync(`public/${file}`, wrapUrlset(entries), 'utf-8');
    files.push(file);
  }
  fs.writeFileSync('public/sitemap-index.xml', wrapSitemapIndex(files, today), 'utf-8');
  console.log(`Sitemap index generated: ${files.length} sitemaps, ${urls.length} total URLs`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
