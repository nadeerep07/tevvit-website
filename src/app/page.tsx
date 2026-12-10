import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { BrandPrinciplesSection } from "@/components/home/BrandPrinciplesSection";
import { TechnologyExperienceSection } from "@/components/home/TechnologyExperienceSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { RibbonDivider } from "@/components/graphics/RibbonDivider";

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
