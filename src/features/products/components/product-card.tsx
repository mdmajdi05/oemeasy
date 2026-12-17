'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { ProductIllustration } from '@/components/common/product-illustration';
import { buildProductInquiryMailtoUrl } from '@/lib/contact-data';
import { productHref } from '@/lib/product-routes';
import { formatUsdFallback, useIsHydrated } from '@/lib/use-is-hydrated';
import {
  useCurrencyStore,
  useWatchlistStore,
  useUIStore,
} from '@/store';
import { Heart, Check, Mail } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  thumbnailSrc?: string;
}

export function ProductCard({ product, thumbnailSrc }: ProductCardProps) {
  const isHydrated = useIsHydrated();
  const { formatPrice } = useCurrencyStore();
  const { toggleWatchlist, isWatchlisted } = useWatchlistStore();
  const { showToast } = useUIStore();

  const detailHref = productHref(product);
  const emailHref = buildProductInquiryMailtoUrl(product);
  const isWatched = isHydrated ? isWatchlisted(product.id) : false;

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = toggleWatchlist(product.id);
    if (added) {
      showToast(`Added "${product.title.slice(0, 30)}..." to watchlist.`, 'info');
    } else {
      showToast(`Removed from watchlist.`, 'info');
    }
  };

  const condColor = product.condition.startsWith('New')
    ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
    : product.condition === 'Seller Refurbished'
      ? 'text-blue-700 bg-blue-50 border-blue-200'
      : 'text-amber-700 bg-amber-50 border-amber-200';

  const formatBadge =
    product.buyingFormat === 'Auction' ? (
      <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
        🔨 {product.bids || 0} bids • {product.timeLeft || '2d left'}
      </span>
    ) : product.buyingFormat === 'Make an Offer' ? (
      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
        or Best Offer
      </span>
    ) : (
      <span className="text-[11px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md">
        Buy It Now
      </span>
    );

  return (
    <article className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-gray-300 transition flex flex-col">
      {/* Visual Area */}
      <div className="relative">
        <Link href={detailHref} className="block cursor-pointer">
          {thumbnailSrc ? (
            <div className="w-full h-48 sm:h-52 bg-[#e8e6e3] border-b border-gray-100 overflow-hidden">
              <Image
                src={thumbnailSrc}
                alt={`${product.title} — OEMeasy.com verified stock`}
                width={520}
                height={420}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ) : (
            <ProductIllustration
              type={product.svgType}
              category={product.category}
            />
          )}

          {product.isDeal && (
            <span className="absolute top-2.5 left-2.5 bg-ebayRed text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-2xs">
              DAILY DEAL
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={handleWatchlistClick}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-xs border border-gray-200 flex items-center justify-center transition active:scale-95 cursor-pointer"
          aria-label="Toggle watchlist"
        >
          <Heart
            className={`w-4 h-4 transition ${
              isWatched
                ? 'text-ebayRed fill-ebayRed'
                : 'text-gray-500 hover:text-ebayRed'
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col">
        {/* MPN & Condition Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <span className="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
            MPN: {product.mpn}
          </span>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${condColor}`}>
            {product.condition}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-ebayBlue line-clamp-2 leading-snug mb-2">
          <Link href={detailHref} className="hover:text-ebayBlue transition">
            {product.title}
          </Link>
        </h3>

        {/* Price & Buying Format */}
        <div className="mt-auto pt-2">
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <span className="text-xl font-extrabold text-gray-900">
              {isHydrated ? formatPrice(product.price) : formatUsdFallback(product.price)}
            </span>
            {formatBadge}
          </div>

          {/* Shipping & Seller */}
          <div className="mt-2 space-y-1 text-xs text-gray-500">
            <div className="text-emerald-700 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{product.shipping}</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1 border-t border-gray-100">
              <span className="truncate font-medium text-gray-700">
                {product.seller}
              </span>
              <span className="font-semibold text-gray-600 shrink-0">
                {product.sellerFeedback} positive
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-3 flex items-center gap-2">
            <Link
              href={detailHref}
              className="flex-1 text-center bg-surface hover:bg-gray-200 text-gray-900 font-semibold text-xs py-2.5 px-3 rounded-full border border-gray-300 transition"
            >
              {product.buyingFormat === 'Auction' ? 'Place Bid' : 'View Details'}
            </Link>

            {product.buyingFormat !== 'Auction' && (
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Request a quote for ${product.title}`}
                className="inline-flex items-center justify-center gap-1.5 bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold text-xs py-2.5 px-3.5 rounded-full transition shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>Request a Quote</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
