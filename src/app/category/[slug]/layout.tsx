import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProductItemListSchema,
} from '@/lib/seo';

const CATEGORY_META: Record<
  string,
  { title: string; description: string; filterKey: string }
> = {
  electrical: {
    title: 'Electrical Equipment & Supplies (MCBs, Contactors, SMPS)',
    description:
      'Shop factory-sealed and bench-tested industrial MCBs, MCCBs, 3-pole contactors, and DIN-rail SMPS power supplies from Schneider Electric, ABB, Siemens, Eaton, and Mean Well.',
    filterKey: 'Electrical Equipment & Supplies',
  },
  'electrical-equipment-supplies': {
    title: 'Electrical Equipment & Supplies',
    description:
      'Shop industrial switchgear, miniature circuit breakers, contactors, and DIN-rail power supplies with fast global dispatch.',
    filterKey: 'Electrical Equipment & Supplies',
  },
  automation: {
    title: 'Industrial Automation & Motion Control (PLCs, VFDs, Servos)',
    description:
      'Source Siemens SIMATIC PLCs, Allen-Bradley PowerFlex VFDs, Omron proximity sensors, Mitsubishi servos, and Yaskawa drives with instant MPN lookup.',
    filterKey: 'Industrial Automation & Motion Control',
  },
  'industrial-automation-motion-control': {
    title: 'Industrial Automation & Motion Control',
    description:
      'Browse programmable logic controllers, AC drives, servo motors, and sensors backed by escrow buyer protection.',
    filterKey: 'Industrial Automation & Motion Control',
  },
  'test-measurement': {
    title: 'Test & Measurement Equipment (Oscilloscopes, Multimeters, FLIR)',
    description:
      'Order NIST-calibrated Fluke multimeters, Keysight oscilloscopes, process calibrators, and FLIR thermal cameras with traceable test reports.',
    filterKey: 'Test & Measurement',
  },
  test: {
    title: 'Test & Measurement Equipment',
    description:
      'Calibrated True-RMS multimeters, bench oscilloscopes, and thermal imagers ready for dispatch.',
    filterKey: 'Test & Measurement',
  },
  all: {
    title: 'All Industrial OEM Listings & Surplus Inventory',
    description:
      'Search all verified industrial spare parts, automation controllers, electrical switchgear, and lab test instruments on oemeasy.com.',
    filterKey: 'All',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.toLowerCase();
  const meta = CATEGORY_META[key] || CATEGORY_META.all;

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/category/${key}`,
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
  const key = slug.toLowerCase();
  const meta = CATEGORY_META[key] || CATEGORY_META.all;

  const matchingProducts =
    meta.filterKey === 'All'
      ? INITIAL_PRODUCTS
      : INITIAL_PRODUCTS.filter((p) => p.category === meta.filterKey);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: meta.title, path: `/category/${key}` },
        ])}
      />
      <JsonLd data={buildProductItemListSchema(matchingProducts, meta.title)} />
      {children}
    </>
  );
}
