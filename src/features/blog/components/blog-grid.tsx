'use client';

import React from 'react';
import Link from 'next/link';
import { BlogArticle, BlogCategory } from '@/data/blog-content';
import { useInView } from '@/lib/use-in-view';
import { ArrowUpRight, Clock, FileText } from 'lucide-react';

interface BlogGridProps {
  articles: BlogArticle[];
}

const CATEGORY_ACCENT: Record<
  BlogCategory,
  { bar: string; badge: string }
> = {
  'PLC & Automation': {
    bar: 'bg-ebayBlue',
    badge: 'text-ebayBlue bg-blue-50 border-blue-200/70',
  },
  'Electrical Protection': {
    bar: 'bg-amber-500',
    badge: 'text-amber-700 bg-amber-50 border-amber-200/70',
  },
  'Test & Calibration': {
    bar: 'bg-emerald-600',
    badge: 'text-emerald-700 bg-emerald-50 border-emerald-200/70',
  },
  'Procurement & OEM': {
    bar: 'bg-indigo-600',
    badge: 'text-indigo-700 bg-indigo-50 border-indigo-200/70',
  },
};

export function BlogGrid({ articles }: BlogGridProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.05 });

  return (
    <section ref={ref}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, idx) => {
          const accent = CATEGORY_ACCENT[article.category];
          const noteNum = String(idx + 1).padStart(2, '0');

          return (
            <article
              key={article.slug}
              style={{
                transitionDelay: isInView
                  ? `${Math.min(idx * 65, 350)}ms`
                  : '0ms',
              }}
              className={`relative bg-white rounded-2xl border border-gray-200/90 hover:border-ebayBlue shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-400 flex flex-col justify-between overflow-hidden group ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Crisp 3px Category Accent Strip */}
              <div
                className={`h-[3px] w-full ${accent.bar} opacity-75 group-hover:opacity-100 transition-opacity`}
              />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Metadata Header Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider border px-2.5 py-0.5 rounded-md ${accent.badge}`}
                    >
                      {article.category}
                    </span>

                    <span className="font-mono text-[11px] font-bold text-gray-400">
                      NOTE-{noteNum}
                    </span>
                  </div>

                  {/* Editorial Headline */}
                  <Link href={`/blog/${article.slug}`} className="block mb-2.5">
                    <h3 className="text-lg sm:text-[19px] font-black text-slate-950 group-hover:text-ebayBlue transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>

                  {/* Summary Excerpt */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 mb-5">
                    {article.excerpt}
                  </p>
                </div>

                {/* Highlighted Lead Takeaway + MPN Line */}
                <div className="space-y-3">
                  {article.keyTakeaways[0] && (
                    <div className="bg-slate-50/90 border-l-2 border-ebayBlue/70 px-3 py-2 rounded-r-lg text-[11px] text-slate-700 leading-snug line-clamp-2">
                      {article.keyTakeaways[0]}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-slate-600 truncate">
                      <FileText className="w-3 h-3 text-gray-400 shrink-0" />
                      {article.relatedMpns.slice(0, 2).join(' • ')}
                    </span>

                    <span className="inline-flex items-center gap-1 font-semibold text-gray-500 shrink-0">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Author & Action Footer */}
              <div className="px-6 py-4 bg-slate-50/50 border-t border-gray-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-black text-[10px] flex items-center justify-center shrink-0">
                    {article.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {article.author}
                    </div>
                    <div className="text-[10px] text-gray-500 truncate">
                      {article.publishedAt}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-ebayBlue bg-blue-50/60 group-hover:bg-ebayBlue group-hover:text-white px-3 py-1.5 rounded-full transition-colors shrink-0"
                >
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
