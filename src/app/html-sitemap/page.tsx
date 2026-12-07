import Link from 'next/link';
import {
  BookOpen,
  Building2,
  ChevronRight,
  Cpu,
  FileCode2,
  FolderTree,
  Globe,
  Package,
} from 'lucide-react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { BLOG_ARTICLES } from '@/data/blog-content';
import { OEM_BRANDS } from '@/data/brands-content';
import { CATEGORY_DIVISIONS } from '@/data/categories-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';

const CORE_PAGES = [
  {
    href: '/',
    label: 'Home — OEMeasy.com Industrial Marketplace',
    note: 'Featured automation spares, live categories & buyer protection overview',
  },
  {
    href: '/products',
    label: 'All Industrial OEM Products',
    note: 'Complete catalog grid showcasing every listed industrial spare part',
  },
  {
    href: '/products',
    label: 'All Industrial OEM Products',
    note: 'Complete filterable catalog across electrical, automation & test equipment',
  },
  {
    href: '/category',
    label: 'Hardware Categories & Engineering Divisions',
    note: 'Overview of electrical, automation & test equipment divisions and hardware classes',
  },
  {
    href: '/brands',
    label: 'OEM Brands Directory',
    note: `${OEM_BRANDS.length} supported tier-1 industrial OEM manufacturers`,
  },
  {
    href: '/blog',
    label: 'Engineering & Procurement Blog',
    note: 'Commissioning guides, counterfeit checks & NIST calibration articles',
  },
  {
    href: '/about',
    label: 'About OEMeasy.com',
    note: '4-stage serial verification, India & UAE dispatch hubs & escrow terms',
  },
  {
    href: '/contact',
    label: 'Contact & Emergency Support',
    note: 'Direct WhatsApp parts desk, sales email & office addresses',
  },
] as const;

export default function HtmlSitemapPage() {
  const sortedBrands = [...OEM_BRANDS].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500"
          >
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900">HTML Sitemap</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white py-10 px-6 sm:px-10 shadow-xl border border-blue-900/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold tracking-wider uppercase text-blue-200 mb-3">
                <FolderTree className="w-3.5 h-3.5" />
                <span>Complete Site Index</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                OEMeasy.com HTML Sitemap
              </h1>
              <p className="mt-2.5 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                Direct navigation directory covering all storefront hubs, hardware
                divisions, verified OEM brands, individual MPN product pages, and
                technical engineering guides.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="/sitemap.xml"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-full transition"
              >
                <FileCode2 className="w-4 h-4 text-blue-300" />
                <span>XML Sitemap</span>
              </a>
              <a
                href="/llms.txt"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-full transition"
              >
                <Globe className="w-4 h-4 text-emerald-300" />
                <span>llms.txt</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-10">
        {/* Top Row: Core Pages + Hardware Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
              <Globe className="w-4 h-4 text-ebayBlue" />
              <h2 className="text-base font-extrabold text-gray-900">
                Main Marketplace Pages ({CORE_PAGES.length})
              </h2>
            </div>
            <ul className="space-y-3">
              {CORE_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="group block rounded-xl p-2.5 -mx-2.5 hover:bg-slate-50 transition"
                  >
                    <span className="text-sm font-bold text-ebayBlue group-hover:underline block">
                      {page.label}
                    </span>
                    <span className="text-xs text-gray-500 block mt-0.5">
                      {page.note}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
              <Cpu className="w-4 h-4 text-ebayBlue" />
              <h2 className="text-base font-extrabold text-gray-900">
                Hardware Categories ({CATEGORY_DIVISIONS.length})
              </h2>
            </div>
            <ul className="space-y-4">
              {CATEGORY_DIVISIONS.map((division) => (
                <li
                  key={division.slug}
                  className="p-3.5 rounded-xl bg-slate-50/70 border border-gray-200/80"
                >
                  <Link
                    href={`/category/${division.slug}`}
                    className="text-sm font-bold text-ebayBlue hover:underline inline-flex items-center gap-1"
                  >
                    <span>{division.name}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {division.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {division.specsHighlight.map((spec) => (
                      <span
                        key={spec}
                        className="text-[10px] font-semibold bg-white text-gray-700 border border-gray-200 px-2 py-0.5 rounded-md"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* OEM Brands Section */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs">
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-ebayBlue" />
              <h2 className="text-base font-extrabold text-gray-900">
                Verified OEM Brands ({sortedBrands.length})
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold text-ebayBlue hover:underline"
            >
              View Brands Hub →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {sortedBrands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="flex items-center justify-between gap-2 p-3 rounded-xl border border-gray-200/80 hover:border-ebayBlue hover:bg-blue-50/30 transition group"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-gray-900 group-hover:text-ebayBlue truncate">
                    {brand.flag} {brand.name}
                  </div>
                  <div className="text-[11px] text-gray-500 truncate">
                    {brand.category}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-ebayBlue shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Products Grouped by Category */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs space-y-6">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-ebayBlue" />
              <h2 className="text-base font-extrabold text-gray-900">
                Verified OEM Spare Parts &amp; Equipment ({INITIAL_PRODUCTS.length})
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-ebayBlue hover:underline"
            >
              Filter Live Inventory →
            </Link>
          </div>

          <div className="space-y-6">
            {CATEGORY_DIVISIONS.map((division) => {
              const items = INITIAL_PRODUCTS.filter(
                (p) => p.category === division.categoryKey
              );
              return (
                <div key={division.slug}>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-3">
                    {division.name} ({items.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {items.map((product) => (
                      <Link
                        key={product.id}
                        href={productHref(product)}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-200/80 hover:border-ebayBlue hover:bg-slate-50 transition group"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="font-mono text-[11px] font-bold text-ebayBlue bg-blue-50 px-2 py-0.5 rounded">
                              {product.mpn}
                            </span>
                            <span className="text-[11px] font-semibold text-gray-500">
                              {product.brand}
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-ebayBlue truncate">
                            {product.title}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-ebayBlue shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Engineering Blog Articles */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs">
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-ebayBlue" />
              <h2 className="text-base font-extrabold text-gray-900">
                Engineering Blog &amp; Technical Guides ({BLOG_ARTICLES.length})
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold text-ebayBlue hover:underline"
            >
              Read All Guides →
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BLOG_ARTICLES.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="block p-3.5 rounded-xl border border-gray-200/80 hover:border-ebayBlue hover:bg-slate-50 transition group h-full"
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-ebayBlue block mb-1">
                    {article.category}
                  </span>
                  <span className="text-sm font-bold text-gray-900 group-hover:text-ebayBlue block leading-snug">
                    {article.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />

      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />
    </div>
  );
}
