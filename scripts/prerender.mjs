import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PUBLIC_ROUTES_META, SITE_URL } from '../src/seo/routesMeta.js';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceTag(html, pattern, replacement) {
  const matched = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!matched) {
    throw new Error(`Expected HTML pattern not found: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Preserve clean SPA shell for client-only routes (/admin, /admin/login, 404 fallback)
  let spaShell = template;
  spaShell = replaceTag(
    spaShell,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  spaShell = spaShell.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>\r?\n?/, '\n');
  spaShell = spaShell.replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>\r?\n?/, '\n');
  fs.writeFileSync(path.join(distDir, '_spa.html'), spaShell, 'utf-8');

  const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const meta of Object.values(PUBLIC_ROUTES_META)) {
    const route = meta.canonicalPath;
    const canonicalUrl = `${SITE_URL}${route === '/' ? '/' : route}`;
    const ogTitle = meta.ogTitle || meta.title;
    const ogDescription = meta.ogDescription || meta.description;
    const appHtml = render(route);

    let html = template;
    html = replaceTag(html, '<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    html = replaceTag(
      html,
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
    html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
    html = replaceTag(
      html,
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    );
    html = replaceTag(
      html,
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
    html = replaceTag(
      html,
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`
    );
    html = replaceTag(
      html,
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`
    );
    html = replaceTag(
      html,
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" />`
    );
    html = replaceTag(
      html,
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeHtml(ogDescription)}" />`
    );

    if (meta.breadcrumbs?.length) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
        })),
      };
      html = html.replace(
        '</head>',
        `  <script type="application/ld+json" data-seo-breadcrumb="true">${JSON.stringify(breadcrumbSchema)}</script>\n  </head>`
      );
    }

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  // Generate static 404.html for Vercel unknown-route handling
  const notFoundHtml = render('/__not-found__');
  let notFoundDoc = spaShell;
  notFoundDoc = replaceTag(notFoundDoc, '<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`);
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<title>[^<]*<\/title>/,
    '<title>Page Not Found | Zentavix Private Limited</title>'
  );
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<meta name="description" content="[^"]*"\s*\/?>/,
    '<meta name="description" content="The requested page could not be found on Zentavix Private Limited." />'
  );
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    '<meta property="og:title" content="Page Not Found | Zentavix Private Limited" />'
  );
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    '<meta property="og:description" content="The requested page could not be found on Zentavix Private Limited." />'
  );
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    '<meta name="twitter:title" content="Page Not Found | Zentavix Private Limited" />'
  );
  notFoundDoc = replaceTag(
    notFoundDoc,
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    '<meta name="twitter:description" content="The requested page could not be found on Zentavix Private Limited." />'
  );
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundDoc, 'utf-8');
  console.log('Prerendered 404 -> dist\\404.html');

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
