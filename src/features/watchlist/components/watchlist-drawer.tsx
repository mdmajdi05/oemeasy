'use client';

import React from 'react';
import {
  useUIStore,
  useWatchlistStore,
  useProductStore,
  useCurrencyStore,
  useCartStore,
} from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { X, Trash2, Heart, ShoppingCart } from 'lucide-react';

export function WatchlistDrawer() {
  const isHydrated = useIsHydrated();
  const { activeDrawer, closeDrawer, openProductModal, showToast } =
    useUIStore();
  const { productIds, toggleWatchlist } = useWatchlistStore();
  const { getProductById } = useProductStore();
  const { formatPrice } = useCurrencyStore();
  const { addToCart } = useCartStore();

  const isOpen = activeDrawer === 'watchlist';

  const watchedProducts = isHydrated
    ? productIds
        .map((id) => getProductById(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : [];

  const handleMoveToCart = (product: (typeof watchedProducts)[0]) => {
    addToCart(product, 1);
    showToast(`Moved "${product.title.slice(0, 30)}..." to your cart.`, 'success');
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-surface">
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-gray-900 text-base">Your Watchlist</h3>
            <span className="text-xs font-bold bg-gray-900 text-white px-2 py-0.5 rounded-full">
              {watchedProducts.length}
            </span>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            aria-label="Close watchlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Watchlist Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {watchedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <Heart className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Your watchlist is empty</h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xs">
                Tap the heart on any industrial item to save it for quick reference or bidding updates.
              </p>
            </div>
          ) : (
            watchedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-start gap-3 p-3 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition"
              >
                {/* Visual Thumbnail */}
                <div
                  className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-surface cursor-pointer"
                  onClick={() => {
                    closeDrawer();
                    openProductModal(product.id);
                  }}
                >
                  <ProductIllustration
                    type={product.svgType}
                    category={product.category}
                    className="w-16 h-12"
                    containerClassName="h-20 p-1"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5
                      onClick={() => {
                        closeDrawer();
                        openProductModal(product.id);
                      }}
                      className="font-semibold text-xs text-gray-900 line-clamp-2 leading-tight cursor-pointer hover:text-ebayBlue"
                    >
                      {product.title}
                    </h5>
                    <button
                      onClick={() => {
                        toggleWatchlist(product.id);
                        showToast('Removed from watchlist', 'info');
                      }}
                      className="text-gray-400 hover:text-ebayRed p-1 transition cursor-pointer shrink-0"
                      aria-label="Remove from watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono font-bold text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                      {product.mpn}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {product.condition}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-100">
                    <span className="text-sm font-extrabold text-gray-900">
                      {formatPrice(product.price)}
                    </span>

                    {product.buyingFormat !== 'Auction' && (
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="flex items-center gap-1 bg-ebayBlue hover:bg-ebayBlueHover text-white text-xs font-semibold px-2.5 py-1 rounded-md transition cursor-pointer"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        <span>Move to Cart</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
