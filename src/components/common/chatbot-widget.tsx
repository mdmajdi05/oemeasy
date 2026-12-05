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
import { ChatbotMascot } from '@/components/common/chatbot-mascot';
import {
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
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

  const showOpenDialog = isHydrated && isOpen;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Expandable Chat Window (rendered after client hydration to sync localStorage cleanly) */}
      {showOpenDialog && (
        <div
          role="dialog"
          aria-label="OEMeasy.com Quick Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[392px] max-h-[76vh] bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.32)] flex flex-col overflow-hidden animate-modal-pop"
        >
          {/* Architectural Dark-Navy + Blue Header */}
          <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-ebayBlue text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.12] pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />

            <div className="relative z-10 flex items-center gap-3 min-w-0">
              <div className="relative w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
                <ChatbotMascot className="w-10 h-10" />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-slate-950" />
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-extrabold tracking-tight leading-tight truncate">
                    OEMeasy Assistant
                  </h3>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-white/15 border border-white/20 px-1.5 py-0.5 rounded-full text-blue-100 shrink-0">
                    Live
                  </span>
                </div>
                <p className="text-[11px] text-blue-100/90 truncate mt-0.5">
                  Select an option or enter MPN
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Restart chat"
                aria-label="Restart chat"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Minimize chat"
                aria-label="Minimize chat"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Micro Trust Bar */}
          <div className="bg-blue-50/80 border-b border-blue-100/80 px-4 py-1.5 flex items-center justify-between text-[10px] font-semibold text-slate-700 shrink-0">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-ebayBlue" />
              <span>Serial Verified</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-600" />
              <span>24h Dispatch</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <Sparkles className="w-3 h-3" />
              <span>Instant WhatsApp</span>
            </span>
          </div>

          {/* Persisted Transcript + Interactive Option Chips */}
          <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-gradient-to-b from-slate-50/90 to-white">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender !== 'user' && (
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs mb-0.5">
                    <ChatbotMascot className="w-6 h-6" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-ebayBlue to-blue-700 text-white rounded-2xl rounded-br-xs font-medium shadow-sm'
                      : 'bg-white text-slate-800 border border-slate-200/90 rounded-2xl rounded-bl-xs shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Clickable Question Options from src/data/chatbot.ts */}
            <div className="pt-1 pl-9 flex flex-wrap gap-1.5">
              {activeNode.options.map((opt) => {
                if (opt.kind === 'whatsapp') {
                  return (
                    <a
                      key={opt.id}
                      href={buildChatbotWhatsAppUrl(selectedNotes)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-95 bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{opt.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-85" />
                    </a>
                  );
                }

                if (opt.kind === 'phone') {
                  return (
                    <a
                      key={opt.id}
                      href={CONTACT_DETAILS.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-95 bg-blue-50 hover:bg-blue-100 text-ebayBlue border border-blue-200 shadow-2xs"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-95 bg-slate-900 hover:bg-slate-800 text-white shadow-sm"
                    >
                      <span>{opt.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-85" />
                    </Link>
                  );
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => opt.target && selectOption(opt.label, opt.target)}
                    className="group/chip inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer hover:-translate-y-0.5 active:scale-95 bg-white hover:bg-blue-50/90 text-slate-800 hover:text-ebayBlue border border-slate-200 hover:border-ebayBlue/50 shadow-2xs"
                  >
                    <span>{opt.label}</span>
                    <ChevronRight className="w-3 h-3 text-slate-400 group-hover/chip:text-ebayBlue group-hover/chip:translate-x-0.5 transition-all" />
                  </button>
                );
              })}
            </div>

            <div ref={endRef} />
          </div>

          {/* Optional MPN / Short Question Input */}
          <div className="bg-white border-t border-slate-200/80 px-3 pt-2.5 pb-2 shrink-0">
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 pl-3.5 focus-within:bg-white focus-within:border-ebayBlue focus-within:ring-2 focus-within:ring-ebayBlue/15 transition-all"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type part no. (MPN) or question..."
                className="flex-1 text-xs sm:text-sm bg-transparent text-slate-900 placeholder-slate-400 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-8 h-8 rounded-xl bg-gradient-to-r from-ebayBlue to-blue-600 hover:from-ebayBlueHover hover:to-ebayBlue text-white flex items-center justify-center shrink-0 transition-all shadow-xs cursor-pointer disabled:opacity-45 active:scale-95"
                disabled={!inputText.trim()}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            <p className="text-[10px] text-center text-slate-400 mt-1.5 font-medium">
              OEMeasy Sourcing Desk • Instant guided MPN help
            </p>
          </div>
        </div>
      )}

      {/* Floating Waving Robot Mascot Launcher */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label={showOpenDialog ? 'Close chatbot' : 'Open OEMeasy Parts Assistant'}
        className={`group relative flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showOpenDialog
            ? 'w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white shadow-xl hover:scale-105 active:scale-95'
            : 'p-0 bg-transparent hover:scale-110 active:scale-95 animate-float-slow drop-shadow-[0_14px_24px_rgba(37,99,235,0.42)]'
        }`}
      >
        {showOpenDialog ? (
          <X className="w-6 h-6 transition-transform duration-200 group-hover:rotate-90" />
        ) : (
          <ChatbotMascot className="w-20 h-20 sm:w-24 sm:h-24" />
        )}
      </button>
    </div>
  );
}
