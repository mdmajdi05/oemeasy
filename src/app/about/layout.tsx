import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us — Verified OEM Spares & 4-Stage Quality Lab',
  description:
    'Learn how OEMeasy.com eliminates plant downtime with anti-counterfeit serial inspection, load bench testing, NIST calibration, and 24h express dispatch from global hubs.',
  path: '/about',
  keywords: [
    'about OEMeasy',
    'verified industrial spares',
    'OEM quality assurance',
    'industrial surplus escrow',
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      {children}
    </>
  );
}
