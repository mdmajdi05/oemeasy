import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/data/blog-content';
import { OEM_BRANDS } from '@/data/brands-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';
import { absoluteUrl } from '@/lib/seo';

// Update this date when catalog inventory, categories, or core pages change.
const CATALOG_LAST_MODIFIED = new Date('2026-12-08T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const now = CATALOG_LAST_MODIFIED;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: absoluteUrl('/products'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: absoluteUrl('/category'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/brands'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/about'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: absoluteUrl('/blog'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: absoluteUrl('/html-sitemap'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = [
    'electrical-equipment',
    'industrial-automation-motion-control',
    'test-and-measurement',
  ].map((slug) => ({
    url: absoluteUrl(`/category/${slug}`),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const brandRoutes: MetadataRoute.Sitemap = OEM_BRANDS.map((brand) => ({
    url: absoluteUrl(`/brands/${brand.slug}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = INITIAL_PRODUCTS.map((product) => ({
    url: absoluteUrl(productHref(product)),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => {
    const parsed = Date.parse(article.publishedAt);
    return {
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: Number.isNaN(parsed) ? now : new Date(parsed),
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...brandRoutes, ...productRoutes, ...blogRoutes];
}
