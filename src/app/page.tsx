import type { Metadata } from "next";
import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { BrandPrinciplesSection } from "@/components/home/BrandPrinciplesSection";
import { TechnologyExperienceSection } from "@/components/home/TechnologyExperienceSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { RibbonDivider } from "@/components/graphics/RibbonDivider";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tevvit — Service Operations Platform | Make Better Happen",
  description:
    "Tevvit builds thoughtful software and the Service Operations Platform for work orders, WhatsApp updates, and real-time business visibility.",
  alternates: { canonical: "/" },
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
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RibbonDivider from="dark" to="light" />
      <WhoWeAreSection />
      <ProductShowcaseSection />
      <RibbonDivider from="white" to="dark" flip />
      <BrandPrinciplesSection />
      <RibbonDivider from="dark" to="light" />
      <TechnologyExperienceSection />
      <FinalCtaSection />
    </>
  );
}
