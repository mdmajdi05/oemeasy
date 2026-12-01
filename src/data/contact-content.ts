export interface ContactOffice {
  id: string;
  title: string;
  address: string;
}

export interface WhyChooseContactItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'truck' | 'headphones' | 'globe';
}

export const CONTACT_DETAILS = {
  phoneDisplay: '+91 7982498712',
  phoneHref: 'tel:+917982498712',
  phoneHours: 'Mon–Fri, 9AM–6PM IST',
  whatsappDisplay: '+91 7982498712',
  whatsappHref: 'https://wa.me/917982498712',
  whatsappSubtitle: 'Chat instantly',
  primaryEmail: 'sales@oemeasy.com',
  ccEmails: ['contact@oemeasy.com', 'support@oemeasy.com'],
  emailSubtitle: 'We reply within 24 hours',
};

export const INQUIRY_TYPES: string[] = [
  'PLC & Automation Pricing',
  'Electrical Switchgear & Breakers',
  'Test & Measurement Calibration',
  'Bulk BOM / Surplus Lot Quote (RFQ)',
  'Sell Excess Factory Inventory',
  'Technical & Fitment Support',
];

export const CONTACT_OFFICES: ContactOffice[] = [
  {
    id: 'india-office',
    title: 'India Office',
    address:
      'A-24/5, 3rd Floor, NH-19, Mohan Cooperative Industrial Estate, New Delhi, Delhi 110044',
  },
  {
    id: 'uae-office',
    title: 'UAE Office',
    address:
      'Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates',
  },
];

export const WHY_CHOOSE_CONTACT: WhyChooseContactItem[] = [
  {
    id: 'authentic',
    title: 'Authentic Products Guaranteed',
    description:
      'Every industrial part sourced directly from OEMs or verified partners with full serial traceability.',
    iconName: 'shield',
  },
  {
    id: 'shipping',
    title: 'Global Shipping & Logistics',
    description:
      'Secure air cargo delivery across 40+ countries with customs clearance, insurance, and live tracking.',
    iconName: 'truck',
  },
  {
    id: 'support',
    title: 'Expert Technical Support',
    description:
      'Multi-vendor industrial engineers available for MPN cross-referencing, spec reviews, and commissioning help.',
    iconName: 'headphones',
  },
  {
    id: 'presence',
    title: 'Local Presence in Key Markets',
    description:
      'Offices in India and UAE plus regional dispatch expertise for Middle East, Europe, US, and APAC procurement.',
    iconName: 'globe',
  },
];
