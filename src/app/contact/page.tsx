import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Tevvit to request a personalized Service Operations Platform demo, ask product questions, or reach our support team.",
  path: "/contact/",
  keywords: ["Contact Tevvit", "request Tevvit demo", "Tevvit support"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <section className="min-h-screen bg-[#F8FAFC] pb-24 pt-32 text-[#101828] sm:pb-32 sm:pt-40 bg-swiss-grid-light">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Contact Details */}
          <div className="lg:col-span-5">
            <Reveal immediate>
              <SectionEyebrow index="01" label="CONTACT" theme="light" />
              <h1 className="mt-6 text-[clamp(2.5rem,5.4vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#101828]">
                Start a
                <br />
                conversation<span className="text-[#4F46E5]">.</span>
              </h1>
              <p className="mt-5 max-w-md text-[16.5px] leading-[1.7] text-[#475467]">
                Whether you want a personalized walkthrough of the Tevvit
                Service Operations Platform, help onboarding your team, or
                answers to a general question, we are ready to help.
              </p>
            </Reveal>

            <Reveal immediate delay={0.12} className="mt-10 space-y-5">
              <div className="border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#4F46E5]">
                  Direct Email
                </p>
                <TrackedContactLink
                  channel="email"
                  location="contact_sidebar"
                  href={`mailto:${TEVVIT_BRAND.email}`}
                  className="group mt-3 inline-flex items-center gap-2.5 text-[18px] font-semibold text-[#101828] transition-colors hover:text-[#4F46E5]"
                >
                  <Mail className="h-4 w-4 text-[#4F46E5]" />
                  <span>{TEVVIT_BRAND.email}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#667085] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </TrackedContactLink>
                <p className="mt-2 text-[13.5px] text-[#667085]">
                  For product enquiries, demo requests, onboarding, and official
                  company correspondence.
                </p>
              </div>

              <div className="border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#4F46E5]">
                  Phone &amp; WhatsApp
                </p>
                <TrackedContactLink
                  channel="phone"
                  location="contact_sidebar"
                  href={TEVVIT_BRAND.phoneHref}
                  className="group mt-3 inline-flex items-center gap-2.5 font-mono text-[17px] font-semibold text-[#101828] transition-colors hover:text-[#4F46E5]"
                >
                  <Phone className="h-4 w-4 text-[#4F46E5]" />
                  <span>{TEVVIT_BRAND.phone}</span>
                </TrackedContactLink>
                <div className="mt-3">
                  <TrackedContactLink
                    channel="whatsapp"
                    location="contact_sidebar"
                    href={TEVVIT_BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4F46E5] hover:underline"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TrackedContactLink>
                </div>
              </div>

              <div className="border border-[#E2E8F0] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                      Connect
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium text-[#101828]">
                      Follow Tevvit channels
                    </p>
                  </div>
                  <SocialLinksRow theme="light" />
                </div>
                <div className="mt-4 border-t border-[#E2E8F0] pt-4">
                  <Link
                    href="/support"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4F46E5] hover:underline"
                  >
                    <span>Visit the Tevvit Support Centre</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <Reveal immediate delay={0.16}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
