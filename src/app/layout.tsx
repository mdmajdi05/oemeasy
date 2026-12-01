import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "oemeasy.com | Industrial Electrical, Automation & Test Equipment Marketplace",
  description:
    "B2B Industrial Marketplace for Electrical Equipment, Automation & Motion Control, and Test Equipment.",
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
        {children}
      </body>
    </html>
  );
}
