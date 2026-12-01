'use client';

import React, { useEffect, useState } from 'react';
import {
  useAuthStore,
  useCurrencyStore,
  useWatchlistStore,
  useCartStore,
  useUIStore,
  useFilterStore,
} from '@/store';
import { Heart, ShoppingCart, ArrowLeftRight, Flame, Plus } from 'lucide-react';

export function TopUtilityBar() {
  const [mounted, setMounted] = useState(false);
  const { user, signOut } = useAuthStore();
  const { currency, toggleCurrency } = useCurrencyStore();
  const { getCount: getWatchlistCount } = useWatchlistStore();
  const { getTotalItems: getCartTotalItems } = useCartStore();
  const { openAuthModal, openSellModal, openDrawer, showToast } = useUIStore();
  const { isDeal, setIsDeal } = useFilterStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDailyDeals = () => {
    setIsDeal(true);
    showToast('Applied Daily Deals filter (Hot Industrial Discounts).', 'info');
    const grid = document.getElementById('marketplaceSection');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const watchlistCount = mounted ? getWatchlistCount() : 0;
  const cartCount = mounted ? getCartTotalItems() : 0;

  return (
    <div className="bg-white border-b border-gray-200 text-xs sm:text-sm select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-2">
        {/* Left Utility Links */}
        <div className="flex items-center gap-3 sm:gap-5 overflow-hidden">
          <div className="flex items-center gap-1 whitespace-nowrap">
            {mounted && user ? (
              <span className="flex items-center gap-1.5 text-gray-700">
                <span className="text-gray-500">Hi,</span>
                <span className="font-semibold text-gray-900">{user.name}</span>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => {
                    signOut();
                    showToast('Signed out of session.', 'info');
                  }}
                  className="text-ebayBlue hover:underline font-medium text-xs ml-1"
                >
                  Sign out
                </button>
              </span>
            ) : (
              <>
                <span className="text-gray-600 hidden sm:inline">Hi!</span>
                <button
                  onClick={() => openAuthModal('signin')}
                  className="text-ebayBlue hover:underline font-medium cursor-pointer"
                >
                  Sign in
                </button>
                <span className="text-gray-400">or</span>
                <button
                  onClick={() => openAuthModal('register')}
                  className="text-ebayBlue hover:underline font-medium cursor-pointer"
                >
                  register
                </button>
              </>
            )}
          </div>

          <button
            onClick={handleDailyDeals}
            className={`text-gray-700 hover:text-ebayBlue hover:underline hidden md:inline-flex items-center gap-1 font-medium whitespace-nowrap cursor-pointer transition ${
              isDeal ? 'text-ebayBlue font-bold' : ''
            }`}
          >
            <span>Daily Deals</span>
            <span className="bg-red-100 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <Flame className="w-2.5 h-2.5 fill-current" /> HOT
            </span>
          </button>

          <button
            onClick={openSellModal}
            className="text-gray-700 hover:text-ebayBlue hover:underline font-medium whitespace-nowrap hidden sm:inline cursor-pointer"
          >
            Sell on oemeasy
          </button>
        </div>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Currency Switcher */}
          <button
            onClick={toggleCurrency}
            title="Switch Currency (USD / INR)"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-gray-700 transition cursor-pointer"
          >
            <span>{currency === 'USD' ? '$ USD' : '₹ INR'}</span>
            <ArrowLeftRight className="w-3 h-3 text-gray-500" />
          </button>

          {/* Sell Button (Mobile Friendly) */}
          <button
            onClick={openSellModal}
            className="sm:hidden bg-blue-50 text-ebayBlue font-semibold px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3 h-3" /> Sell
          </button>

          {/* Watchlist Trigger */}
          <button
            onClick={() => openDrawer('watchlist')}
            className="relative flex items-center gap-1.5 text-gray-700 hover:text-ebayBlue p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
            aria-label="Open Watchlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            <span className="hidden md:inline font-medium">Watchlist</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-gray-200 text-gray-700">
              {watchlistCount}
            </span>
          </button>

          {/* Cart Trigger */}
          <button
            onClick={() => openDrawer('cart')}
            className="relative flex items-center gap-1.5 text-gray-700 hover:text-ebayBlue p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
            aria-label="Open Shopping Cart"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            <span className="hidden md:inline font-medium">Cart</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-ebayRed text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
