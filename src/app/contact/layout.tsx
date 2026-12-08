import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us — Direct Sourcing, Sales & Technical Support',
  description:
    'Contact OEMeasy.com in the USA and India for urgent plant-down spares, bulk BOM pricing, MPN fitment guidance, or surplus procurement support.',
  path: '/contact',
  keywords: [
    'contact OEMeasy',
    'industrial spares sourcing',
    'USA India industrial supplier',
    'Houston TX industrial spares',
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />
      {children}
    </>
  );
}
