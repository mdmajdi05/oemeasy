'use client';

import React from 'react';
import Link from 'next/link';
import { BLOG_ARTICLES, BlogArticle } from '@/data/blog-content';
import { useProductStore, useCurrencyStore, useUIStore } from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { productHref } from '@/lib/product-routes';
import { useIsHydrated, formatUsdFallback } from '@/lib/use-is-hydrated';
import { absoluteUrl } from '@/lib/seo';
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  ShieldCheck,
  PackageCheck,
  Share2,
  Link2,
} from 'lucide-react';

interface BlogArticleViewProps {
  article: BlogArticle;
}

export function BlogArticleView({ article }: BlogArticleViewProps) {
  const isHydrated = useIsHydrated();
  const { products } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { showToast } = useUIStore();

  const articleUrl = absoluteUrl(`/blog/${article.slug}`);
  const encodedUrl = encodeURIComponent(articleUrl);

  const shareLinks = [
    {
      id: 'whatsapp',
      label: 'Share on WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${article.title}\n${articleUrl}`)}`,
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
      label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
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
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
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
  ];

  const handleCopyLink = async () => {
    const urlToCopy =
      typeof window !== 'undefined' ? window.location.href : articleUrl;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      showToast('Article link copied to clipboard!', 'success');
    } catch {
      showToast('Share URL ready in your browser address bar.', 'info');
    }
  };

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Sticky Left Social Share Rail (Desktop lg+) */}
          <aside
            aria-label="Share this guide"
            className="hidden lg:flex lg:col-span-1 flex-col items-center"
          >
            <div className="sticky top-28 flex flex-col items-center gap-2.5 bg-slate-50/90 border border-gray-200/80 rounded-2xl py-3.5 px-2 shadow-2xs">
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-widest text-gray-500">
                <Share2 className="w-3 h-3 text-ebayBlue" />
                <span>Share</span>
              </span>

              {shareLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-2xs transition-all duration-150 hover:-translate-y-0.5 ${item.colorClass}`}
                >
                  {item.icon}
                </a>
              ))}

              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy article link"
                title="Copy article link"
                className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-600 hover:border-ebayBlue hover:text-ebayBlue flex items-center justify-center shadow-2xs transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Center Main Article Column */}
          <article className="lg:col-span-7">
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

              {/* Author Strip & Mobile Share Row */}
              <div className="flex flex-wrap items-center justify-between gap-4">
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
                      {article.authorRole} • OEMeasy.com Engineering Desk
                    </div>
                  </div>
                </div>

                {/* Inline Social Share Row on Mobile/Tablet (< lg) */}
                <div className="flex lg:hidden items-center gap-1.5">
                  <span className="text-[11px] font-bold text-gray-500 mr-1">
                    Share:
                  </span>
                  {shareLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shadow-2xs transition ${item.colorClass}`}
                    >
                      {item.icon}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Copy article link"
                    title="Copy article link"
                    className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-ebayBlue hover:text-ebayBlue flex items-center justify-center shadow-2xs transition cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                  </button>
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
                  <Link
                    key={product.id}
                    href={productHref(product)}
                    className="w-full text-left bg-white rounded-xl border border-gray-200 hover:border-ebayBlue p-3.5 shadow-2xs hover:shadow-md transition flex items-center gap-3 group"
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
                  </Link>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gray-200 flex flex-col gap-2.5">
                <Link
                  href="/category"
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
