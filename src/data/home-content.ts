export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  flag: string;
  rating: number;
  verifiedPart: string;
  category: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustStatItem {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'blue' | 'emerald' | 'amber' | 'indigo';
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  tag: string;
  iconName: 'search' | 'sliders' | 'shield' | 'truck';
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Markus Lindqvist',
    role: 'Lead Automation Engineer',
    company: 'Nordic Packaging Systems',
    location: 'Munich, Germany',
    flag: '🇩🇪',
    rating: 5,
    verifiedPart: 'Siemens 6ES7214-1AG40-0XB0',
    category: 'Automation & PLCs',
    quote:
      'A primary packaging line went down on Friday morning. Factory lead time from traditional distributors was 6 weeks. We ordered a factory-sealed SIMATIC S7-1200 CPU via oemeasy.com and had it on our bench in 22 hours with intact hologram seals.',
  },
  {
    id: 't2',
    name: 'Rajeshwari Kulkarni',
    role: 'Plant Maintenance Head',
    company: 'Apex Precision Forgings',
    location: 'Pune, India',
    flag: '🇮🇳',
    rating: 5,
    verifiedPart: 'Allen-Bradley 25B-D6P0N104',
    category: 'VFDs & Motion Control',
    quote:
      'The transparent condition grading and live datasheet specs saved our electrical team hours of back-and-forth. We negotiated a bulk lot of three PowerFlex 525 drives using Make an Offer and saved 28% off OEM list pricing.',
  },
  {
    id: 't3',
    name: 'David Callahan',
    role: 'Metrology & QA Supervisor',
    company: 'Great Lakes Aerospace Lab',
    location: 'Detroit, MI, USA',
    flag: '🇺🇸',
    rating: 5,
    verifiedPart: 'Keysight DSOX1204G',
    category: 'Test & Measurement',
    quote:
      'Every Fluke multimeter and Keysight oscilloscope we sourced arrived with verifiable NIST-traceable calibration documentation. Zero counterfeit guesswork—the serial verification guarantee gives our audit team complete confidence.',
  },
  {
    id: 't4',
    name: 'Claire Beaumont',
    role: 'Electrical Panel Builder',
    company: 'Lyon Switchgear Solutions',
    location: 'Lyon, France',
    flag: '🇫🇷',
    rating: 5,
    verifiedPart: 'Schneider A9F74332 & ABB AF38',
    category: 'Electrical Distribution',
    quote:
      'Being able to source Acti9 breakers, ABB contactors, and Mean Well DIN-rail power supplies in one verified shipment keeps our panel assembly schedule predictable. Escrow buyer protection makes onboarding new surplus vendors effortless.',
  },
  {
    id: 't5',
    name: 'Kenji Takahashi',
    role: 'Robotics Cell Integrator',
    company: 'Kansai Mechatronics Co.',
    location: 'Osaka, Japan',
    flag: '🇯🇵',
    rating: 5,
    verifiedPart: 'Mitsubishi HG-KR43B & Omron E2E',
    category: 'Motion & Sensing',
    quote:
      'Finding discontinued or hard-to-allocate MELSERVO motors usually requires risky broker calls. On oemeasy.com, bench-test results, clean terminal photos, and instant USD/INR/global freight options are right upfront.',
  },
  {
    id: 't6',
    name: 'Elena Rostova',
    role: 'Senior MRO Procurement Lead',
    company: 'Vanguard Energy Logistics',
    location: 'Houston, TX, USA',
    flag: '🇺🇸',
    rating: 5,
    verifiedPart: 'Eaton NZMB2-A160 & FLIR E8-XT',
    category: 'Switchgear & Diagnostics',
    quote:
      'We both buy urgent spares and liquidate unused project overstock using the Sell tool. Payouts are fast, buyer inquiries are technical and serious, and our warehouse surplus now generates recurring capital instead of gathering dust.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does oemeasy.com guarantee that industrial parts are genuine OEM and not counterfeit?',
    answer:
      'Every listing passes strict anti-counterfeit screening: physical inspection of manufacturer tamper-evident hologram seals, laser-etched serial number verification, clean terminal checks, and power-up diagnostic bench testing on refurbished or open-box units. If any MPN or condition does not match the listing, our 100% Money Back Guarantee covers your full payment.',
  },
  {
    id: 'faq-2',
    question: 'What is the difference between "New - Factory Sealed", "New - Open Box", and "Seller Refurbished"?',
    answer:
      '"New - Factory Sealed" means unused OEM inventory in its original unopened manufacturer box with factory seals intact. "New - Open Box" refers to unused surplus where outer packaging was opened for inspection or project kitting. "Seller Refurbished" equipment has been load-tested, cleaned, and verified by industrial technicians with a documented 90-day to 12-month tested warranty.',
  },
  {
    id: 'faq-3',
    question: 'Do Test & Measurement instruments include NIST or ISO calibration certificates?',
    answer:
      'Yes. Precision test equipment from Fluke, Keysight, and FLIR clearly states calibration status on each product card and detail sheet. Eligible lab-calibrated units ship with traceable NIST/ISO calibration documentation ready for quality and compliance audits.',
  },
  {
    id: 'faq-4',
    question: 'How do Buy It Now, Make an Offer, and Live Auctions work?',
    answer:
      'You can purchase urgent plant-down spares immediately at fixed pricing using "Buy It Now", negotiate volume or surplus pricing directly with verified sellers using "Make an Offer", or bid on high-value industrial lots in real time through "Live Auctions".',
  },
  {
    id: 'faq-5',
    question: 'How fast is dispatch for critical plant-down automation spares, and do you ship worldwide?',
    answer:
      'Verified fulfillment hubs in Chicago, Munich, Tokyo, and Mumbai/Pune offer same-day or 24-hour express air cargo dispatch on in-stock spares. We ship globally with tracked industrial freight and commercial customs documentation.',
  },
  {
    id: 'faq-6',
    question: 'How do I verify exact part compatibility by MPN before ordering?',
    answer:
      'Use the search bar at the top to search directly by exact Manufacturer Part Number (MPN), such as 6ES7214-1AG40-0XB0 or FLUKE-87-5. Every product detail modal displays verified electrical ratings, coil voltages, mounting type, and datasheet highlights so your engineers can confirm fitment immediately.',
  },
  {
    id: 'faq-7',
    question: 'Can my company sell excess factory surplus or submit a bulk RFQ on oemeasy.com?',
    answer:
      'Yes. Click "+ Sell" in the top navigation bar to list factory-sealed overstock, clean panel pulls, or surplus test instruments in minutes. For multi-line BOMs or enterprise procurement, contact our sourcing desk via the Contact page for same-day bulk quoting.',
  },
  {
    id: 'faq-8',
    question: 'What protection is included if an ordered component arrives damaged or incompatible?',
    answer:
      'All transactions are protected by oemeasy Buyer Protection (Escrow). Payment is protected throughout transit and commissioning, backed by a 30-day return window when an item arrives damaged, non-functional, or materially different from its verified MPN specification.',
  },
];

