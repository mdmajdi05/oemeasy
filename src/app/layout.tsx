import type { Metadata } from "next";
import Script from "next/script";
import { JsonLd } from "@/components/common/json-ld";
import { ChatbotWidget } from "@/components/common/chatbot-widget";
import {
  SITE_CONFIG,
  absoluteUrl,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import "./globals.css";

const defaultOgImageUrl = absoluteUrl(SITE_CONFIG.defaultOgImage);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default:
      "OEMeasy.com | Industrial Electrical, Automation & Test Equipment Marketplace",
    template: "%s | OEMeasy.com",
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
      "OEMeasy.com | Industrial Electrical, Automation & Test Equipment Marketplace",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.baseUrl,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: defaultOgImageUrl,
        width: 1264,
        height: 848,
        alt: "OEMeasy.com Industrial Electrical, Automation & Test Equipment Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OEMeasy.com | Verified Industrial OEM Marketplace",
    description: SITE_CONFIG.description,
    images: [defaultOgImageUrl],
  },
  verification: {
    google: "1UGdppCMnIeCKqlVtHkII6pGtQi5waI9nIETx2v_0L0",
    other: {
      "msvalidate.01": "49F1D9786DD0EE7E989DEA3F617D7A53",
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=4", type: "image/svg+xml" },
      { url: "/oem-icon?v=4", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/icon.svg?v=4",
    apple: "/oem-icon?v=4",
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
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TGHPPRT7"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
