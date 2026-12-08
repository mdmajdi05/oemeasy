import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { BLOG_ARTICLES } from '@/data/blog-content';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return buildPageMetadata({
      title: 'Engineering Guide Not Found',
      description: 'Requested technical guide could not be found.',
      path: `/blog/${slug}`,
      type: 'article',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: [article.category, ...article.relatedMpns, 'OEMeasy.com'],
    type: 'article',
  });
}

export default async function BlogArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  return (
    <>
      {article && (
        <>
          <JsonLd
            data={buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: article.title, path: `/blog/${article.slug}` },
            ])}
          />
          <JsonLd data={buildArticleSchema(article)} />
        </>
      )}
      {children}
    </>
  );
}