export const TRUST_STATS: TrustStatItem[] = [
  {
    id: 'stat-orders',
    value: 1200,
    suffix: '+',
    label: 'Verified Industrial Orders',
    sublabel: 'Delivered to factories & panel shops',
    accent: 'blue',
  },
  {
    id: 'stat-countries',
    value: 40,
    suffix: '+',
    label: 'Countries Served Globally',
    sublabel: 'Direct air cargo from 4 regional hubs',
    accent: 'indigo',
  },
  {
    id: 'stat-accuracy',
    value: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'OEM Match & On-Time Rate',
    sublabel: 'Verified serials & condition accuracy',
    accent: 'emerald',
  },
  {
    id: 'stat-dispatch',
    value: 24,
    suffix: 'h',
    label: 'Express Critical Dispatch',
    sublabel: 'Same-day fulfillment for line-down parts',
    accent: 'amber',
  },
];

export const TRUSTED_SECTORS: string[] = [
  'Automotive Assembly Plants',
  'Industrial Panel Builders',
  'Metrology & QA Labs',
  'Energy & Power Utilities',
  'Packaging & Robotics Integrators',
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Search by Exact MPN or Spec',
    description:
      'Enter any Manufacturer Part Number (e.g. 6ES7214-1AG40-0XB0 or FLUKE-87-5) or filter by category, brand, voltage, and condition grade.',
    tag: 'Instant MPN Lookup',
    iconName: 'search',
  },
  {
    step: '02',
    title: 'Buy, Negotiate, or Bid Live',
    description:
      'Order immediately with Buy It Now, negotiate bulk surplus pricing with Make an Offer, or bid on industrial equipment lots in Live Auctions.',
    tag: 'Flexible Procurement',
    iconName: 'sliders',
  },
  {
    step: '03',
    title: 'Serial & Lab Verification',
    description:
      'Every part undergoes tamper-seal inspection, clean terminal checks, load bench testing, and NIST/ISO calibration certificate verification.',
    tag: 'Zero Counterfeit Risk',
    iconName: 'shield',
  },
  {
    step: '04',
    title: '24h Dispatch & Escrow Protection',
    description:
      'Your order ships fast via tracked industrial freight while funds remain protected by our 30-day Money Back Guarantee.',
    tag: 'Global Air Cargo',
    iconName: 'truck',
  },
];
