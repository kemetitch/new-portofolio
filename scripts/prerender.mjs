// Renders each language to static HTML so crawlers and link previews get
// real content without running JavaScript. Runs after both Vite builds.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

const config = JSON.parse(await readFile(resolve(root, 'site.config.json'), 'utf8'));
// Order: explicit override, then site.config.json, then the production domain
// Vercel exposes at build time, so canonical links are right without any setup.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : '';
const siteUrl = (process.env.SITE_URL || config.url || vercelUrl).replace(/\/+$/, '');

const { render, headTags, LOCALES, dirOf, localePath } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const template = await readFile(resolve(dist, 'index.html'), 'utf8');
for (const marker of ['<!--head:start-->', '<!--head:end-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

for (const locale of LOCALES) {
  const html = template
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${locale}" dir="${dirOf(locale)}">`)
    .replace(/<!--head:start-->[\s\S]*<!--head:end-->/, () => headTags(locale, siteUrl))
    .replace('<!--app-html-->', () => render(locale));

  const file = resolve(dist, '.' + localePath(locale), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${localePath(locale)}`);
}

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const alternates = LOCALES.map(
    (code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}${localePath(code)}" />`,
  ).join('\n');
  const urls = LOCALES.map(
    (locale) =>
      `  <url>\n    <loc>${siteUrl}${localePath(locale)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`,
  ).join('\n');

  await writeFile(
    resolve(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
  await writeFile(
    resolve(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
  console.log(`wrote sitemap.xml and robots.txt for ${siteUrl}`);
} else {
  await writeFile(resolve(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  console.warn(
    '\nNo site URL set: canonical, hreflang and sitemap.xml were skipped.\n' +
      'Add your domain to site.config.json ("url": "https://your-domain.com") and rebuild.\n',
  );
}

await rm(ssrDir, { recursive: true, force: true });
