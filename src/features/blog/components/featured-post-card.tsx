'use client';

import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '@/data/blog-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';
import { useInView } from '@/lib/use-in-view';
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  FileCode2,
  ShieldCheck,
} from 'lucide-react';

interface FeaturedPostCardProps {
  article: BlogArticle;
}

export function FeaturedPostCard({ article }: FeaturedPostCardProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={`mb-10 transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="bg-white rounded-3xl border border-gray-200/90 hover:border-ebayBlue/60 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Summary Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-white bg-ebayBlue px-3 py-1 rounded-md">
                  Featured Brief
                </span>
                <span className="font-mono text-[11px] font-bold text-slate-700 bg-slate-100 border border-gray-200 px-2.5 py-1 rounded-md">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 ml-auto">
                  <Clock className="w-3.5 h-3.5 text-ebayBlue" />
                  {article.readTime}
                </span>
              </div>

              <Link href={`/blog/${article.slug}`}>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 group-hover:text-ebayBlue transition-colors tracking-tight leading-[1.2] mb-3.5">
                  {article.title}
                </h2>
              </Link>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                {article.excerpt}
              </p>

              {/* Clean Referenced MPNs Row */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500">
                  <FileCode2 className="w-3.5 h-3.5 text-ebayBlue" />
                  Covered MPNs:
                </span>
                {article.relatedMpns.map((mpn) => {
                  const matchedProduct = INITIAL_PRODUCTS.find(
                    (item) => item.mpn.toLowerCase() === mpn.toLowerCase()
                  );
                  const href = matchedProduct
                    ? productHref(matchedProduct)
                    : `/category?q=${encodeURIComponent(mpn)}`;

                  return (
                    <Link
                      key={mpn}
                      href={href}
                      className="font-mono text-[11px] font-bold bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-ebayBlue border border-gray-200 hover:border-blue-300 px-2.5 py-0.5 rounded-md transition-colors"
                    >
                      {mpn}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-950 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {article.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-950">
                    {article.author}
                  </div>
                  <div className="text-[11px] text-gray-500">
                    {article.authorRole} • {article.publishedAt}
                  </div>
                </div>
              </div>

              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-2 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all duration-200 hover:shadow-md cursor-pointer"
              >
                <span>Read Technical Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Blueprint Takeaways Panel (Senior Engineering Aesthetic) */}
          <div className="lg:col-span-5 bg-slate-950 text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.1] pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-400">
                  BENCH VERIFICATION SUMMARY
                </span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-white mb-4">
                Key Engineering Takeaways
              </h3>

              <div className="space-y-4">
                {article.keyTakeaways.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-3.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>DOC-REF: OEM-QA-01</span>
              <span className="text-emerald-400 font-bold">
                VERIFIED PROTOCOL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
