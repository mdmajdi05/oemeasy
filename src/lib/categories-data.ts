import categoriesJson from '@/data/categories.json';
import type { CategoryDivision, FaqItem, SubcategoryLink } from '@/types/data.types';

export type { CategoryDivision, SubcategoryLink };

interface CategoriesJsonPayload {
  divisions: CategoryDivision[];
  faqs: FaqItem[];
}

const typedCategories = categoriesJson as CategoriesJsonPayload;

export const CATEGORY_DIVISIONS: CategoryDivision[] = typedCategories.divisions;
export const CATEGORY_DIRECTORY_FAQS: FaqItem[] = typedCategories.faqs;

/** Generates division-specific FAQs for `/category/[slug]` landing pages. */
export function buildCategoryFaqs(division: CategoryDivision): FaqItem[] {
  return [
    {
      id: `${division.slug}-faq-1`,
      question: `What equipment types are stocked in ${division.name}?`,
      answer: `${division.description} Supported hardware classes include ${division.subcategories.map((s) => s.label).join(', ')}.`,
    },
    {
      id: `${division.slug}-faq-2`,
      question: `Which OEM manufacturers are supported in ${division.name}?`,
      answer: `Our ${division.name} division carries hardware from leading industrial OEMs including ${division.topBrands.join(', ')}, all subject to physical seal inspection and serial verification.`,
    },
    {
      id: `${division.slug}-faq-3`,
      question: `How does OEMeasy verify ${division.name} spares before dispatch?`,
      answer: `Every unit passes our 4-stage inspection workflow covering OEM housing seal verification, part-number/revision matching, terminal and visual continuity checks, and condition grading prior to insured dispatch.`,
    },
    {
      id: `${division.slug}-faq-4`,
      question: `What if an exact rating, coil voltage, or MPN variant isn't visible here?`,
      answer: `Reach out through our Contact page or WhatsApp parts desk with your target Manufacturer Part Number (MPN) and technical rating. Our sourcing team checks partner distributor stock in India, UAE, Europe, and North America.`,
    },
  ];
}
