'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  useUIStore,
  useProductStore,
  useCurrencyStore,
  useCartStore,
  useWatchlistStore,
} from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { X, Heart, Shield, Check, Info } from 'lucide-react';

export function ProductDetailModal() {
  const { activeModal, selectedProductId, closeModal, openDrawer, showToast } =
    useUIStore();
  const { getProductById, placeBid, makeOffer } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { addToCart } = useCartStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();

  const [bidValue, setBidValue] = useState<string>('');
  const [offerValue, setOfferValue] = useState<string>('');

  if (activeModal !== 'product' || !selectedProductId) return null;

  const product = getProductById(selectedProductId);
  if (!product) return null;

  const isWatched = isWatchlisted(product.id);
  const minNextBid = (product.price + 10).toFixed(2);

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(bidValue || minNextBid);
    const res = placeBid(product.id, amount);
    if (res.success) {
      showToast(res.message, 'success');
      setBidValue('');
    } else {
      showToast(res.message, 'warn');
    }
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(offerValue);
    if (!amount || isNaN(amount)) return;
    const res = makeOffer(product.id, amount);
    showToast(res.message, 'success');
    setOfferValue('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 bg-surface">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 truncate">
              {product.category}
            </span>
            <span className="text-xs font-mono font-semibold text-gray-600 bg-white border border-gray-200 px-2 py-0.5 rounded-md truncate">
              MPN: {product.mpn}
            </span>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            aria-label="Close product modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Visual Column */}
            <div>
              <div className="rounded-2xl overflow-hidden border border-gray-200 relative bg-surface">
                <ProductIllustration
                  type={product.svgType}
                  category={product.category}
                  className="w-56 h-40"
                  containerClassName="h-64"
                />

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWatchlist(product.id);
                    showToast(
                      added
                        ? 'Added to watchlist'
                        : 'Removed from watchlist',
                      'info'
                    );
                  }}
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition active:scale-95 cursor-pointer"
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

              {/* Datasheet Snippet */}
              <div className="mt-4 p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs">
                <div className="font-bold text-ebayBlue flex items-center gap-1.5 mb-1">
                  <Info className="w-4 h-4" />
                  <span>Technical Compliance &amp; Datasheet</span>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {product.datasheet}
                </p>
              </div>
            </div>

            {/* Product Details & Actions Column */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-bold text-gray-500 uppercase">
                    Brand: {product.brand}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {product.condition}
                  </span>
                </div>
                <h1 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug">
                  {product.title}
                </h1>
              </div>

              {/* Buying / Bidding Controls */}
              {product.buyingFormat === 'Auction' ? (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-amber-800 uppercase">
                        Current Bid ({product.bids || 0} bids)
                      </div>
                      <div className="text-2xl font-extrabold text-gray-900">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                    <span className="text-xs font-bold bg-amber-200 text-amber-900 px-2.5 py-1 rounded-full">
                      {product.timeLeft || '2d left'}
                    </span>
                  </div>
                  <form onSubmit={handleBidSubmit} className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-2.5 text-sm font-bold text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        step="0.01"
                        min={minNextBid}
                        value={bidValue || minNextBid}
                        onChange={(e) => setBidValue(e.target.value)}
                        required
                        className="w-full pl-7 pr-3 py-2 text-sm font-semibold border border-amber-300 rounded-full bg-white focus:outline-none focus:border-ebayBlue"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-sm px-6 py-2 rounded-full transition cursor-pointer"
                    >
                      Place Bid (USD)
                    </button>
                  </form>
                  <p className="text-[11px] text-amber-800">
                    Enter ${minNextBid} USD or more to become the highest bidder.
                  </p>
                </div>
              ) : (
                <div className="bg-surface border border-gray-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="text-xs text-gray-500 font-medium">
                        Price ({product.buyingFormat})
                      </div>
                      <div className="text-2xl font-extrabold text-gray-900">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">
                      {product.shipping}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        openDrawer('cart');
                        closeModal();
                        showToast(`Added "${product.title}" to cart!`, 'success');
                      }}
                      className="flex-1 bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-sm py-2.5 px-5 rounded-full transition shadow-xs cursor-pointer"
                    >
                      Buy It Now
                    </button>
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        showToast(`Added "${product.title}" to cart!`, 'success');
                      }}
                      className="flex-1 bg-blue-50 hover:bg-blue-100 text-ebayBlue border border-blue-200 font-bold text-sm py-2.5 px-5 rounded-full transition cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              )}

              {/* Make an Offer Section */}
              {product.buyingFormat === 'Make an Offer' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <span>🤝 Make an Offer to {product.seller}</span>
                  </div>
                  <form onSubmit={handleOfferSubmit} className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-2.5 text-sm font-bold text-gray-500">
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
                        className="w-full pl-7 pr-3 py-2 text-sm border border-emerald-300 rounded-full bg-white focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-5 py-2 rounded-full transition cursor-pointer"
                    >
                      Send Offer
                    </button>
                  </form>
                </div>
              )}

              {/* Seller & Protection Info */}
              <div className="border border-gray-200 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Seller:</span>
                  <span className="font-bold text-gray-900">
                    {product.seller}{' '}
                    <span className="text-emerald-700 font-semibold">
                      ({product.sellerFeedback})
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Location:</span>
                  <span className="font-medium text-gray-700">
                    {product.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Warranty:</span>
                  <span className="font-semibold text-gray-800">
                    {product.warranty}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700 font-semibold pt-1 border-t border-gray-100">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Eligible for oemeasy Money Back Guarantee</span>
                </div>
              </div>

              {/* Bulk RFQ Cross-Link */}
              <div className="bg-blue-50/70 border border-blue-200/70 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-slate-800">
                  Need bulk quantity or formal proforma invoice?
                </span>
                <Link
                  href={`/rfq?mpn=${encodeURIComponent(
                    product.mpn
                  )}&brand=${encodeURIComponent(product.brand)}`}
                  onClick={closeModal}
                  className="font-bold text-ebayBlue hover:underline shrink-0"
                >
                  Request Quote (RFQ) →
                </Link>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="border-t border-gray-200 pt-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
              Technical Specifications
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {Object.entries(product.specs || {}).map(([key, value]) => (
                    <tr key={key} className="border-b border-gray-100">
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
    </div>
  );
}
