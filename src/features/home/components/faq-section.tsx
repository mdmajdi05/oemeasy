'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FAQ_ITEMS } from '@/data/home-content';
import { useInView } from '@/lib/use-in-view';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

export function FaqSection() {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={ref}
      id="faqSection"
      className="w-full py-14 sm:py-20 bg-slate-50/80 border-t border-b border-gray-200/70"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== HEADER ==================== */}
        <div
          className={`text-center mb-10 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ebayBlue mb-3 shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-ebayBlue" />
            <span>Support &amp; Procurement Answers</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl mx-auto">
            Everything engineers and buyers ask about OEM verification,
            calibration documentation, bidding, and global shipping.
          </p>
        </div>

        {/* ==================== ACCORDION LIST ==================== */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  transitionDelay: isInView ? `${Math.min(idx * 55, 400)}ms` : '0ms',
                }}
                className={`bg-white rounded-2xl border transition-all duration-500 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-5'
                } ${
                  isOpen
                    ? 'border-ebayBlue/60 shadow-lg ring-1 ring-blue-500/10'
                    : 'border-gray-200/90 shadow-2xs hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-4 sm:px-6 py-3.5 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer group"
                >
                  <span
                    className={`text-sm sm:text-[15px] font-bold transition-colors leading-snug ${
                      isOpen
                        ? 'text-ebayBlue'
                        : 'text-slate-900 group-hover:text-ebayBlue'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-blue-50 text-ebayBlue rotate-180'
                        : 'bg-slate-50 text-gray-500 group-hover:bg-blue-50 group-hover:text-ebayBlue'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Smooth GPU Grid-Row Height Transition */}
                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ==================== BOTTOM HELP LINK ==================== */}
        <div
          className={`mt-8 text-center transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-xs sm:text-sm text-gray-600">
            Have a custom BOM or bulk sourcing question?{' '}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-bold text-ebayBlue hover:text-ebayBlueHover hover:underline ml-1"
            >
              <span>Contact our Engineering Support Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
