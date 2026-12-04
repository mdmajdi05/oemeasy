'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileSpreadsheet,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  Shield,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { ProductIllustration } from '@/components/common/product-illustration';
import { ProductCard } from '@/features/products/components/product-card';
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { CONTACT_DETAILS } from '@/data/contact-content';
import { brandToSlug, getBrandBySlug } from '@/data/brands-content';
import { categoryHref } from '@/lib/category-routes';
import { findProductBySlug } from '@/lib/product-routes';
import { formatUsdFallback, useIsHydrated } from '@/lib/use-is-hydrated';
import {
  useCartStore,
  useCurrencyStore,
  useProductStore,
  useUIStore,
  useWatchlistStore,
} from '@/store';

interface ProductDetailViewProps {
  slug: string;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const isHydrated = useIsHydrated();
  const { products, placeBid, makeOffer } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { addToCart } = useCartStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { openDrawer, showToast } = useUIStore();

  const [bidValue, setBidValue] = useState('');
  const [offerValue, setOfferValue] = useState('');

  const product = findProductBySlug(products, slug);

  if (!product) {
    return notFound();
  }

  const brandRecord = getBrandBySlug(brandToSlug(product.brand));
  const isWatched = isHydrated ? isWatchlisted(product.id) : false;
  const formattedPrice = isHydrated
    ? formatPrice(product.price)
    : formatUsdFallback(product.price);
  const minNextBid = (product.price + 5).toFixed(2);

  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((item) => item.id !== product.id).slice(0, 4);

