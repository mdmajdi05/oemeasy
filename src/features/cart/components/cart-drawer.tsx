'use client';

import React from 'react';
import { useUIStore, useCartStore, useCurrencyStore } from '@/store';
import { ProductIllustration } from '@/components/common/product-illustration';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { X, Trash2, Plus, Minus, ShoppingCart, ArrowRight } from 'lucide-react';

export function CartDrawer() {
  const isHydrated = useIsHydrated();
  const { activeDrawer, closeDrawer, showToast } = useUIStore();
  const { items, updateQuantity, removeFromCart, clearCart, getSubtotal } =
    useCartStore();
  const { formatPrice } = useCurrencyStore();

  const visibleItems = isHydrated ? items : [];
  const isOpen = activeDrawer === 'cart';

  const handleCheckout = () => {
    if (items.length === 0) return;
    const totalFormatted = formatPrice(getSubtotal());
    clearCart();
    closeDrawer();
    showToast(
      `Order placed successfully for ${totalFormatted}! Tracking details dispatched to your email.`,
      'success'
    );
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
            <h3 className="font-extrabold text-gray-900 text-base">Shopping Cart</h3>
            <span className="text-xs font-bold bg-ebayBlue text-white px-2 py-0.5 rounded-full">
              {visibleItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {visibleItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <ShoppingCart className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Your cart is empty</h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xs">
                Browse factory-sealed automation controllers, switchgear, and test instruments to add to your order.
              </p>
              <button
                onClick={closeDrawer}
                className="mt-4 inline-flex items-center gap-1.5 bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold text-xs py-2 px-4 rounded-full transition cursor-pointer"
              >
                <span>Start Sourcing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            visibleItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-start gap-3 p-3 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition"
              >
                {/* Visual Thumbnail */}
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-surface">
                  <ProductIllustration
                    type={product.svgType}
                    category={product.category}
                    className="w-16 h-12"
                    containerClassName="h-20 p-1"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5 className="font-semibold text-xs text-gray-900 line-clamp-2 leading-tight">
                      {product.title}
                    </h5>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-gray-400 hover:text-ebayRed p-1 transition cursor-pointer shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono font-bold text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                      {product.mpn}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-medium">
                      {product.condition}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-100">
                    <span className="text-sm font-extrabold text-gray-900">
                      {formatPrice(product.price * quantity)}
                    </span>

                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-surface">
                      <button
                        onClick={() => updateQuantity(product.id, -1)}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 py-0.5 text-xs font-bold text-gray-900">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, 1)}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {visibleItems.length > 0 && (
          <div className="border-t border-gray-200 p-5 bg-surface space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Shipping</span>
              <span className="font-semibold text-emerald-700">FREE Express</span>
            </div>
            <div className="flex items-center justify-between text-base font-extrabold text-gray-900">
              <span>Subtotal</span>
              <span>{formatPrice(getSubtotal())}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold py-3 rounded-full text-sm shadow-sm transition cursor-pointer active:scale-[0.99]"
            >
              Go to Checkout
            </button>
            <p className="text-[11px] text-center text-gray-500">
              Protected by oemeasy Money Back Guarantee
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
