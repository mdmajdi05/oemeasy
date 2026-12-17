import fs from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import sitemap from '@/app/sitemap';
import {
  SITE_CONFIG,
  absoluteUrl,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildCategoryDirectorySchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebSiteSchema,
} from '@/lib/seo';
import { BLOG_ARTICLES } from '@/lib/blog-data';
import { OEM_BRANDS } from '@/lib/brands-data';
import { CATEGORY_DIVISIONS } from '@/lib/categories-data';
import { FAQ_ITEMS } from '@/lib/home-data';
import { INITIAL_PRODUCTS } from '@/lib/products-data';
import { productHref, productToSlug } from '@/lib/product-routes';

// Reuse real exported metadata and generateMetadata from layouts that have no CSS side-effects
import { metadata as aboutMetadata } from '@/app/about/layout';
import { metadata as blogMetadata } from '@/app/blog/layout';
import { metadata as brandsMetadata } from '@/app/brands/layout';
import { metadata as contactMetadata } from '@/app/contact/layout';
import { metadata as htmlSitemapMetadata } from '@/app/html-sitemap/layout';
import { metadata as notFoundMetadata } from '@/app/not-found';
import { generateMetadata as generateBlogSlugMetadata } from '@/app/blog/[slug]/layout';
import { generateMetadata as generateBrandSlugMetadata } from '@/app/brands/[slug]/layout';
import { generateMetadata as generateCategorySlugMetadata } from '@/app/category/[slug]/layout';
import { generateMetadata as generateProductSlugMetadata } from '@/app/product/[slug]/layout';

import type {
  SeoAuditReport,
  SeoHealthStatus,
  SeoIssueItem,
  SeoPageType,
  SeoRouteRecord,
  SeoSchemaUsage,
  TechnicalSeoInfo,
} from '@/types/seo-audit.types';

const APP_DIR = path.join(process.cwd(), 'src', 'app');

async function readAppSource(relPath: string): Promise<string> {
  try {
    return await fs.readFile(path.join(APP_DIR, relPath), 'utf-8');
  } catch {
    return '';
  }
}

function extractSchemasFromSource(source: string): string[] {
  const found: string[] = [];
  if (source.includes('buildOrganizationSchema')) found.push('Organization');
  if (source.includes('buildWebSiteSchema')) found.push('WebSite');
  if (source.includes('buildBreadcrumbSchema')) found.push('BreadcrumbList');
  if (source.includes('buildFaqSchema')) found.push('FAQPage');
  if (source.includes('buildCategoryDirectorySchema')) found.push('CollectionPage');
  if (source.includes('buildArticleSchema')) found.push('BlogPosting');
  if (source.includes('buildProductSchema') || source.includes('buildProductItemListSchema')) {
    found.push('Product');
  }
  return Array.from(new Set(found));
}