  const whatsappInquiryUrl = `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
    `Hello OEMeasy.com Team,\nI would like pricing & lead time for:\n• Part No. (MPN): ${product.mpn}\n• Brand: ${product.brand}\n• Item: ${product.title}`
  )}`;

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(bidValue || minNextBid);
    const res = placeBid(product.id, amount);
    showToast(res.message, res.success ? 'success' : 'warn');
    if (res.success) {
      setBidValue('');
    }
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(offerValue);
    if (!amount || Number.isNaN(amount)) return;
    const res = makeOffer(product.id, amount);
    showToast(res.message, 'success');
    setOfferValue('');
  };

  const handleToggleWatchlist = () => {
    const added = toggleWatchlist(product.id);
    showToast(
      added ? 'Added to watchlist' : 'Removed from watchlist',
      'info'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 text-xs text-gray-500 min-w-0"
          >
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <Link
              href={categoryHref(product.category)}
              className="hover:text-ebayBlue transition truncate"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            {brandRecord ? (
              <Link
                href={`/brands/${brandRecord.slug}`}
                className="hover:text-ebayBlue transition shrink-0"
              >
                {brandRecord.name}
              </Link>
            ) : (
              <span className="shrink-0">{product.brand}</span>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="font-bold text-gray-900 font-mono truncate">
              {product.mpn}
            </span>
          </nav>

          <Link
            href={categoryHref(product.category)}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-ebayBlue hover:underline shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {product.category}
          </Link>
        </div>
      </div>

      {/* Main Product Section */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Visual + Compliance */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl overflow-hidden border border-gray-200 relative bg-surface shadow-xs">
              <ProductIllustration
                type={product.svgType}
                category={product.category}
                className="w-64 h-48 sm:w-72 sm:h-52"
                containerClassName="h-80 sm:h-96"
              />

              {product.isDeal && (
                <span className="absolute top-4 left-4 bg-ebayRed text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                  OEM Deal
                </span>
              )}

              <button
                type="button"
                onClick={handleToggleWatchlist}
                aria-label={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWatched
                      ? 'text-ebayRed fill-ebayRed'
                      : 'text-gray-500 hover:text-ebayRed'
                  }`}
                />
              </button>
            </div>

            {/* Trust Badges Row */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="bg-slate-50 border border-gray-200 rounded-2xl p-3">
                <ShieldCheck className="w-4 h-4 text-ebayBlue mx-auto mb-1" />
                <div className="text-[11px] font-bold text-gray-900">
                  OEM Inspected
                </div>
                <div className="text-[10px] text-gray-500">Serial verified</div>
              </div>
              <div className="bg-slate-50 border border-gray-200 rounded-2xl p-3">
                <Truck className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
                <div className="text-[11px] font-bold text-gray-900">
                  24h Dispatch
                </div>
                <div className="text-[10px] text-gray-500">{product.location}</div>
              </div>
              <div className="bg-slate-50 border border-gray-200 rounded-2xl p-3">
                <CheckCircle2 className="w-4 h-4 text-ebayBlue mx-auto mb-1" />
                <div className="text-[11px] font-bold text-gray-900">
                  OEM Warranty
                </div>
                <div className="text-[10px] text-gray-500 truncate">
                  {product.warranty}
                </div>
              </div>
            </div>

            {/* Technical Compliance & Datasheet */}
            <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm">
              <div className="font-bold text-ebayBlue flex items-center gap-2 mb-1.5">
                <Info className="w-4 h-4 shrink-0" />
                <span>Technical Compliance &amp; Datasheet</span>
              </div>
              <p className="text-slate-700 leading-relaxed">{product.datasheet}</p>
            </div>
          </div>

          {/* Right Column: Title, Pricing, Purchase / Bid / Inquiry */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                {brandRecord ? (
                  <Link
                    href={`/brands/${brandRecord.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1 rounded-full transition"
                  >
                    <span>{brandRecord.flag}</span>
                    <span>{brandRecord.name}</span>
                  </Link>
                ) : (
                  <span className="text-xs font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                    {product.brand}
                  </span>
                )}

                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-gray-700 bg-slate-100 border border-gray-200 px-3 py-1 rounded-full">
                  <Tag className="w-3 h-3 text-gray-500" />
                  MPN: {product.mpn}
                </span>

                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  {product.condition}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                {product.title}
              </h1>
            </div>

            {/* Buying / Auction Card */}
            {product.buyingFormat === 'Auction' ? (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-amber-800 uppercase">
                      Current Bid ({product.bids || 0} bids)
                    </div>
                    <div className="text-3xl font-extrabold text-gray-900">
                      {formattedPrice}
                    </div>
                  </div>
                  <span className="text-xs font-bold bg-amber-200 text-amber-900 px-3 py-1 rounded-full">
                    {product.timeLeft || '2d left'}
                  </span>
                </div>

                <form
                  onSubmit={handleBidSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-2.5 text-sm font-bold text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min={minNextBid}
                      value={bidValue || minNextBid}
                      onChange={(e) => setBidValue(e.target.value)}
                      required
                      aria-label="Bid amount in USD"
                      className="w-full pl-8 pr-4 py-2.5 text-sm font-semibold border border-amber-300 rounded-full bg-white focus:outline-none focus:border-ebayBlue"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-sm px-6 py-2.5 rounded-full transition cursor-pointer"
                  >
                    Place Bid (USD)
                  </button>
                </form>

                <p className="text-xs text-amber-800">
                  Enter ${minNextBid} USD or more to become the highest bidder.
                </p>
              </div>
            ) : (
              <div className="bg-surface border border-gray-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-xs text-gray-500 font-medium">
                      Price ({product.buyingFormat})
                    </div>
                    <div className="text-3xl font-extrabold text-gray-900">
                      {formattedPrice}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {product.shipping}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1);
                      openDrawer('cart');
                      showToast(`Added "${product.title}" to cart!`, 'success');
                    }}
                    className="flex-1 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-sm py-3 px-6 rounded-full transition shadow-xs cursor-pointer"
                  >
                    Buy It Now
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1);
                      showToast(`Added "${product.title}" to cart!`, 'success');
                    }}
                    className="flex-1 bg-blue-50 hover:bg-blue-100 text-ebayBlue border border-blue-200 font-bold text-sm py-3 px-6 rounded-full transition cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            )}

            {/* Make an Offer Section */}
            {product.buyingFormat === 'Make an Offer' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold text-emerald-900">
                  🤝 Make an Offer to {product.seller}
                </div>
                <form
                  onSubmit={handleOfferSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-2.5 text-sm font-bold text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      max={product.price}
                      placeholder={`Your offer in USD (e.g. ${(product.price * 0.9).toFixed(2)})`}
                      value={offerValue}
                      onChange={(e) => setOfferValue(e.target.value)}
                      required
                      aria-label="Offer amount in USD"
                      className="w-full pl-8 pr-4 py-2 text-sm border border-emerald-300 rounded-full bg-white focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-6 py-2 rounded-full transition cursor-pointer"
                  >
                    Send Offer
                  </button>
                </form>
              </div>
            )}

            {/* Direct WhatsApp + Bulk RFQ Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm py-3 px-4 rounded-xl transition shadow-xs"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Part Desk</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
              </a>
              <Link
                href={`/rfq?mpn=${encodeURIComponent(product.mpn)}&brand=${encodeURIComponent(product.brand)}`}
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3 px-4 rounded-xl transition shadow-xs"
              >
                <FileSpreadsheet className="w-4 h-4 shrink-0" />
                <span>Request Bulk Quote (RFQ)</span>
              </Link>
            </div>

            {/* Seller & Protection Card */}
            <div className="border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-gray-500">Verified Seller</span>
                <span className="font-bold text-gray-900 text-right">
                  {product.seller}{' '}
                  <span className="text-emerald-700 font-semibold">
                    ({product.sellerFeedback})
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Dispatch Hub
                </span>
                <span className="font-medium text-gray-800">{product.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-gray-500">Warranty Coverage</span>
                <span className="font-semibold text-gray-800">{product.warranty}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-semibold pt-2 border-t border-gray-100 text-xs">
                <Shield className="w-4 h-4 shrink-0" />
                <span>Eligible for OEMeasy.com Buyer Protection &amp; Money Back Guarantee</span>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="border border-gray-200 rounded-2xl p-4 sm:p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                Technical Specifications
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-3 text-xs font-semibold text-gray-500 w-2/5">
                        Manufacturer Part No.
                      </td>
                      <td className="py-2 text-xs font-mono font-bold text-gray-900">
                        {product.mpn}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-3 text-xs font-semibold text-gray-500 w-2/5">
                        OEM Brand
                      </td>
                      <td className="py-2 text-xs font-medium text-gray-900">
                        {product.brand}
                      </td>
                    </tr>
                    {Object.entries(product.specs || {}).map(([key, value]) => (
                      <tr key={key} className="border-b border-gray-100 last:border-b-0">
                        <td className="py-2 pr-3 text-xs font-semibold text-gray-500 w-2/5">
                          {key}
                        </td>
                        <td className="py-2 text-xs font-medium text-gray-900">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {fallbackRelated.length > 0 && (
          <section className="border-t border-gray-200 pt-10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Related {product.category}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  Other verified OEM hardware available for immediate dispatch.
                </p>
              </div>
              <Link
                href={categoryHref(product.category)}
                className="text-xs sm:text-sm font-bold text-ebayBlue hover:underline shrink-0"
              >
                View all in category →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {fallbackRelated.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Standard Storefront Drawers & Modals */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />
    </div>
  );
}
