import type { Metadata } from "next";
import React from "react";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Tevvit (tevvit.com), describing how enquiry and demo configuration details are handled.",
  path: "/privacy-policy/",
});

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
      "If you use the demo configuration form, the initial contact and business details you submit are sent to Tevvit through Web3Forms for demo-related communication. The same details are also held temporarily in frontend memory to personalize the current browser session.",
      "Specific data processing purposes, retention periods, and lawful bases for future SaaS products will be detailed in the finalized policy prior to product launch.",
    ],
  },
  {
    id: "demo-information",
    number: "04",
    title: "Demo Information",
    paragraphs: [
      "The demonstration does not create an account, production organization, or server-side demo session. Temporary personalization details remain in browser session storage for your active tab and are never stored in a Tevvit backend. Simulated customers, work orders, payments and WhatsApp conversations remain strictly local to your browser and are never submitted through Web3Forms. Please do not enter real customer, payment, or operational records.",
      "Web3Forms is used as the form delivery provider for the initial registration details. Tevvit does not automatically subscribe visitors to marketing communications through this form.",
    ],
  },
  {
    id: "security-and-protection",
    number: "05",
    title: "Security and Safeguards",
    paragraphs: [
      "Tevvit designs its systems around security-by-design principles. Formal technical and organizational safeguards applicable to live hosted services will be documented in the approved policy.",
    ],
  },
  {
    id: "contact-privacy",
    number: "06",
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
