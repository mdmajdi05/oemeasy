import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBrandFaqs, getBrandBySlug } from '@/data/brands-content';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return buildPageMetadata({
      title: 'Verified OEM Brand Spares',
      description:
        'Browse verified industrial OEM spare parts, automation hardware, and test instruments on OEMeasy.com.',
      path: `/brands/${slug.toLowerCase()}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${brand.name} Industrial Spares & Automation Equipment`,
    description: `${brand.description} Source genuine ${brand.name} parts (${brand.popularParts.join(', ')}) with serial inspection and express global dispatch.`,
    path: `/brands/${brand.slug}`,
    image: brand.image,
    keywords: [
      `${brand.name} spares`,
      `${brand.name} industrial parts`,
      ...brand.popularParts,
    ],
  });
}

export default async function BrandSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return <>{children}</>;
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'OEM Brands', path: '/brands' },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(buildBrandFaqs(brand))} />
      {children}
    </>
  );
}
