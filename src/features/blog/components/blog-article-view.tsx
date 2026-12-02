'use client';

import React from 'react';
import Link from 'next/link';
import { BLOG_ARTICLES, BlogArticle } from '@/data/blog-content';
import { useProductStore, useCurrencyStore, useUIStore } from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { useIsHydrated, formatUsdFallback } from '@/lib/use-is-hydrated';
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  ShieldCheck,
  PackageCheck,
} from 'lucide-react';

interface BlogArticleViewProps {
  article: BlogArticle;
}

export function BlogArticleView({ article }: BlogArticleViewProps) {
  const isHydrated = useIsHydrated();
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { openProductModal } = useUIStore();

  const relatedProducts = products.filter(
    (p) =>
      article.relatedMpns.includes(p.mpn) ||
      p.category === article.productCategory
  ).slice(0, 3);

  const currentIdx = BLOG_ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? BLOG_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < BLOG_ARTICLES.length - 1
      ? BLOG_ARTICLES[currentIdx + 1]
      : null;

  return (
    <>
      {/* ==================== BREADCRUMB ==================== */}
      <div className="bg-white border-b border-gray-200/80">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-xs text-gray-500 min-w-0">
            <Link href="/" className="hover:text-ebayBlue transition shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <Link href="/blog" className="hover:text-ebayBlue transition shrink-0">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="font-semibold text-slate-900 truncate">
              {article.title}
            </span>
          </nav>

          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue hover:underline shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Technical Guides</span>
          </Link>
        </div>
      </div>

      {/* ==================== ARTICLE CONTENT ==================== */}
      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Main Article Column */}
          <article className="lg:col-span-8">
            {/* Article Header */}
            <header className="mb-8 pb-8 border-b border-gray-200">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ebayBlue bg-blue-50 border border-blue-100 px-3 py-1 rounded-md">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500">
                  <Clock className="w-3.5 h-3.5 text-ebayBlue" />
                  {article.readTime}
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-xs font-medium text-gray-500">
                  Published {article.publishedAt}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-[1.16] mb-4">
                {article.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                {article.excerpt}
              </p>

              {/* Author Strip */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {article.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-950">
                    {article.author}
                  </div>
                  <div className="text-xs text-gray-500">
                    {article.authorRole} • oemeasy.com Engineering Desk
                  </div>
                </div>
              </div>
            </header>

            {/* Technical Diagram Hero Card */}
            <div className="mb-8 bg-slate-50 rounded-2xl border border-gray-200/80 p-6">
              <ProductIllustration
                type={article.svgPreview}
                category={article.productCategory}
                containerClassName="h-56 rounded-xl bg-white border border-gray-200/70"
                className="w-52 h-40"
              />
            </div>

            {/* Key Takeaways Box */}
            <div className="bg-blue-50/60 rounded-2xl border border-blue-200/70 p-6 mb-8">
              <div className="text-xs font-extrabold uppercase tracking-wider text-ebayBlue mb-3">
                Key Engineering Takeaways
              </div>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-8">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[15px] text-gray-700 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {section.checklist && (
                    <div className="mt-4 bg-white rounded-xl border border-gray-200 p-5 space-y-2.5 shadow-2xs">
                      {section.checklist.map((item, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                        >
                          <ShieldCheck className="w-4 h-4 text-ebayBlue shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Prev / Next Navigation */}
            <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevArticle ? (
                <Link
                  href={`/blog/${prevArticle.slug}`}
                  className="bg-white rounded-xl border border-gray-200 hover:border-ebayBlue p-4 transition group"
                >
                  <span className="text-[11px] font-bold text-gray-400 uppercase flex items-center gap-1 mb-1">
                    <ArrowLeft className="w-3 h-3" />
                    Previous Guide
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-ebayBlue line-clamp-2">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle && (
                <Link
                  href={`/blog/${nextArticle.slug}`}
                  className="bg-white rounded-xl border border-gray-200 hover:border-ebayBlue p-4 text-right transition group"
                >
                  <span className="text-[11px] font-bold text-gray-400 uppercase inline-flex items-center gap-1 mb-1">
                    Next Guide
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-900 group-hover:text-ebayBlue line-clamp-2">
                    {nextArticle.title}
                  </span>
                </Link>
              )}
            </div>
          </article>

          {/* Right Sidebar: Related Verified In-Stock Hardware */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-slate-50 rounded-2xl border border-gray-200/90 p-5 sm:p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <PackageCheck className="w-4 h-4 text-ebayBlue" />
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                  Referenced OEM Stock
                </h3>
              </div>

              <div className="space-y-3">
                {relatedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => openProductModal(product.id)}
                    className="w-full text-left bg-white rounded-xl border border-gray-200 hover:border-ebayBlue p-3.5 shadow-2xs hover:shadow-md transition flex items-center gap-3 group cursor-pointer"
                  >
                    <ProductIllustration
                      type={product.svgType}
                      category={product.category}
                      containerClassName="w-16 h-16 shrink-0 rounded-lg bg-slate-50 border border-gray-100 p-1"
                      className="w-12 h-10"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-mono text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded truncate">
                          {product.mpn}
                        </span>
                        <span className="font-mono text-xs font-black text-ebayBlue shrink-0">
                          {isHydrated ? formatPrice(product.price) : formatUsdFallback(product.price)}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-slate-900 group-hover:text-ebayBlue line-clamp-2 leading-snug">
                        {product.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gray-200 flex flex-col gap-2.5">
                <Link
                  href="/categories"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-transparent border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white font-bold text-xs py-2.5 rounded-full transition"
                >
                  <span>Browse All Hardware Divisions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/rfq?mpn=${encodeURIComponent(
                    article.relatedMpns[0] || ''
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-1 text-xs font-bold text-slate-700 hover:text-ebayBlue py-1 transition"
                >
                  <span>Request Bulk Quote (RFQ)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
