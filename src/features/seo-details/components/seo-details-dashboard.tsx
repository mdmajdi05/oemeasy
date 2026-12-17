'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MainHeader } from '@/components/common/main-header';
import { Footer } from '@/components/common/footer';
import { ToastContainer } from '@/components/common/toast-container';
import { signOutSeoAuditAction } from '@/app/seo-details/actions';
import {
  SchemaDetailsSection,
  SeoIssuesSection,
  TechnicalSeoSection,
} from '@/features/seo-details/components/seo-schema-technical-sections';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  ExternalLink,
  FileSearch,
  Globe,
  LogOut,
  Map as MapIcon,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type {
  SeoAuditReport,
  SeoHealthStatus,
  SeoPageType,
} from '@/types/seo-audit.types';

interface SeoDetailsDashboardProps {
  report: SeoAuditReport;
  authorizedUser?: {
    email: string;
    role: string;
  };
}

const PAGE_TYPES: ('All' | SeoPageType)[] = [
  'All',
  'Home',
  'Product',
  'Category',
  'Brand',
  'Blog',
  'About',
  'Contact',
  'Directory',
  'Redirect',
  'System',
];

const ROWS_PER_PAGE = 15;

export function SeoDetailsDashboard({
  report,
  authorizedUser,
}: SeoDetailsDashboardProps) {
  const { overview, routes, schemas, technical, issues } = report;

  const [activeTab, setActiveTab] = useState<
    'all' | 'meta' | 'schemas' | 'technical' | 'issues'
  >('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [pageTypeFilter, setPageTypeFilter] = useState<'All' | SeoPageType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | SeoHealthStatus>('All');
  const [expandedRowId, setExpandedRowId] = useState<string | null>(
    routes[0]?.id ?? null
  );
  const [tablePage, setTablePage] = useState(1);

  const filteredRoutes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return routes.filter((route) => {
      if (pageTypeFilter !== 'All' && route.pageType !== pageTypeFilter) {
        return false;
      }
      if (statusFilter !== 'All' && route.status !== statusFilter) {
        return false;
      }
      if (q) {
        const hitUrl = route.url.toLowerCase().includes(q);
        const hitSlug = route.slug.toLowerCase().includes(q);
        const hitTitle = (route.metaTitle || '').toLowerCase().includes(q);
        const hitDesc = (route.metaDescription || '').toLowerCase().includes(q);
        const hitCanonical = (route.canonicalUrl || '').toLowerCase().includes(q);
        if (!hitUrl && !hitSlug && !hitTitle && !hitDesc && !hitCanonical) {
          return false;
        }
      }
      return true;
    });
  }, [routes, searchTerm, pageTypeFilter, statusFilter]);

  const totalTablePages = Math.max(
    1,
    Math.ceil(filteredRoutes.length / ROWS_PER_PAGE)
  );
  const safeTablePage = Math.min(tablePage, totalTablePages);
  const paginatedRoutes = filteredRoutes.slice(
    (safeTablePage - 1) * ROWS_PER_PAGE,
    safeTablePage * ROWS_PER_PAGE
  );

  const missingMetaTotal =
    overview.missingTitlesCount + overview.missingDescriptionsCount;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/60 text-gray-900 font-sans">
      <ToastContainer />
      <MainHeader />

      {/* ==================== BREADCRUMB STRIP ==================== */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-ebayBlue transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-slate-900">SEO Details</span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              <FileSearch className="w-3.5 h-3.5 text-ebayBlue" />
              <span>Read-Only SEO Audit • noindex, nofollow</span>
            </span>

            {authorizedUser && (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden sm:inline">{authorizedUser.email}</span>
                  <span className="font-mono text-[10px] uppercase text-emerald-700">
                    ({authorizedUser.role})
                  </span>
                </span>
                <form action={signOutSeoAuditAction}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-gray-200 bg-white text-[11px] font-bold text-gray-700 hover:border-red-300 hover:text-red-700 transition cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Lock</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== HERO HEADER ==================== */}
      <section className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-7 sm:p-10 shadow-2xl border border-blue-900/40">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-3 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span>Centralized Technical &amp; On-Page SEO Audit</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Website <span className="text-blue-400">SEO Details</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 mt-2.5 leading-relaxed">
                Live inspection of all routes, canonical URLs, Open Graph tags, JSON-LD structured data, sitemap entries, meta robots tags, and automated health checks on {technical.siteName}.
              </p>
            </div>

            {/* Section View Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-1.5 shrink-0">
              {[
                { id: 'all' as const, label: 'All Sections' },
                { id: 'meta' as const, label: `URLs & Meta (${routes.length})` },
                { id: 'schemas' as const, label: `Schemas (${overview.totalSchemasImplemented})` },
                { id: 'technical' as const, label: 'Technical SEO' },
                { id: 'issues' as const, label: `Issues (${overview.totalIssues})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MAIN DASHBOARD CONTENT ==================== */}
      <main className="max-w-[1560px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 space-y-10">
        {/* 1. SEO OVERVIEW SUMMARY CARDS */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Total Website URLs</span>
                <Globe className="w-4 h-4 text-ebayBlue" />
              </div>
              <div className="font-mono text-3xl font-black text-slate-950 mt-2">
                {overview.totalUrls}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {overview.indexableUrls} indexable •{' '}
                {overview.totalUrls - overview.indexableUrls} redirect/noindex
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Pages w/ Metadata</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="font-mono text-3xl font-black text-emerald-700 mt-2">
                {overview.pagesWithMetadata}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Title + description configured
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Missing Titles / Desc</span>
                <ShieldAlert
                  className={`w-4 h-4 ${
                    missingMetaTotal > 0 ? 'text-red-600' : 'text-emerald-600'
                  }`}
                />
              </div>
              <div
                className={`font-mono text-3xl font-black mt-2 ${
                  missingMetaTotal > 0 ? 'text-red-600' : 'text-slate-950'
                }`}
              >
                {missingMetaTotal}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {overview.missingTitlesCount} missing titles •{' '}
                {overview.missingDescriptionsCount} missing descriptions
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Schemas Implemented</span>
                <Code2 className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="font-mono text-3xl font-black text-indigo-700 mt-2">
                {overview.totalSchemasImplemented}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                JSON-LD types active across site
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>URLs in Sitemap</span>
                <MapIcon className="w-4 h-4 text-ebayBlue" />
              </div>
              <div className="font-mono text-3xl font-black text-ebayBlue mt-2">
                {overview.totalSitemapUrls}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Live entries in /sitemap.xml
              </div>
            </div>
          </div>

          {/* Route Type Distribution Strip */}
          <div className="bg-white rounded-2xl border border-gray-200/90 px-4 py-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-gray-700 mr-1">Route Breakdown:</span>
            {Object.entries(overview.pageTypeCounts)
              .filter(([, count]) => count > 0)
              .map(([type, count]) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setActiveTab('meta');
                    setPageTypeFilter(type as SeoPageType);
                    setTablePage(1);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-ebayBlue border border-gray-200/80 transition cursor-pointer"
                >
                  <span className="font-semibold">{type}</span>
                  <span className="font-mono font-black text-ebayBlue">{count}</span>
                </button>
              ))}
          </div>
        </section>

        {/* 2 & 3. URL, SLUG & META INFORMATION TABLE */}
        {(activeTab === 'all' || activeTab === 'meta') && (
          <section className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  URL, Slug &amp; Meta Information Explorer
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Click any row to expand full meta title, meta description, canonical URL, robots rules, Open Graph tags, and schemas.
                </p>
              </div>

              <div className="text-xs font-semibold text-gray-500">
                Showing {filteredRoutes.length} of {routes.length} routes
              </div>
            </div>

            {/* Search & Filters Bar */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-2xs space-y-3">
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setTablePage(1);
                    }}
                    placeholder="Search by URL, slug, meta title, description, or canonical URL..."
                    aria-label="Search SEO routes"
                    className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-300 rounded-xl focus:outline-none focus:border-ebayBlue focus:bg-white transition"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value as 'All' | SeoHealthStatus);
                      setTablePage(1);
                    }}
                    aria-label="Filter by SEO status"
                    className="text-xs sm:text-sm font-semibold bg-slate-50 border border-gray-300 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-ebayBlue cursor-pointer"
                  >
                    <option value="All">All SEO Statuses</option>
                    <option value="Healthy">Healthy</option>
                    <option value="Warning">Warnings / Info</option>
                    <option value="Critical">Critical Issues</option>
                    <option value="Noindex / Redirect">Noindex / Redirect</option>
                  </select>
                </div>
              </div>

              {/* Page Type Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {PAGE_TYPES.map((type) => {
                  const isActive = pageTypeFilter === type;
                  const count =
                    type === 'All'
                      ? routes.length
                      : overview.pageTypeCounts[type] || 0;
                  if (type !== 'All' && count === 0) return null;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setPageTypeFilter(type);
                        setTablePage(1);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                        isActive
                          ? 'bg-ebayBlue text-white shadow-2xs'
                          : 'bg-slate-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Routes & Meta Table */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-gray-200 text-[11px] uppercase font-bold text-gray-500 tracking-wider">
                      <th className="py-3 px-4">URL &amp; Slug</th>
                      <th className="py-3 px-3">Type</th>
                      <th className="py-3 px-3">Meta Title</th>
                      <th className="py-3 px-3">Robots / Sitemap</th>
                      <th className="py-3 px-3">Schemas</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs">
                    {paginatedRoutes.map((route) => {
                      const isExpanded = expandedRowId === route.id;
                      const statusStyle =
                        route.status === 'Healthy'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : route.status === 'Warning'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : route.status === 'Critical'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200';

                      return (
                        <React.Fragment key={route.id}>
                          <tr
                            onClick={() =>
                              setExpandedRowId(isExpanded ? null : route.id)
                            }
                            className={`cursor-pointer transition ${
                              isExpanded ? 'bg-blue-50/40' : 'hover:bg-slate-50/80'
                            }`}
                          >
                            <td className="py-3 px-4 align-top">
                              <div className="font-mono font-bold text-ebayBlue break-all">
                                {route.url}
                              </div>
                              <div className="text-[11px] text-gray-500 mt-0.5 font-mono">
                                slug: {route.slug}
                              </div>
                            </td>

                            <td className="py-3 px-3 align-top whitespace-nowrap">
                              <span className="inline-block font-bold text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-gray-200/80">
                                {route.pageType}
                              </span>
                            </td>

                            <td className="py-3 px-3 align-top max-w-xs">
                              <div className="font-semibold text-gray-900 line-clamp-2">
                                {route.metaTitle ||
                                  (route.redirectTarget
                                    ? `Redirects → ${route.redirectTarget}`
                                    : 'Unavailable')}
                              </div>
                              {route.metaTitle && (
                                <span className="text-[10px] text-gray-400 font-mono">
                                  {route.metaTitleLength} chars
                                </span>
                              )}
                            </td>

                            <td className="py-3 px-3 align-top whitespace-nowrap space-y-1">
                              <div className="font-mono text-[11px] text-gray-700">
                                {route.isIndexable ? 'index' : 'noindex'}
                              </div>
                              <div>
                                <span
                                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                    route.inSitemap
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-gray-100 text-gray-500'
                                  }`}
                                >
                                  {route.inSitemap ? 'In Sitemap' : 'Not in Sitemap'}
                                </span>
                              </div>
                            </td>

                            <td className="py-3 px-3 align-top">
                              <div className="flex flex-wrap gap-1 max-w-[180px]">
                                {route.allSchemas.length > 0 ? (
                                  route.allSchemas.map((s) => (
                                    <span
                                      key={s}
                                      className="font-mono text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70 px-1.5 py-0.5 rounded"
                                    >
                                      {s}
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-[11px] text-gray-400">None</span>
                                )}
                              </div>
                            </td>

                            <td className="py-3 px-3 align-top whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusStyle}`}
                              >
                                {route.status === 'Healthy' && (
                                  <CheckCircle2 className="w-3 h-3" />
                                )}
                                {route.status === 'Warning' && (
                                  <AlertTriangle className="w-3 h-3" />
                                )}
                                <span>{route.status}</span>
                              </span>
                            </td>

                            <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                              <button
                                type="button"
                                aria-label={`Toggle details for ${route.url}`}
                                className="inline-flex items-center gap-1 text-xs font-bold text-ebayBlue hover:underline cursor-pointer"
                              >
                                <span>{isExpanded ? 'Hide' : 'Inspect'}</span>
                                {isExpanded ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr className="bg-slate-50/90">
                              <td colSpan={7} className="p-4 sm:p-5 border-t border-blue-100">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                                  <div className="space-y-2.5 bg-white p-4 rounded-xl border border-gray-200/90">
                                    <div className="flex items-center justify-between">
                                      <span className="font-extrabold text-gray-900 uppercase text-[11px] tracking-wider">
                                        Meta &amp; Canonical Details
                                      </span>
                                      <Link
                                        href={route.url}
                                        target="_blank"
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center gap-1 text-ebayBlue font-bold hover:underline"
                                      >
                                        <span>Open Page</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </Link>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Source File ({route.metadataSource})
                                      </span>
                                      <code className="font-mono text-[11px] text-slate-800">
                                        {route.sourceFile}
                                      </code>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Meta Title ({route.metaTitleLength} chars)
                                      </span>
                                      <p className="font-semibold text-gray-900 mt-0.5">
                                        {route.metaTitle || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Meta Description ({route.metaDescriptionLength} chars)
                                      </span>
                                      <p className="text-gray-700 mt-0.5 leading-relaxed">
                                        {route.metaDescription || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Canonical URL
                                      </span>
                                      <p className="font-mono text-[11px] text-ebayBlue break-all mt-0.5">
                                        {route.canonicalUrl || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Robots Configuration
                                      </span>
                                      <p className="font-mono text-[11px] text-gray-800 mt-0.5">
                                        {route.robotsText}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="space-y-2.5 bg-white p-4 rounded-xl border border-gray-200/90">
                                    <span className="font-extrabold text-gray-900 uppercase text-[11px] tracking-wider block">
                                      Open Graph, Sitemap &amp; Schemas
                                    </span>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Open Graph Title
                                      </span>
                                      <p className="text-gray-900 font-medium mt-0.5">
                                        {route.ogTitle || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Open Graph Description
                                      </span>
                                      <p className="text-gray-700 mt-0.5 leading-relaxed">
                                        {route.ogDescription || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div>
                                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                        Open Graph Image ({route.twitterCard || 'no twitter card'})
                                      </span>
                                      <p className="font-mono text-[11px] text-ebayBlue break-all mt-0.5">
                                        {route.ogImage || 'Unavailable'}
                                      </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-1">
                                      <div>
                                        <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                          Sitemap Config
                                        </span>
                                        <p className="font-mono text-[11px] text-gray-800 mt-0.5">
                                          {route.inSitemap
                                            ? `P: ${route.sitemapPriority} • ${route.sitemapChangeFreq} • ${route.sitemapLastModified}`
                                            : 'Not in sitemap'}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-[10px] font-bold uppercase text-gray-400 block">
                                          JSON-LD Schemas
                                        </span>
                                        <p className="font-mono text-[11px] text-indigo-700 mt-0.5">
                                          {route.allSchemas.join(', ') || 'None'}
                                        </p>
                                      </div>
                                    </div>

                                    {route.issues.length > 0 && (
                                      <div className="pt-2 border-t border-gray-100">
                                        <span className="text-[10px] font-bold uppercase text-amber-700 block mb-1">
                                          Route Notices
                                        </span>
                                        {route.issues.map((iss) => (
                                          <p key={iss.id} className="text-[11px] text-amber-800">
                                            • {iss.message}
                                          </p>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Pagination */}
              {totalTablePages > 1 && (
                <div className="px-4 py-3 bg-slate-50 border-t border-gray-200 flex items-center justify-between gap-3 text-xs">
                  <span className="text-gray-600 font-medium">
                    Page <strong>{safeTablePage}</strong> of{' '}
                    <strong>{totalTablePages}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTablePage(Math.max(1, safeTablePage - 1))}
                      disabled={safeTablePage <= 1}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTablePage(Math.min(totalTablePages, safeTablePage + 1))
                      }
                      disabled={safeTablePage >= totalTablePages}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:border-ebayBlue hover:text-ebayBlue disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. SCHEMA DETAILS */}
        {(activeTab === 'all' || activeTab === 'schemas') && (
          <SchemaDetailsSection schemas={schemas} />
        )}

        {/* 5. TECHNICAL SEO */}
        {(activeTab === 'all' || activeTab === 'technical') && (
          <TechnicalSeoSection technical={technical} />
        )}

        {/* 6. SEO ISSUES */}
        {(activeTab === 'all' || activeTab === 'issues') && (
          <SeoIssuesSection issues={issues} />
        )}
      </main>

      <Footer />
    </div>
  );
}
