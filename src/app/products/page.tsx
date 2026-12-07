import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { CategoriesDirectory } from '@/features/categories/components/categories-directory';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProductItemListSchema,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'All Industrial OEM Products & Live Inventory',
  description:
    'Filter and shop verified electrical distribution equipment, PLCs, VFDs, servo motors, and calibrated test & measurement instruments by category, brand, condition, and buying format.',
  path: '/products',
  keywords: [
    'industrial OEM products',
    'verified industrial spares',
    'PLC VFD inventory',
    'calibrated test instruments',
  ],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />
      <JsonLd
        data={buildProductItemListSchema(
          INITIAL_PRODUCTS,
          'All Industrial OEM Hardware Listings'
        )}
      />
      <CategoriesDirectory />
    </>
  );
}
