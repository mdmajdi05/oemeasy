import type { Product } from '@/types/product.types';

function slugifySegment(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Generates a flat, canonical-safe product slug (`{brand}-{mpn}`), avoiding
 * duplicated brand prefixes when the MPN already begins with the brand name.
 */
export function productToSlug(product: Pick<Product, 'slug' | 'brand' | 'mpn' | 'id'>): string {
  if (product.slug) {
    return slugifySegment(product.slug);
  }
  const brandPart = slugifySegment(product.brand);
  const mpnPart = slugifySegment(product.mpn);
  if (!brandPart) return mpnPart || `product-${product.id}`;
  if (!mpnPart) return `${brandPart}-${product.id}`;
  if (mpnPart.startsWith(`${brandPart}-`) || mpnPart === brandPart) {
    return mpnPart;
  }
  return `${brandPart}-${mpnPart}`;
}

export function productHref(product: Pick<Product, 'slug' | 'brand' | 'mpn' | 'id'>): string {
  return `/product/${productToSlug(product)}`;
}

export function findProductBySlug(products: Product[], slug: string): Product | undefined {
  const normalized = slugifySegment(slug);
  if (!normalized) return undefined;
  return products.find((product) => productToSlug(product) === normalized);
}
