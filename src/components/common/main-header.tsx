'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/common/brand-logo';
import { CATEGORY_DIVISIONS, CategoryDivision } from '@/data/categories-content';
import { OEM_BRANDS } from '@/data/brands-content';
import { categoryHref } from '@/lib/category-routes';
import { useIsHydrated } from '@/lib/use-is-hydrated';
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
  User,
  LogOut,
  Menu,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Package,
  Zap,
  Cpu,
  Gauge,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Categories', href: '/category' },
  { label: 'About Us', href: '/about' },
  { label: 'Brands', href: '/brands' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

const DIVISION_ICON_MAP: Record<CategoryDivision['iconName'], React.ElementType> = {
  zap: Zap,
  cpu: Cpu,
  gauge: Gauge,
};

const LEADING_BRANDS = OEM_BRANDS.slice(0, 8);

export function MainHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHydrated = useIsHydrated();
  const [productsMenuPath, setProductsMenuPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const isProductsMenuOpen = productsMenuPath === pathname;
  const isMobileMenuOpen = mobileMenuPath === pathname;

  const setIsProductsMenuOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setProductsMenuPath((prev) => {
      const resolved =
        typeof next === 'function' ? next(prev === pathname) : next;
      return resolved ? pathname : null;
    });
  };

  const setIsMobileMenuOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setMobileMenuPath((prev) => {
      const resolved =
        typeof next === 'function' ? next(prev === pathname) : next;
      return resolved ? pathname : null;
    });
  };

  const closeMenuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const laptopMenuRef = useRef<HTMLDivElement>(null);

  const {
    category,
    setCategory,
    setBuyingFormat,
    buyingFormat,
    searchQuery,
    setSearchQuery,
    resetFilters,
  } = useFilterStore();

  const { openAuthModal, openSellModal, openDrawer, showToast } = useUIStore();
  const { user, signOut } = useAuthStore();
  const { currency, toggleCurrency } = useCurrencyStore();
  const { getCount: getWatchlistCount } = useWatchlistStore();
  const { getTotalItems: getCartTotalItems } = useCartStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsMenuPath(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopMenuRef.current &&
        !desktopMenuRef.current.contains(target) &&
        laptopMenuRef.current &&
        !laptopMenuRef.current.contains(target)
      ) {
        setProductsMenuPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeMenuTimerRef.current) {
        clearTimeout(closeMenuTimerRef.current);
      }
    };
  }, []);

  const openProductsMenu = () => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
    setIsProductsMenuOpen(true);
  };

  const scheduleCloseProductsMenu = () => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
    }
    closeMenuTimerRef.current = setTimeout(() => {
      setIsProductsMenuOpen(false);
    }, 180);
  };

  const hideCategoryPills =
    pathname === '/' ||
    pathname === '/category' ||
    pathname?.startsWith('/about') ||
    pathname?.startsWith('/brands') ||
    pathname?.startsWith('/blog') ||
    pathname?.startsWith('/contact');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetUrl = categoryHref(category);
    const isOnCatalogView =
      pathname?.startsWith('/products') || pathname?.startsWith('/category/');

    if (searchQuery.trim()) {
      showToast(`Showing results for "${searchQuery}"`, 'info');
    }

    if (!isOnCatalogView) {
      router.push(targetUrl);
      return;
    }

    if (pathname !== targetUrl) {
      router.push(targetUrl);
    } else {
      document
        .getElementById('marketplaceSection')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    showToast('Search query cleared', 'info');
  };

  const handleCategoryNav = (
    cat: Category | 'All',
    format: BuyingFormat | 'All' = 'All'
  ) => {
    setCategory(cat);
    setBuyingFormat(format);

    const targetUrl = categoryHref(cat);
    const isOnCatalogView =
      pathname?.startsWith('/products') || pathname?.startsWith('/category/');
    if (!isOnCatalogView || pathname !== targetUrl) {
      router.push(targetUrl);
    } else {
      document
        .getElementById('marketplaceSection')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isNavActive = (href: string) =>
    pathname === href ||
    (href === '/products' &&
      (pathname?.startsWith('/products') || pathname?.startsWith('/product/'))) ||
    (href === '/category' && pathname?.startsWith('/category'));

  const renderProductsDropdownPanel = () => (
    <div
      role="menu"
      aria-label="Products catalog navigation"
      onMouseEnter={openProductsMenu}
      onMouseLeave={scheduleCloseProductsMenu}
      className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[720px] max-w-[94vw]"
    >
      <div className="bg-white rounded-2xl border border-gray-200/95 shadow-2xl p-6 grid grid-cols-12 gap-6 text-left">
        {/* Left: Browse by Category */}
        <div className="col-span-6 space-y-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-gray-100">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
              Browse by Category
            </span>
            <Link
              href="/category"
              onClick={() => setIsProductsMenuOpen(false)}
              className="text-[11px] font-bold text-ebayBlue hover:underline"
            >
              All Categories
            </Link>
          </div>

          <div className="space-y-1">
            <Link
              href="/products"
              onClick={() => {
                resetFilters();
                setIsProductsMenuOpen(false);
              }}
              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-blue-50/70 transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-ebayBlue flex items-center justify-center shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-slate-900 group-hover:text-ebayBlue truncate">
                  All Industrial Products
                </div>
                <div className="text-[10px] text-gray-500 truncate">
                  Complete live SKU catalog
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-ebayBlue shrink-0" />
            </Link>

            {CATEGORY_DIVISIONS.map((division) => {
              const Icon = DIVISION_ICON_MAP[division.iconName];
              return (
                <Link
                  key={division.id}
                  href={`/category/${division.slug}`}
                  onClick={() => {
                    resetFilters();
                    setCategory(division.categoryKey);
                    setIsProductsMenuOpen(false);
                  }}
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-blue-50/70 transition group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100 text-slate-700 group-hover:text-ebayBlue flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 group-hover:text-ebayBlue truncate">
                      {division.name}
                    </div>
                    <div className="text-[10px] text-gray-500 truncate">
                      {division.accentBadge}
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-ebayBlue shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right: Leading Brands */}
        <div className="col-span-6 border-l border-gray-100 pl-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-1.5 border-b border-gray-100 mb-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                Leading Brands
              </span>
              <Link
                href="/brands"
                onClick={() => setIsProductsMenuOpen(false)}
                className="text-[11px] font-bold text-ebayBlue hover:underline"
              >
                All {OEM_BRANDS.length} Brands
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {LEADING_BRANDS.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  onClick={() => setIsProductsMenuOpen(false)}
                  className="px-2.5 py-2 rounded-xl border border-transparent hover:border-blue-100 hover:bg-blue-50/60 transition group"
                >
                  <div className="text-xs font-bold text-slate-900 group-hover:text-ebayBlue truncate">
                    {brand.name}
                  </div>
                  <div className="text-[10px] text-gray-500 truncate">
                    {brand.category}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/brands"
            onClick={() => setIsProductsMenuOpen(false)}
            className="mt-3 pt-2.5 border-t border-gray-100 inline-flex items-center justify-between text-xs font-bold text-ebayBlue hover:underline"
          >
            <span>Explore all {OEM_BRANDS.length} verified OEM brands</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );

  const activeCurrencyLabel =
    isHydrated && currency === 'INR' ? '₹ INR' : '$ USD';
  const watchlistCount = isHydrated ? getWatchlistCount() : 0;
  const cartCount = isHydrated ? getCartTotalItems() : 0;
  const activeUser = isHydrated ? user : null;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs w-full overflow-x-clip">
      {/* ==================== ROW 1: PRIMARY TOP BAR ==================== */}
      <div className="max-w-[1560px] w-full mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3 xl:gap-5 min-w-0">
          {/* Left: Responsive Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              onClick={resetFilters}
              className="inline-flex items-center shrink-0 transition-transform active:scale-95"
            >
              <span className="sm:hidden">
                <BrandLogo size="sm" />
              </span>
              <span className="hidden sm:inline-flex">
                <BrandLogo size="md" />
              </span>
            </Link>
            <span className="hidden 2xl:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-500 border border-slate-200/80 whitespace-nowrap">
              Industrial B2B
            </span>
          </div>

          {/* Center: Desktop Pill Bar (1280px+ xl so buttons never squeeze on 1024px lg) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center justify-center flex-1 min-w-0"
          >
            <div
              ref={desktopMenuRef}
              className="relative flex items-center gap-1 p-1 bg-slate-100/80 hover:bg-slate-100 rounded-full border border-slate-200/80 transition-all duration-200 shadow-2xs"
            >
              {NAV_LINKS.map((link) => {
                if (link.href === '/products') {
                  return (
                    <div
                      key={link.href}
                      onMouseEnter={openProductsMenu}
                      onMouseLeave={scheduleCloseProductsMenu}
                      className="flex items-center"
                    >
                      <div
                        className={`inline-flex items-center rounded-full transition-all duration-150 ${isNavActive(link.href)
                          ? 'bg-white text-ebayBlue shadow-xs font-bold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 font-semibold'
                          }`}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsProductsMenuOpen(false)}
                          className="pl-3.5 pr-1 py-1.5 text-[13px] whitespace-nowrap"
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setIsProductsMenuOpen((prev) => !prev)
                          }
                          aria-expanded={isProductsMenuOpen}
                          aria-label="Toggle products categories and brands menu"
                          className="pr-2.5 pl-0.5 py-1.5 rounded-r-full cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-150 ${isProductsMenuOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${isNavActive(link.href)
                      ? 'bg-white text-ebayBlue shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {isProductsMenuOpen && renderProductsDropdownPanel()}
            </div>
          </nav>

          {/* Right: Currency, Watchlist, Cart, Sell, Auth & Mobile Hamburger */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Currency Switcher */}
            <button
              type="button"
              onClick={toggleCurrency}
              title="Switch Currency (USD / INR)"
              className="hidden sm:inline-flex h-9 px-2.5 xl:px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 font-bold text-slate-700 text-xs transition-all duration-150 items-center gap-1 cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap"
            >
              <span>{activeCurrencyLabel}</span>
              <ArrowLeftRight className="w-3 h-3 text-slate-400" />
            </button>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            {/* Buyer Tools: Watchlist & Cart */}
            <div className="flex items-center gap-0.5 sm:gap-1">
              <button
                type="button"
                onClick={() => openDrawer('watchlist')}
                title="Open Watchlist"
                className="h-8 sm:h-9 px-1.5 sm:px-2 xl:px-2.5 rounded-full hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-all duration-150 flex items-center gap-1 sm:gap-1.5 cursor-pointer group active:scale-95"
                aria-label="Open Watchlist"
              >
                <Heart className="w-4 h-4 text-slate-500 group-hover:text-red-500 transition-colors shrink-0" />
                <span className="hidden 2xl:inline font-semibold text-xs whitespace-nowrap">
                  Watchlist
                </span>
                <span className="inline-flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-4.5 sm:h-5 px-1 text-[10px] font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-slate-200">
                  {watchlistCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => openDrawer('cart')}
                title="Open Shopping Cart"
                className="h-8 sm:h-9 px-1.5 sm:px-2 xl:px-2.5 rounded-full hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-all duration-150 flex items-center gap-1 sm:gap-1.5 cursor-pointer group active:scale-95"
                aria-label="Open Shopping Cart"
              >
                <ShoppingCart className="w-4 h-4 text-slate-500 group-hover:text-ebayBlue transition-colors shrink-0" />
                <span className="hidden 2xl:inline font-semibold text-xs whitespace-nowrap">
                  Cart
                </span>
                <span className="inline-flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-4.5 sm:h-5 px-1 text-[10px] font-bold rounded-full bg-ebayRed text-white shadow-2xs">
                  {cartCount}
                </span>
              </button>
            </div>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            {/* Seller CTA & User Authentication */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={openSellModal}
                className="hidden sm:inline-flex items-center gap-1 h-9 px-2.5 xl:px-3.5 rounded-full text-xs font-bold text-ebayBlue bg-blue-50 hover:bg-blue-100 border border-blue-200/80 transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-95 shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Sell</span>
              </button>

              {activeUser ? (
                <div className="flex items-center gap-1.5">
                  <div className="hidden sm:flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200/60 whitespace-nowrap">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>Hi, {activeUser.name.split(' ')[0]}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      showToast('Signed out successfully.', 'info');
                    }}
                    title="Sign out"
                    aria-label="Sign out"
                    className="h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-slate-500 hover:text-ebayRed hover:bg-red-50 border border-transparent hover:border-red-100 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openAuthModal('signin')}
                    className="hidden sm:inline-flex items-center h-9 px-2.5 xl:px-3 rounded-full text-xs font-bold text-slate-700 hover:text-ebayBlue hover:bg-slate-100 transition-all duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('register')}
                    className="h-8 sm:h-9 px-2.5 sm:px-3.5 xl:px-4 rounded-full text-[11px] sm:text-xs font-bold text-white bg-ebayBlue hover:bg-ebayBlueHover shadow-xs hover:shadow transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-95 shrink-0"
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Mobile / Tablet Hamburger Toggle (< 1024px) */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="lg:hidden h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
                aria-label="Toggle navigation"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tablet/Laptop Nav Strip (1024px - 1279px) so nav & Register both stay spacious */}
        <nav
          aria-label="Laptop navigation"
          className="hidden lg:flex xl:hidden items-center justify-center pt-2.5 mt-2.5 border-t border-gray-100"
        >
          <div
            ref={laptopMenuRef}
            className="relative flex items-center gap-1 p-1 bg-slate-100/80 rounded-full border border-slate-200/80 shadow-2xs"
          >
            {NAV_LINKS.map((link) => {
              if (link.href === '/products') {
                return (
                  <div
                    key={link.href}
                    onMouseEnter={openProductsMenu}
                    onMouseLeave={scheduleCloseProductsMenu}
                    className="flex items-center"
                  >
                    <div
                      className={`inline-flex items-center rounded-full transition-all ${isNavActive(link.href)
                        ? 'bg-white text-ebayBlue shadow-xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 font-semibold'
                        }`}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsProductsMenuOpen(false)}
                        className="pl-3.5 pr-1 py-1 text-xs whitespace-nowrap"
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setIsProductsMenuOpen((prev) => !prev)
                        }
                        aria-expanded={isProductsMenuOpen}
                        aria-label="Toggle products categories and brands menu"
                        className="pr-2.5 pl-0.5 py-1 rounded-r-full cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-150 ${isProductsMenuOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${isNavActive(link.href)
                    ? 'bg-white text-ebayBlue shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {isProductsMenuOpen && renderProductsDropdownPanel()}
          </div>
        </nav>

        {/* Mobile / Tablet Dropdown Menu (< 1024px) */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden mt-3 pt-3 border-t border-gray-200 space-y-2"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {NAV_LINKS.map((link) => {
                if (link.href === '/products') {
                  return (
                    <div
                      key={link.href}
                      className={`flex items-center justify-between rounded-xl overflow-hidden ${isNavActive(link.href)
                        ? 'bg-blue-50 text-ebayBlue font-bold border border-blue-200/70'
                        : 'text-gray-700 bg-slate-50'
                        }`}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex-1 px-3 py-2 text-xs sm:text-sm font-semibold hover:bg-slate-100/80 transition"
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                        aria-expanded={isMobileProductsOpen}
                        aria-label="Expand products submenu"
                        className="px-2.5 py-2 hover:bg-slate-200/60 transition cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${isMobileProductsOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition text-center sm:text-left ${isNavActive(link.href)
                      ? 'bg-blue-50 text-ebayBlue font-bold border border-blue-200/70'
                      : 'text-gray-700 bg-slate-50 hover:bg-slate-100'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {isMobileProductsOpen && (
              <div className="bg-slate-50 rounded-xl border border-gray-200/80 p-3 space-y-3">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5">
                    Browse by Category
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORY_DIVISIONS.map((division) => (
                      <Link
                        key={division.id}
                        href={`/category/${division.slug}`}
                        onClick={() => {
                          resetFilters();
                          setCategory(division.categoryKey);
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-xs font-semibold bg-white border border-gray-200 px-2.5 py-1 rounded-lg text-slate-700 hover:text-ebayBlue"
                      >
                        {division.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5">
                    Leading Brands
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {LEADING_BRANDS.map((brand) => (
                      <Link
                        key={brand.slug}
                        href={`/brands/${brand.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-xs font-semibold bg-white border border-gray-200 px-2.5 py-1 rounded-lg text-slate-700 hover:text-ebayBlue"
                      >
                        {brand.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Mobile-only Quick Actions (< 640px) */}
            <div className="sm:hidden pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
              {!activeUser && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openAuthModal('signin');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-bold text-gray-700 hover:bg-slate-200 cursor-pointer"
                >
                  Sign in
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openSellModal();
                }}
                className="px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200/80 text-xs font-bold text-ebayBlue hover:bg-blue-100 cursor-pointer"
              >
                + Sell on OEMeasy
              </button>

              <button
                type="button"
                onClick={toggleCurrency}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 ml-auto cursor-pointer"
              >
                <span>{activeCurrencyLabel}</span>
                <ArrowLeftRight className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          </nav>
        )}
      </div>

      {/* ==================== ROW 2: SEARCH BAR ==================== */}
      <div className="bg-white border-t border-gray-200 py-2 sm:py-2.5">
        <div className="max-w-[1560px] w-full mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10">
          <form
            onSubmit={handleSearchSubmit}
            className="w-full flex items-center gap-2 sm:gap-3 min-w-0"
          >
            {/* Search Input Box with Category Dropdown */}
            <div className="flex-1 min-w-0 flex items-center border-2 border-gray-800 rounded-full bg-white overflow-hidden focus-within:ring-2 focus-within:ring-blue-300 focus-within:border-ebayBlue transition shadow-2xs">
              <div className="pl-3 sm:pl-3.5 pr-1 text-gray-400 shrink-0">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Part No. (MPN), Brand, or Product..."
                className="w-full min-w-0 py-2 sm:py-2.5 px-1.5 sm:px-2 text-xs sm:text-sm text-gray-900 placeholder-gray-500 focus:outline-none bg-transparent"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="px-2 text-gray-400 hover:text-gray-700 cursor-pointer shrink-0"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Category Dropdown inside Search Bar (Tablet+) */}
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

            <button
              type="submit"
              className="bg-ebayBlue hover:bg-ebayBlueHover text-white font-semibold px-4 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm transition shadow-sm active:scale-[0.99] whitespace-nowrap cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* ==================== ROW 3: CATEGORY PILLS (CATEGORY PAGES ONLY) ==================== */}
      {!hideCategoryPills && (
        <nav className="bg-white border-t border-gray-200">
          <div className="max-w-[1560px] w-full mx-auto px-3 sm:px-5 lg:px-6 2xl:px-10">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-2 text-xs sm:text-sm no-scrollbar">
              <button
                type="button"
                onClick={() => handleCategoryNav('All')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${category === 'All' && buyingFormat === 'All'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                All Industrial
              </button>

              <button
                type="button"
                onClick={() => handleCategoryNav('Electrical Equipment & Supplies')}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer shrink-0 ${category === 'Electrical Equipment & Supplies'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                ⚡ Electrical Equipment &amp; Supplies
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCategoryNav('Industrial Automation & Motion Control')
                }
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer shrink-0 ${category === 'Industrial Automation & Motion Control'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                ⚙️ Industrial Automation &amp; Motion Control
              </button>

              <button
                type="button"
                onClick={() => handleCategoryNav('Test & Measurement')}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer shrink-0 ${category === 'Test & Measurement'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                📊 Test &amp; Measurement
              </button>

              <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block shrink-0" />

              <button
                type="button"
                onClick={() => handleCategoryNav(category, 'Auction')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${buyingFormat === 'Auction'
                  ? 'bg-amber-800 text-white'
                  : 'text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                  }`}
              >
                🔨 Live Auctions
              </button>

              <button
                type="button"
                onClick={() => handleCategoryNav(category, 'Make an Offer')}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${buyingFormat === 'Make an Offer'
                  ? 'bg-emerald-800 text-white'
                  : 'text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200'
                  }`}
              >
                Make an Offer
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
