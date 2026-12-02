'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/common/brand-logo';
import {
  useFilterStore,
  useUIStore,
  useAuthStore,
  useCurrencyStore,
  useCartStore,
  useWatchlistStore,
} from '@/store';
import { Category, BuyingFormat } from '@/types';
import {
  Search,
  X,
  Plus,
  Heart,
  ShoppingCart,
  ArrowLeftRight,
  Flame,
  User,
  LogOut,
  Menu,
} from 'lucide-react';

export function MainHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {
    category,
    setCategory,
    setBuyingFormat,
    buyingFormat,
    searchQuery,
    setSearchQuery,
    isDeal,
    toggleDailyDeals,
    resetFilters,
  } = useFilterStore();

  const { openAuthModal, openSellModal, openDrawer, showToast } = useUIStore();
  const { user, signOut } = useAuthStore();
  const { currency, toggleCurrency } = useCurrencyStore();
  const { getCount: getWatchlistCount } = useWatchlistStore();
  const { getTotalItems: getCartTotalItems } = useCartStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const hideCategoryPills =
    pathname === '/' ||
    pathname?.startsWith('/about') ||
    pathname?.startsWith('/brands') ||
    pathname?.startsWith('/blog') ||
    pathname?.startsWith('/rfq') ||
    pathname?.startsWith('/contact');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);

    let targetSlug = 'all';
    if (category === 'Electrical Equipment & Supplies') targetSlug = 'electrical';
    else if (category === 'Industrial Automation & Motion Control') targetSlug = 'automation';
    else if (category === 'Test & Measurement') targetSlug = 'test-measurement';

    if (localSearch.trim()) {
      showToast(`Showing results for "${localSearch}"`, 'info');
    }

    if (!pathname.startsWith('/category')) {
      router.push(`/category/${targetSlug}`);
    } else {
      if (category !== 'All' && !pathname.includes(targetSlug)) {
        router.push(`/category/${targetSlug}`);
      } else {
        const grid = document.getElementById('marketplaceSection');
        if (grid) {
          grid.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    setSearchQuery('');
    showToast('Search query cleared', 'info');
  };

  const handleCategoryNav = (
    cat: Category | 'All',
    format: BuyingFormat | 'All' = 'All'
  ) => {
    setCategory(cat);
    setBuyingFormat(format);

    let targetSlug = 'all';
    if (cat === 'Electrical Equipment & Supplies') targetSlug = 'electrical';
    else if (cat === 'Industrial Automation & Motion Control') targetSlug = 'automation';
    else if (cat === 'Test & Measurement') targetSlug = 'test-measurement';

    if (!pathname.startsWith('/category') || (cat !== 'All' && !pathname.includes(targetSlug))) {
      router.push(`/category/${targetSlug}`);
    } else {
      const grid = document.getElementById('marketplaceSection');
      if (grid) {
        grid.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToGrid = () => {
    const grid = document.getElementById('marketplaceSection');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'About Us', href: '/about' },
    { label: 'Brands', href: '/brands' },
    { label: 'Blog', href: '/blog' },
    { label: 'RFQ', href: '/rfq' },
    { label: 'Contact', href: '/contact' },
  ];

  const watchlistCount = mounted ? getWatchlistCount() : 0;
  const cartCount = mounted ? getCartTotalItems() : 0;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
      {/* ==================== ROW 1: PRIMARY TOP BAR ==================== */}
      <div className="max-w-[1560px] w-full mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3 xl:gap-5">
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              onClick={() => {
                resetFilters();
                setLocalSearch('');
              }}
              className="inline-flex items-center shrink-0 transition-transform active:scale-95"
            >
              <BrandLogo size="md" />
            </Link>
            <span className="hidden 2xl:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-500 border border-slate-200/80 whitespace-nowrap">
              Industrial B2B
            </span>
          </div>

          {/* Center: Navigation Links (Floating Modern Pill Bar) */}
          <nav className="hidden lg:flex items-center justify-center flex-1 min-w-0">
            <div className="flex items-center gap-0.5 xl:gap-1 p-1 bg-slate-100/80 hover:bg-slate-100 rounded-full border border-slate-200/80 transition-all duration-200 shadow-2xs">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === '/categories' && pathname?.startsWith('/category'));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs xl:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${isActive
                      ? 'bg-white text-ebayBlue shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: Currency, Watchlist, Cart, Sell, Login/Register */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Currency Switcher */}
            <button
              onClick={toggleCurrency}
              title="Switch Currency (USD / INR)"
              className="hidden sm:flex h-9 px-2.5 xl:px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 font-bold text-slate-700 text-xs transition-all duration-150 items-center gap-1 cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap"
            >
              <span>{currency === 'USD' ? '$ USD' : '₹ INR'}</span>
              <ArrowLeftRight className="w-3 h-3 text-slate-400" />
            </button>

            {/* Divider */}
            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            {/* Buyer Tools: Watchlist & Cart */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => openDrawer('watchlist')}
                title="Open Watchlist"
                className="h-9 px-2 xl:px-2.5 rounded-full hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-all duration-150 flex items-center gap-1.5 cursor-pointer group active:scale-95"
                aria-label="Open Watchlist"
              >
                <Heart className="w-4 h-4 text-slate-500 group-hover:text-red-500 transition-colors shrink-0" />
                <span className="hidden 2xl:inline font-semibold text-xs whitespace-nowrap">Watchlist</span>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-[10px] font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-slate-200">
                  {watchlistCount}
                </span>
              </button>

              <button
                onClick={() => openDrawer('cart')}
                title="Open Shopping Cart"
                className="h-9 px-2 xl:px-2.5 rounded-full hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-all duration-150 flex items-center gap-1.5 cursor-pointer group active:scale-95"
                aria-label="Open Shopping Cart"
              >
                <ShoppingCart className="w-4 h-4 text-slate-500 group-hover:text-ebayBlue transition-colors shrink-0" />
                <span className="hidden 2xl:inline font-semibold text-xs whitespace-nowrap">Cart</span>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-[10px] font-bold rounded-full bg-ebayRed text-white shadow-2xs">
                  {cartCount}
                </span>
              </button>
            </div>

            {/* Divider */}
            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            {/* Seller CTA & User Authentication */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={openSellModal}
                className="hidden sm:inline-flex items-center gap-1 h-9 px-2.5 xl:px-3.5 rounded-full text-xs font-bold text-ebayBlue bg-blue-50 hover:bg-blue-100 border border-blue-200/80 transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-95 shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Sell</span>
              </button>

              {mounted && user ? (
                <div className="flex items-center gap-1.5">
                  <div className="hidden sm:flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200/60 whitespace-nowrap">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>Hi, {user.name.split(' ')[0]}</span>
                  </div>
                  <button
                    onClick={() => {
                      signOut();
                      showToast('Signed out successfully.', 'info');
                    }}
                    title="Sign out"
                    className="h-9 w-9 rounded-full flex items-center justify-center text-slate-500 hover:text-ebayRed hover:bg-red-50 border border-transparent hover:border-red-100 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openAuthModal('signin')}
                    className="hidden sm:inline-flex items-center h-9 px-2.5 xl:px-3 rounded-full text-xs font-bold text-slate-700 hover:text-ebayBlue hover:bg-slate-100 transition-all duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => openAuthModal('register')}
                    className="h-9 px-3 xl:px-4 rounded-full text-xs font-bold text-white bg-ebayBlue hover:bg-ebayBlueHover shadow-xs hover:shadow transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-95 shrink-0"
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Mobile Hamburger Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden h-9 w-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
                aria-label="Toggle navigation"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-3 pt-3 border-t border-gray-200 space-y-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === '/categories' && pathname?.startsWith('/category'));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-semibold transition ${isActive
                    ? 'bg-blue-50 text-ebayBlue font-bold'
                    : 'text-gray-700 hover:bg-slate-100'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="sm:hidden pt-2 mt-2 border-t border-gray-100 flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openAuthModal('signin');
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-700 hover:bg-slate-100"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={toggleCurrency}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
              >
                <span>{currency === 'USD' ? '$ USD' : '₹ INR'}</span>
                <ArrowLeftRight className="w-3 h-3 text-slate-400" />
              </button>
            </div>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openSellModal();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-ebayBlue hover:bg-blue-50"
            >
              + Sell on oemeasy
            </button>
          </nav>
        )}
      </div>

      {/* ==================== ROW 2: SEARCH BAR (EXACT MATCH TO REFERENCE SCREENSHOT) ==================== */}
      <div className="bg-white border-t border-gray-200 py-2.5">
        <div className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <form
            onSubmit={handleSearchSubmit}
            className="w-full flex items-center gap-2.5 sm:gap-3"
          >
            {/* Search Input Box with Category Dropdown */}
            <div className="flex-1 flex items-center border-2 border-gray-800 rounded-full bg-white overflow-hidden focus-within:ring-2 focus-within:ring-blue-300 focus-within:border-ebayBlue transition shadow-2xs">
              {/* Search Icon */}
              <div className="pl-3.5 pr-1 text-gray-400 shrink-0">
                <Search className="w-5 h-5" />
              </div>

              {/* Input */}
              <input
                type="text"
                value={localSearch}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  setSearchQuery(e.target.value);
                }}
                placeholder="Search by Part Number (MPN), Brand, or Product (e.g. S7-1200, Fluke 87V, MCB)..."
                className="w-full py-2.5 px-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none bg-transparent"
              />

              {/* Clear 'X' Button */}
              {localSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="px-2 text-gray-400 hover:text-gray-700 cursor-pointer shrink-0"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Category Dropdown inside Search Bar */}
              <div className="hidden md:block border-l border-gray-300 shrink-0">
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as Category | 'All');
                  }}
                  className="py-2.5 pl-3 pr-7 text-xs font-medium text-gray-700 bg-transparent focus:outline-none cursor-pointer"
                  aria-label="Filter by category"
                >
                  <option value="All">All Categories</option>
                  <option value="Electrical Equipment & Supplies">
                    Electrical Equipment &amp; Supplies
                  </option>
                  <option value="Industrial Automation & Motion Control">
                    Industrial Automation &amp; Motion Control
                  </option>
                  <option value="Test & Measurement">
                    Test &amp; Measurement
                  </option>
                </select>
              </div>
            </div>

            {/* Classic Blue Search Button */}
            <button
              type="submit"
              className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold px-7 py-2.5 rounded-full text-sm transition shadow-sm active:scale-[0.99] whitespace-nowrap cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* ==================== ROW 3: CATEGORY PILLS (CATEGORY PAGES ONLY) ==================== */}
      {!hideCategoryPills && (
        <nav className="bg-white border-t border-gray-200">
          <div className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2 text-xs sm:text-sm no-scrollbar">
              <button
                onClick={() => handleCategoryNav('All')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer ${category === 'All' && buyingFormat === 'All'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                All Industrial
              </button>

              <button
                onClick={() => handleCategoryNav('Electrical Equipment & Supplies')}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${category === 'Electrical Equipment & Supplies'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                ⚡ Electrical Equipment &amp; Supplies
              </button>

              <button
                onClick={() => handleCategoryNav('Industrial Automation & Motion Control')}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${category === 'Industrial Automation & Motion Control'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                ⚙️ Industrial Automation &amp; Motion Control
              </button>

              <button
                onClick={() => handleCategoryNav('Test & Measurement')}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${category === 'Test & Measurement'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                📊 Test &amp; Measurement
              </button>

              <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block shrink-0" />

              <button
                onClick={() => handleCategoryNav(category, 'Auction')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer ${buyingFormat === 'Auction'
                  ? 'bg-amber-800 text-white'
                  : 'text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                  }`}
              >
                🔨 Live Auctions
              </button>

              <button
                onClick={() => handleCategoryNav(category, 'Make an Offer')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer ${buyingFormat === 'Make an Offer'
                  ? 'bg-emerald-800 text-white'
                  : 'text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200'
                  }`}
              >
                🤝 Make an Offer
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
