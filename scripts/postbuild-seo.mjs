import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';

const DEFAULT_SITE_URL = 'https://wuhushuziliu.com';
const COMPANY_NAME = '芜湖数字流网络科技有限公司';
const SEO_ROUTES_PATH = path.resolve(process.cwd(), 'src/app/seo/seoRoutes.json');

function loadSeoRoutes() {
  const raw = fsSync.readFileSync(SEO_ROUTES_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error(`Invalid SEO route config: ${SEO_ROUTES_PATH}`);
  }
  return parsed;
}

const routes = loadSeoRoutes();

function trimTrailingSlash(input) {
  return input.endsWith('/') ? input.slice(0, -1) : input;
}

function xmlEscape(input) {
  return String(input)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function escapeRegExp(input) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toAbsoluteUrl(pathOrUrl, siteUrl) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, `${siteUrl}/`).toString();
}

function upsertTitle(html, title) {
  const tag = `<title>${xmlEscape(title)}</title>`;
  const pattern = /<title>[\s\S]*?<\/title>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function upsertMeta(html, keyType, key, content) {
  const tag = `<meta ${keyType}="${key}" content="${xmlEscape(content)}" />`;
  const pattern = new RegExp(
    `<meta\\s+${keyType}=["']${escapeRegExp(key)}["'][^>]*>`,
    'i',
  );

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function upsertCanonical(html, href) {
  const tag = `<link rel="canonical" href="${xmlEscape(href)}" />`;
  const pattern = /<link\s+rel=["']canonical["'][^>]*>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function upsertJsonLd(html, id, data) {
  const tag = `<script id="${id}" type="application/ld+json">${JSON.stringify(
    data,
  )}</script>`;
  const pattern = new RegExp(
    `<script[^>]*id=["']${escapeRegExp(id)}["'][^>]*>[\\s\\S]*?<\\/script>`,
    'i',
  );

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function buildJsonLd(route, siteUrl) {
  const canonicalUrl = toAbsoluteUrl(route.path, siteUrl);
  const imageUrl = toAbsoluteUrl(route.image, siteUrl);
  const cleanPageName = route.title.replace(` - ${COMPANY_NAME}`, '');
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      item: toAbsoluteUrl('/', siteUrl),
    },
  ];

  if (route.path !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: cleanPageName,
      item: canonicalUrl,
    });
  }

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#org`,
      name: COMPANY_NAME,
      url: `${siteUrl}/`,
      logo: toAbsoluteUrl('/shuziliulogo.png', siteUrl),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: COMPANY_NAME,
      inLanguage: 'zh-CN',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: 'zh-CN',
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (route.path === '/contact') {
    graph.push({
      '@type': 'LocalBusiness',
      name: COMPANY_NAME,
      url: canonicalUrl,
      image: imageUrl,
      telephone: '+86-15155348740',
      email: 'wuhushuziliu@163.com',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'CN',
        addressRegion: '安徽省',
        addressLocality: '芜湖市',
        streetAddress: '高新技术开发区创新大道188号科技大厦',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function applyRouteSeo(html, route, siteUrl) {
  const canonicalUrl = toAbsoluteUrl(route.path, siteUrl);
  const imageUrl = toAbsoluteUrl(route.image, siteUrl);
  const jsonLd = buildJsonLd(route, siteUrl);

  let output = html;
  output = upsertTitle(output, route.title);
  output = upsertMeta(output, 'name', 'description', route.description);
  output = upsertMeta(output, 'name', 'keywords', route.keywords);
  output = upsertMeta(
    output,
    'name',
    'robots',
    'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  );

  output = upsertMeta(output, 'property', 'og:type', 'website');
  output = upsertMeta(output, 'property', 'og:site_name', COMPANY_NAME);
  output = upsertMeta(output, 'property', 'og:locale', 'zh_CN');
  output = upsertMeta(output, 'property', 'og:title', route.title);
  output = upsertMeta(output, 'property', 'og:description', route.description);
  output = upsertMeta(output, 'property', 'og:url', canonicalUrl);
  output = upsertMeta(output, 'property', 'og:image', imageUrl);

  output = upsertMeta(output, 'name', 'twitter:card', 'summary_large_image');
  output = upsertMeta(output, 'name', 'twitter:title', route.title);
  output = upsertMeta(output, 'name', 'twitter:description', route.description);
  output = upsertMeta(output, 'name', 'twitter:image', imageUrl);

  const baiduVerification = (process.env.VITE_BAIDU_SITE_VERIFICATION || '').trim();
  const bingVerification = (process.env.VITE_BING_SITE_VERIFICATION || '').trim();
  const googleVerification = (process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();

  if (baiduVerification) {
    output = upsertMeta(output, 'name', 'baidu-site-verification', baiduVerification);
  }
  if (bingVerification) {
    output = upsertMeta(output, 'name', 'msvalidate.01', bingVerification);
  }
  if (googleVerification) {
    output = upsertMeta(output, 'name', 'google-site-verification', googleVerification);
  }

  output = upsertCanonical(output, canonicalUrl);
  output = upsertJsonLd(output, 'ld-json', jsonLd);
  return output;
}

async function main() {
  const siteUrl = trimTrailingSlash(
    process.env.VITE_SITE_URL || process.env.SITE_URL || DEFAULT_SITE_URL,
  );
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexPath = path.join(distDir, 'index.html');
  const rootHtml = await fs.readFile(indexPath, 'utf8');

  for (const route of routes) {
    const routeHtml = applyRouteSeo(rootHtml, route, siteUrl);

    if (route.path === '/') {
      await fs.writeFile(indexPath, routeHtml, 'utf8');
      continue;
    }

    const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
    await fs.mkdir(routeDir, { recursive: true });
    await fs.writeFile(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
  }

  const today = new Date().toISOString().split('T')[0];
  const sitemapEntries = routes
    .map((route) => {
      const url = toAbsoluteUrl(route.path, siteUrl);
      const imageUrl = toAbsoluteUrl(route.image, siteUrl);
      return `  <url>
    <loc>${xmlEscape(url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>
    <image:image>
      <image:loc>${xmlEscape(imageUrl)}</image:loc>
      <image:title>${xmlEscape(route.title)}</image:title>
    </image:image>
  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries}
</urlset>
`;

  const fullUrls = routes.map((route) => toAbsoluteUrl(route.path, siteUrl));
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
Sitemap: ${siteUrl}/sitemap.txt
Host: ${new URL(siteUrl).host}
`;

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(distDir, 'sitemap.txt'), `${fullUrls.join('\n')}\n`, 'utf8');
  await fs.writeFile(path.join(distDir, 'baidu_urls.txt'), `${fullUrls.join('\n')}\n`, 'utf8');
  await fs.writeFile(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`[seo] Generated static route HTML, sitemap, and robots in ${distDir}`);
}

main().catch((error) => {
  console.error('[seo] Postbuild failed:', error);
  process.exit(1);
});
