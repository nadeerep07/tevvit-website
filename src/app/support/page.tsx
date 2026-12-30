import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { TEVVIT_BRAND } from "@/lib/tokens";
import {
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  BookOpen,
  FileCode2,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Support",
  description:
    "Tevvit Support Centre — product support, general enquiries, account assistance, and documentation resources.",
  path: "/support/",
  keywords: ["Tevvit support", "Tevvit help", "service operations support"],
});

const SUPPORT_CHANNELS = [
  {
    code: "01",
    icon: LifeBuoy,
    title: "Product support",
    description:
      "Questions regarding Tevvit Workspace, Business Overview, workflow guidance, or technical troubleshooting.",
    actionLabel: "Request product support",
    href: "/contact?enquiry=support",
  },
  {
    code: "02",
    icon: MessageSquare,
    title: "General enquiries",
    description:
      "Connect with the Tevvit team about product releases, company updates, or exploratory conversations.",
    actionLabel: "Send a general enquiry",
    href: "/contact?enquiry=general",
  },
  {
    code: "03",
    icon: ShieldCheck,
    title: "Account assistance",
    description:
      "Help with workspace access, permissions, billing inquiries, and organization onboarding questions.",
    actionLabel: "Get account assistance",
    href: "/contact?enquiry=support",
  },
];

const FUTURE_DOCS = [
  {
    icon: BookOpen,
    title: "Platform Guides",
    status: "In Preparation",
    summary:
      "Structured walkthroughs for service operations, work order lifecycles, customer workflows, and team coordination.",
  },
  {
    icon: FileCode2,
    title: "Release Notes & Architecture",
    status: "In Preparation",
    summary:
      "Transparent product changelogs, capability updates, and system reliability notes for Tevvit customers.",
  },
];

export default function SupportPage() {
  return (
    <section className="min-h-screen bg-[#F8FAFC] pb-24 pt-32 text-[#101828] sm:pb-32 sm:pt-40 bg-swiss-grid-light">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <Reveal immediate>
          <SectionEyebrow index="01" label="SUPPORT CENTRE" theme="light" />
          <h1 className="mt-6 max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#101828]">
            How can we help<span className="text-[#4F46E5]">?</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-[#475467]">
            Reach our team directly for product support, onboarding assistance,
            general enquiries, and account help.
          </p>
        </Reveal>

        {/* Three Core Support Pathways */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SUPPORT_CHANNELS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.code}
                delay={idx * 0.06}
                className="flex flex-col justify-between border border-[#E2E8F0] bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#667085]">
                      {item.code}
                    </span>
                  </div>
                  <h2 className="mt-6 text-[21px] font-bold tracking-[-0.025em] text-[#101828]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#475467]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#E2E8F0] pt-5">
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#4F46E5] hover:text-[#4338CA]"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Direct Contact Support Band */}
        <Reveal className="mt-12 border border-[#101828] bg-[#101828] p-8 text-white sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                CONTACT SUPPORT
              </p>
              <h2 className="mt-3 text-[28px] font-bold tracking-[-0.03em] text-white">
                Direct support via email
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/70">
                Write to us directly with your question, context, or request and
                our team will respond via email.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <TrackedContactLink
                  channel="email"
                  location="support_banner"
                  href={`mailto:${TEVVIT_BRAND.email}`}
                  className="inline-flex items-center gap-2.5 font-mono text-[15px] text-[#818CF8] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>{TEVVIT_BRAND.email}</span>
                </TrackedContactLink>
                <TrackedContactLink
                  channel="phone"
                  location="support_banner"
                  href={TEVVIT_BRAND.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-[15px] text-white/85 hover:text-[#818CF8]"
                >
                  <Phone className="h-4 w-4 text-[#818CF8]" />
                  <span>{TEVVIT_BRAND.phone}</span>
                </TrackedContactLink>
                <TrackedContactLink
                  channel="whatsapp"
                  location="support_banner"
                  href={TEVVIT_BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#818CF8] hover:text-white"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </TrackedContactLink>
              </div>
            </div>

            <div className="shrink-0">
              <ArchitecturalButton
                href="/contact?enquiry=support"
                variant="primary"
                size="lg"
              >
                Open support form
              </ArchitecturalButton>
            </div>
          </div>
        </Reveal>

        {/* Future Documentation & Help Centre Areas */}
        <div className="mt-16 border-t border-[#E2E8F0] pt-14">
          <Reveal>
            <SectionEyebrow
              index="02"
              label="DOCUMENTATION & HELP CENTRE"
              theme="light"
            />
            <h2 className="mt-5 text-[28px] font-bold tracking-[-0.03em] text-[#101828]">
              Self-service knowledge base &amp; onboarding resources.
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FUTURE_DOCS.map((doc) => {
              const Icon = doc.icon;
              return (
                <Reveal
                  key={doc.title}
                  className="border border-dashed border-[#CBD5E1] bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#4F46E5]" />
                    <span className="border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#667085]">
                      {doc.status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-semibold text-[#101828]">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475467]">
                    {doc.summary}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
