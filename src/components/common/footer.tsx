'use client';

import React from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/common/brand-logo';
import { CONTACT_DETAILS, CONTACT_OFFICES } from '@/data/contact-content';
import { useFilterStore, useUIStore } from '@/store';
import {
  ShieldCheck,
  ClipboardCheck,
  Zap,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';

interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  colorClass: string;
  icon: React.ReactNode;
}

const TRUST_HIGHLIGHTS = [
  {
    id: 'guarantee',
    title: 'oemeasy Money Back Guarantee',
    description:
      'Get the exact MPN & condition you ordered, or your full payment back.',
    iconWrapClass: 'bg-blue-50 text-ebayBlue',
    Icon: ShieldCheck,
  },
  {
    id: 'calibrated',
    title: 'Calibrated & Inspected Stock',
    description:
      'Test instruments with NIST/ISO calibration options & verified datasheets.',
    iconWrapClass: 'bg-emerald-50 text-emerald-700',
    Icon: ClipboardCheck,
  },
  {
    id: 'freight',
    title: 'Express Industrial Freight',
    description:
      'Same-day dispatch available on critical plant-down automation spares.',
    iconWrapClass: 'bg-amber-50 text-amber-700',
    Icon: Zap,
  },
] as const;

const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: CONTACT_DETAILS.whatsappHref,
    colorClass:
      'text-[#16A34A] bg-emerald-50 border-emerald-200 hover:bg-[#16A34A] hover:text-white hover:border-[#16A34A]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.86L2 22l5.29-1.39A9.9 9.9 0 1 0 12.04 2Zm0 18.08a8.17 8.17 0 0 1-4.17-1.14l-.3-.18-3.14.82.84-3.06-.2-.31a8.18 8.18 0 1 1 7.07 3.87Zm4.49-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.72 6.72 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.04 0 1.21.88 2.37 1 2.53.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.07-.1-.23-.16-.48-.29Z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/oemeasy',
    colorClass:
      'text-[#1877F2] bg-blue-50 border-blue-200 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.52l.38-2.93H13.5V8.7c0-.85.24-1.43 1.46-1.43h1.56V4.65c-.27-.04-1.2-.12-2.27-.12-2.25 0-3.79 1.37-3.79 3.89v2.15H7.92v2.93h2.54V21h3.04Z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/oemeasy',
    colorClass:
      'text-[#0A66C2] bg-sky-50 border-sky-200 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.04-1.62-4.46-3.78-4.46-1.74 0-2.52.96-2.96 1.63V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.9h3.38l-.46-6.48Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/oemeasy',
    colorClass:
      'text-[#E4405F] bg-rose-50 border-rose-200 hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38a3.7 3.7 0 0 1 1.38-.9c.43-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.52.01-4.76.07-.98.04-1.51.21-1.87.35-.47.18-.81.4-1.16.75-.35.35-.57.69-.75 1.16-.14.36-.31.89-.35 1.87-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.04.98.21 1.51.35 1.87.18.47.4.81.75 1.16.35.35.69.57 1.16.75.36.14.89.31 1.87.35 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.98-.04 1.51-.21 1.87-.35.47-.18.81-.4 1.16-.75.35-.35.57-.69.75-1.16.14-.36.31-.89.35-1.87.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.98-.21-1.51-.35-1.87a3.1 3.1 0 0 0-.75-1.16 3.1 3.1 0 0 0-1.16-.75c-.36-.14-.89-.31-1.87-.35-1.24-.06-1.61-.07-4.76-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 8.16a3.18 3.18 0 1 0 0-6.36 3.18 3.18 0 0 0 0 6.36Zm6.34-8.36a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0Z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@oemeasy',
    colorClass:
      'text-[#FF0000] bg-red-50 border-red-200 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/oemeasy',
    colorClass:
      'text-slate-900 bg-slate-100 border-slate-300 hover:bg-slate-900 hover:text-white hover:border-slate-900',
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.22-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    ),
  },
];

const TRADE_BADGES = [
  '100% Escrow Protected',
  'GST / Commercial Invoices',
  'DHL & FedEx Express',
  '4-Stage MPN Inspection',
] as const;

