import { CanonicalCategorySlug } from '@/lib/category-routes';
import type { FaqItem } from '@/data/home-content';

export interface BrandCatalogItem {
  name: string;
  slug: string;
  image: string;
  category: string;
  categorySlug: CanonicalCategorySlug;
  country: string;
  flag: string;
  badge: string;
  description: string;
  popularParts: string[];
}

export function brandToSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const OEM_BRANDS: BrandCatalogItem[] = [
  {
    name: 'Siemens',
    slug: 'siemens',
    image: '/images/brands/siemens.webp',
    category: 'Automation & Electrical',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Germany',
    flag: '🇩🇪',
    badge: 'Tier-1 Global OEM',
    description:
      'SIMATIC S7-1200 / S7-1500 PLCs, Sentron 5SY MCBs, Sirius Contactors, and Sinamics Inverters.',
    popularParts: ['6ES7214-1AG40-0XB0', '5SY4116-7', '3RT2026-1BB40'],
  },
  {
    name: 'Allen-Bradley',
    slug: 'allen-bradley',
    image: '/images/brands/allen-bradley.webp',
    category: 'Industrial Automation',
    categorySlug: 'industrial-automation-motion-control',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Rockwell Automation',
    description:
      'PowerFlex 525 & 755 AC Drives, CompactLogix PLCs, Guardmaster Safety Relays, and PanelView HMIs.',
    popularParts: ['25B-D6P0N104', '1769-L33ER', '440R-D22R2'],
  },
  {
    name: 'Fluke',
    slug: 'fluke',
    image: '/images/brands/fluke.webp',
    category: 'Test & Measurement',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Precision Lab Standard',
    description:
      'Fluke 87V True-RMS Multimeters, 754 Documenting Calibrators, 1587 Insulation Testers, and Current Clamps.',
    popularParts: ['FLUKE-87-5', 'FLUKE-754', 'FLUKE-179'],
  },
  {
    name: 'Schneider Electric',
    slug: 'schneider-electric',
    image: '/images/brands/schneider-electric.webp',
    category: 'Electrical Supplies',
    categorySlug: 'electrical-equipment',
    country: 'France',
    flag: '🇫🇷',
    badge: 'Power Distribution Leader',
    description:
      'Acti9 iC60N MCBs, TeSys D Contactors, Compact NSX MCCBs, and Altivar VFD Motor Drives.',
    popularParts: ['A9F74332', 'LC1D32M7', 'LV430630'],
  },
  {
    name: 'ABB',
    slug: 'abb',
    image: '/images/brands/abb.webp',
    category: 'Electrical & Automation',
    categorySlug: 'electrical-equipment',
    country: 'Switzerland',
    flag: '🇨🇭',
    badge: 'Industrial Contactors',
    description:
      'AF Series 3-Pole Contactors, Tmax XT Molded Case Breakers, ACS580 Drives, and Relays.',
    popularParts: ['1SBL297001R1300', '1SDA066805R1', 'ACS580-01'],
  },
  {
    name: 'Omron',
    slug: 'omron',
    image: '/images/brands/omron.webp',
    category: 'Sensors & Automation',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'Sensing Technology',
    description:
      'E2E Shielded Inductive Proximity Sensors, MY Series Power Relays, CP1E Micro PLCs, and Safety Curtains.',
    popularParts: ['E2E-X5ME1-2M', 'MY4N-D2', 'CP1E-N30DR-A'],
  },
  {
    name: 'Keysight',
    slug: 'keysight',
    image: '/images/brands/keysight.webp',
    category: 'Test & Measurement',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'NIST Calibrated',
    description:
      'InfiniiVision DSOX1204G 4-Channel Oscilloscopes, Trueform Waveform Generators, and Bench Multimeters.',
    popularParts: ['DSOX1204G', '33622A', '34461A'],
  },
  {
    name: 'Mitsubishi',
    slug: 'mitsubishi',
    image: '/images/brands/mitsubishi.webp',
    category: 'Motion & Servos',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'High Precision Motion',
    description:
      'MELSERVO-J4 AC Servo Motors, FR-A800 Inverters, and MELSEC iQ-R / iQ-F Series Programmable Controllers.',
    popularParts: ['HG-KR43B', 'MR-J4-40B', 'FX5U-32MT/ES'],
  },
  {
    name: 'Delta',
    slug: 'delta',
    image: '/images/brands/delta.webp',
    category: 'Micro PLCs & Drives',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Taiwan',
    flag: '🇹🇼',
    badge: 'Factory Automation',
    description:
      'DVP-28SV2 Micro PLCs, VFD-E Micro Drives, ASDA-B2 Servo Systems, and DOP Series Human Machine Interfaces.',
    popularParts: ['DVP28SV11T2', 'VFD007E43A', 'ASD-B2-0421-B'],
  },
  {
    name: 'Yaskawa',
    slug: 'yaskawa',
    image: '/images/brands/yaskawa.webp',
    category: 'Heavy-Duty Drives',
    categorySlug: 'industrial-automation-motion-control',
    country: 'Japan',
    flag: '🇯🇵',
    badge: 'Variable Frequency Drives',
    description:
      'GA700 Industrial High-Torque AC Drives, Sigma-7 Servos, and V1000 Compact Inverters.',
    popularParts: ['GA70U4009ABA', 'SGD7S-2R8A00A', 'CIMR-VU4A0011FAA'],
  },
  {
    name: 'FLIR',
    slug: 'flir',
    image: '/images/brands/flir.webp',
    category: 'Thermal Imaging',
    categorySlug: 'test-and-measurement',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Infrared Diagnostics',
    description:
      'E6-XT / E8-XT Handheld Thermal Cameras w/ MSX Enhancement, and TG-Series Spot Thermal Imaging Thermometers.',
    popularParts: ['63907-0804', '63908-0905', 'TG165-X'],
  },
  {
    name: 'Eaton',
    slug: 'eaton',
    image: '/images/brands/eaton.webp',
    category: 'Circuit Protection',
    categorySlug: 'electrical-equipment',
    country: 'United States',
    flag: '🇺🇸',
    badge: 'Molded Case Breakers',
    description:
      'NZMB2 Series Molded Case Circuit Breakers, XT IEC Power Contactors, and Bussmann High-Speed Fuses.',
    popularParts: ['259088', 'XTC-032C', '170M3819'],
  },
  {
    name: 'Phoenix Contact',
    slug: 'phoenix-contact',
    image: '/images/brands/phoenix-contact.webp',
    category: 'DIN-Rail Power & I/O',
    categorySlug: 'electrical-equipment',
    country: 'Germany',
    flag: '🇩🇪',
    badge: 'DIN-Rail Power Supplies',
    description:
      'QUINT POWER 24V DC Selective Fuse Breaking SMPS, Surge Arresters, and Terminal Block Accessories.',
    popularParts: ['2904601', '2800840', '3044102'],
  },
  {
    name: 'Mean Well',
    slug: 'mean-well',
    image: '/images/brands/mean-well.webp',
    category: 'Industrial SMPS',
    categorySlug: 'electrical-equipment',
    country: 'Taiwan',
    flag: '🇹🇼',
    badge: 'Power Conversion',
    description:
      'NDR-240-24 Ultra-Slim DIN Rail Power Supplies, SDR High Efficiency Units, and Enclosed Switchers.',
    popularParts: ['NDR-240-24', 'SDR-480-24', 'LRS-350-24'],
  },
];

