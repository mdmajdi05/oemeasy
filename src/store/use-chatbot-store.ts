import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CHATBOT_NODES,
  INITIAL_CHATBOT_NODE_ID,
  resolveNodeForFreeText,
} from '@/data/chatbot';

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
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  selectOption: (optionLabel: string, nextNodeId: string) => void;
  sendUserText: (text: string) => void;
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

      setOpen: (open) => set({ isOpen: open }),
      toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),

      selectOption: (optionLabel, nextNodeId) => {
        const nextNode = CHATBOT_NODES[nextNodeId] ?? CHATBOT_NODES[INITIAL_CHATBOT_NODE_ID];
        const isResetToMenu = nextNode.id === INITIAL_CHATBOT_NODE_ID;

        set((state) => ({
          currentNodeId: nextNode.id,
          messages: [
            ...state.messages,
            { id: makeMessageId('usr'), sender: 'user', text: optionLabel },
            { id: makeMessageId('bot'), sender: 'bot', text: nextNode.question },
          ],
          selectedNotes: isResetToMenu
            ? state.selectedNotes
            : [...state.selectedNotes, optionLabel].slice(-6),
        }));
      },

      sendUserText: (text) => {
        const clean = text.trim();
        if (!clean) return;

        const targetNodeId = resolveNodeForFreeText(clean);
        const nextNode = CHATBOT_NODES[targetNodeId];

        set((state) => ({
          currentNodeId: nextNode.id,
          messages: [
            ...state.messages,
            { id: makeMessageId('usr'), sender: 'user', text: clean },
            { id: makeMessageId('bot'), sender: 'bot', text: nextNode.question },
          ],
          selectedNotes: [...state.selectedNotes, clean].slice(-6),
        }));
      },

      resetChat: () =>
        set({
          currentNodeId: INITIAL_CHATBOT_NODE_ID,
          messages: createInitialMessages(),
          selectedNotes: [],
        }),
    }),
    {
      name: 'oemeasy-chatbot',
      partialize: (state) => ({
        currentNodeId: state.currentNodeId,
        messages: state.messages,
        selectedNotes: state.selectedNotes,
      }),
    }
  )
);
