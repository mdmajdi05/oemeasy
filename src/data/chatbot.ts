import { CONTACT_DETAILS } from '@/data/contact-content';

export interface ChatbotOption {
  id: string;
  label: string;
  kind: 'node' | 'link' | 'whatsapp' | 'phone';
  /** Target node ID (`node`), Next.js route (`link`), or unused for dynamic `whatsapp`/`phone`. */
  target?: string;
}

export interface ChatbotNode {
  id: string;
  question: string;
  options: ChatbotOption[];
}

export const INITIAL_CHATBOT_NODE_ID = 'welcome';
export const MAX_CHATBOT_QUESTIONS = 3;
export const LEAD_FORM_BOT_PROMPT =
  "I've noted your questions! Please fill in your quick contact details below and our sourcing desk will reply with pricing, stock, and lead time.";

export const CHATBOT_NODES: Record<string, ChatbotNode> = {
  welcome: {
    id: 'welcome',
    question:
      'Hi! Welcome to OEMeasy.com. What can our industrial desk help you with today?',
    options: [
      {
        id: 'opt-find-part',
        label: 'Find & Price a Part (MPN)',
        kind: 'node',
        target: 'part-category',
      },
      {
        id: 'opt-urgent',
        label: 'Urgent Plant-Down Dispatch',
        kind: 'node',
        target: 'urgent-dispatch',
      },
      {
        id: 'opt-rfq',
        label: 'Bulk BOM Quote',
        kind: 'node',
        target: 'bulk-rfq',
      },
      {
        id: 'opt-calibration',
        label: 'Authenticity & Calibration',
        kind: 'node',
        target: 'calibration',
      },
      {
        id: 'opt-gst',
        label: 'GST Invoice & Escrow',
        kind: 'node',
        target: 'gst-escrow',
      },
    ],
  },
  'part-category': {
    id: 'part-category',
    question: 'Which equipment category are you looking for?',
    options: [
      {
        id: 'opt-cat-plc',
        label: 'PLC, HMI & Servo Drives',
        kind: 'node',
        target: 'part-next-step',
      },
      {
        id: 'opt-cat-elec',
        label: 'Switchgear & Breakers',
        kind: 'node',
        target: 'part-next-step',
      },
      {
        id: 'opt-cat-test',
        label: 'Test & Measurement Gear',
        kind: 'node',
        target: 'part-next-step',
      },
      {
        id: 'opt-browse-all',
        label: 'Browse All Categories',
        kind: 'link',
        target: '/category',
      },
      {
        id: 'opt-back-home-1',
        label: 'Back to Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  'part-next-step': {
    id: 'part-next-step',
    question:
      'Got it! You can type the Part No. (MPN) below or choose how you want to continue:',
    options: [
      {
        id: 'opt-wa-part',
        label: 'Continue on WhatsApp',
        kind: 'whatsapp',
      },
      {
        id: 'opt-rfq-part',
        label: 'Contact Sourcing Desk',
        kind: 'link',
        target: '/contact',
      },
      {
        id: 'opt-call-part',
        label: `Call ${CONTACT_DETAILS.phoneDisplay}`,
        kind: 'phone',
      },
      {
        id: 'opt-back-home-2',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  'urgent-dispatch': {
    id: 'urgent-dispatch',
    question:
      'Same-day to 24h express air dispatch is available from our India & UAE hubs for stocked automation & switchgear spares.',
    options: [
      {
        id: 'opt-wa-urgent',
        label: 'WhatsApp Express Desk',
        kind: 'whatsapp',
      },
      {
        id: 'opt-call-urgent',
        label: `Call ${CONTACT_DETAILS.phoneDisplay}`,
        kind: 'phone',
      },
      {
        id: 'opt-contact-urgent',
        label: 'Open Contact Page',
        kind: 'link',
        target: '/contact',
      },
      {
        id: 'opt-back-home-3',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  'bulk-rfq': {
    id: 'bulk-rfq',
    question:
      'Need multi-line BOM pricing or factory surplus lots? Send your BOM list via our Contact page or share it directly on WhatsApp.',
    options: [
      {
        id: 'opt-open-rfq',
        label: 'Open Contact & Inquiry Form',
        kind: 'link',
        target: '/contact',
      },
      {
        id: 'opt-wa-rfq',
        label: 'Send BOM on WhatsApp',
        kind: 'whatsapp',
      },
      {
        id: 'opt-back-home-4',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  calibration: {
    id: 'calibration',
    question:
      'Every part goes through a 4-stage serial inspection & bench check. Test gear includes NIST/ISO traceable calibration options and a 30-day Buyer Protection guarantee.',
    options: [
      {
        id: 'opt-brands',
        label: 'View Verified OEM Brands',
        kind: 'link',
        target: '/brands',
      },
      {
        id: 'opt-wa-cal',
        label: 'Ask Specialist on WhatsApp',
        kind: 'whatsapp',
      },
      {
        id: 'opt-back-home-5',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  'gst-escrow': {
    id: 'gst-escrow',
    question:
      'All verified orders receive GST / commercial tax invoices at checkout and are covered by OEMeasy Escrow Buyer Protection.',
    options: [
      {
        id: 'opt-cat-gst',
        label: 'Explore Marketplace',
        kind: 'link',
        target: '/products',
      },
      {
        id: 'opt-contact-gst',
        label: 'Contact Support',
        kind: 'link',
        target: '/contact',
      },
      {
        id: 'opt-back-home-6',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
  'custom-followup': {
    id: 'custom-followup',
    question:
      'Thanks! Your query has been saved. Send it straight to our engineering desk on WhatsApp or via our Contact form for fastest pricing:',
    options: [
      {
        id: 'opt-wa-custom',
        label: 'Send Query to WhatsApp',
        kind: 'whatsapp',
      },
      {
        id: 'opt-rfq-custom',
        label: 'Open Contact Form',
        kind: 'link',
        target: '/contact',
      },
      {
        id: 'opt-back-home-7',
        label: 'Main Menu',
        kind: 'node',
        target: 'welcome',
      },
    ],
  },
};

/** Maps free-text keywords (MPNs, topics) to the most helpful chatbot node. */
export function resolveNodeForFreeText(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('rfq') || lower.includes('bom') || lower.includes('bulk')) {
    return 'bulk-rfq';
  }
  if (
    lower.includes('urgent') ||
    lower.includes('ship') ||
    lower.includes('dispatch') ||
    lower.includes('delivery')
  ) {
    return 'urgent-dispatch';
  }
  if (
    lower.includes('calibrat') ||
    lower.includes('genuine') ||
    lower.includes('warranty') ||
    lower.includes('authentic')
  ) {
    return 'calibration';
  }
  if (lower.includes('gst') || lower.includes('invoice') || lower.includes('tax')) {
    return 'gst-escrow';
  }
  return 'custom-followup';
}

/** Builds a pre-filled WhatsApp URL summarizing the options/queries the user selected. */
export function buildChatbotWhatsAppUrl(selectedNotes: string[]): string {
  const cleanNotes = selectedNotes.filter((n) => n.trim().length > 0);
  const message =
    cleanNotes.length > 0
      ? `Hello OEMeasy.com Team,\nI chatted with the assistant regarding:\n- ${cleanNotes.join(
          '\n- '
        )}`
      : 'Hello OEMeasy.com Team,\nI would like help finding industrial OEM spare parts.';

  return `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export interface ChatbotLeadPayload {
  name: string;
  email: string;
  phone: string;
  requirement: string;
  selectedNotes: string[];
}

/** Builds a pre-filled mailto URL from the inline chatbot lead-capture form. */
export function buildChatbotLeadMailtoUrl({
  name,
  email,
  phone,
  requirement,
  selectedNotes,
}: ChatbotLeadPayload): string {
  const subject = encodeURIComponent(
    `[OEMeasy.com Chatbot Inquiry] ${name.trim()}`
  );
  const historyLines =
    selectedNotes.length > 0 ? selectedNotes.join(' -> ') : 'Direct query';

  const bodyLines = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone / WhatsApp: ${phone.trim() || 'N/A'}`,
    `Chat Topics / MPNs: ${historyLines}`,
    '',
    'Requirement / Message:',
    requirement.trim(),
  ];

  const cc = CONTACT_DETAILS.ccEmails.join(',');
  return `mailto:${CONTACT_DETAILS.primaryEmail}?cc=${encodeURIComponent(
    cc
  )}&subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

/** Builds a pre-filled WhatsApp URL containing the user's inline chatbot lead details. */
export function buildChatbotLeadWhatsAppUrl({
  name,
  email,
  phone,
  requirement,
}: ChatbotLeadPayload): string {
  const message = [
    'Hello OEMeasy.com Team,',
    `Name: ${name.trim() || 'N/A'}`,
    `Email: ${email.trim() || 'N/A'}`,
    `Phone: ${phone.trim() || 'N/A'}`,
    `Requirement: ${requirement.trim() || 'Need quote / availability'}`,
  ].join('\n');

  return `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(message)}`;
}
