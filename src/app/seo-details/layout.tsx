import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SEO Details — Protected Internal Audit Console',
  description:
    'Protected read-only internal SEO audit console for authorized team members.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function SeoDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
