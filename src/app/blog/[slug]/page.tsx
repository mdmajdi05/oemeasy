'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { BLOG_ARTICLES } from '@/data/blog-content';
import { BlogArticleView } from '@/features/blog/components/blog-article-view';

// Modals & Drawers
import { ProductDetailModal } from '@/features/products/components/product-detail-modal';
import { CartDrawer } from '@/features/cart/components/cart-drawer';
import { WatchlistDrawer } from '@/features/watchlist/components/watchlist-drawer';
import { SellModal } from '@/features/seller/components/sell-modal';
import { AuthModal } from '@/features/auth/components/auth-modal';

export default function BlogArticlePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      <BlogArticleView article={article} />

      <ProductDetailModal />
      <CartDrawer />
      <WatchlistDrawer />
      <SellModal />
      <AuthModal />

      <Footer />
    </div>
  );
}
