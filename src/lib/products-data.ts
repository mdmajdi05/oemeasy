import type { Product, SvgType } from '@/types';
import chunk0 from '@/data/products/products-chunk-0.json';
import chunk1 from '@/data/products/products-chunk-1.json';
import chunk2 from '@/data/products/products-chunk-2.json';
import chunk3 from '@/data/products/products-chunk-3.json';
import chunk4 from '@/data/products/products-chunk-4.json';
import chunk5 from '@/data/products/products-chunk-5.json';

export const PRODUCT_IMAGE_BY_SVG_TYPE: Record<SvgType, string> = {
  mcb: '/images/products/mcb.webp',
  contactor: '/images/products/contactor.webp',
  smps: '/images/products/smps.webp',
  mccb: '/images/products/mccb.webp',
  plc: '/images/products/plc.webp',
  vfd: '/images/products/vfd.webp',
  sensor: '/images/products/sensor.webp',
  servo: '/images/products/servo.webp',
  multimeter: '/images/products/multimeter.webp',
  oscilloscope: '/images/products/oscilloscope.webp',
  thermal: '/images/products/thermal.webp',
  calibrator: '/images/products/calibrator.webp',
};

/** Returns the product's explicit image path or falls back by its svgType. */
export function getProductImagePath(
  product: Pick<Product, 'image' | 'svgType'>
): string {
  return (
    product.image ||
    PRODUCT_IMAGE_BY_SVG_TYPE[product.svgType] ||
    '/images/products/plc.webp'
  );
}

const RAW_INITIAL_PRODUCTS: Product[] = [
  ...(chunk0 as unknown as Product[]),
  ...(chunk1 as unknown as Product[]),
  ...(chunk2 as unknown as Product[]),
  ...(chunk3 as unknown as Product[]),
  ...(chunk4 as unknown as Product[]),
  ...(chunk5 as unknown as Product[]),
];

export const INITIAL_PRODUCTS: Product[] = RAW_INITIAL_PRODUCTS.map((product) => ({
  ...product,
  image: getProductImagePath(product),
}));
