import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CHATBOT_NODES,
  INITIAL_CHATBOT_NODE_ID,
  LEAD_FORM_BOT_PROMPT,
  MAX_CHATBOT_QUESTIONS,
  resolveNodeForFreeText,
} from '@/lib/chatbot-data';

export interface ChatTranscriptItem {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface ChatbotState {
  isOpen: boolean;
  currentNodeId: string;
  messages: ChatTranscriptItem[];
  selectedNotes: string[];
  questionCount: number;
  leadSubmitted: boolean;
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  selectOption: (optionLabel: string, nextNodeId: string) => void;
  sendUserText: (text: string) => void;
  markLeadSubmitted: (submitterName: string) => void;
  resetChat: () => void;
}

function createInitialMessages(): ChatTranscriptItem[] {
  const initialNode = CHATBOT_NODES[INITIAL_CHATBOT_NODE_ID];
  return [
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: initialNode.question,
    },
  ];
}

function makeMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const useChatbotStore = create<ChatbotState>()(
  persist(
    (set) => ({
      isOpen: false,
      currentNodeId: INITIAL_CHATBOT_NODE_ID,
      messages: createInitialMessages(),
      selectedNotes: [],
      questionCount: 0,
      leadSubmitted: false,

      setOpen: (open) => set({ isOpen: open }),
      toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),

      selectOption: (optionLabel, nextNodeId) => {
        const nextNode =
          CHATBOT_NODES[nextNodeId] ?? CHATBOT_NODES[INITIAL_CHATBOT_NODE_ID];
        const isResetToMenu = nextNode.id === INITIAL_CHATBOT_NODE_ID;

        set((state) => {
          if (state.questionCount >= MAX_CHATBOT_QUESTIONS) {
            return state;
          }

          const nextCount = isResetToMenu
            ? state.questionCount
            : state.questionCount + 1;
          const reachedLimit = nextCount >= MAX_CHATBOT_QUESTIONS;

          return {
            currentNodeId: nextNode.id,
            questionCount: nextCount,
            messages: [
              ...state.messages,
              { id: makeMessageId('usr'), sender: 'user', text: optionLabel },
              {
                id: makeMessageId('bot'),
                sender: 'bot',
                text: reachedLimit ? LEAD_FORM_BOT_PROMPT : nextNode.question,
              },
            ],
            selectedNotes: isResetToMenu
              ? state.selectedNotes
              : [...state.selectedNotes, optionLabel].slice(-6),
          };
        });
      },

      sendUserText: (text) => {
        const clean = text.trim();
        if (!clean) return;

        const targetNodeId = resolveNodeForFreeText(clean);
        const nextNode = CHATBOT_NODES[targetNodeId];

        set((state) => {
          if (state.questionCount >= MAX_CHATBOT_QUESTIONS) {
            return state;
          }

          const nextCount = state.questionCount + 1;
          const reachedLimit = nextCount >= MAX_CHATBOT_QUESTIONS;

          return {
            currentNodeId: nextNode.id,
            questionCount: nextCount,
            messages: [
              ...state.messages,
              { id: makeMessageId('usr'), sender: 'user', text: clean },
              {
                id: makeMessageId('bot'),
                sender: 'bot',
                text: reachedLimit ? LEAD_FORM_BOT_PROMPT : nextNode.question,
              },
            ],
            selectedNotes: [...state.selectedNotes, clean].slice(-6),
          };
        });
      },

      markLeadSubmitted: (submitterName) =>
        set((state) => ({
          leadSubmitted: true,
          messages: [
            ...state.messages,
            {
              id: makeMessageId('bot'),
              sender: 'bot',
              text: `Thank you, ${submitterName}! Your inquiry is ready for our engineering desk. You can also start a fresh chat anytime.`,
            },
          ],
        })),

      resetChat: () =>
        set({
          currentNodeId: INITIAL_CHATBOT_NODE_ID,
          messages: createInitialMessages(),
          selectedNotes: [],
          questionCount: 0,
          leadSubmitted: false,
        }),
    }),
    {
      name: 'oemeasy-chatbot',
      partialize: (state) => ({
        currentNodeId: state.currentNodeId,
        messages: state.messages,
        selectedNotes: state.selectedNotes,
        questionCount: state.questionCount,
        leadSubmitted: state.leadSubmitted,
      }),
    }
  )
);
