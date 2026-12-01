export interface AboutMetric {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
}

export interface GlobalHub {
  id: string;
  city: string;
  country: string;
  flag: string;
  focus: string;
  dispatchWindow: string;
}

export interface StandForPillar {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  iconName: 'microscope' | 'layers' | 'award' | 'shield';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: 'zap' | 'handshake' | 'search' | 'globe' | 'filecheck' | 'repeat';
}

export interface ComparisonRow {
  feature: string;
  oemeasy: string;
  traditional: string;
}

export const ABOUT_METRICS: AboutMetric[] = [
  {
    id: 'skus',
    value: 10000,
    suffix: '+',
    label: 'Verified OEM SKUs',
  },
  {
    id: 'pass-rate',
    value: 99.8,
    decimals: 1,
    suffix: '%',
    label: 'Lab Test Pass Rate',
  },
  {
    id: 'dispatch',
    value: 24,
    suffix: 'h',
    label: 'Avg. Express Dispatch',
  },
  {
    id: 'escrow',
    value: 100,
    suffix: '%',
    label: 'Money-Back Escrow',
  },
];

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'chicago',
    city: 'Chicago, IL',
    country: 'United States',
    flag: '🇺🇸',
    focus: 'Switchgear, MCCBs & North American Rockwell/Fluke Spares',
    dispatchWindow: 'Same-Day Air Cargo',
  },
  {
    id: 'munich',
    city: 'Munich',
    country: 'Germany',
    flag: '🇩🇪',
    focus: 'Siemens SIMATIC PLCs, Schneider & European DIN-Rail Control',
    dispatchWindow: '24h EU Express',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    flag: '🇯🇵',
    focus: 'Omron Sensors, Mitsubishi Servos & Yaskawa Drives',
    dispatchWindow: '24h APAC Dispatch',
  },
  {
    id: 'pune',
    city: 'Pune / Mumbai',
    country: 'India',
    flag: '🇮🇳',
    focus: 'Rapid Plant-Down Automation & Calibration Fulfillment Hub',
    dispatchWindow: 'Same-Day Dispatch',
  },
];

export const WHAT_WE_STAND_FOR: StandForPillar[] = [
  {
    num: '01',
    title: 'Zero Counterfeit Tolerance',
    subtitle: 'Physical & Hologram Screening',
    description:
      'Every part undergoes strict inspection for factory tamper-evident seals, original OEM packaging, clean screw terminals, and laser-etched serial authenticity.',
    badge: 'Serial Verified',
    iconName: 'microscope',
  },
  {
    num: '02',
    title: 'Radical Condition Transparency',
    subtitle: 'Honest Industrial Grading',
    description:
      'We clearly separate Factory-Sealed, Open-Box Surplus, and Bench-Tested Refurbished stock so maintenance engineers always know exact hardware history.',
    badge: 'Clear Grading',
    iconName: 'layers',
  },
  {
    num: '03',
    title: 'Diagnostic & Lab Calibration',
    subtitle: 'Power-Up & NIST Traceable',
    description:
      'PLCs, contactors, and drives are bench-tested under load, while Fluke, Keysight, and FLIR instruments ship with traceable calibration documentation.',
    badge: 'ISO / NIST Ready',
    iconName: 'award',
  },
  {
    num: '04',
    title: 'Escrow-Backed Fair Trade',
    subtitle: 'Protected Orders & GST Invoices',
    description:
      'Buyer payments stay protected in escrow through transit and plant commissioning, backed by a 30-day Money Back Guarantee and proper commercial invoicing.',
    badge: 'Escrow Protected',
    iconName: 'shield',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'speed',
    title: '24h Express Dispatch vs. Months of Wait',
    metric: '10x Faster',
    description:
      'Bypass 12 to 24 week OEM factory backorders with ready-to-ship inventory positioned in Chicago, Munich, Tokyo, and Pune/Mumbai.',
    iconName: 'zap',
  },
  {
    id: 'formats',
    title: 'Buy Now, Negotiate, or Bid on Lots',
    metric: '3 Buying Modes',
    description:
      'Pay fixed prices for urgent downtime spares, submit Make an Offer bids on bulk orders, or win surplus lots in Live Auctions.',
    iconName: 'handshake',
  },
  {
    id: 'mpn',
    title: 'Instant MPN & Spec Verification',
    metric: 'Exact Fitment',
    description:
      'Search exact Manufacturer Part Numbers and compare coil voltages, amp ratings, mounting specs, and datasheets right inside the modal.',
    iconName: 'search',
  },
  {
    id: 'global',
    title: 'Multi-Currency & Cross-Border Logistics',
    metric: 'USD & INR',
    description:
      'Switch seamlessly between USD and INR pricing with tracked air cargo, export paperwork, and customs-ready industrial invoicing.',
    iconName: 'globe',
  },
  {
    id: 'quality',
    title: 'Bench-Tested Hardware Guarantee',
    metric: '99.8% Pass',
    description:
      'Refurbished circuit breakers and drives undergo primary injection and power-up testing with documented warranty coverage.',
    iconName: 'filecheck',
  },
  {
    id: 'sell',
    title: 'Turn Idle Storeroom Stock into Capital',
    metric: '+ Sell Tool',
    description:
      'Plants and integrators can list unused factory-sealed spares or clean panel pulls in minutes to reach verified industrial buyers.',
    iconName: 'repeat',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Dispatch & Lead Time',
    oemeasy: 'Same-day to 24h express dispatch from global stock',
    traditional: '12–24 weeks OEM backorder wait times',
  },
  {
    feature: 'Pricing & Negotiation',
    oemeasy: 'Up to 40% surplus savings + Make an Offer & Auctions',
    traditional: 'Rigid list MSRP with minimal volume flexibility',
  },
  {
    feature: 'Authenticity & Testing',
    oemeasy: '4-stage serial check, load bench test & NIST certs',
    traditional: 'Unverified gray-market brokers with no lab reports',
  },
  {
    feature: 'Buyer Risk & Returns',
    oemeasy: '30-Day Money-Back Escrow & verified MPN match',
    traditional: '25% restocking fees or non-cancelable orders',
  },
];
