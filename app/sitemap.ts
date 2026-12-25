import type { MetadataRoute } from 'next';
import { allDocSlugs } from '@/lib/docs';
import { locales } from '@/i18n/routing';

const BASE = 'https://orixs.io';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/pricing', '/contact-sales', '/reseller', '/about', '/use-cases', '/privacy', '/terms-and-conditions'];
  const docs = allDocSlugs().map((slug) => '/docs' + (slug.length ? '/' + slug.join('/') : ''));
  return [...pages, ...docs].flatMap((path) =>
    locales.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      changeFrequency: path.startsWith('/docs') ? ('weekly' as const) : ('monthly' as const),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${BASE}/${l}${path}`])) },
    })),
  );
}
