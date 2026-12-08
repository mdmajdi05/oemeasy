import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { INITIAL_PRODUCTS, getProductImagePath } from '@/data/mock-products';
import { categoryHref } from '@/lib/category-routes';
import { findProductBySlug, productHref, productToSlug } from '@/lib/product-routes';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((product) => ({
    slug: productToSlug(product),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(INITIAL_PRODUCTS, slug);

  if (!product) {
    return buildPageMetadata({
      title: 'Industrial OEM Spare Part Not Found',
      description:
        'Browse verified industrial OEM spares, PLCs, switchgear, and test instruments on OEMeasy.com.',
      path: `/product/${slug.toLowerCase()}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${product.brand} ${product.mpn} — ${product.title}`,
    description: `${product.brand} ${product.mpn} (${product.condition}). ${product.datasheet} ${product.warranty}. Fast global dispatch from ${product.location}.`,
    path: productHref(product),
    image: getProductImagePath(product),
    keywords: [
      product.mpn,
      `${product.brand} ${product.mpn}`,
      product.brand,
      product.category,
      `${product.brand} spare parts`,
    ],
  });
}

export default async function ProductSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = findProductBySlug(INITIAL_PRODUCTS, slug);

  if (!product) {
    return <>{children}</>;
  }

  const canonicalPath = productHref(product);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: product.category, path: categoryHref(product.category) },
          { name: `${product.brand} ${product.mpn}`, path: canonicalPath },
        ])}
      />
      {children}
    </>
  );
}
