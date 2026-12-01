'use client';

import React from 'react';
import Link from 'next/link';
import {
  CONTACT_DETAILS,
  CONTACT_OFFICES,
  WHY_CHOOSE_CONTACT,
  WhyChooseContactItem,
} from '@/data/contact-content';
import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  ShieldCheck,
  Truck,
  Headphones,
  Globe,
  ArrowRight,
} from 'lucide-react';

const WHY_ICON_MAP: Record<WhyChooseContactItem['iconName'], React.ElementType> = {
  shield: ShieldCheck,
  truck: Truck,
  headphones: Headphones,
  globe: Globe,
};

interface ContactSidebarProps {
  onSelectRfq: () => void;
}

export function ContactSidebar({ onSelectRfq }: ContactSidebarProps) {
  return (
    <div className="space-y-4">
      {/* ==================== 1. GET IN TOUCH DIRECTLY ==================== */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5">
        <h3 className="text-sm font-black text-slate-950 mb-3.5">
          Get in Touch Directly
        </h3>

        <div className="space-y-2.5">
          {/* Call Us */}
          <a
            href={CONTACT_DETAILS.phoneHref}
            className="flex items-center justify-between gap-3 bg-slate-50 hover:bg-blue-50/70 border border-gray-200/80 hover:border-ebayBlue/50 rounded-xl p-3.5 transition group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-100/80 text-ebayBlue flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold text-gray-500 block">
                  Call Us
                </span>
                <span className="font-mono text-xs sm:text-sm font-black text-slate-950 group-hover:text-ebayBlue transition-colors truncate block">
                  {CONTACT_DETAILS.phoneDisplay}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  {CONTACT_DETAILS.phoneHours}
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-ebayBlue group-hover:translate-x-0.5 transition shrink-0" />
          </a>

          {/* Email Us */}
          <a
            href={`mailto:${CONTACT_DETAILS.primaryEmail}`}
            className="flex items-center justify-between gap-3 bg-slate-50 hover:bg-rose-50/50 border border-gray-200/80 hover:border-rose-300 rounded-xl p-3.5 transition group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-rose-100/80 text-rose-600 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold text-gray-500 block">
                  Email Us
                </span>
                <span className="text-xs sm:text-sm font-black text-slate-950 group-hover:text-rose-600 transition-colors truncate block">
                  {CONTACT_DETAILS.primaryEmail}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  {CONTACT_DETAILS.emailSubtitle}
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition shrink-0" />
          </a>

          {/* WhatsApp */}
          <a
            href={CONTACT_DETAILS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 bg-emerald-50/40 hover:bg-emerald-50 border border-emerald-200/80 hover:border-emerald-400 rounded-xl p-3.5 transition group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold text-gray-500 block">
                  WhatsApp
                </span>
                <span className="font-mono text-xs sm:text-sm font-black text-slate-950 group-hover:text-emerald-700 transition-colors truncate block">
                  {CONTACT_DETAILS.whatsappDisplay}
                </span>
                <span className="text-[10px] text-emerald-700 font-semibold block">
                  {CONTACT_DETAILS.whatsappSubtitle}
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition shrink-0" />
          </a>
        </div>
      </div>

      {/* ==================== 2. RESPONSE TIME ==================== */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-ebayBlue" />
          <h3 className="text-sm font-black text-slate-950">Response Time</h3>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed mb-3">
          Our team typically responds within <strong>2–4 hours</strong> during
          business hours. For urgent line-down inquiries, call or WhatsApp us
          directly.
        </p>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Currently Online</span>
        </div>
      </div>

      {/* ==================== 3. OFFICE LOCATIONS (INDIA & UAE) ==================== */}
      {CONTACT_OFFICES.map((office) => (
        <div
          key={office.id}
          className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 flex items-start gap-3.5"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-ebayBlue border border-blue-100 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-black text-slate-950 mb-1">
              {office.title}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {office.address}
            </p>
          </div>
        </div>
      ))}

      {/* ==================== 4. WHY CHOOSE OEMEASY.COM ==================== */}
      <div className="bg-blue-50/60 rounded-2xl border border-blue-200/70 p-5">
        <h3 className="text-sm font-black text-slate-950 mb-4">
          Why Choose oemeasy.com?
        </h3>

        <div className="space-y-3.5">
          {WHY_CHOOSE_CONTACT.map((item) => {
            const Icon = WHY_ICON_MAP[item.iconName];
            return (
              <div key={item.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-blue-100 text-ebayBlue flex items-center justify-center shrink-0 shadow-2xs">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-gray-600 leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== 5. PREFER RFQ? ==================== */}
      <div className="bg-blue-50/50 rounded-2xl border border-blue-200/70 p-5">
        <h3 className="text-sm font-black text-slate-950 mb-1">Prefer RFQ?</h3>
        <p className="text-xs text-gray-600 leading-relaxed mb-3">
          For structured procurement requests with product specs, quantities,
          and timelines.
        </p>
        <button
          type="button"
          onClick={onSelectRfq}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue hover:text-ebayBlueHover hover:underline cursor-pointer group"
        >
          <span>Submit RFQ</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* ==================== 6. QUICK ANSWERS? ==================== */}
      <div className="bg-blue-50/50 rounded-2xl border border-blue-200/70 p-5">
        <h3 className="text-sm font-black text-slate-950 mb-1">
          Quick Answers?
        </h3>
        <p className="text-xs text-gray-600 leading-relaxed mb-3">
          Shipping, MOQ, sourcing, and pricing questions answered in our FAQ.
        </p>
        <Link
          href="/#faqSection"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue hover:text-ebayBlueHover hover:underline group"
        >
          <span>Check our FAQ first</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
