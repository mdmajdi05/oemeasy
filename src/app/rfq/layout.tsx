import type { Metadata } from 'next';
import { JsonLd } from '@/components/common/json-ld';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Request for Quote (RFQ) — Multi-Line BOM & Bulk Industrial Sourcing',
  description:
    'Submit single or multi-line Bill of Materials (BOM) part numbers to receive volume pricing, GST/export proforma invoices, and 2–4 hour express turnaround quotes.',
  path: '/rfq',
  keywords: [
    'industrial RFQ',
    'BOM quotation',
    'bulk PLC quote',
    'surplus electrical quote',
  ],
});

export default function RfqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Request for Quote (RFQ)', path: '/rfq' },
        ])}
      />
      {children}
    </>
  );
}