function extractBuildPageMetadataLiteral(source: string): Metadata | null {
  const titleMatch = source.match(/buildPageMetadata\(\s*\{[\s\S]*?title:\s*'([^']+)'/);
  const descMatch = source.match(
    /buildPageMetadata\(\s*\{[\s\S]*?description:\s*(?:\n\s*)?'([^']+)'/
  );
  const pathMatch = source.match(/buildPageMetadata\(\s*\{[\s\S]*?path:\s*'([^']+)'/);
  const kwBlockMatch = source.match(/keywords:\s*\[([\s\S]*?)\]/);

  if (!titleMatch || !descMatch || !pathMatch) return null;

  const keywords = kwBlockMatch
    ? Array.from(kwBlockMatch[1].matchAll(/'([^']+)'/g)).map((m) => m[1])
    : undefined;

  return buildPageMetadata({
    title: titleMatch[1],
    description: descMatch[1],
    path: pathMatch[1],
    keywords,
  });
}

function formatTitle(titleField: Metadata['title']): string | null {
  if (!titleField) return null;
  if (typeof titleField === 'string') return titleField;
  if (typeof titleField === 'object' && 'default' in titleField && titleField.default) {
    return String(titleField.default);
  }
  if (typeof titleField === 'object' && 'absolute' in titleField && titleField.absolute) {
    return String(titleField.absolute);
  }
  return null;
}

function formatRobots(robotsField: Metadata['robots']): {
  robotsText: string;
  isIndexable: boolean;
} {
  if (!robotsField) {
    return { robotsText: 'index, follow (default)', isIndexable: true };
  }
  if (typeof robotsField === 'string') {
    const noindex = robotsField.toLowerCase().includes('noindex');
    return { robotsText: robotsField, isIndexable: !noindex };
  }
  const indexVal = robotsField.index !== false;
  const followVal = robotsField.follow !== false;
  return {
    robotsText: `${indexVal ? 'index' : 'noindex'}, ${followVal ? 'follow' : 'nofollow'}`,
    isIndexable: indexVal,
  };
}

function extractOgImage(og: Metadata['openGraph']): string | null {
  if (!og || !('images' in og) || !og.images) return null;
  const imgs = Array.isArray(og.images) ? og.images : [og.images];
  const first = imgs[0];
  if (!first) return null;
  if (typeof first === 'string') return first;
  if (first instanceof URL) return first.toString();
  if (typeof first === 'object' && 'url' in first) return String(first.url);
  return null;
}

function extractTwitterCard(tw: Metadata['twitter']): string | null {
  if (!tw || typeof tw !== 'object') return null;
  if ('card' in tw && tw.card) return String(tw.card);
  return null;
}

function extractKeywords(kw: Metadata['keywords']): string[] {
  if (!kw) return [];
  if (Array.isArray(kw)) return kw.map(String);
  return String(kw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

interface RawRouteInput {
  url: string;
  slug: string;
  pageType: SeoPageType;
  sourceFile: string;
  isDynamic: boolean;
  metadataSource: SeoRouteRecord['metadataSource'];
  metadata: Metadata | null;
  globalSchemas: string[];
  routeSchemas: string[];
  redirectTarget?: string;
}

export async function buildSeoAuditReport(): Promise<SeoAuditReport> {
  // 1. Read technical & layout sources from disk without importing client UI/CSS modules
  const [
    rootLayoutSrc,
    homePageSrc,
    productsPageSrc,
    categoryPageSrc,
    brandsLayoutSrc,
    brandsSlugLayoutSrc,
    aboutLayoutSrc,
    blogLayoutSrc,
    blogSlugLayoutSrc,
    contactLayoutSrc,
    htmlSitemapLayoutSrc,
    categorySlugLayoutSrc,
    productSlugLayoutSrc,
    llmsRouteSrc,
  ] = await Promise.all([
    readAppSource('layout.tsx'),
    readAppSource('page.tsx'),
    readAppSource('products/page.tsx'),
    readAppSource('category/page.tsx'),
    readAppSource('brands/layout.tsx'),
    readAppSource('brands/[slug]/layout.tsx'),
    readAppSource('about/layout.tsx'),
    readAppSource('blog/layout.tsx'),
    readAppSource('blog/[slug]/layout.tsx'),
    readAppSource('contact/layout.tsx'),
    readAppSource('html-sitemap/layout.tsx'),
    readAppSource('category/[slug]/layout.tsx'),
    readAppSource('product/[slug]/layout.tsx'),
    readAppSource('llms.txt/route.ts'),
  ]);

  // 2. Call real sitemap()
  const sitemapEntries = sitemap();
  const sitemapMap = new Map(
    sitemapEntries.map((entry) => [
      entry.url.replace(SITE_CONFIG.baseUrl, '') || '/',
      entry,
    ])
  );

  // Extract global schemas from root layout
  const globalSchemas = extractSchemasFromSource(rootLayoutSrc);

  // Extract root metadata values safely from src/app/layout.tsx source + SITE_CONFIG
  const rootTitleDefault =
    rootLayoutSrc.match(/default:\s*\n?\s*"([^"]+)"/)?.[1] ?? null;
  const rootTitleTemplate =
    rootLayoutSrc.match(/template:\s*"([^"]+)"/)?.[1] ?? null;
  const googleVerif =
    rootLayoutSrc.match(/google:\s*"([^"]+)"/)?.[1] ?? null;
  const bingVerif =
    rootLayoutSrc.match(/"msvalidate\.01":\s*"([^"]+)"/)?.[1] ?? null;
  const gtmId = rootLayoutSrc.match(/gtm\.js\?id=([A-Z0-9-]+)/)?.[1] ?? null;
  const htmlLang = rootLayoutSrc.match(/lang="([^"]+)"/)?.[1] ?? null;
  const llmsDynamic =
    llmsRouteSrc.match(/export const dynamic\s*=\s*'([^']+)'/)?.[1] ?? null;

  const rootOgImage = absoluteUrl(SITE_CONFIG.defaultOgImage);
  const rootHomeMetadata: Metadata = {
    title: rootTitleDefault || SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    alternates: { canonical: SITE_CONFIG.baseUrl },
    openGraph: {
      title: rootTitleDefault || SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.baseUrl,
      siteName: SITE_CONFIG.name,
      type: 'website',
      images: [{ url: rootOgImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `OEMeasy.com | Verified Industrial OEM Marketplace`,
      description: SITE_CONFIG.description,
      images: [rootOgImage],
    },
  };

  // Extract parsed static metadata for pages that wrap client components
  const productsMetadata = extractBuildPageMetadataLiteral(productsPageSrc);
  const categoryHubMetadata = extractBuildPageMetadataLiteral(categoryPageSrc);

  // 3. Collect all real route records across the website
  const rawRoutes: RawRouteInput[] = [
    {
      url: '/',
      slug: '/',
      pageType: 'Home',
      sourceFile: 'src/app/page.tsx + src/app/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: rootHomeMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(homePageSrc),
    },
    {
      url: '/products',
      slug: 'products',
      pageType: 'Product',
      sourceFile: 'src/app/products/page.tsx',
      isDynamic: false,
      metadataSource: 'static-parsed',
      metadata: productsMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(productsPageSrc),
    },
    {
      url: '/category',
      slug: 'category',
      pageType: 'Category',
      sourceFile: 'src/app/category/page.tsx',
      isDynamic: false,
      metadataSource: 'static-parsed',
      metadata: categoryHubMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(categoryPageSrc),
    },
    {
      url: '/brands',
      slug: 'brands',
      pageType: 'Brand',
      sourceFile: 'src/app/brands/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: brandsMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(brandsLayoutSrc),
    },
    {
      url: '/about',
      slug: 'about',
      pageType: 'About',
      sourceFile: 'src/app/about/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: aboutMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(aboutLayoutSrc),
    },
    {
      url: '/blog',
      slug: 'blog',
      pageType: 'Blog',
      sourceFile: 'src/app/blog/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: blogMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(blogLayoutSrc),
    },
    {
      url: '/contact',
      slug: 'contact',
      pageType: 'Contact',
      sourceFile: 'src/app/contact/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: contactMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(contactLayoutSrc),
    },
    {
      url: '/html-sitemap',
      slug: 'html-sitemap',
      pageType: 'Directory',
      sourceFile: 'src/app/html-sitemap/layout.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: htmlSitemapMetadata,
      globalSchemas,
      routeSchemas: extractSchemasFromSource(htmlSitemapLayoutSrc),
    },
    {
      url: '/categories',
      slug: 'categories',
      pageType: 'Redirect',
      sourceFile: 'src/app/categories/page.tsx',
      isDynamic: false,
      metadataSource: 'redirect-only',
      metadata: null,
      globalSchemas: [],
      routeSchemas: [],
      redirectTarget: '/category',
    },
    {
      url: '/product',
      slug: 'product',
      pageType: 'Redirect',
      sourceFile: 'src/app/product/page.tsx',
      isDynamic: false,
      metadataSource: 'redirect-only',
      metadata: null,
      globalSchemas: [],
      routeSchemas: [],
      redirectTarget: '/products',
    },
    {
      url: '/not-found',
      slug: 'not-found',
      pageType: 'System',
      sourceFile: 'src/app/not-found.tsx',
      isDynamic: false,
      metadataSource: 'exported-metadata',
      metadata: notFoundMetadata,
      globalSchemas,
      routeSchemas: [],
    },
  ];

  // Dynamic category division pages (/category/[slug])
  const catSchemas = extractSchemasFromSource(categorySlugLayoutSrc);
  for (const division of CATEGORY_DIVISIONS) {
    const meta = await generateCategorySlugMetadata({
      params: Promise.resolve({ slug: division.slug }),
    });
    rawRoutes.push({
      url: `/category/${division.slug}`,
      slug: division.slug,
      pageType: 'Category',
      sourceFile: 'src/app/category/[slug]/layout.tsx',
      isDynamic: true,
      metadataSource: 'generateMetadata',
      metadata: meta,
      globalSchemas,
      routeSchemas: catSchemas,
    });
  }

  // Dynamic brand pages (/brands/[slug])
  const brandSchemas = extractSchemasFromSource(brandsSlugLayoutSrc);
  for (const brand of OEM_BRANDS) {
    const meta = await generateBrandSlugMetadata({
      params: Promise.resolve({ slug: brand.slug }),
    });
    rawRoutes.push({
      url: `/brands/${brand.slug}`,
      slug: brand.slug,
      pageType: 'Brand',
      sourceFile: 'src/app/brands/[slug]/layout.tsx',
      isDynamic: true,
      metadataSource: 'generateMetadata',
      metadata: meta,
      globalSchemas,
      routeSchemas: brandSchemas,
    });
  }

  // Dynamic product pages (/product/[slug])
  const prodSchemas = extractSchemasFromSource(productSlugLayoutSrc);
  for (const product of INITIAL_PRODUCTS) {
    const slug = productToSlug(product);
    const meta = await generateProductSlugMetadata({
      params: Promise.resolve({ slug }),
    });
    rawRoutes.push({
      url: productHref(product),
      slug,
      pageType: 'Product',
      sourceFile: 'src/app/product/[slug]/layout.tsx',
      isDynamic: true,
      metadataSource: 'generateMetadata',
      metadata: meta,
      globalSchemas,
      routeSchemas: prodSchemas,
    });
  }

  // Dynamic blog article pages (/blog/[slug])
  const blogArticleSchemas = extractSchemasFromSource(blogSlugLayoutSrc);
  for (const article of BLOG_ARTICLES) {
    const meta = await generateBlogSlugMetadata({
      params: Promise.resolve({ slug: article.slug }),
    });
    rawRoutes.push({
      url: `/blog/${article.slug}`,
      slug: article.slug,
      pageType: 'Blog',
      sourceFile: 'src/app/blog/[slug]/layout.tsx',
      isDynamic: true,
      metadataSource: 'generateMetadata',
      metadata: meta,
      globalSchemas,
      routeSchemas: blogArticleSchemas,
    });
  }

  // 4. Evaluate per-route SEO properties and duplicate maps
  const titleFrequency = new Map<string, number>();
  const descFrequency = new Map<string, number>();
  const canonicalFrequency = new Map<string, number>();

  for (const item of rawRoutes) {
    if (item.pageType === 'Redirect' || item.pageType === 'System') continue;
    const t = formatTitle(item.metadata?.title);
    const d = item.metadata?.description || null;
    const c = item.metadata?.alternates?.canonical
      ? String(item.metadata.alternates.canonical)
      : null;
    if (t) titleFrequency.set(t, (titleFrequency.get(t) || 0) + 1);
    if (d) descFrequency.set(d, (descFrequency.get(d) || 0) + 1);
    if (c) canonicalFrequency.set(c, (canonicalFrequency.get(c) || 0) + 1);
  }

  const allIssues: SeoIssueItem[] = [];

  const routes: SeoRouteRecord[] = rawRoutes.map((item, idx) => {
    const metaTitle = formatTitle(item.metadata?.title);
    const metaDescription = item.metadata?.description ?? null;
    const canonicalUrl = item.metadata?.alternates?.canonical
      ? String(item.metadata.alternates.canonical)
      : null;
    const { robotsText, isIndexable } = formatRobots(item.metadata?.robots);
    const ogTitle =
      item.metadata?.openGraph && 'title' in item.metadata.openGraph && item.metadata.openGraph.title
        ? String(item.metadata.openGraph.title)
        : null;
    const ogDescription = item.metadata?.openGraph?.description ?? null;
    const ogImage = extractOgImage(item.metadata?.openGraph);
    const twitterCard = extractTwitterCard(item.metadata?.twitter);
    const keywords = extractKeywords(item.metadata?.keywords);
    const allSchemas = Array.from(new Set([...item.globalSchemas, ...item.routeSchemas]));

    const sitemapEntry = sitemapMap.get(item.url);
    const inSitemap = Boolean(sitemapEntry);

    const routeIssues: SeoIssueItem[] = [];
    const isSpecialRoute = item.pageType === 'Redirect' || item.pageType === 'System';

    if (!isSpecialRoute) {
      if (!metaTitle) {
        routeIssues.push({
          id: `issue-title-${idx}`,
          severity: 'error',
          category: 'Meta Title',
          url: item.url,
          pageType: item.pageType,
          message: 'Missing meta title on page.',
          recommendation: 'Define title via buildPageMetadata() or route metadata.',
        });
      }
      if (!metaDescription) {
        routeIssues.push({
          id: `issue-desc-${idx}`,
          severity: 'error',
          category: 'Meta Description',
          url: item.url,
          pageType: item.pageType,
          message: 'Missing meta description on page.',
          recommendation: 'Add a concise 120–160 character description.',
        });
      } else if (metaDescription.length > 165) {
        routeIssues.push({
          id: `issue-desclen-${idx}`,
          severity: 'warning',
          category: 'Meta Description',
          url: item.url,
          pageType: item.pageType,
          message: `Meta description is ${metaDescription.length} characters (recommended ≤ 160).`,
          recommendation: 'Shorten description slightly to avoid search snippet truncation.',
        });
      }

      if (!canonicalUrl) {
        routeIssues.push({
          id: `issue-canon-${idx}`,
          severity: 'error',
          category: 'Canonical URL',
          url: item.url,
          pageType: item.pageType,
          message: 'Missing canonical URL (alternates.canonical).',
          recommendation: 'Set canonical URL via buildPageMetadata().',
        });
      }

      if (!ogImage) {
        routeIssues.push({
          id: `issue-ogimg-${idx}`,
          severity: 'warning',
          category: 'Open Graph',
          url: item.url,
          pageType: item.pageType,
          message: 'Missing Open Graph share image.',
          recommendation: 'Provide an absolute image URL in openGraph.images.',
        });
      }

      if (metaTitle && (titleFrequency.get(metaTitle) || 0) > 1) {
        routeIssues.push({
          id: `issue-duptitle-${idx}`,
          severity: 'error',
          category: 'Duplicates',
          url: item.url,
          pageType: item.pageType,
          message: `Duplicate meta title detected across multiple routes ("${metaTitle}").`,
          recommendation: 'Make each route meta title unique.',
        });
      }

      if (canonicalUrl && (canonicalFrequency.get(canonicalUrl) || 0) > 1) {
        routeIssues.push({
          id: `issue-dupcanon-${idx}`,
          severity: 'error',
          category: 'Duplicates',
          url: item.url,
          pageType: item.pageType,
          message: `Duplicate canonical URL (${canonicalUrl}).`,
          recommendation: 'Assign distinct canonical URLs per indexable route.',
        });
      }

      if (isIndexable && !inSitemap) {
        routeIssues.push({
          id: `issue-sitemap-${idx}`,
          severity: 'warning',
          category: 'Sitemap',
          url: item.url,
          pageType: item.pageType,
          message: 'Indexable page is missing from sitemap.xml.',
          recommendation: 'Add this route to src/app/sitemap.ts if it should be indexed.',
        });
      }

      if (item.pageType === 'Product' && item.isDynamic && !item.routeSchemas.includes('Product')) {
        routeIssues.push({
          id: `issue-prodschema-${idx}`,
          severity: 'info',
          category: 'Structured Data',
          url: item.url,
          pageType: item.pageType,
          message: 'No Product / Offer JSON-LD schema attached (only BreadcrumbList + global Organization/WebSite).',
          recommendation:
            'Intentionally omitted for B2B inquiry-only workflow; add Product JSON-LD with verified images/reviews if switching to Google Shopping listings.',
        });
      }
    }

    allIssues.push(...routeIssues);

    let status: SeoHealthStatus = 'Healthy';
    if (item.pageType === 'Redirect' || !isIndexable) {
      status = 'Noindex / Redirect';
    } else if (routeIssues.some((iss) => iss.severity === 'error')) {
      status = 'Critical';
    } else if (routeIssues.some((iss) => iss.severity === 'warning' || iss.severity === 'info')) {
      status = 'Warning';
    }

    return {
      id: `route-${idx}`,
      url: item.url,
      slug: item.slug,
      pageType: item.pageType,
      sourceFile: item.sourceFile,
      isDynamic: item.isDynamic,
      metadataSource: item.metadataSource,
      inSitemap,
      sitemapPriority: sitemapEntry?.priority,
      sitemapChangeFreq: sitemapEntry?.changeFrequency,
      sitemapLastModified: sitemapEntry?.lastModified
        ? new Date(sitemapEntry.lastModified).toISOString().split('T')[0]
        : undefined,
      metaTitle,
      metaTitleLength: metaTitle ? metaTitle.length : 0,
      metaDescription,
      metaDescriptionLength: metaDescription ? metaDescription.length : 0,
      canonicalUrl,
      robotsText,
      isIndexable,
      ogTitle,
      ogDescription,
      ogImage,
      twitterCard,
      keywords,
      globalSchemas: item.globalSchemas,
      routeSchemas: item.routeSchemas,
      allSchemas,
      redirectTarget: item.redirectTarget,
      status,
      issues: routeIssues,
    };
  });

  // 5. Build Structured Data (JSON-LD) inventory from real schemas
  const schemaSpecs: {
    schemaType: string;
    scope: SeoSchemaUsage['scope'];
    sourceFiles: string[];
    notes: string;
    samplePayload: Record<string, unknown> | null;
  }[] = [
    {
      schemaType: 'Organization',
      scope: 'Global Layout',
      sourceFiles: ['src/app/layout.tsx', 'src/lib/seo.ts'],
      notes: 'Injected globally in RootLayout with name, URL, 180x180 PNG logo, sales contactPoint, and USA/India PostalAddress offices.',
      samplePayload: buildOrganizationSchema(),
    },
    {
      schemaType: 'WebSite',
      scope: 'Global Layout',
      sourceFiles: ['src/app/layout.tsx', 'src/lib/seo.ts'],
      notes: 'Injected globally in RootLayout with SearchAction targeting /products?q={search_term_string}.',
      samplePayload: buildWebSiteSchema(),
    },
    {
      schemaType: 'BreadcrumbList',
      scope: 'Page / Layout',
      sourceFiles: [
        'src/app/products/page.tsx',
        'src/app/category/page.tsx',
        'src/app/category/[slug]/layout.tsx',
        'src/app/brands/layout.tsx',
        'src/app/brands/[slug]/layout.tsx',
        'src/app/product/[slug]/layout.tsx',
        'src/app/about/layout.tsx',
        'src/app/blog/layout.tsx',
        'src/app/blog/[slug]/layout.tsx',
        'src/app/contact/layout.tsx',
        'src/app/html-sitemap/layout.tsx',
      ],
      notes: 'Provides hierarchical navigation trails across directory, category, brand, product, and blog routes.',
      samplePayload: buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ]),
    },
    {
      schemaType: 'FAQPage',
      scope: 'Page / Layout',
      sourceFiles: [
        'src/app/page.tsx',
        'src/app/category/page.tsx',
        'src/app/category/[slug]/layout.tsx',
        'src/app/brands/layout.tsx',
        'src/app/brands/[slug]/layout.tsx',
      ],
      notes: 'Powers rich FAQ expanders on Home, Category hub/divisions, and Brand directory/detail pages.',
      samplePayload: buildFaqSchema(FAQ_ITEMS.slice(0, 2)),
    },
    {
      schemaType: 'CollectionPage',
      scope: 'Page / Layout',
      sourceFiles: ['src/app/category/page.tsx'],
      notes: 'Documents the industrial division taxonomy on the /category hub using ItemList elements.',
      samplePayload: buildCategoryDirectorySchema(CATEGORY_DIVISIONS),
    },
    {
      schemaType: 'BlogPosting',
      scope: 'Page / Layout',
      sourceFiles: ['src/app/blog/[slug]/layout.tsx'],
      notes: 'Emits headline, excerpt, ISO publish/modified dates, author jobTitle, and Organization publisher on every blog article.',
      samplePayload: BLOG_ARTICLES[0] ? buildArticleSchema(BLOG_ARTICLES[0]) : null,
    },
    {
      schemaType: 'Product',
      scope: 'Not Implemented',
      sourceFiles: ['(Intentionally omitted from B2B inquiry pages)'],
      notes:
        'Not currently emitted on product/listing pages (unavailable / intentionally omitted to avoid Merchant listing Offer & Review warnings on an inquiry-only B2B site).',
      samplePayload: null,
    },
  ];

  const schemas: SeoSchemaUsage[] = schemaSpecs.map((spec) => {
    const matchingRoutes = routes.filter((r) => r.allSchemas.includes(spec.schemaType));
    return {
      schemaType: spec.schemaType,
      implemented: matchingRoutes.length > 0,
      scope: spec.scope,
      routeCount: matchingRoutes.length,
      sourceFiles: spec.sourceFiles,
      sampleUrls: matchingRoutes.slice(0, 6).map((r) => r.url),
      notes: spec.notes,
      samplePayload: spec.samplePayload,
    };
  });

  // 6. Technical SEO summary
  const sitemapBreakdown = [
    {
      group: 'Core Static Pages',
      count: sitemapEntries.filter((e) =>
        ['/', '/products', '/category', '/brands', '/about', '/blog', '/contact', '/html-sitemap'].includes(
          e.url.replace(SITE_CONFIG.baseUrl, '') || '/'
        )
      ).length,
    },
    {
      group: 'Category Division Pages',
      count: sitemapEntries.filter((e) => e.url.includes('/category/')).length,
    },
    {
      group: 'Brand Pages',
      count: sitemapEntries.filter((e) => e.url.includes('/brands/')).length,
    },
    {
      group: 'Product Detail Pages',
      count: sitemapEntries.filter((e) => e.url.includes('/product/')).length,
    },
    {
      group: 'Blog Articles',
      count: sitemapEntries.filter((e) => e.url.includes('/blog/')).length,
    },
  ];

  const technical: TechnicalSeoInfo = {
    siteName: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    baseUrl: SITE_CONFIG.baseUrl,
    metadataBase: SITE_CONFIG.baseUrl,
    defaultTitle: rootTitleDefault,
    titleTemplate: rootTitleTemplate,
    defaultDescription: SITE_CONFIG.description,
    defaultOgImage: absoluteUrl(SITE_CONFIG.defaultOgImage),
    logoUrl: absoluteUrl(SITE_CONFIG.logo),
    htmlLang,
    googleVerification: googleVerif,
    bingVerification: bingVerif,
    gtmId,
    icons: ['/icon.svg?v=4', '/oem-icon?v=4'],
    sitemap: {
      endpoint: '/sitemap.xml',
      totalUrls: sitemapEntries.length,
      breakdown: sitemapBreakdown,
    },
    llmsTxt: {
      endpoint: '/llms.txt',
      configured: llmsRouteSrc.length > 0,
      dynamicMode: llmsDynamic,
      lineCount: llmsRouteSrc ? llmsRouteSrc.split('\n').length : 0,
    },
    redirects: [
      { from: '/categories', to: '/category', type: '308 Permanent Redirect' },
      { from: '/product', to: '/products', type: '308 Permanent Redirect' },
    ],
  };

  // 7. Compute Overview Metrics
  const pageTypeCounts: Record<SeoPageType, number> = {
    Home: 0,
    About: 0,
    Contact: 0,
    Blog: 0,
    Product: 0,
    Category: 0,
    Brand: 0,
    Directory: 0,
    Redirect: 0,
    System: 0,
  };
  for (const r of routes) {
    pageTypeCounts[r.pageType] = (pageTypeCounts[r.pageType] || 0) + 1;
  }

  const contentRoutes = routes.filter(
    (r) => r.pageType !== 'Redirect' && r.pageType !== 'System'
  );

  const overview = {
    totalUrls: routes.length,
    indexableUrls: routes.filter((r) => r.isIndexable && r.pageType !== 'Redirect').length,
    pagesWithMetadata: routes.filter((r) => Boolean(r.metaTitle && r.metaDescription)).length,
    missingTitlesCount: contentRoutes.filter((r) => !r.metaTitle).length,
    missingDescriptionsCount: contentRoutes.filter((r) => !r.metaDescription).length,
    missingCanonicalCount: contentRoutes.filter((r) => !r.canonicalUrl).length,
    totalSchemasImplemented: schemas.filter((s) => s.implemented).length,
    totalSitemapUrls: sitemapEntries.length,
    totalIssues: allIssues.length,
    criticalIssues: allIssues.filter((i) => i.severity === 'error').length,
    warningIssues: allIssues.filter((i) => i.severity === 'warning').length,
    pageTypeCounts,
  };

  return {
    generatedAt: new Date().toISOString(),
    overview,
    routes,
    schemas,
    technical,
    issues: allIssues,
  };
}
