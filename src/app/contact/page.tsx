import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Tevvit for product enquiries, general questions, or support.",
};

export default function ContactPage() {
  return (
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
                Whether you want to learn more about our upcoming Service
                Operations Platform, explore partnerships, or ask a general
                question, our team is ready to listen.
              </p>
            </Reveal>

            <Reveal immediate delay={0.12} className="mt-10 space-y-6">
              <div className="border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#4F46E5]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${TEVVIT_BRAND.email}`}
                  className="group mt-3 inline-flex items-center gap-2.5 text-[18px] font-semibold text-[#101828] transition-colors hover:text-[#4F46E5]"
                >
                  <Mail className="h-4 w-4 text-[#4F46E5]" />
                  <span>{TEVVIT_BRAND.email}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#667085] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-2 text-[13.5px] text-[#667085]">
                  For product enquiries, early updates, and official company
                  correspondence.
                </p>
              </div>

              <div className="border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                  Need Help?
                </p>
                <p className="mt-2 text-[15px] font-medium text-[#101828]">
                  Visit the Tevvit Support Centre
                </p>
                <Link
                  href="/support"
                  className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4F46E5] hover:underline"
                >
                  <span>Go to Support Centre</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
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
  );
}
