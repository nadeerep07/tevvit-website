import type { Metadata } from "next";
import React from "react";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for Tevvit (tevvit.com), governing use of the official corporate website and product previews.",
  path: "/terms-of-service/",
});

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Purpose and Scope",
    paragraphs: [
      "This placeholder layout outlines the structure for Tevvit's Terms of Service governing access to tevvit.com and, once formally approved and published, future Tevvit software platforms.",
      "Nothing in this draft layout constitutes a binding commercial offer or final approved legal agreement.",
    ],
  },
  {
    id: "website-use",
    number: "02",
    title: "Use of Website Content",
    paragraphs: [
      "Content on tevvit.com is provided for informational purposes to introduce Tevvit, its design philosophy, and upcoming software platforms currently in development.",
      "Product previews and capability descriptions reflect active development direction and remain subject to change prior to general release.",
    ],
  },
  {
    id: "intellectual-property",
    number: "03",
    title: "Brand Assets and Intellectual Property",
    paragraphs: [
      "The Tevvit name, official Tevvit symbol, wordmark, visual compositions, and software concepts presented on this site belong to Tevvit and may not be modified, redistributed, or used without explicit permission.",
    ],
  },
  {
    id: "availability",
    number: "04",
    title: "Product Development and Availability",
    paragraphs: [
      "Tevvit's Service Operations Platform and future ecosystem products are currently in development. Formal service-level terms, subscription agreements, and customer obligations will be published alongside official product availability.",
    ],
  },
  {
    id: "contact-terms",
    number: "05",
    title: "Contact Regarding Terms",
    paragraphs: [
      "Questions regarding these placeholder terms or future commercial agreements may be sent to info.tevvit@gmail.com.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      eyebrow="TERMS OF SERVICE"
      title="Terms of Service"
      subtitle="Structured outline covering website usage, brand ownership, and upcoming platform terms for tevvit.com."
      sections={TERMS_SECTIONS}
    />
  );
}
