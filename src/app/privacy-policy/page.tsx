import type { Metadata } from "next";
import React from "react";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { ContactDetails, LegalLink, OperatorDetails } from "@/components/legal/LegalContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "How Tevvit handles information across its website and repair and service shop platform, including WhatsApp messages, retention and data deletion.",
  path: "/privacy-policy/",
});

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "who-we-are", number: "01", title: "Who we are",
    paragraphs: [
      "Tevvit is a software-as-a-service platform for repair and service shops. In this policy, ‘we’ and ‘us’ mean Tevvit.",
      <OperatorDetails key="operator" />,
    ],
  },
  {
    id: "scope", number: "02", title: "Scope",
    paragraphs: [
      "This policy covers tevvit.com and the Tevvit platform: web.tevvit.com (Workspace for shop staff), business.tevvit.com (Business for shop owners), hq.tevvit.com (our internal administration), api.tevvit.com, and public order-tracking links at web.tevvit.com/t/….",
      "It covers shop owners, staff, people who contact us through the website or email, and customers whose information shops record in Tevvit.",
    ],
  },
  {
    id: "our-role", number: "03", title: "Our role",
    paragraphs: [
      "Shops are our customers. We are the data controller for shop accounts and website enquiries. This means we decide how and why we use that information to manage our relationship with you.",
      "Each shop decides what it records about its customers and is the data controller for that information. We are the data processor: we handle it on the shop’s behalf and under its instructions.",
    ],
  },
  {
    id: "information-collected", number: "04", title: "Information we collect",
    paragraphs: [
      "Shop staff accounts: name, email, role, passwords stored only as secure hashes, two-step verification settings for administrators, and sign-in and security logs including IP address, device or browser, and times.",
      "Shop customers: name, mobile number, optional email, and whether they agreed to receive WhatsApp messages.",
      "Jobs: items booked in, including type, brand, model and serial number; the reported problem; notes; photos; quotations; payments recorded by the shop; and job status history.",
      "Messages: the text of WhatsApp messages sent to customers, delivery status (sent, delivered, read or failed), and customer replies.",
      "Billing and audit records: Tevvit subscription invoices and payments for each shop, and audit logs of important actions. Billing records cannot be deleted while the law requires us to keep them.",
      "Emails and website enquiries: your name, email, contact details, optional company name and message contents. Website demo and enquiry forms use Web3Forms to deliver the details you submit to us. We also save these details in a private Google Sheet.",
      "Website analytics: on tevvit.com we use Google Analytics 4 to measure aggregated page views, traffic sources, search referrals and enquiry conversions (such as form submissions). We do not send your name, email, phone number or simulated demo entries to Google Analytics.",
      "The interactive demo runs only in your browser. Initial registration contact and business details are sent through Web3Forms, saved in our private Google Sheet and used to personalise the demo. Temporary personalisation details stay in session storage for your active tab. No account, production organisation or server-side demo session is created. Simulated customers, jobs, payments and WhatsApp conversations, and any photo or logo you add, stay in your browser and are not sent to Web3Forms, Google or a Tevvit backend. Please do not enter real customer, payment or operational records.",
    ],
  },
  {
    id: "how-information-is-used", number: "05", title: "How we use information",
    paragraphs: [
      "We use information to run the service for your shop: booking in items, tracking jobs, preparing quotations, recording payments and managing collection. We also send your customers updates about their own jobs when they have agreed to receive them.",
      "We use information for security and fraud prevention, support, subscription billing and meeting legal obligations. We use emails, enquiries and demo registration details to respond to your questions and provide requested demo or product information.",
      "We do not sell your data, use it for advertising or profile you. The demo form does not automatically subscribe you to marketing communications.",
    ],
  },
  {
    id: "whatsapp-messages", number: "06", title: "WhatsApp messages",
    paragraphs: [
      "Shops can send job updates through the WhatsApp Business Platform provided by Meta Platforms, Inc. Updates include item received, quotation ready, ready for collection and handed over. A message is sent only when the shop has marked the customer as agreeing to WhatsApp messages.",
      <React.Fragment key="text-1">You can stop these messages at any time by telling the shop or emailing <LegalLink href="mailto:info.tevvit@gmail.com">info.tevvit@gmail.com</LegalLink>.</React.Fragment>,
      <React.Fragment key="text-2">Meta processes messages under its own terms and privacy policy. See the <LegalLink href="https://www.whatsapp.com/legal/business-policy">WhatsApp Business Policy</LegalLink> and <LegalLink href="https://www.facebook.com/privacy/policy">Meta Privacy Policy</LegalLink>.</React.Fragment>,
    ],
  },
  {
    id: "service-providers", number: "07", title: "Service providers and international transfers",
    paragraphs: [
      "We use service providers (also called sub-processors) to operate the service. Amazon Web Services hosts the platform and database in its Asia Pacific region in Mumbai, India. Cloudinary stores job photos. Meta Platforms provides customer messaging through the WhatsApp Business Platform.",
      "Vercel hosts tevvit.com. Web3Forms delivers website demo and enquiry forms. Google Sheets (Google LLC) stores the details submitted through these forms. Google Analytics 4 (Google LLC) provides website traffic and enquiry analytics on tevvit.com. An email delivery provider sends account emails.",
      "These providers may process data outside your country. Data is protected by the providers’ safeguards when processed internationally.",
    ],
  },
  {
    id: "retention", number: "08", title: "How long we keep information",
    paragraphs: [
      "We keep shop account and service data while your shop’s account is active. After you close your shop’s account, we delete or anonymise its data within 90 days, except records we must keep by law.",
      "We keep billing records for 5 years to meet legal requirements. Backups expire within 30 days.",
      "We keep website enquiries, emails and demo registration details for as long as needed to respond to you and manage the enquiry, or to meet legal obligations. You can request deletion as described below.",
    ],
  },
  {
    id: "security", number: "09", title: "Security",
    paragraphs: [
      "We use encrypted connections (HTTPS), securely hashed passwords and two-step verification for administrators. Secrets are kept in a managed secret store. Each shop’s data is kept in its own separate database area. We log access and make daily backups.",
      "No system can guarantee complete security. Keep your sign-in details safe and tell us if you suspect unauthorised access.",
    ],
  },
  {
    id: "your-rights", number: "10", title: "Your rights",
    paragraphs: [
      "Depending on the law that applies to you, you can request access to your information, correction or deletion, object to its use, or withdraw your consent. Withdrawing consent does not affect use that was lawful before you withdrew it.",
      "If you are a shop’s customer, contact the shop first. It controls the information it records about you. We will help the shop respond to your request. For shop accounts and website enquiries, contact us directly.",
    ],
  },
  {
    id: "data-deletion", number: "11", title: "Data deletion",
    paragraphs: ["To request deletion of your information:"],
    steps: [
      <React.Fragment key="text-3">Email <LegalLink href="mailto:info.tevvit@gmail.com?subject=Data%20deletion%20request">info.tevvit@gmail.com</LegalLink> with the subject “Data deletion request”.</React.Fragment>,
      "Include your name and the mobile number or email you used. If you are a shop’s customer, include the shop’s name. We may need to verify your identity and coordinate with the shop before deleting its records.",
      "We confirm receipt within 7 days and complete deletion within 30 days, except records the law requires us to keep. We will tell you about any records we must retain.",
      "Shop owners can also ask us to delete their whole shop account and data. The same request process applies. Account closure without a deletion request follows the 90-day retention period above.",
    ],
  },
  {
    id: "children", number: "12", title: "Children",
    paragraphs: ["Tevvit accounts are not intended for people under 18. If you believe someone under 18 has created an account, contact us so we can address it."],
  },
  {
    id: "policy-changes", number: "13", title: "Changes to this policy",
    paragraphs: ["We may update this policy as our service or obligations change. We will publish the updated policy here and change the date at the top. We will notify you of significant changes where required."],
  },
  {
    id: "contact", number: "14", title: "Contact",
    paragraphs: ["For privacy questions or requests about your information, contact us:", <ContactDetails key="contact" />],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalLayout eyebrow="PRIVACY POLICY" title="Privacy Policy" subtitle="How we handle your information across our website and the Tevvit platform." updated="2026-12-31" sections={PRIVACY_SECTIONS} />;
}
