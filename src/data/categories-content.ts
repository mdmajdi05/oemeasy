import { Category } from '@/types';
import type { FaqItem } from '@/data/home-content';

export interface SubcategoryLink {
  label: string;
  searchKeyword: string;
}

export interface CategoryDivision {
  id: string;
  code: string;
  name: string;
  slug: string;
  categoryKey: Category;
  iconName: 'zap' | 'cpu' | 'gauge';
  accentBadge: string;
  description: string;
  specsHighlight: string[];
  subcategories: SubcategoryLink[];
  topBrands: string[];
}

export const CATEGORY_DIVISIONS: CategoryDivision[] = [
  {
    id: 'electrical',
    code: 'DIV-01',
    name: 'Electrical Equipment & Supplies',
    slug: 'electrical-equipment',
    categoryKey: 'Electrical Equipment & Supplies',
    iconName: 'zap',
    accentBadge: 'Power Distribution & Circuit Protection',
    description:
      'DIN-rail miniature and molded-case circuit breakers, AC/DC coil contactors, industrial switching power supplies, and panel distribution hardware.',
    specsHighlight: ['IEC / UL Rated', 'Up to 25kA Breaking', 'DIN-Rail & Panel Mount'],
    subcategories: [
      { label: 'Circuit Breakers (MCB)', searchKeyword: 'MCB' },
      { label: 'Molded Case (MCCB)', searchKeyword: 'MCCB' },
      { label: 'Industrial Contactors', searchKeyword: 'Contactor' },
      { label: 'DIN-Rail SMPS', searchKeyword: 'SMPS' },
      { label: 'Safety & Overload Relays', searchKeyword: 'Relay' },
    ],
    topBrands: ['Schneider Electric', 'ABB', 'Siemens', 'Eaton', 'Mean Well', 'Phoenix Contact'],
  },
  {
    id: 'automation',
    code: 'DIV-02',
    name: 'Industrial Automation & Motion Control',
    slug: 'industrial-automation-motion-control',
    categoryKey: 'Industrial Automation & Motion Control',
    iconName: 'cpu',
    accentBadge: 'PLCs, VFDs, Servos & Field Sensing',
    description:
      'Factory-sealed programmable logic controllers, vector variable frequency drives, AC servo motors, and shielded inductive proximity sensors.',
    specsHighlight: ['EtherNet/IP & PROFINET', 'Closed-Loop Vector', 'IP67 Field Sensors'],
    subcategories: [
      { label: 'PLC Controllers', searchKeyword: 'PLC' },
      { label: 'VFD Motor Drives', searchKeyword: 'Drive' },
      { label: 'AC Servo Motors', searchKeyword: 'Servo' },
      { label: 'Proximity Sensors', searchKeyword: 'Sensor' },
      { label: 'Micro PLCs & I/O', searchKeyword: 'Micro' },
    ],
    topBrands: ['Siemens', 'Allen-Bradley', 'Omron', 'Mitsubishi', 'Delta', 'Yaskawa'],
  },
  {
    id: 'test-measurement',
    code: 'DIV-03',
    name: 'Test & Measurement Equipment',
    slug: 'test-and-measurement',
    categoryKey: 'Test & Measurement',
    iconName: 'gauge',
    accentBadge: 'NIST-Traceable Lab & Field Diagnostics',
    description:
      'Calibrated True-RMS industrial multimeters, 4-channel digital storage oscilloscopes, infrared MSX thermal cameras, and documenting loop calibrators.',
    specsHighlight: ['CAT III / CAT IV Safety', 'NIST / ISO Calibrated', 'MSX Thermal Diagnostics'],
    subcategories: [
      { label: 'Digital Oscilloscopes', searchKeyword: 'Oscilloscope' },
      { label: 'True-RMS Multimeters', searchKeyword: 'Multimeter' },
      { label: 'Thermal Cameras', searchKeyword: 'Thermal' },
      { label: 'Loop Calibrators', searchKeyword: 'Calibrator' },
    ],
    topBrands: ['Fluke', 'Keysight', 'FLIR'],
  },
];

export const CATEGORY_DIRECTORY_FAQS: FaqItem[] = [
  {
    id: 'category-faq-1',
    question: 'Which industrial equipment categories are covered on OEMeasy.com?',
    answer:
      'OEMeasy.com organizes verified inventory across three core engineering divisions: Electrical Equipment & Supplies (MCBs, MCCBs, contactors, DIN-rail SMPS, safety relays), Industrial Automation & Motion Control (PLCs, VFDs, AC servo motors, proximity sensors), and Test & Measurement Equipment (digital oscilloscopes, True-RMS multimeters, thermal cameras, loop calibrators).',
  },
  {
    id: 'category-faq-2',
    question: 'How do I narrow down a specific hardware class or Manufacturer Part Number (MPN)?',
    answer:
      'Select any engineering division or hardware class tile above to open that category page pre-filtered to matching stock, or visit the All Products catalog to filter across divisions by OEM brand, condition grade, and buying format.',
  },
  {
    id: 'category-faq-3',
    question: 'What condition grades apply across Electrical, Automation, and Test categories?',
    answer:
      'Every listing specifies an exact verified condition: New - Factory Sealed (unopened OEM box), New - Open Box (unused inspection surplus), Seller Refurbished (bench load-tested with warranty), or Used.',
  },
  {
    id: 'category-faq-4',
    question: 'Do Test & Measurement instruments ship with calibration certificates?',
    answer:
      'Calibration status and traceable NIST/ISO documentation are clearly documented per individual SKU. Precision instruments from Fluke, Keysight, and FLIR undergo functional bench verification prior to dispatch.',
  },
  {
    id: 'category-faq-5',
    question: 'Can industrial buyers request multi-unit pricing or GST / commercial invoices?',
    answer:
      'Yes. Direct orders generate GST or commercial export invoices at checkout backed by 30-day Escrow Buyer Protection. For bulk BOM quantities or hard-to-source obsolete MPNs, contact our sourcing desk via Contact or WhatsApp.',
  },
];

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
