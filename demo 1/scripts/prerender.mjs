import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CONTACT_CONFIG, SITE_SEO } from '../src/config/config.js';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

function normalizeBaseUrl(url) {
  return url.endsWith('/') ? url : `${url}/`;
}

async function prerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`SSR entry bundle not found at ${serverEntryPath}`);
  }

  let html = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const baseUrlWithSlash = normalizeBaseUrl(SITE_SEO.canonicalUrl);
  const baseUrlNoSlash = baseUrlWithSlash.slice(0, -1);

  html = html
    .replace(marker, `<div id="root">${appHtml}</div>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${baseUrlWithSlash}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${baseUrlWithSlash}" />`
    )
    .replace(
      /"url":\s*"[^"]*"/,
      `"url": "${baseUrlNoSlash}"`
    )
    .replace(
      /"email":\s*"[^"]*"/,
      `"email": "${CONTACT_CONFIG.email}"`
    )
    .replace(
      /"telephone":\s*"[^"]*"/,
      `"telephone": "${CONTACT_CONFIG.phone}"`
    );

  fs.writeFileSync(templatePath, html, 'utf-8');

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrlWithSlash}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent, 'utf-8');

  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${baseUrlWithSlash}sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsContent, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log('Prerendered static HTML, sitemap.xml, and robots.txt successfully.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
