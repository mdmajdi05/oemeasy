import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProductItemListSchema,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'All Industrial Hardware Categories & Live Inventory',
  description:
    'Filter and shop verified electrical distribution equipment, PLCs, VFDs, servo motors, and calibrated test & measurement instruments by category, brand, condition, and buying format.',
  path: '/categories',
  keywords: [
    'industrial categories',
    'electrical equipment catalog',
    'automation PLC drives',
    'test and measurement instruments',
  ],
});

export default function CategoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Hardware Categories', path: '/categories' },
        ])}
      />
      <JsonLd
        data={buildProductItemListSchema(
          INITIAL_PRODUCTS,
          'All Industrial OEM Hardware Listings'
        )}
      />
      {children}
    </>
  );
}
