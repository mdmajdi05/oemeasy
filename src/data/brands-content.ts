import { CanonicalCategorySlug } from '@/lib/category-routes';

export interface BrandCatalogItem {
  name: string;
  slug: string;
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
