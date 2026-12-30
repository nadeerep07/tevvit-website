import type { Metadata } from "next";
import React from "react";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { ContactDetails, LegalLink, OperatorDetails } from "@/components/legal/LegalContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "Terms for using Tevvit’s website and repair and service shop platform, including accounts, subscriptions, WhatsApp messaging and data rights.",
  path: "/terms-of-service/",
});

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "agreement", number: "01", title: "Agreement",
    paragraphs: [
      "These terms govern your use of tevvit.com and the Tevvit platform. By using the service, you agree to these terms. If you use it for a shop, you confirm that you have authority to agree on the shop’s behalf. In these terms, ‘we’ and ‘us’ mean Tevvit.",
      <OperatorDetails key="operator" />,
    ],
  },
  {
    id: "the-service", number: "02", title: "The service",
    paragraphs: [
      "Tevvit is a software-as-a-service platform for repair and service shops. It helps you book in items, track jobs, prepare quotations, record payments, manage collection and send customers updates about their jobs.",
      "The platform includes web.tevvit.com (Workspace for shop staff), business.tevvit.com (Business for shop owners), hq.tevvit.com (our internal administration), api.tevvit.com, and public order-tracking links at web.tevvit.com/t/…. Access to each area depends on your role; internal administration is for Tevvit staff.",
      "The website’s interactive demo is a browser-only simulation. It creates no account or production shop. Initial contact and business details are sent through Web3Forms for demo-related communication. Simulated jobs, customers, payments and messages stay in your browser. Do not enter real customer, payment or operational records in the demo.",
      "Tevvit’s software, name, official logos and website content belong to us or their respective owners. Your subscription gives you permission to use the service under these terms; it does not transfer ownership of the software or brand assets.",
    ],
  },
  {
    id: "accounts-and-security", number: "03", title: "Accounts and security",
    paragraphs: [
      "You must be at least 18 to use a Tevvit account. Give us accurate account details and keep them up to date. Keep credentials safe, give staff appropriate access and remove access when it is no longer needed.",
      "Your shop is responsible for its staff’s actions in the service. Administrators must use two-step verification. Tell us promptly if you suspect your account has been accessed without permission.",
    ],
  },
  {
    id: "shop-responsibilities", number: "04", title: "Shop responsibilities",
    paragraphs: [
      "Use Tevvit lawfully. You decide what information to record about your customers and are responsible for its accuracy. You must have a lawful basis and obtain your customers’ consent before recording their data or sending them WhatsApp messages. Give customers clear information about how their data is used and respect requests to stop messages.",
      <React.Fragment key="text-1">Follow the <LegalLink href="https://www.whatsapp.com/legal/business-policy">WhatsApp Business Policy</LegalLink> and the applicable WhatsApp Commerce policies. Only mark a customer as agreeing to WhatsApp messages if you have obtained their consent.</React.Fragment>,
      "You are responsible for the repair or service work you provide, your quotations, charges, payment records and dealings with your customers.",
    ],
  },
  {
    id: "acceptable-use", number: "05", title: "Acceptable use",
    paragraphs: [
      "Do not send spam or upload unlawful content. Do not try to break security, access another shop’s data, disrupt the service or introduce harmful software. Do not resell the service or give others commercial access without our permission.",
    ],
  },
  {
    id: "subscription-and-payment", number: "06", title: "Subscription, invoices and payment",
    paragraphs: [
      "Your plan, price and payment schedule are as agreed with your shop. We issue Tevvit subscription invoices, and you must pay them by their due dates.",
      "If payment is late, we may restrict access after a grace period. We will tell you the payment deadline and grace period before restricting access.",
    ],
  },
  {
    id: "third-party-services", number: "07", title: "WhatsApp and third-party services",
    paragraphs: [
      "WhatsApp messaging uses the WhatsApp Business Platform provided by Meta Platforms, Inc. Your shop pays Meta’s WhatsApp message fees directly to Meta. These fees are separate from your Tevvit subscription.",
      <React.Fragment key="text-2">Third-party services have their own terms and policies, including the <LegalLink href="https://www.whatsapp.com/legal/business-policy">WhatsApp Business Policy</LegalLink> and <LegalLink href="https://www.facebook.com/privacy/policy">Meta Privacy Policy</LegalLink>. You must follow the terms that apply to your use.</React.Fragment>,
      "We are not responsible for third-party outages or interruptions. Message delivery can be affected by Meta, network availability or the recipient’s settings.",
    ],
  },
  {
    id: "data-and-privacy", number: "08", title: "Data and privacy",
    paragraphs: [
      <React.Fragment key="text-3">Our <LegalLink href="/privacy-policy/">Privacy Policy</LegalLink> explains how we handle information, including website emails and enquiries, the interactive demo, service providers, security and retention.</React.Fragment>,
      "Your shop owns its data. You give us permission to process it as needed to provide the service under your instructions. Your shop is the data controller for the information it records about its customers, and we process that information on your behalf.",
      <React.Fragment key="text-4">You can ask us for an export or deletion of your shop’s data by emailing <LegalLink href="mailto:info.tevvit@gmail.com">info.tevvit@gmail.com</LegalLink>. Follow the <LegalLink href="/privacy-policy/#data-deletion">data deletion instructions</LegalLink> to request deletion. Records that the law requires us to keep, including billing records, cannot be deleted before their retention period ends.</React.Fragment>,
    ],
  },
  {
    id: "availability", number: "09", title: "Availability and changes to the service",
    paragraphs: [
      "We work to keep Tevvit available, but do not promise uninterrupted or error-free access. Maintenance, security work and events outside our control may interrupt the service.",
      "We may improve or change features. We will give reasonable notice of significant changes that affect your use where practical. Any specific availability commitment must be agreed with your shop.",
    ],
  },
  {
    id: "suspension-and-termination", number: "10", title: "Suspension and termination",
    paragraphs: [
      "You can ask to close your shop’s account by contacting us. Any subscription cancellation arrangements agreed with your shop apply. Closing an account does not remove amounts already owed.",
      "We may suspend or end access if you breach these terms, fail to pay after the grace period, put the service or others at risk, or if the law requires it. We will explain the reason and give you a chance to resolve the issue where practical. Urgent security or legal issues may require immediate action.",
      "After closure, we handle your data under the retention and deletion provisions in our Privacy Policy. You can request an export or deletion by contacting us.",
    ],
  },
  {
    id: "liability", number: "11", title: "Disclaimers and limitation of liability",
    paragraphs: [
      "We provide the service as available. To the extent the law allows, we do not guarantee that it will meet every requirement or be free of errors. You remain responsible for checking your records and decisions made using the service.",
      "To the extent the law allows, we are not liable for indirect losses, lost profits or lost business opportunities arising from your use of the service. Nothing in these terms excludes or limits responsibility that cannot legally be excluded or limited, or removes rights the law gives you.",
    ],
  },
  {
    id: "governing-law", number: "12", title: "Governing law",
    paragraphs: [<React.Fragment key="text-5">These terms are governed by the laws of the United Arab Emirates. Disputes are subject to the courts of Dubai, unless applicable law requires otherwise.</React.Fragment>],
  },
  {
    id: "terms-changes", number: "13", title: "Changes to these terms",
    paragraphs: ["We may update these terms as the service or our obligations change. We will publish the updated terms here and change the date at the top. We will give you reasonable notice of significant changes before they take effect. If you do not agree to a change, contact us about closing your account before it takes effect."],
  },
  {
    id: "contact", number: "14", title: "Contact",
    paragraphs: ["For questions about these terms, subscriptions or your account, contact us:", <ContactDetails key="contact" />],
  },
];

export default function TermsOfServicePage() {
  return <LegalLayout eyebrow="TERMS OF SERVICE" title="Terms of Service" subtitle="The terms for using our website and the Tevvit platform for your shop." updated="2026-12-18" sections={TERMS_SECTIONS} />;
}
