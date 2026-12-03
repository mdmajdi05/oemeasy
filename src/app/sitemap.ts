import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/data/blog-content';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: absoluteUrl('/category'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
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
      url: absoluteUrl('/rfq'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = [
    'electrical-equipment',
    'industrial-automation-motion-control',
    'test-and-measurement',
    'all',
  ].map((slug) => ({
    url: absoluteUrl(`/category/${slug}`),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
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

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes];
}
