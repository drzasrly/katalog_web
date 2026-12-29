import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#081321",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Jasa Pembuatan Website Profesional & Solusi Digital`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Ardhi Studio",
    "jasa pembuatan website",
    "website UMKM",
    "website katalog produk",
    "website F&B",
    "website hospitality",
    "dashboard admin",
    "sistem reservasi online",
    "digital agency Indonesia",
  ],
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    slogan: siteConfig.tagline,
    priceRange: "Rp350.000 - Rp6.500.000+",
    areaServed: "ID",
    serviceType: [
      "Pengembangan Website Profil Usaha",
      "Website Katalog Produk",
      "Website Custom & Dashboard Admin",
      "Sistem Reservasi Online",
      "Maintenance Website",
    ],
  };

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased bg-surface text-ink selection:bg-teal-100 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
