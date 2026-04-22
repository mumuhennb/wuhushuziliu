import { useEffect } from 'react';
import { useLocation } from 'react-router';
import {
  COMPANY_NAME,
  getRouteSeo,
  getSiteUrl,
} from './seoConfig';

function upsertMeta(name: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${name}="${key}"]`;
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(name, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: unknown) {
  let script = document.head.querySelector(
    `script#${id}[type="application/ld+json"]`,
  ) as HTMLScriptElement | null;

  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
}

function toAbsoluteUrl(pathOrUrl: string, siteUrl: string) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, `${siteUrl}/`).toString();
}

export function SeoHead() {
  const location = useLocation();

  useEffect(() => {
    const { pathname } = location;
    const siteUrl = getSiteUrl();
    const seo = getRouteSeo(pathname);
    const canonicalUrl = toAbsoluteUrl(pathname, siteUrl);
    const imageUrl = toAbsoluteUrl(seo.image, siteUrl);

    document.documentElement.lang = 'zh-CN';
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta(
      'name',
      'robots',
      'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
    );

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', COMPANY_NAME);
    upsertMeta('property', 'og:locale', 'zh_CN');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', imageUrl);

    const baiduVerification = (import.meta.env.VITE_BAIDU_SITE_VERIFICATION ?? '').trim();
    const bingVerification = (import.meta.env.VITE_BING_SITE_VERIFICATION ?? '').trim();
    const googleVerification = (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION ?? '').trim();

    if (baiduVerification) {
      upsertMeta('name', 'baidu-site-verification', baiduVerification);
    }
    if (bingVerification) {
      upsertMeta('name', 'msvalidate.01', bingVerification);
    }
    if (googleVerification) {
      upsertMeta('name', 'google-site-verification', googleVerification);
    }

    upsertCanonical(canonicalUrl);

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: toAbsoluteUrl('/', siteUrl),
      },
    ];

    if (pathname !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.title.replace(` - ${COMPANY_NAME}`, ''),
        item: canonicalUrl,
      });
    }

    const graph: Record<string, unknown>[] = [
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
        name: seo.title,
        description: seo.description,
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

    if (pathname.startsWith('/contact')) {
      graph.push({
        '@type': 'LocalBusiness',
        name: COMPANY_NAME,
        url: `${siteUrl}/contact`,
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

    upsertJsonLd('ld-json', {
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [location]);

  return null;
}
