import seoRoutes from './seoRoutes.json';

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  keywords: string;
  image: string;
};

type SeoRouteRecord = RouteSeo & {
  changefreq?: string;
  priority?: string;
};

export const COMPANY_NAME = '芜湖数字流网络科技有限公司';
export const DEFAULT_SITE_URL = 'https://wuhushuziliu.com';

const routeSeoList: RouteSeo[] = (seoRoutes as SeoRouteRecord[]).map(
  ({ path, title, description, keywords, image }) => ({
    path,
    title,
    description,
    keywords,
    image,
  }),
);

function trimTrailingSlash(input: string) {
  return input.endsWith('/') ? input.slice(0, -1) : input;
}

export function getSiteUrl() {
  const envSiteUrl = (import.meta.env.VITE_SITE_URL ?? '').trim();
  if (envSiteUrl) {
    return trimTrailingSlash(envSiteUrl);
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return trimTrailingSlash(window.location.origin);
  }

  return DEFAULT_SITE_URL;
}

export function getRouteSeo(pathname: string): RouteSeo {
  if (pathname === '/') {
    return routeSeoList[0];
  }

  const matched = routeSeoList.find(
    (item) => item.path !== '/' && pathname.startsWith(item.path),
  );

  return matched ?? routeSeoList[0];
}

export function getAllRouteSeo() {
  return routeSeoList;
}
