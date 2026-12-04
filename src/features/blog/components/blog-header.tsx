'use client';

import React from 'react';
import Link from 'next/link';
import { BLOG_CATEGORIES, BlogCategory } from '@/data/blog-content';
import { ChevronRight, BookOpen, Search, X, ShieldCheck } from 'lucide-react';

interface BlogHeaderProps {
  totalArticles: number;
  selectedCategory: 'All' | BlogCategory;
  onSelectCategory: (cat: 'All' | BlogCategory) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

export function BlogHeader({
  totalArticles,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
}: BlogHeaderProps) {
  return (
    <>
      {/* ==================== BREADCRUMB ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-slate-900">
              Engineering Journal &amp; Blog
            </span>
          </nav>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Peer-Reviewed MRO &amp; Calibration Guides</span>
          </span>
        </div>
      </div>

      {/* ==================== DARK ARCHITECTURAL BLOG HEADER ==================== */}
      <section className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-7 sm:p-10 lg:p-12 shadow-2xl border border-blue-900/40">
          {/* Subtle Dot Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Ambient Glows */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-3.5 shadow-xs">
                  <BookOpen className="w-3.5 h-3.5 text-blue-300" />
                  <span>OEMeasy.com Engineering Journal</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-[1.12]">
                  Industrial Sourcing &amp;{' '}
                  <span className="text-blue-400">Maintenance Guides</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Technical checklists for PLC diagnostics, circuit breaker
                  curve selection, NIST calibration audits, and smarter surplus
                  MRO procurement.
                </p>
              </div>

              {/* Dark Glass Telemetry Counters */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                  <div className="font-mono text-lg font-black text-white leading-none">
                    {totalArticles}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-300 mt-1">
                    Technical Guides
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 shadow-xs">
                  <div className="font-mono text-lg font-black text-blue-400 leading-none">
                    4
                  </div>
                  <div className="text-[11px] font-semibold text-slate-300 mt-1">
                    Engineering Tracks
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== DARK GLASS TOPIC TABS & SEARCH ==================== */}
            <div className="mt-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-2 shadow-inner flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {BLOG_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-ebayBlue text-white shadow-md'
                          : 'text-slate-200 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {cat === 'All' ? 'All Guides' : cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search topics, standards, or MPN..."
                  className="w-full bg-slate-950/60 border border-white/15 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:bg-slate-950/80 focus:outline-none focus:border-blue-400 transition"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear blog search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
