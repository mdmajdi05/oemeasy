import type { Metadata } from 'next';
import { CONTACT_DETAILS, CONTACT_OFFICES } from '@/data/contact-content';
import { BlogArticle } from '@/data/blog-content';
import { FaqItem } from '@/data/home-content';
import { Product } from '@/types';

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://oemeasy.com';

export const SITE_CONFIG = {
  name: 'OEMeasy.com',
  legalName: 'OEMeasy.com Industrial Marketplace',
  baseUrl: rawSiteUrl.replace(/\/+$/, ''),
  description:
    'B2B & B2C Industrial Marketplace for verified electrical switchgear, PLCs, servo drives, factory automation spares, and NIST-calibrated test & measurement equipment.',
  email: CONTACT_DETAILS.primaryEmail,
  phone: CONTACT_DETAILS.phoneDisplay,
  offices: CONTACT_OFFICES,
};

/** Builds an absolute canonical URL for metadata, sitemaps, and JSON-LD schemas. */
export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/'
    ? SITE_CONFIG.baseUrl
    : `${SITE_CONFIG.baseUrl}${normalized}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

/** Generates consistent Next.js Metadata (title, canonical, OpenGraph, Twitter) per route. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
}: PageMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.baseUrl,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.phone,
        email: SITE_CONFIG.email,
        contactType: 'sales',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    address: SITE_CONFIG.offices.map((office) => ({
      '@type': 'PostalAddress',
      streetAddress: office.address,
      addressCountry: office.id === 'india-office' ? 'IN' : 'AE',
    })),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.baseUrl}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function buildArticleSchema(article: BlogArticle) {
  const parsedDate = Date.parse(article.publishedAt);
  const isoDate = Number.isNaN(parsedDate)
    ? new Date().toISOString()
    : new Date(parsedDate).toISOString();

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    author: {
      '@type': 'Person',
      name: article.author,
      jobTitle: article.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.baseUrl,
    },
  };
}

import { productHref } from '@/lib/product-routes';

function toProductSchemaFields(product: Product) {
  return {
    '@type': 'Product',
    name: product.title,
    mpn: product.mpn,
    sku: product.mpn,
    url: absoluteUrl(productHref(product)),
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    category: product.category,
    description: product.datasheet,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: product.price.toFixed(2),
      availability: 'https://schema.org/InStock',
      itemCondition: product.condition.includes('New')
        ? 'https://schema.org/NewCondition'
        : 'https://schema.org/RefurbishedCondition',
      url: absoluteUrl(productHref(product)),
    },
  };
}

export function buildProductSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    ...toProductSchemaFields(product),
  };
}

export function buildProductItemListSchema(products: Product[], listName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: toProductSchemaFields(product),
    })),
  };
}

export function buildCategoryDirectorySchema(
  categories: { name: string; description: string; slug: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Industrial Hardware Categories & Engineering Divisions',
    url: absoluteUrl('/category'),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: categories.length,
      itemListElement: categories.map((category, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: category.name,
        description: category.description,
        url: absoluteUrl(`/category/${category.slug}`),
      })),
    },
  };
}
