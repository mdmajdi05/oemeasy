'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FileCode,
  FileText,
  Globe,
  Info,
  Map as MapIcon,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type {
  SeoIssueItem,
  SeoIssueSeverity,
  SeoSchemaUsage,
  TechnicalSeoInfo,
} from '@/types/seo-audit.types';

interface SchemaDetailsSectionProps {
  schemas: SeoSchemaUsage[];
}

export function SchemaDetailsSection({ schemas }: SchemaDetailsSectionProps) {
  const [expandedSchema, setExpandedSchema] = useState<string | null>('Organization');

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Code2 className="w-5 h-5 text-ebayBlue shrink-0" />
            <span>Structured Data (JSON-LD) Schemas</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
            Live audit of Schema.org markup embedded via{' '}
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
              &lt;JsonLd /&gt;
            </code>{' '}
            across layouts and pages.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schemas.map((schema) => {
          const isExpanded = expandedSchema === schema.schemaType;
          return (
            <div
              key={schema.schemaType}
              className={`bg-white rounded-2xl border p-5 shadow-2xs transition ${
                schema.implemented
                  ? 'border-gray-200/90 hover:border-blue-300'
                  : 'border-dashed border-gray-300 bg-slate-50/70'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-gray-900 font-mono">
                      @type: {schema.schemaType}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        schema.implemented
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {schema.implemented ? schema.scope : 'Not Implemented'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                    {schema.notes}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono text-lg font-black text-ebayBlue leading-none">
                    {schema.routeCount}
                  </div>
                  <div className="text-[10px] font-semibold text-gray-500 mt-0.5">
                    routes
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 space-y-2 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">
                    Source Files
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {schema.sourceFiles.map((file) => (
                      <code
                        key={file}
                        className="font-mono text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-gray-200/80"
                      >
                        {file}
                      </code>
                    ))}
                  </div>
                </div>

                {schema.sampleUrls.length > 0 && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">
                      Used on Pages
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {schema.sampleUrls.map((url) => (
                        <Link
                          key={url}
                          href={url}
                          target="_blank"
                          className="font-mono text-[11px] text-ebayBlue hover:underline bg-blue-50/70 px-2 py-0.5 rounded border border-blue-200/60"
                        >
                          {url}
                        </Link>
                      ))}
                      {schema.routeCount > schema.sampleUrls.length && (
                        <span className="text-[11px] text-gray-500 px-1.5 py-0.5">
                          +{schema.routeCount - schema.sampleUrls.length} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {schema.samplePayload && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSchema(isExpanded ? null : schema.schemaType)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-ebayBlue hover:underline cursor-pointer"
                    >
                      <FileCode className="w-3.5 h-3.5" />
                      <span>
                        {isExpanded ? 'Hide JSON-LD Payload' : 'Inspect JSON-LD Sample'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <pre className="mt-2 p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-64 border border-slate-800">
                        {JSON.stringify(schema.samplePayload, null, 2)}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface TechnicalSeoSectionProps {
  technical: TechnicalSeoInfo;
}

export function TechnicalSeoSection({ technical }: TechnicalSeoSectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
          <Globe className="w-5 h-5 text-ebayBlue shrink-0" />
          <span>Technical SEO Configuration</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
          Live sitewide crawler endpoints, metadataBase defaults, verification tokens, and permanent redirects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Card 1: MetadataBase & Verification */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>MetadataBase &amp; Verification</span>
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Configured
            </span>
          </div>

          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-3 py-1 border-b border-gray-100">
              <dt className="text-gray-500">metadataBase</dt>
              <dd className="font-mono font-bold text-gray-900 text-right break-all">
                {technical.metadataBase || 'Unavailable'}
              </dd>
            </div>
            <div className="flex justify-between gap-3 py-1 border-b border-gray-100">
              <dt className="text-gray-500">HTML lang</dt>
              <dd className="font-mono font-bold text-gray-900">
                {technical.htmlLang || 'Unavailable'}
              </dd>
            </div>
            <div className="flex justify-between gap-3 py-1 border-b border-gray-100">
              <dt className="text-gray-500">Title Template</dt>
              <dd className="font-mono text-gray-800 text-right">
                {technical.titleTemplate || 'Unavailable'}
              </dd>
            </div>
            <div className="py-1 border-b border-gray-100">
              <dt className="text-gray-500 mb-0.5">Google Verification</dt>
              <dd className="font-mono text-[11px] bg-slate-50 px-2 py-1 rounded border border-gray-200/70 text-gray-800 break-all">
                {technical.googleVerification || 'Unavailable'}
              </dd>
            </div>
            <div className="py-1 border-b border-gray-100">
              <dt className="text-gray-500 mb-0.5">Bing Verification (msvalidate.01)</dt>
              <dd className="font-mono text-[11px] bg-slate-50 px-2 py-1 rounded border border-gray-200/70 text-gray-800 break-all">
                {technical.bingVerification || 'Unavailable'}
              </dd>
            </div>
            <div className="flex justify-between gap-3 pt-1">
              <dt className="text-gray-500">Google Tag Manager</dt>
              <dd className="font-mono font-bold text-ebayBlue">
                {technical.gtmId || 'Unavailable'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Card 2: sitemap.xml */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <MapIcon className="w-4 h-4 text-ebayBlue" />
              <span>XML Sitemap (sitemap.xml)</span>
            </h3>
            <Link
              href={technical.sitemap.endpoint}
              target="_blank"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-ebayBlue hover:underline"
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div className="bg-blue-50/70 border border-blue-200/70 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-950">Total Indexed URLs</span>
            <span className="font-mono text-lg font-black text-ebayBlue">
              {technical.sitemap.totalUrls}
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            {technical.sitemap.breakdown.map((row) => (
              <div
                key={row.group}
                className="flex items-center justify-between py-1 border-b border-gray-100 last:border-b-0"
              >
                <span className="text-gray-600">{row.group}</span>
                <span className="font-mono font-bold text-gray-900">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: llms.txt & Redirects */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>AI Crawler Endpoint (llms.txt)</span>
            </h3>
            <Link
              href={technical.llmsTxt.endpoint}
              target="_blank"
              className="text-[11px] font-bold text-ebayBlue hover:underline inline-flex items-center gap-0.5"
            >
              llms.txt <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div className="bg-indigo-50/70 border border-indigo-200/70 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-indigo-950">Endpoint Mode</span>
            <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
              {technical.llmsTxt.dynamicMode || 'static'}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs py-1 border-b border-gray-100">
            <span className="text-gray-500">Status</span>
            <span className="font-mono font-bold text-emerald-700">
              {technical.llmsTxt.configured ? 'Configured' : 'Unavailable'}
            </span>
          </div>

          <div className="pt-1 space-y-2 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">
                Canonical Permanent Redirects
              </span>
              <div className="space-y-1">
                {technical.redirects.map((red) => (
                  <div
                    key={red.from}
                    className="flex items-center justify-between font-mono text-[11px] bg-slate-50 px-2 py-1 rounded border border-gray-200/70"
                  >
                    <span>
                      {red.from} → {red.to}
                    </span>
                    <span className="text-gray-500">308</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SeoIssuesSectionProps {
  issues: SeoIssueItem[];
}

export function SeoIssuesSection({ issues }: SeoIssuesSectionProps) {
  const [severityFilter, setSeverityFilter] = useState<'all' | SeoIssueSeverity>('all');

  const filteredIssues =
    severityFilter === 'all'
      ? issues
      : issues.filter((item) => item.severity === severityFilter);

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warnCount = issues.filter((i) => i.severity === 'warning').length;
  const infoCount = issues.filter((i) => i.severity === 'info').length;

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>SEO Issues &amp; Automated Audit Checks</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
            Automatic validation for missing titles/descriptions, canonicals, duplicates, sitemap coverage, and schemas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all' as const, label: `All (${issues.length})` },
            { id: 'error' as const, label: `Critical (${errorCount})` },
            { id: 'warning' as const, label: `Warnings (${warnCount})` },
            { id: 'info' as const, label: `Info (${infoCount})` },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSeverityFilter(btn.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                severityFilter === btn.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-400'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {filteredIssues.length === 0 ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-center gap-3 text-emerald-900">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <div className="text-sm font-bold">No issues matching this filter</div>
            <p className="text-xs text-emerald-700 mt-0.5">
              All audited routes passed this severity check cleanly.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200/90 divide-y divide-gray-100 shadow-2xs overflow-hidden">
          {filteredIssues.map((issue) => {
            const Icon =
              issue.severity === 'error'
                ? XCircle
                : issue.severity === 'warning'
                  ? AlertTriangle
                  : Info;
            const badgeStyle =
              issue.severity === 'error'
                ? 'bg-red-50 text-red-700 border-red-200'
                : issue.severity === 'warning'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';
            const iconColor =
              issue.severity === 'error'
                ? 'text-red-600'
                : issue.severity === 'warning'
                  ? 'text-amber-600'
                  : 'text-ebayBlue';

            return (
              <div
                key={issue.id}
                className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-slate-50/70 transition"
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${badgeStyle}`}
                      >
                        {issue.category}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-500">
                        {issue.pageType}
                      </span>
                      <Link
                        href={issue.url}
                        target="_blank"
                        className="font-mono text-xs font-bold text-ebayBlue hover:underline"
                      >
                        {issue.url}
                      </Link>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-900">
                      {issue.message}
                    </p>
                    <p className="text-xs text-gray-600">{issue.recommendation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
