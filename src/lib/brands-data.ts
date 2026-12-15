import brandsJson from '@/data/brands.json';
import type { BrandCatalogItem, FaqItem } from '@/types/data.types';

export type { BrandCatalogItem };

export function brandToSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface BrandsJsonPayload {
  brands: BrandCatalogItem[];
  directoryFaqs: FaqItem[];
}

const typedBrands = brandsJson as BrandsJsonPayload;

export const OEM_BRANDS: BrandCatalogItem[] = typedBrands.brands;
export const BRANDS_DIRECTORY_FAQS: FaqItem[] = typedBrands.directoryFaqs;

export function getBrandBySlug(slug: string): BrandCatalogItem | undefined {
  const lower = slug.toLowerCase();
  return OEM_BRANDS.find((b) => b.slug === lower || brandToSlug(b.name) === lower);
}

/** Generates brand-specific FAQs for individual `/brands/[slug]` landing pages. */
export function buildBrandFaqs(brand: BrandCatalogItem): FaqItem[] {
  return [
    {
      id: `${brand.slug}-faq-1`,
      question: `How does OEMeasy verify ${brand.name} industrial spare parts?`,
      answer:
        `Every ${brand.name} unit passes multi-stage physical seal checks, serial-number verification, and condition grading. OEMeasy.com is an independent marketplace supplying ${brand.name} hardware (${brand.popularParts.join(', ')}) and does not imply manufacturer authorization unless documented.`,
    },
    {
      id: `${brand.slug}-faq-2`,
      question: `Which ${brand.name} part numbers and series can I source on OEMeasy.com?`,
      answer:
        `We regularly carry ${brand.name} ${brand.category} hardware including popular MPNs such as ${brand.popularParts.join(', ')}. If an exact suffix or revision is missing, reach out via our Contact page or WhatsApp desk with your MPN.`,
    },
    {
      id: `${brand.slug}-faq-3`,
      question: `What warranty and buyer protection cover ${brand.name} orders?`,
      answer:
        `Every verified ${brand.name} order is covered by OEMeasy Escrow Buyer Protection with a 30-day return window if an item arrives damaged, non-functional, or different from its listed MPN and condition.`,
    },
    {
      id: `${brand.slug}-faq-4`,
      question: `Can I order ${brand.name} spares in bulk or request GST/commercial invoices?`,
      answer:
        `Yes. Single items can be purchased directly via Buy It Now or Make an Offer, and bulk BOM requirements can be sent to our sourcing team via the Contact page with formal commercial or GST invoicing.`,
    },
  ];
}
