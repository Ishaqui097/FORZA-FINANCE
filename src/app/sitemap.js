import { SERVICE_CATEGORIES } from '@/lib/catalog';
import { INDUSTRIES } from '@/lib/industries';

export default function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/industries',
    '/approach',
    '/insights',
    '/contact',
    '/finance/privacy-policy',
    '/finance/terms-and-conditions',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceCategoryRoutes = SERVICE_CATEGORIES.map((cat) => ({
    url: `${siteUrl}/services/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const serviceDetailRoutes = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.services.map((srv) => ({
      url: `${siteUrl}/services/${cat.slug}/${srv.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    }))
  );

  const industryRoutes = INDUSTRIES.map((ind) => ({
    url: `${siteUrl}/industries/${ind.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceCategoryRoutes,
    ...serviceDetailRoutes,
    ...industryRoutes,
  ];
}
