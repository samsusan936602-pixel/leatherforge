import type { MetadataRoute } from 'next';
import productsData from '@/lib/data/products.json';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://christkoonce.com';

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/shop/`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/shop/tools/`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/shop/starter-kits/`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/shop/storage/`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/shop/accessories/`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/shop/workspace/`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/learn/`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/community/`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/about/`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/policies/privacy/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/terms/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/returns/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/shipping/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/cookie/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/warranty/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/faq/`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const productPages: MetadataRoute.Sitemap = (productsData as { slug: string }[]).map((p) => ({
    url: `${baseUrl}/product/${p.slug}/`,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...productPages];
}
