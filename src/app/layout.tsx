import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const viewport: Viewport = {
  themeColor: "#8B3028",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "JanaKavach (ଜନକବଚ) — AI for a Safer and Smarter Odisha",
  description:
    "An offline-first disaster management and citizen assistance platform designed for Odisha. Access 11 offline safety guides, report local incidents, discover shelters, and receive district-based disaster advisories.",
  keywords: [
    "JanaKavach",
    "ଜନକବଚ",
    "Odisha disaster management",
    "Offline disaster safety guides",
    "District-based disaster warnings",
    "Citizen incident reporting",
    "Odisha AI Hackathon",
    "Cyclone safety Odisha",
    "Odia disaster guides",
    "Shelter Truth Ledger",
  ],
  authors: [{ name: "JanaKavach Research Team" }],
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "JanaKavach (ଜନକବଚ) — AI for a Safer and Smarter Odisha",
    description:
      "Offline-first disaster management for Odisha: 11 native bilingual safety guides, district-based audible disaster warnings, citizen incident reporting, and shelter discovery.",
    url: siteUrl || "/",
    siteName: "JanaKavach",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JanaKavach Cultural Shield and Disaster Safety Platform for Odisha",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JanaKavach (ଜନକବଚ) — AI for a Safer and Smarter Odisha",
    description:
      "Offline-first disaster safety guides, district-based disaster warnings, and citizen incident reporting for Odisha communities.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "JanaKavach (ଜନକବଚ)",
    operatingSystem: "Android",
    applicationCategory: "UtilitiesApplication",
    softwareVersion: "1.0.13",
    description:
      "Offline-first disaster management and citizen assistance research prototype for Odisha with 11 native bilingual safety guides, district-based disaster warnings, and incident reporting.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#F7F1E5] text-[#1E2522] antialiased selection:bg-[#8B3028] selection:text-[#F7F1E5]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
