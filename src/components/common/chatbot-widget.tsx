'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CHATBOT_NODES,
  INITIAL_CHATBOT_NODE_ID,
  buildChatbotWhatsAppUrl,
} from '@/data/chatbot';
import { CONTACT_DETAILS } from '@/data/contact-content';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { useChatbotStore } from '@/store';
import {
  MessageCircle,
  X,
  RotateCcw,
  Send,
  ArrowUpRight,
  Phone,
  Sparkles,
} from 'lucide-react';

/** Floating bottom-right guided Q&A assistant backed by `src/data/chatbot.ts` and persisted in `localStorage`. */
export function ChatbotWidget() {
  const isHydrated = useIsHydrated();
  const {
    isOpen,
    currentNodeId,
    messages,
    selectedNotes,
    toggleOpen,
    setOpen,
    selectOption,
    sendUserText,
    resetChat,
  } = useChatbotStore();

  const [inputText, setInputText] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const activeNode =
    CHATBOT_NODES[currentNodeId] ?? CHATBOT_NODES[INITIAL_CHATBOT_NODE_ID];

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendUserText(inputText);
    setInputText('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Expandable Chat Window (rendered after client hydration to sync localStorage cleanly) */}
      {isHydrated && isOpen && (
        <div
          role="dialog"
          aria-label="OEMeasy.com Quick Assistant"
          className="w-[calc(100vw-2.5rem)] sm:w-[360px] max-h-[72vh] bg-white rounded-2xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden animate-modal-pop"
        >
          {/* Compact Blue Header */}
          <div className="bg-gradient-to-r from-ebayBlue to-blue-600 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold leading-tight truncate">
                  OEMeasy Assistant
                </h3>
                <p className="text-[11px] text-blue-100 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  <span>Select an option or type MPN</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Restart chat"
                aria-label="Restart chat"
                className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Minimize chat"
                aria-label="Minimize chat"
                className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Persisted Transcript + Interactive Option Chips */}
          <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 bg-slate-50/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-ebayBlue text-white rounded-br-xs font-medium'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Clickable Question Options from src/data/chatbot.ts */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {activeNode.options.map((opt) => {
                if (opt.kind === 'whatsapp') {
                  return (
                    <a
                      key={opt.id}
                      href={buildChatbotWhatsAppUrl(selectedNotes)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs"
                    >
                      <span>{opt.label}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-85" />
                    </a>
                  );
                }

                if (opt.kind === 'phone') {
                  return (
                    <a
                      key={opt.id}
                      href={CONTACT_DETAILS.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 bg-blue-50 hover:bg-blue-100 text-ebayBlue border border-blue-200"
                    >
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{opt.label}</span>
                    </a>
                  );
                }

                if (opt.kind === 'link' && opt.target) {
                  return (
                    <Link
                      key={opt.id}
                      href={opt.target}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 bg-slate-900 hover:bg-slate-800 text-white shadow-2xs"
                    >
                      <span>{opt.label}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-85" />
                    </Link>
                  );
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => opt.target && selectOption(opt.label, opt.target)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer active:scale-95 bg-white hover:bg-blue-50 text-gray-800 hover:text-ebayBlue border border-gray-200 hover:border-ebayBlue/50 shadow-2xs"
                  >
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div ref={endRef} />
          </div>

          {/* Optional MPN / Short Question Input */}
          <form
            onSubmit={handleFormSubmit}
            className="p-2.5 bg-white border-t border-gray-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type part no. or question..."
              className="flex-1 px-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-full outline-none focus:bg-white focus:border-ebayBlue transition"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-8 h-8 rounded-full bg-ebayBlue hover:bg-ebayBlueHover text-white flex items-center justify-center shrink-0 transition cursor-pointer disabled:opacity-50"
              disabled={!inputText.trim()}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bottom-Right Circular Chat Launcher */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label={isHydrated && isOpen ? 'Close chatbot' : 'Open chatbot'}
        className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-ebayBlue hover:bg-ebayBlueHover text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isHydrated && isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" strokeWidth={2.2} />
        )}
        <span className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
      </button>
    </div>
  );
}
