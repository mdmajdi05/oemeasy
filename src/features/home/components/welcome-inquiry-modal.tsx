'use client';

import React, { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/common/brand-logo';
import { CONTACT_DETAILS } from '@/data/contact-content';
import { useUIStore } from '@/store';
import {
  X,
  Phone,
  Mail,
  ShieldCheck,
  ArrowUpRight,
  MessageSquareText,
} from 'lucide-react';

// Tracks dismissal only for the current browser page load so every fresh visit or reload opens the modal again.
let hasDismissedInCurrentLoad = false;

const WHATSAPP_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.86L2 22l5.29-1.39A9.9 9.9 0 1 0 12.04 2Zm0 18.08a8.17 8.17 0 0 1-4.17-1.14l-.3-.18-3.14.82.84-3.06-.2-.31a8.18 8.18 0 1 1 7.07 3.87Zm4.49-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.72 6.72 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.04 0 1.21.88 2.37 1 2.53.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.07-.1-.23-.16-.48-.29Z" />
  </svg>
);

function buildInquiryMessage(senderName: string, requirement: string): string {
  const cleanName = senderName.trim();
  const cleanReq = requirement.trim();

  const lines = ['Hello oemeasy.com Team,'];
  if (cleanName) {
    lines.push(`Name / Company: ${cleanName}`);
  }
  if (cleanReq) {
    lines.push(`Requirement / Part No.: ${cleanReq}`);
  } else {
    lines.push(
      'I would like pricing and availability for industrial OEM spare parts.'
    );
  }

  return lines.join('\n');
}

/** Auto-opens a compact company intro & WhatsApp/Call/Email inquiry popup smoothly when the homepage loads. */
export function WelcomeInquiryModal() {
  const { activeModal } = useUIStore();
  const [isOpen, setIsOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [requirement, setRequirement] = useState('');

  useEffect(() => {
    if (hasDismissedInCurrentLoad) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    hasDismissedInCurrentLoad = true;
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hasDismissedInCurrentLoad = true;
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen || activeModal !== null) return null;

  const inquiryMessage = buildInquiryMessage(senderName, requirement);
  const whatsappUrl = `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
    inquiryMessage
  )}`;
  const mailtoUrl = `mailto:${CONTACT_DETAILS.primaryEmail}?subject=${encodeURIComponent(
    `[oemeasy.com Quick Inquiry] ${senderName.trim() || 'Industrial Spares'}`
  )}&body=${encodeURIComponent(inquiryMessage)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4 animate-backdrop-fade"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-inquiry-title"
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header with Short Company Summary */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/70 to-emerald-50/40 px-5 pt-4 pb-3.5 border-b border-gray-200 relative">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close quick inquiry popup"
            className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/90 hover:bg-gray-100 border border-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-1.5 pr-8">
            <BrandLogo size="sm" />
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100/80 text-ebayBlue border border-blue-200/70">
              <ShieldCheck className="w-3 h-3" />
              Verified OEM Hub
            </span>
          </div>

          <h2
            id="welcome-inquiry-title"
            className="text-base sm:text-lg font-extrabold text-gray-900 leading-snug"
          >
            Need Industrial Spares Fast?
          </h2>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
            <strong>oemeasy.com</strong> delivers genuine, inspected PLCs,
            switchgear &amp; test instruments in 24h from India &amp; UAE hubs.
          </p>
        </div>

        {/* Compact Form -> Pre-filled WhatsApp + Call/Email */}
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-3">
          <div className="space-y-2.5">
            <div>
              <label
                htmlFor="welcome-sender-name"
                className="block text-[11px] font-bold text-gray-700 mb-1"
              >
                Your Name / Company{' '}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="welcome-sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Rajesh Kumar, Apex Automation"
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-ebayBlue/20 focus:border-ebayBlue transition"
              />
            </div>

            <div>
              <label
                htmlFor="welcome-requirement"
                className="block text-[11px] font-bold text-gray-700 mb-1"
              >
                Part No. (MPN) or Requirement{' '}
                <span className="font-normal text-gray-400">
                  (pre-fills in WhatsApp)
                </span>
              </label>
              <input
                id="welcome-requirement"
                type="text"
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                placeholder="e.g. Siemens 6ES7214-1AG40-0XB0 (Qty: 2)"
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-ebayBlue/20 focus:border-ebayBlue transition"
              />
            </div>
          </div>

          {/* Compact Live WhatsApp Text Preview */}
          <div className="bg-emerald-50/75 border border-emerald-200/80 rounded-lg px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-800 mb-0.5">
              <MessageSquareText className="w-3 h-3" />
              <span>Pre-filled WhatsApp Text</span>
            </div>
            <p className="text-[11px] text-emerald-950/85 line-clamp-2 whitespace-pre-line leading-snug">
              {inquiryMessage}
            </p>
          </div>

          {/* Primary WhatsApp Redirect Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.99]"
          >
            {WHATSAPP_ICON}
            <span>WhatsApp Us Now</span>
            <ArrowUpRight className="w-4 h-4 opacity-90" />
          </a>

          {/* Direct Call & Email Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-gray-100">
            <a
              href={CONTACT_DETAILS.phoneHref}
              className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-gray-50 hover:bg-blue-50/60 border border-gray-200 hover:border-ebayBlue/50 transition group min-w-0"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-100 text-ebayBlue flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-gray-500">
                  Call Us
                </div>
                <div className="text-[11px] font-bold text-gray-900 group-hover:text-ebayBlue truncate">
                  {CONTACT_DETAILS.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={mailtoUrl}
              className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-gray-50 hover:bg-blue-50/60 border border-gray-200 hover:border-ebayBlue/50 transition group min-w-0"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-gray-500">
                  Email Us
                </div>
                <div className="text-[11px] font-bold text-gray-900 group-hover:text-ebayBlue truncate">
                  {CONTACT_DETAILS.primaryEmail}
                </div>
              </div>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
