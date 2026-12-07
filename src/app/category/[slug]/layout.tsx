import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { JsonLd } from '@/components/common/json-ld';
import { buildCategoryFaqs, CATEGORY_DIVISIONS } from '@/data/categories-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import {
  CATEGORY_SLUG_ALIASES,
  normalizeCategorySlug,
} from '@/lib/category-routes';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildProductItemListSchema,
} from '@/lib/seo';

const CATEGORY_META: Record<
  string,
  { title: string; description: string; filterKey: string }
> = {
  'electrical-equipment': {
    title: 'Electrical Equipment & Supplies (MCBs, Contactors, SMPS)',
    description:
      'Shop factory-sealed and bench-tested industrial MCBs, MCCBs, 3-pole contactors, and DIN-rail SMPS power supplies from Schneider Electric, ABB, Siemens, Eaton, and Mean Well.',
    filterKey: 'Electrical Equipment & Supplies',
  },
  'industrial-automation-motion-control': {
    title: 'Industrial Automation & Motion Control (PLCs, VFDs, Servos)',
    description:
      'Source Siemens SIMATIC PLCs, Allen-Bradley PowerFlex VFDs, Omron proximity sensors, Mitsubishi servos, and Yaskawa drives with instant MPN lookup.',
    filterKey: 'Industrial Automation & Motion Control',
  },
  'test-and-measurement': {
    title: 'Test & Measurement Equipment (Oscilloscopes, Multimeters, FLIR)',
    description:
      'Order NIST-calibrated Fluke multimeters, Keysight oscilloscopes, process calibrators, and FLIR thermal cameras with traceable test reports.',
    filterKey: 'Test & Measurement',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalKey = normalizeCategorySlug(slug);

  if (canonicalKey === 'all') {
    return buildPageMetadata({
      title: 'All Industrial OEM Products & Live Inventory',
      description:
        'Filter and shop verified electrical distribution equipment, PLCs, VFDs, servo motors, and calibrated test & measurement instruments.',
      path: '/products',
    });
  }

  const meta = CATEGORY_META[canonicalKey];
  if (!meta) {
    return buildPageMetadata({
      title: 'Category Not Found',
      description:
        'Browse verified industrial OEM electrical, automation, and test equipment categories on OEMeasy.com.',
      path: `/category/${slug.toLowerCase()}`,
    });
  }

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/category/${canonicalKey}`,
  });
}

export default async function CategorySlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lowerSlug = slug.toLowerCase();

  if (lowerSlug === 'all' || lowerSlug === 'search') {
    permanentRedirect('/products');
  }

  if (CATEGORY_SLUG_ALIASES[lowerSlug]) {
    const target = CATEGORY_SLUG_ALIASES[lowerSlug];
    permanentRedirect(target === 'all' ? '/products' : `/category/${target}`);
  }

  const meta = CATEGORY_META[lowerSlug];
  if (!meta) {
    return <>{children}</>;
  }

  const matchingProducts = INITIAL_PRODUCTS.filter(
    (p) => p.category === meta.filterKey
  );
  const divisionRecord = CATEGORY_DIVISIONS.find((d) => d.slug === lowerSlug);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/category' },
          { name: meta.title, path: `/category/${lowerSlug}` },
        ])}
      />
      <JsonLd data={buildProductItemListSchema(matchingProducts, meta.title)} />
      {divisionRecord && (
        <JsonLd data={buildFaqSchema(buildCategoryFaqs(divisionRecord))} />
      )}
      {children}
    </>
  );
}
