import type { Metadata } from "next";
import { SOCIAL_LINKS, TEVVIT_BRAND } from "./tokens";

export const SITE_URL = "https://tevvit.com";
export const DEFAULT_OG_IMAGE = "/og-cover.jpg";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const canonicalPath =
    path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const fullUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
      title: `${title} — ${TEVVIT_BRAND.name}`,
      description,
      url: fullUrl,
      siteName: TEVVIT_BRAND.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${TEVVIT_BRAND.name} — ${TEVVIT_BRAND.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${TEVVIT_BRAND.name}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function getOrganizationSchema() {
  const sameAs = SOCIAL_LINKS.map((s) => s.href).filter(
    (href): href is string => Boolean(href)
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: TEVVIT_BRAND.name,
        url: SITE_URL,
        slogan: TEVVIT_BRAND.tagline,
        description:
          "Tevvit is a product-focused technology company building thoughtful software, SaaS platforms, and connected service operations tools.",
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/tevvit-symbol-indigo.png`,
        },
        email: TEVVIT_BRAND.email,
        telephone: TEVVIT_BRAND.phone,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: TEVVIT_BRAND.email,
            telephone: TEVVIT_BRAND.phone,
            availableLanguage: ["English"],
          },
        ],
        sameAs,
        knowsAbout: [
          "Service Operations Management",
          "Work Order Management Software",
          "Automated Customer WhatsApp Notifications",
          "Digital Quotation Approvals",
          "Repair Shop & Appliance Service Software",
          "Cross-Platform Web and Mobile SaaS",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: TEVVIT_BRAND.name,
        description:
          "Official website of Tevvit — building thoughtful software and the Service Operations Platform.",
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const SERVICE_OPERATIONS_FAQS = [
  {
    question: "What is the Tevvit Service Operations Platform?",
    answer:
      "The Tevvit Service Operations Platform is an all-in-one web and mobile workspace designed for service and repair businesses. It connects work order intake, digital quotations, automated customer WhatsApp updates, team assignments, payment tracking, and live business owner visibility in a single system.",
  },
  {
    question: "How does Tevvit keep customers informed without manual status calls?",
    answer:
      "When your team logs a service request, sends a quotation, updates progress, or marks an item ready for collection, Tevvit can automatically deliver clear, branded customer updates via WhatsApp. Customers can approve or decline quotations directly from their phone, syncing back to Staff Web immediately.",
  },
  {
    question: "Which devices can my team use to run Tevvit?",
    answer:
      "Tevvit Staff Web is a fully responsive web application that works today across desktop computers, laptops, tablets, and mobile browsers with no app store installation required. A dedicated native mobile app is also planned as a future companion.",
  },
  {
    question: "What types of businesses is Tevvit built for?",
    answer:
      "Tevvit is built for service-driven businesses that manage customer requests, repairs, diagnostics, or maintenance — including electronics repair centers, home appliance service providers, and general technical or equipment service workshops.",
  },
  {
    question: "How can I try Tevvit before scheduling a live walkthrough?",
    answer:
      "You can launch the curated interactive demo directly in your browser at tevvit.com/demo/ using fictional sample data, with no account or backend setup required. When you are ready to see the complete platform tailored to your operation, you can request a personalized walkthrough via tevvit.com/contact/.",
  },
] as const;

export function getServiceOperationsSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/products/service-operations/#software`,
        name: "Tevvit Service Operations Platform",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web (Desktop, Tablet, Mobile Browser)",
        url: `${SITE_URL}/products/service-operations/`,
        description:
          "Connected service operations software for organized service orders, reliable job records, customer history, digital quotation approvals, automated WhatsApp updates, payment tracking, and real-time owner visibility.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        featureList: [
          "Organized work order intake, reliable job records, and lifecycle tracking",
          "Searchable customer profiles and complete service history",
          "Digital quotations with instant customer Approve/Decline sync",
          "Automated customer WhatsApp confirmations and pickup alerts",
          "Responsive Staff Web across desktop, tablet, and mobile browsers",
          "Payment recording and handover tracking",
          "Real-time owner business overview and throughput analytics",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/products/service-operations/#faq`,
        mainEntity: SERVICE_OPERATIONS_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products/" },
        {
          name: "Service Operations Platform",
          path: "/products/service-operations/",
        },
      ]),
    ],
  };
}
