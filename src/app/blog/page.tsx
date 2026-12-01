'use client';

import React, { useState, useMemo } from 'react';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { BLOG_ARTICLES, BlogCategory } from '@/data/blog-content';
import { BlogHeader } from '@/features/blog/components/blog-header';
import { FeaturedPostCard } from '@/features/blog/components/featured-post-card';
import { BlogGrid } from '@/features/blog/components/blog-grid';
import { BlogNewsletter } from '@/features/blog/components/blog-newsletter';
import { SearchX } from 'lucide-react';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      if (selectedCategory !== 'All' && article.category !== selectedCategory) {
        return false;
      }

      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase().trim();

      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.relatedMpns.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchTerm]);

  const showSpotlight =
    selectedCategory === 'All' &&
    !searchTerm.trim() &&
    filteredArticles.some((a) => a.featured);

  const featuredArticle = showSpotlight
    ? filteredArticles.find((a) => a.featured)
    : undefined;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* Architectural Blog Header & Filters */}
      <BlogHeader
        totalArticles={BLOG_ARTICLES.length}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {/* Featured Spotlight */}
        {featuredArticle && <FeaturedPostCard article={featuredArticle} />}

        {/* Articles Grid or Empty State */}
        {gridArticles.length > 0 ? (
          <BlogGrid articles={gridArticles} />
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-gray-200 p-12 text-center my-6">
            <SearchX className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <h3 className="text-base font-extrabold text-slate-900">
              No Matching Engineering Guides Found
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
              No articles matched &ldquo;{searchTerm}&rdquo;. Try searching for
              PLC, MCB, NIST, VFD, or reset the topic filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchTerm('');
              }}
              className="mt-4 inline-flex items-center px-5 py-2 rounded-full border-2 border-ebayBlue text-ebayBlue hover:bg-ebayBlue hover:text-white text-xs font-bold transition cursor-pointer"
            >
              Reset Blog Filters
            </button>
          </div>
        )}

        {/* MRO Engineering Digest Subscription */}
        <BlogNewsletter />
      </main>

      {/* Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
