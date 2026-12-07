import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBrandFaqs, getBrandBySlug } from '@/data/brands-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildProductItemListSchema,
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
    });
  }

  return buildPageMetadata({
    title: `${brand.name} Industrial Spares & Automation Equipment`,
    description: `${brand.description} Source genuine ${brand.name} parts (${brand.popularParts.join(', ')}) with serial inspection and express global dispatch.`,
    path: `/brands/${brand.slug}`,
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

  const brandProducts = INITIAL_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'OEM Brands', path: '/brands' },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ])}
      />
      <JsonLd
        data={buildProductItemListSchema(
          brandProducts,
          `${brand.name} Verified Industrial OEM Inventory`
        )}
      />
      <JsonLd data={buildFaqSchema(buildBrandFaqs(brand))} />
      {children}
    </>
  );
}
