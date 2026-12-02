import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Verified Global OEM Manufacturers & Brands Directory',
  description:
    'Browse 14 tier-1 industrial OEM brands including Siemens, Allen-Bradley, Fluke, Schneider Electric, ABB, Omron, Keysight, Mitsubishi, Delta, Yaskawa, FLIR, and Eaton.',
  path: '/brands',
  keywords: [
    'Siemens industrial spares',
    'Allen-Bradley PLCs',
    'Fluke calibration tools',
    'Schneider Electric switchgear',
    'ABB contactors',
  ],
});

export default function BrandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'OEM Brands Directory', path: '/brands' },
        ])}
      />
      {children}
    </>
  );
}
