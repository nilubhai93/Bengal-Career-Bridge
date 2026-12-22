import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE_CONFIG, buildStructuredData } from '../src/config.js';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function assertSingleTag(html, regex, label) {
  const matches = html.match(regex) || [];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 ${label}, found ${matches.length}`);
  }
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

  const rootMarker = '<div id="root"></div>';
  if (!html.includes(rootMarker)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const canonicalUrl = SITE_CONFIG.seo.canonicalUrl.endsWith('/')
    ? SITE_CONFIG.seo.canonicalUrl
    : `${SITE_CONFIG.seo.canonicalUrl}/`;

  const structuredDataJson = JSON.stringify(buildStructuredData());
  const parsedStructuredData = JSON.parse(structuredDataJson);
  if (!Array.isArray(parsedStructuredData['@graph']) || parsedStructuredData['@graph'].length === 0) {
    throw new Error('Invalid JSON-LD structured data graph');
  }

  html = html
    .replace(rootMarker, `<div id="root">${appHtml}</div>`)
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(SITE_CONFIG.seo.title)}</title>`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="structured-data" type="application/ld+json">${structuredDataJson}</script>`,
    );

  // Verify SEO invariants on generated static HTML
  assertSingleTag(html, /<title>/gi, '<title>');
  assertSingleTag(html, /<meta\s+name="description"/gi, 'meta description');
  assertSingleTag(html, /<link\s+rel="canonical"/gi, 'canonical link');
  assertSingleTag(html, /<h1[\s>]/gi, '<h1>');
  if (!html.includes('<html lang="en-IN">')) {
    throw new Error('Missing <html lang="en-IN"> declaration');
  }
  if (!html.includes('<meta name="robots" content="index, follow"')) {
    throw new Error('Missing robots index, follow meta tag');
  }
  if (
    html.includes('https://www.bengalcareerbridge.in') ||
    html.includes('http://www.bengalcareerbridge.in')
  ) {
    throw new Error('Found conflicting www URL in dist/index.html');
  }
  if (!appHtml.includes('<main id="main-content"')) {
    throw new Error('Prerendered HTML is missing main content');
  }

  fs.writeFileSync(templatePath, html, 'utf-8');

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${canonicalUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent, 'utf-8');

  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${canonicalUrl}sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsContent, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log('Prerendered static HTML, validated SEO metadata/JSON-LD, and wrote sitemap.xml & robots.txt.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
