import contactJson from '@/data/contact.json';
import type { Product } from '@/types/product.types';
import type {
  ContactDetails,
  ContactOffice,
  WhyChooseContactItem,
} from '@/types/data.types';

export type { ContactDetails, ContactOffice, WhyChooseContactItem };

interface ContactJsonPayload {
  contactDetails: ContactDetails;
  inquiryTypes: string[];
  offices: ContactOffice[];
  whyChooseContact: WhyChooseContactItem[];
}

const typedContact = contactJson as ContactJsonPayload;

export const CONTACT_DETAILS: ContactDetails = typedContact.contactDetails;
export const INQUIRY_TYPES: string[] = typedContact.inquiryTypes;
export const CONTACT_OFFICES: ContactOffice[] = typedContact.offices;
export const WHY_CHOOSE_CONTACT: WhyChooseContactItem[] = typedContact.whyChooseContact;

function buildGmailComposeUrl(subject: string, body: string): string {
  const to = encodeURIComponent(CONTACT_DETAILS.primaryEmail);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Builds a pre-filled Gmail web compose URL so Request a Quote opens in the browser instead of a desktop mail app. */
export function buildProductInquiryMailtoUrl(
  product: Pick<Product, 'brand' | 'mpn' | 'title' | 'condition' | 'price'>
): string {
  const subject = `[OEMeasy.com Inquiry] ${product.brand} ${product.mpn} — ${product.title}`;
  const body = [
    'Hello OEMeasy.com Team,',
    '',
    'I would like to inquire about / request a quote for the following part:',
    `Product: ${product.title}`,
    `Brand: ${product.brand}`,
    `MPN: ${product.mpn}`,
    `Condition: ${product.condition}`,
    `Listed Price: $${product.price.toFixed(2)} USD`,
    'Required Quantity: ',
    '',
    'Please share availability, bulk pricing, and dispatch lead time.',
  ].join('\n');
  return buildGmailComposeUrl(subject, body);
}

/** Builds a Gmail web compose URL for a custom searched part number or keyword. */
export function buildCustomSearchQuoteEmailUrl(query: string): string {
  const term = query.trim() || 'Industrial OEM Spare';
  const subject = `[OEMeasy.com Sourcing Quote] ${term}`;
  const body = [
    'Hello OEMeasy.com Sourcing Desk,',
    '',
    `Please share pricing, availability, condition, and dispatch lead time for: ${term}`,
    'Required Quantity: ',
    '',
    'Thank you.',
  ].join('\n');
  return buildGmailComposeUrl(subject, body);
}

/** Builds a pre-filled WhatsApp URL for a custom searched part number or keyword. */
export function buildCustomSearchWhatsAppUrl(query: string): string {
  const term = query.trim() || 'Industrial OEM Spare';
  const message = `Hello OEMeasy.com Team,\nI am looking to source / request a quote for: ${term}\nPlease share availability, pricing, and lead time.`;
  return `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(message)}`;
}
