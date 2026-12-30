import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { ProductHardwareShowcase } from "@/components/products/ProductHardwareShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import {
  GitBranch,
  Users,
  MessageSquare,
  Bell,
  CreditCard,
  BarChart3,
  Globe,
  Layers,
} from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Products",
  description:
    "Explore Tevvit's growing software product ecosystem, beginning with the Service Operations Platform for work orders, customer WhatsApp updates, and real-time visibility.",
  path: "/products/",
  keywords: [
    "Tevvit products",
    "Service Operations Platform",
    "service management SaaS",
    "work order software",
  ],
});

const CORE_CAPABILITIES = [
  { icon: Layers, label: "Service operations management" },
  { icon: GitBranch, label: "Work order lifecycle" },
  { icon: Users, label: "Customer management" },
  { icon: MessageSquare, label: "Team collaboration" },
  { icon: Bell, label: "Customer communication" },
  { icon: CreditCard, label: "Payments and collection" },
  { icon: BarChart3, label: "Business reporting" },
  { icon: Globe, label: "Web and mobile experiences" },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
        ])}
      />
      {/* Ecosystem Header */}
      <section className="relative overflow-hidden bg-[#F8FAFC] pb-20 pt-32 text-[#101828] sm:pb-24 sm:pt-40 bg-swiss-grid-light">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal immediate>
            <SectionEyebrow
              index="01"
              label="PRODUCT ECOSYSTEM"
              theme="light"
            />
            <h1 className="mt-7 max-w-4xl text-[clamp(2.65rem,6vw,5.25rem)] font-bold leading-[1.0] tracking-[-0.04em] text-[#101828]">
              A modular ecosystem
              <br />
              of better software<span className="text-[#4F46E5]">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17.5px] leading-[1.65] text-[#475467]">
              Tevvit builds focused, interconnected software platforms designed
              to replace operational friction with clarity. Each product shares a
              unified design language, strong engineering foundation, and
              consistent cross-platform experience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Flagship Product 01 — Service Operations Platform */}
      <section className="border-t border-[#E2E8F0] bg-white py-20 text-[#101828] sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="overflow-hidden border border-[#E2E8F0] bg-[#101828] text-white">
            <div className="flex flex-col">
              {/* Top Product Summary + Capabilities */}
              <div className="grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                      PRODUCT 01
                    </span>
                    <span className="border border-[#818CF8]/40 bg-[#4F46E5]/20 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E0E7FF]">
                      Live Platform
                    </span>
                  </div>

                  <h2 className="mt-6 text-[clamp(2rem,3.8vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white">
                    Service Operations Platform
                  </h2>

                  <p className="mt-5 text-[16px] leading-[1.7] text-white/75">
                    Keep service orders, job records, and customer history
                    organized across desktop and mobile browsers — with clear
                    estimate approvals and automated WhatsApp updates from
                    intake through handover.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <ArchitecturalButton
                      href="/demo/register"
                      variant="primary"
                    >
                      Try interactive demo
                    </ArchitecturalButton>
                    <ArchitecturalButton
                      href="/contact?enquiry=demo"
                      variant="secondary-dark"
                    >
                      Book a personalized demo
                    </ArchitecturalButton>
                    <ArchitecturalButton
                      href="/products/service-operations"
                      variant="secondary-dark"
                    >
                      View platform details
                    </ArchitecturalButton>
                  </div>
                </div>

                {/* Capability Pills Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-6">
                  {CORE_CAPABILITIES.map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <div
                        key={cap.label}
                        className="flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-3.5 py-3 text-[13px] text-white/85"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#818CF8]" />
                        <span>{cap.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Full-Width Laptop + Phone Hardware Stage */}
              <div className="border-t border-white/10">
                <ProductHardwareShowcase />
              </div>
            </div>
          </div>

          {/* Expandable Multi-Product Ecosystem Architecture */}
          <div className="mt-16">
            <Reveal>
              <SectionEyebrow
                index="02"
                label="EXPANDING ECOSYSTEM"
                theme="light"
              />
              <h2 className="mt-5 text-[28px] font-bold tracking-[-0.03em] text-[#101828] sm:text-[34px]">
                Designed to grow beyond a single platform.
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.7] text-[#475467]">
                Our shared engineering core and interface system allow Tevvit to
                introduce additional products cleanly over time without
                fragmenting how organizations adopt and connect them.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <Reveal className="border border-[#4F46E5]/30 bg-[#F8FAFC] p-7">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#4F46E5]">
                  01 · Live Now
                </span>
                <h3 className="mt-3 text-[19px] font-bold tracking-[-0.02em] text-[#101828]">
                  Service Operations Platform
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475467]">
                  End-to-end operational coordination, work order execution,
                  customer communication, and reporting across web and mobile.
                </p>
              </Reveal>

              <Reveal
                delay={0.08}
                className="border border-dashed border-[#CBD5E1] bg-white p-7"
              >
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                    02 · Planned
                  </span>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#101828]">
                    Native Mobile Companion &amp; Extensions
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475467]">
                    Planned companion mobile apps and additional industry
                    workflow modules extending the core web platform.
                  </p>
              </Reveal>

              <Reveal
                delay={0.16}
                className="border border-dashed border-[#CBD5E1] bg-white p-7"
              >
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                  03 · Future Horizon
                </span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#101828]">
                  New Tevvit Software Platforms
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475467]">
                  Upcoming product lines built on Tevvit&apos;s shared identity,
                  security architecture, and cross-platform standards.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
