import chatbotJson from '@/data/chatbot.json';
import { CONTACT_DETAILS } from '@/lib/contact-data';
import type {
  ChatbotLeadPayload,
  ChatbotNode,
  ChatbotOption,
} from '@/types/data.types';

export type { ChatbotLeadPayload, ChatbotNode, ChatbotOption };

interface ChatbotJsonPayload {
  initialNodeId: string;
  maxQuestions: number;
  leadFormBotPrompt: string;
  nodes: Record<string, ChatbotNode>;
}

const typedChatbot = chatbotJson as ChatbotJsonPayload;

export const INITIAL_CHATBOT_NODE_ID = typedChatbot.initialNodeId;
export const MAX_CHATBOT_QUESTIONS = typedChatbot.maxQuestions;
export const LEAD_FORM_BOT_PROMPT = typedChatbot.leadFormBotPrompt;

export const CHATBOT_NODES: Record<string, ChatbotNode> = Object.fromEntries(
  Object.entries(typedChatbot.nodes).map(([nodeId, node]) => [
    nodeId,
    {
      ...node,
      options: node.options.map((opt) => ({
        ...opt,
        label: opt.label.replaceAll('{{PHONE_DISPLAY}}', CONTACT_DETAILS.phoneDisplay),
      })),
    },
  ])
);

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
