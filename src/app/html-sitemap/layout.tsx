import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'HTML Sitemap — Complete Industrial Directory',
  description:
    'Browse the complete directory of OEMeasy.com pages, industrial hardware categories, OEM brands, verified MPN spare parts, and engineering guides.',
  path: '/html-sitemap',
  keywords: [
    'OEMeasy html sitemap',
    'industrial spares directory',
    'OEM parts catalog index',
    'PLC automation sitemap',
  ],
});

export default function HtmlSitemapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'HTML Sitemap', path: '/html-sitemap' },
        ])}
      />
      {children}
    </>
  );
}
