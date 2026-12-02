import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us — Direct Sourcing, Sales & Technical Support',
  description:
    'Contact oemeasy.com in India and UAE for urgent plant-down spares, bulk BOM pricing, MPN fitment guidance, or surplus procurement support.',
  path: '/contact',
  keywords: [
    'contact oemeasy',
    'industrial spares sourcing',
    'bulk RFQ inquiry',
    'India UAE industrial supplier',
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