export function getBrandBySlug(slug: string): BrandCatalogItem | undefined {
  const lower = slug.toLowerCase();
  return OEM_BRANDS.find((b) => b.slug === lower || brandToSlug(b.name) === lower);
}

/** Curated FAQs rendered on `/brands` and emitted as FAQPage JSON-LD. */
export const BRANDS_DIRECTORY_FAQS: FaqItem[] = [
  {
    id: 'brands-faq-1',
    question: 'Are the industrial brands listed on OEMeasy.com genuine OEM equipment?',
    answer:
      'Yes. All listed brand spares undergo physical seal inspection, serial-number verification, and condition grading before dispatch. OEMeasy.com operates as an independent industrial marketplace connecting buyers with verified stock and does not imply direct OEM factory authorization unless explicitly documented on a listing.',
  },
  {
    id: 'brands-faq-2',
    question: 'What if the OEM brand or exact MPN my plant needs is not listed here?',
    answer:
      'Share your Manufacturer Part Number (MPN) or multi-line Bill of Materials through our Contact page or message our sourcing desk on WhatsApp. Our procurement team sources additional global OEM lines and discontinued automation spares on demand.',
  },
  {
    id: 'brands-faq-3',
    question: 'What product condition grades are available across these brands?',
    answer:
      'Listings specify exact condition grades: New - Factory Sealed (unopened original OEM box), New - Open Box (unused inspection/kitting surplus), Seller Refurbished (bench load-tested with warranty), and Used.',
  },
  {
    id: 'brands-faq-4',
    question: 'Do Fluke, Keysight, and FLIR instruments include calibration documentation?',
    answer:
      'Eligible precision test and measurement instruments clearly indicate calibration status on their product pages and ship with traceable NIST/ISO calibration certificates where specified.',
  },
  {
    id: 'brands-faq-5',
    question: 'How fast is dispatch, and are GST or commercial tax invoices provided?',
    answer:
      'In-stock spares dispatch within 24 hours from verified fulfillment hubs including India and UAE. All verified orders receive GST / commercial invoices at checkout and are covered by 30-day Escrow Buyer Protection.',
  },
];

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
