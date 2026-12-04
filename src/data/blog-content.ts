import { Category, SvgType } from '@/types';

export type BlogCategory =
  | 'PLC & Automation'
  | 'Electrical Protection'
  | 'Test & Calibration'
  | 'Procurement & OEM';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  svgPreview: SvgType;
  productCategory: Category;
  relatedMpns: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'PLC & Automation',
  'Electrical Protection',
  'Test & Calibration',
  'Procurement & OEM',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'spot-counterfeit-plc-modules-before-commissioning',
    title: 'How to Spot Counterfeit Siemens & Allen-Bradley PLC Modules Before Commissioning',
    excerpt:
      'A practical bench-inspection guide covering laser-etched serial verification, tamper-evident hologram seals, terminal plating checks, and firmware validation before powering up replacement CPUs.',
    category: 'PLC & Automation',
    readTime: '6 min read',
    publishedAt: 'Nov 28, 2026',
    author: 'Arjun Deshmukh',
    authorRole: 'Lead Diagnostics Engineer',
    featured: true,
    svgPreview: 'plc',
    productCategory: 'Industrial Automation & Motion Control',
    relatedMpns: ['6ES7214-1AG40-0XB0', 'DVP28SV11T2'],
    keyTakeaways: [
      'Always cross-check laser-etched housing serial numbers against carton barcode labels.',
      'Inspect DIN-rail clips and gold/nickel terminal blocks under 10x magnification for rework marks.',
      'Verify firmware bootloader signatures in TIA Portal or Studio 5000 before plant installation.',
    ],
    sections: [
      {
        heading: 'Why Counterfeit Control Hardware Fails Under Plant Loads',
        paragraphs: [
          'During tight OEM supply cycles, gray-market brokers frequently re-badge salvaged PLC housings or install substandard optocouplers inside cloned enclosures. While these units may illuminate basic status LEDs on a bench, they routinely suffer analog input drift, communication bus dropouts, or thermal failures once connected to a 24/7 production cell.',
          'Performing a structured 5-minute physical and electrical verification before installation eliminates unplanned commissioning delays and protects downstream field I/O.',
        ],
      },
      {
        heading: 'Physical & Packaging Inspection Checklist',
        paragraphs: [
          'Genuine Tier-1 OEM controllers from Siemens, Allen-Bradley, and Delta exhibit consistent molding tolerances, razor-sharp silkscreen typography, and matched serial traceability between the ESD bag, outer carton, and chassis side-plate.',
        ],
        checklist: [
          'Confirm tamper-evident hologram seals show micro-printed color shifts without adhesive residue.',
          'Compare the 2D DataMatrix barcode on the carton with the laser-etched serial number on the module.',
          'Check screw heads and removable terminal blocks for micro-scratches indicating prior field torque.',
          'Inspect conformal coating consistency across visible vent slots for clean, uniform PCB finishing.',
        ],
      },
      {
        heading: 'Diagnostic Power-Up Verification',
        paragraphs: [
          'Before mounting a replacement CPU inside a live cabinet, apply regulated 24V DC power from a current-limited DIN-rail SMPS and confirm Ethernet discovery, flash memory integrity, and real-time clock retention.',
        ],
      },
    ],
  },
  {
    slug: 'factory-sealed-vs-open-box-vs-refurbished-spares',
    title: 'Factory-Sealed vs. Open-Box vs. Bench-Tested Refurbished: Choosing Safe Spares',
    excerpt:
      'Understand when a plant maintenance team should insist on factory-sealed New Old Stock (NOS) and when bench-tested open-box or refurbished units save 30–45% safely.',
    category: 'Procurement & OEM',
    readTime: '5 min read',
    publishedAt: 'Nov 22, 2026',
    author: 'Elena Rostova',
    authorRole: 'MRO Procurement Specialist',
    svgPreview: 'contactor',
    productCategory: 'Electrical Equipment & Supplies',
    relatedMpns: ['1SBL297001R1300', '3RT2026-1BB40'],
    keyTakeaways: [
      'Safety relays and critical CPU modules in regulated lines should prioritize Factory-Sealed stock.',
      'Open-Box surplus is often brand-new project overstock with intact OEM zero-hour wear.',
      'Refurbished MCCBs and VFDs require primary injection or load-bank verification reports.',
    ],
    sections: [
      {
        heading: 'Decoding Industrial Condition Grades',
        paragraphs: [
          'Unlike consumer electronics, industrial switchgear and drives often sit in climate-controlled spare-parts cribs for years without ever being energized. Knowing the exact grading boundary lets procurement managers capture significant surplus savings without adding operational risk.',
        ],
        checklist: [
          'New - Factory Sealed: Unopened OEM carton with intact manufacturer tamper seal.',
          'New - Open Box: Unused surplus removed from outer box for kitting or visual QA checks.',
          'Seller Refurbished: Previously commissioned unit cleaned, load-tested, and backed by 90-day+ warranty.',
        ],
      },
      {
        heading: 'Matching Condition Grade to Line Criticality',
        paragraphs: [
          'For emergency plant-down spares or safety-rated control loops, Factory-Sealed stock guarantees zero thermal aging. For secondary panel builds, HVAC fans, or legacy MCCB frame replacements, verified Open-Box and Seller Refurbished units reduce capital spend by up to 45% with immediate 24-hour dispatch.',
        ],
      },
    ],
  },
  {
    slug: 'mcb-trip-curves-and-ka-breaking-ratings-400v-panels',
    title: 'MCB Trip Curves (B, C, D) & kA Breaking Capacity Explained for 400V Panels',
    excerpt:
      'Selecting the wrong miniature circuit breaker curve causes nuisance tripping on motor starts or delayed fault clearing. Here is how engineers size Curve C and MCCB protection.',
    category: 'Electrical Protection',
    readTime: '7 min read',
    publishedAt: 'Nov 16, 2026',
    author: 'Claire Beaumont',
    authorRole: 'Panel Systems Architect',
    svgPreview: 'mcb',
    productCategory: 'Electrical Equipment & Supplies',
    relatedMpns: ['A9F74332', '259088'],
    keyTakeaways: [
      'Curve C (5–10x In) balances inductive inrush tolerance with fast short-circuit protection.',
      'Always verify prospective short-circuit current (kA) at the sub-panel busbar before ordering.',
      'Upgrade from MCB to MCCB frames like Eaton NZM2 when fault levels exceed 10–15kA.',
    ],
    sections: [
      {
        heading: 'Thermal vs. Magnetic Trip Thresholds',
        paragraphs: [
          'Every industrial DIN-rail MCB combines two independent protection mechanisms: a bimetallic thermal strip for sustained overloads and an electromagnetic coil for instantaneous short-circuit clearing.',
          'Choosing between Type B (3–5x rated current), Type C (5–10x), and Type D (10–20x) directly dictates whether transformer or SMPS inrush currents trigger false shutdowns at panel startup.',
        ],
        checklist: [
          'Type B: Resistive heaters, PLC signal circuits, and lighting feeders.',
          'Type C: General control cabinets, 24V SMPS power supplies, and small contactors.',
          'Type D: High-inrush transformers, solenoid banks, and direct-on-line motors.',
        ],
      },
      {
        heading: 'Validating Breaking Capacity (Icn / Icu)',
        paragraphs: [
          'For feeder panels close to main plant transformers, standard 6kA MCBs may not safely interrupt bolted faults. Upgrading main incomers to 25kA molded-case circuit breakers ensures selective coordination and safe arc containment.',
        ],
      },
    ],
  },
  {
    slug: 'nist-traceable-calibration-fluke-keysight-audits',
    title: 'Why NIST-Traceable Calibration Certificates Matter for Fluke & Keysight Audits',
    excerpt:
      'Preparing for ISO 9001 or aerospace metrology audits? Learn what calibration documentation auditors check on True-RMS multimeters, process calibrators, and DSOs.',
    category: 'Test & Calibration',
    readTime: '5 min read',
    publishedAt: 'Nov 10, 2026',
    author: 'David Callahan',
    authorRole: 'Metrology & QA Lead',
    svgPreview: 'oscilloscope',
    productCategory: 'Test & Measurement',
    relatedMpns: ['DSOX1204G', 'FLUKE-87-5', 'FLUKE-754'],
    keyTakeaways: [
      'Traceable calibration certificates must list asset serial numbers and reference standard tolerances.',
      'Always verify remaining calibration validity window prior to deploying bench instruments.',
      'Documenting calibrators like Fluke 754 automate loop test logging for regulatory compliance.',
    ],
    sections: [
      {
        heading: 'Audit Readiness Beyond Initial Purchase',
        paragraphs: [
          'Buying a high-accuracy instrument like a Keysight DSOX1204G oscilloscope or Fluke 87V multimeter is only half the compliance equation. Quality auditors routinely inspect unbroken traceability chains linking your field meter back to national NIST or ISO/IEC 17025 standards.',
        ],
        checklist: [
          'Verify matching instrument serial number printed on the certificate header.',
          'Confirm As-Found and As-Left tolerance data is recorded across primary voltage/ohm ranges.',
          'Inspect input CAT III 1000V / CAT IV 600V HRC fuse integrity on field multimeters.',
        ],
      },
    ],
  },
  {
    slug: 'sizing-vfd-motor-drives-for-line-down-replacements',
    title: 'Fast VFD Replacement Checklist: Sizing PowerFlex & Yaskawa Drives Under Pressure',
    excerpt:
      'Before swapping a faulted variable frequency drive during an emergency outage, verify these five electrical, braking, and parameter migration details.',
    category: 'PLC & Automation',
    readTime: '6 min read',
    publishedAt: 'Nov 03, 2026',
    author: 'Kenji Takahashi',
    authorRole: 'Drive & Motion Specialist',
    svgPreview: 'vfd',
    productCategory: 'Industrial Automation & Motion Control',
    relatedMpns: ['25B-D6P0N104', 'GA70U4009ABA', 'HG-KR43B'],
    keyTakeaways: [
      'Match Heavy-Duty (HD) vs Normal-Duty (ND) output amp ratings—not just nameplate kW/HP.',
      'Confirm input phase voltage (3-phase 380–480V vs single-phase 230V) and EMC filter configuration.',
      'Back up drive parameter sets via EtherNet/IP or keypad copy module for 10-minute commissioning.',
    ],
    sections: [
      {
        heading: 'Amperage Matters More Than Horsepower',
        paragraphs: [
          'High-inertia conveyors, mixers, and positive-displacement pumps demand Heavy-Duty overload capacity (150% rated current for 60 seconds). Swapping in a Normal-Duty rated drive of identical HP often causes overcurrent fault trips during loaded starts.',
        ],
        checklist: [
          'Verify Motor Full-Load Amps (FLA) stays under the VFD Heavy-Duty continuous amp rating.',
          'Check dynamic braking resistor compatibility and DC bus terminals.',
          'Match Dual-Port EtherNet/IP or Safe Torque Off (STO) safety wiring terminals.',
        ],
      },
    ],
  },
  {
    slug: 'infrared-thermography-preventive-panel-maintenance',
    title: 'Preventive Infrared Maintenance: Catching Loose Busbars Early With FLIR',
    excerpt:
      'How routine non-contact thermal imaging inspections inside switchgear cabinets detect high-resistance terminations weeks before arc faults or contactor burnouts occur.',
    category: 'Test & Calibration',
    readTime: '4 min read',
    publishedAt: 'Oct 27, 2026',
    author: 'Rajeshwari Kulkarni',
    authorRole: 'Plant Reliability Lead',
    svgPreview: 'thermal',
    productCategory: 'Test & Measurement',
    relatedMpns: ['63907-0804', 'FLUKE-87-5'],
    keyTakeaways: [
      'A 15°C+ delta between identical three-phase contactor lugs signals loose torque or oxidation.',
      'MSX visual overlay makes matching hot spots to exact terminal labels effortless in reports.',
      'Inspect cabinets under normal 60–80% operating load for accurate thermal signatures.',
    ],
    sections: [
      {
        heading: 'Finding Thermal Hot Spots Before Unplanned Outages',
        paragraphs: [
          'Vibration from nearby presses and thermal expansion cycles gradually loosen bolted MCCB lugs and contactor line terminals. Rising contact resistance generates localized I²R heating long before a breaker trips.',
          'Using a calibrated FLIR E8-XT camera with MSX visible-edge embossing allows reliability technicians to pinpoint unbalanced phase loads and document corrective work orders cleanly.',
        ],
      },
    ],
  },
  {
    slug: 'smart-mro-sourcing-buy-now-offer-and-auctions',
    title: 'Smart MRO Procurement: When to Use Buy It Now vs. Make an Offer vs. Auctions',
    excerpt:
      'Optimize maintenance budgets by pairing instant fixed-price ordering for line-down emergencies with Make an Offer negotiation and surplus lot auctions for planned crib restocking.',
    category: 'Procurement & OEM',
    readTime: '5 min read',
    publishedAt: 'Oct 19, 2026',
    author: 'Markus Lindqvist',
    authorRole: 'Automation Procurement Lead',
    svgPreview: 'smps',
    productCategory: 'Electrical Equipment & Supplies',
    relatedMpns: ['NDR-240-24', '2938620', 'E2E-X5ME1-2M'],
    keyTakeaways: [
      'Use Buy It Now when hourly downtime cost outweighs unit price optimization.',
      'Submit Make an Offer bids when buying 3+ DIN-rail power supplies, sensors, or contactors.',
      'Monitor Live Surplus Auctions for high-value MCCBs, servos, and lab instruments at 35–50% off.',
    ],
    sections: [
      {
        heading: 'Matching Buying Mode to Maintenance Urgency',
        paragraphs: [
          'Every maintenance department juggles two opposing pressures: restoring stopped lines immediately while keeping annual MRO spare budgets lean. OEMeasy.com structures all three procurement channels inside one escrow-protected workflow.',
        ],
        checklist: [
          'Line-Down Emergency: Select Buy It Now for same-day 24h air dispatch.',
          'Cabinet Expansion / Multi-Unit Kitting: Submit Make an Offer for automated bulk savings.',
          'Storeroom Critical Spares Stocking: Bid on Live Auctions for tested surplus hardware.',
        ],
      },
    ],
  },
];
