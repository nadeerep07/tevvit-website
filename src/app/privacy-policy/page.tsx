import type { Metadata } from "next";
import React from "react";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Structured Privacy Policy layout for Tevvit (tevvit.com), pending formal legal finalization.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview and Scope",
    paragraphs: [
      "This placeholder section outlines how Tevvit (tevvit.com) intends to describe its approach to handling information collected through its corporate website and future software platforms.",
      "Finalized legal definitions, governing jurisdictions, and entity details will replace this draft text once formally reviewed and approved.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information You Provide Directly",
    paragraphs: [
      "When visitors communicate with Tevvit via email (info.tevvit@gmail.com) or enquiry forms, contact details such as name, email address, optional company name, and message contents may be received for responding to the enquiry.",
      "This static informational website does not operate user accounts or process payments directly.",
    ],
  },
  {
    id: "how-information-is-used",
    number: "03",
    title: "Intended Use of Information",
    paragraphs: [
      "Enquiry information is used solely to respond to product questions, provide support assistance, and share requested updates regarding Tevvit products.",
      "Specific data processing purposes, retention periods, and lawful bases for future SaaS products will be detailed in the finalized policy prior to product launch.",
    ],
  },
  {
    id: "security-and-protection",
    number: "04",
    title: "Security and Safeguards",
    paragraphs: [
      "Tevvit designs its systems around security-by-design principles. Formal technical and organizational safeguards applicable to live hosted services will be documented in the approved policy.",
    ],
  },
  {
    id: "contact-privacy",
    number: "05",
    title: "Privacy Enquiries",
    paragraphs: [
      "For questions regarding privacy practices or upcoming policy updates, contact Tevvit directly at info.tevvit@gmail.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="PRIVACY POLICY"
      title="Privacy Policy"
      subtitle="Structured outline covering how Tevvit approaches information handling and transparency across tevvit.com."
      sections={PRIVACY_SECTIONS}
    />
  );
}
