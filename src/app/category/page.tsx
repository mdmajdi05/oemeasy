import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { CategoriesOnlyHub } from '@/features/categories/components/categories-only-hub';
import {
  CATEGORY_DIRECTORY_FAQS,
  CATEGORY_DIVISIONS,
} from '@/data/categories-content';
import {
  buildBreadcrumbSchema,
  buildCategoryDirectorySchema,
  buildFaqSchema,
  buildPageMetadata,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industrial Hardware Categories & Engineering Divisions',
  description:
    'Browse OEMeasy hardware categories across Electrical Equipment & Supplies, Industrial Automation & Motion Control, and calibrated Test & Measurement Equipment.',
  path: '/category',
  keywords: [
    'industrial categories',
    'electrical equipment category',
    'automation PLC drives',
    'test and measurement instruments',
  ],
});

export default function CategoryHubPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/category' },
        ])}
      />
      <JsonLd data={buildCategoryDirectorySchema(CATEGORY_DIVISIONS)} />
      <JsonLd data={buildFaqSchema(CATEGORY_DIRECTORY_FAQS)} />
      <CategoriesOnlyHub />
    </>
  );
}
