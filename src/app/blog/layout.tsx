import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engineering Journal & MRO Maintenance Guides',
  description:
    'Technical guides on counterfeit PLC detection, MCB Type B/C/D sizing, NIST calibration compliance, VFD drive replacement checklists, and industrial surplus sourcing.',
  path: '/blog',
  keywords: [
    'industrial maintenance blog',
    'PLC counterfeit detection',
    'MCB trip curves',
    'NIST calibration guide',
  ],
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Engineering Journal & Blog', path: '/blog' },
        ])}
      />
      {children}
    </>
  );
}
