export type SeoPageType =
  | 'Home'
  | 'About'
  | 'Contact'
  | 'Blog'
  | 'Product'
  | 'Category'
  | 'Brand'
  | 'Directory'
  | 'Redirect'
  | 'System';

export type SeoHealthStatus =
  | 'Healthy'
  | 'Warning'
  | 'Critical'
  | 'Noindex / Redirect';

export type SeoIssueSeverity = 'error' | 'warning' | 'info';

export interface SeoIssueItem {
  id: string;
  severity: SeoIssueSeverity;
  category:
    | 'Meta Title'
    | 'Meta Description'
    | 'Canonical URL'
    | 'Open Graph'
    | 'Structured Data'
    | 'Duplicates'
    | 'Sitemap';
  url: string;
  pageType: SeoPageType;
  message: string;
  recommendation: string;
}

export interface SeoRouteRecord {
  id: string;
  url: string;
  slug: string;
  pageType: SeoPageType;
  sourceFile: string;
  isDynamic: boolean;
  metadataSource: 'exported-metadata' | 'generateMetadata' | 'static-parsed' | 'redirect-only';
  inSitemap: boolean;
  sitemapPriority?: number;
  sitemapChangeFreq?: string;
  sitemapLastModified?: string;
  metaTitle: string | null;
  metaTitleLength: number;
  metaDescription: string | null;
  metaDescriptionLength: number;
  canonicalUrl: string | null;
  robotsText: string;
  isIndexable: boolean;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  twitterCard: string | null;
  keywords: string[];
  globalSchemas: string[];
  routeSchemas: string[];
  allSchemas: string[];
  redirectTarget?: string;
  status: SeoHealthStatus;
  issues: SeoIssueItem[];
}

export interface SeoSchemaUsage {
  schemaType: string;
  implemented: boolean;
  scope: 'Global Layout' | 'Page / Layout' | 'Not Implemented';
  routeCount: number;
  sourceFiles: string[];
  sampleUrls: string[];
  notes: string;
  samplePayload: Record<string, unknown> | null;
}

export interface SitemapGroupSummary {
  group: string;
  count: number;
}

export interface TechnicalSeoInfo {
  siteName: string;
  legalName: string;
  baseUrl: string;
  metadataBase: string | null;
  defaultTitle: string | null;
  titleTemplate: string | null;
  defaultDescription: string | null;
  defaultOgImage: string;
  logoUrl: string;
  htmlLang: string | null;
  googleVerification: string | null;
  bingVerification: string | null;
  gtmId: string | null;
  icons: string[];
  sitemap: {
    endpoint: string;
    totalUrls: number;
    breakdown: SitemapGroupSummary[];
  };
  llmsTxt: {
    endpoint: string;
    configured: boolean;
    dynamicMode: string | null;
    lineCount: number;
  };
  redirects: {
    from: string;
    to: string;
    type: string;
  }[];
}

export interface SeoOverviewSummary {
  totalUrls: number;
  indexableUrls: number;
  pagesWithMetadata: number;
  missingTitlesCount: number;
  missingDescriptionsCount: number;
  missingCanonicalCount: number;
  totalSchemasImplemented: number;
  totalSitemapUrls: number;
  totalIssues: number;
  criticalIssues: number;
  warningIssues: number;
  pageTypeCounts: Record<SeoPageType, number>;
}

export interface SeoAuditReport {
  generatedAt: string;
  overview: SeoOverviewSummary;
  routes: SeoRouteRecord[];
  schemas: SeoSchemaUsage[];
  technical: TechnicalSeoInfo;
  issues: SeoIssueItem[];
}
