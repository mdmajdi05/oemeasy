import { Category } from '@/types';

export type CanonicalCategorySlug =
  | 'electrical-equipment'
  | 'industrial-automation-motion-control'
  | 'test-and-measurement'
  | 'all';

/** Duplicate/legacy category slugs redirected permanently to their single canonical slug. */
export const CATEGORY_SLUG_ALIASES: Record<string, CanonicalCategorySlug> = {
  electrical: 'electrical-equipment',
  'electrical-equipment-supplies': 'electrical-equipment',
  automation: 'industrial-automation-motion-control',
  'test-measurement': 'test-and-measurement',
  test: 'test-and-measurement',
  search: 'all',
};

/** Maps UI/store Category filter values to canonical `/category/[slug]` route segments. */
export function categoryToSlug(
  category: Category | 'All'
): CanonicalCategorySlug {
  if (category === 'Electrical Equipment & Supplies') {
    return 'electrical-equipment';
  }
  if (category === 'Industrial Automation & Motion Control') {
    return 'industrial-automation-motion-control';
  }
  if (category === 'Test & Measurement') {
    return 'test-and-measurement';
  }
  return 'all';
}

/** Returns the single canonical URL path for a category filter (`All` maps to `/products`). */
export function categoryHref(category: Category | 'All'): string {
  if (category === 'All') return '/products';
  return `/category/${categoryToSlug(category)}`;
}

/** Resolves a category slug (including legacy aliases) to its canonical slug. */
export function normalizeCategorySlug(slug: string): string {
  const lower = slug.toLowerCase();
  return CATEGORY_SLUG_ALIASES[lower] ?? lower;
}
