import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "dirham-kit/styles.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import {
  DEFAULT_OG_IMAGE,
  SITE_URL,
  getOrganizationSchema,
} from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4F46E5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Tevvit — Service Operations Platform | Make Better Happen",
    template: "%s — Tevvit",
  },
  description:
    "Tevvit builds thoughtful software and the Service Operations Platform for work orders, WhatsApp updates, and real-time business visibility.",
  keywords: [
    "Tevvit",
    "Service Operations Platform",
    "work order management software",
    "repair shop software",
    "WhatsApp customer notifications",
    "digital quotation approval",
    "appliance service management",
    "service business SaaS",
  ],
  authors: [{ name: "Tevvit", url: SITE_URL }],
  creator: "Tevvit",
  publisher: "Tevvit",
  category: "technology",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Tevvit — Service Operations Platform | Make Better Happen",
    description:
      "Manage work orders, automate customer WhatsApp approvals, and track live business operations in one platform.",
    url: `${SITE_URL}/`,
    siteName: "Tevvit",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Tevvit — Modern Operations for Service Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tevvit — Service Operations Platform | Make Better Happen",
    description:
      "Manage work orders, automate customer WhatsApp approvals, and track live business operations in one platform.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: "/brand/tevvit-symbol-indigo.png",
    apple: "/brand/tevvit-symbol-indigo.png",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#101828] antialiased">
        <GoogleAnalytics />
        <JsonLd data={getOrganizationSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#4F46E5] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