export function Footer() {
  const { setCategory } = useFilterStore();
  const { openSellModal, openAuthModal, showToast } = useUIStore();

  return (
    <footer className="bg-surface border-t border-gray-200 mt-14 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Buyer Protection Trust Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-8 mb-9 border-b border-gray-200">
          {TRUST_HIGHLIGHTS.map(({ id, title, description, iconWrapClass, Icon }) => (
            <div
              key={id}
              className="flex items-start gap-3.5 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs hover:border-gray-300 transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconWrapClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">{title}</h4>
                <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Structured Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 text-xs sm:text-sm">
          {/* Column 1: Brand + Direct Channels + Social Connect */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <Link href="/" className="inline-block mb-2.5">
                <BrandLogo size="sm" />
              </Link>
              <p className="text-gray-600 text-xs leading-relaxed max-w-sm">
                The B2B/B2C industrial marketplace for verified electrical
                switchgear, factory automation, motion control, and precision
                test &amp; measurement equipment.
              </p>
            </div>

            {/* Instant WhatsApp RFQ & Support Action */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all active:scale-[0.98]"
              >
                {SOCIAL_LINKS[0].icon}
                <span>WhatsApp Parts Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-85" />
              </a>

              <a
                href={CONTACT_DETAILS.phoneHref}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-gray-200 hover:border-ebayBlue text-gray-700 hover:text-ebayBlue text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{CONTACT_DETAILS.phoneDisplay}</span>
              </a>
            </div>

            {/* Social Media Row */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`oemeasy.com on ${item.label}`}
                    title={item.label}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shadow-2xs transition-all duration-150 hover:-translate-y-0.5 ${item.colorClass}`}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Core Categories */}
          <div className="lg:col-span-2">
            <h5 className="font-bold text-gray-900 mb-3.5 text-sm">
              Core Categories
            </h5>
            <ul className="space-y-2.5 text-gray-600">
              <li>
                <Link
                  href="/category"
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>All Categories</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/electrical-equipment"
                  onClick={() => setCategory('Electrical Equipment & Supplies')}
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Electrical &amp; Switchgear</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/industrial-automation-motion-control"
                  onClick={() =>
                    setCategory('Industrial Automation & Motion Control')
                  }
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>PLC &amp; Automation</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/test-and-measurement"
                  onClick={() => setCategory('Test & Measurement')}
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Test &amp; Measurement</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Verified OEM Brands</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform & Trade */}
          <div className="lg:col-span-3">
            <h5 className="font-bold text-gray-900 mb-3.5 text-sm">
              Platform &amp; Trade
            </h5>
            <ul className="space-y-2.5 text-gray-600">
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>About oemeasy.com</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Industrial Technical Blog</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Bulk BOM Quotations (RFQ)</span>
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openSellModal}
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors cursor-pointer text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>List Surplus Inventory</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors cursor-pointer text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span>Create Business Account</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Support, Policies & Global Hubs */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h5 className="font-bold text-gray-900 mb-3.5 text-sm">
                Support &amp; Trust
              </h5>
              <ul className="space-y-2.5 text-gray-600">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    <span>Contact &amp; Emergency Support</span>
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        'Buyer Protection covers 100% of verified orders on oemeasy.com',
                        'info'
                      )
                    }
                    className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    <span>Buyer Protection Policy</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        'GST & Commercial Invoices are generated automatically at checkout.',
                        'info'
                      )
                    }
                    className="inline-flex items-center gap-1 hover:text-ebayBlue transition-colors cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    <span>GST / Tax Invoicing</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Compact Procurement Contact Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-3.5 space-y-2 shadow-2xs">
              <a
                href={`mailto:${CONTACT_DETAILS.primaryEmail}`}
                className="flex items-center gap-2 text-xs font-semibold text-gray-800 hover:text-ebayBlue transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-ebayBlue shrink-0" />
                <span>{CONTACT_DETAILS.primaryEmail}</span>
              </a>
              <div className="flex items-start gap-2 text-[11px] text-gray-500">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                <span>
                  {CONTACT_OFFICES.map((office) =>
                    office.title.replace(' Office', '')
                  ).join(' & ')}{' '}
                  Hubs • {CONTACT_DETAILS.phoneHours}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trade & Compliance Strip */}
        <div className="mt-9 pt-5 border-t border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {TRADE_BADGES.map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded-full bg-white border border-gray-200 text-[11px] font-medium text-gray-600"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-gray-500 text-center">
            <p>&copy; 2026 oemeasy.com Industrial Marketplace. All rights reserved.</p>
            <span className="hidden sm:inline text-gray-300">|</span>
            <p>Built for Electrical Engineers, Plant Buyers &amp; OEM Distributors.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
