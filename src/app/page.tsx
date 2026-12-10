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
  title: "Tevvit — Make better happen.",
  description:
    "Tevvit builds thoughtful software and the Service Operations Platform — helping service and repair businesses manage work orders, send automated WhatsApp updates, and gain live operational visibility.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tevvit — Make better happen.",
    description:
      "Connected service operations software for work orders, digital quotation approvals, automated customer WhatsApp updates, and real-time owner visibility.",
    url: `${SITE_URL}/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Tevvit — Modern Service Operations Platform",
      },
    ],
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
