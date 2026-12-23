import type { MetadataRoute } from 'next';

// The CMS, payment and API addresses are not for search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/*/cmsuser', '/*/admin', '/*/payment'] },
    sitemap: 'https://orixs.io/sitemap.xml',
  };
}
