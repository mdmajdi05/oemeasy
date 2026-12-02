import type { Metadata } from "next";
import { JsonLd } from "@/components/common/json-ld";
import { ChatbotWidget } from "@/components/common/chatbot-widget";
import {
  SITE_CONFIG,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default:
      "oemeasy.com | Industrial Electrical, Automation & Test Equipment Marketplace",
    template: "%s | oemeasy.com",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "industrial spares",
    "OEM automation parts",
    "Siemens SIMATIC PLC",
    "Allen-Bradley PowerFlex",
    "Fluke multimeter",
    "Schneider Electric MCB",
    "ABB contactors",
    "surplus electrical equipment",
  ],
  alternates: {
    canonical: SITE_CONFIG.baseUrl,
  },
  openGraph: {
    title:
      "oemeasy.com | Industrial Electrical, Automation & Test Equipment Marketplace",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.baseUrl,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "oemeasy.com | Verified Industrial OEM Marketplace",
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="antialiased selection:bg-blue-100 selection:text-blue-900"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-gray-900 flex flex-col font-sans">
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
