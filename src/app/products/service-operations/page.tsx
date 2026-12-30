import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { RibbonDivider } from "@/components/graphics/RibbonDivider";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { ProductHardwareShowcase } from "@/components/products/ProductHardwareShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SERVICE_OPERATIONS_FAQS,
  buildPageMetadata,
  getServiceOperationsSchema,
} from "@/lib/seo";
import {
  Layers,
  GitBranch,
  Users,
  MessageSquare,
  Bell,
  CreditCard,
  BarChart3,
  Smartphone,
} from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Service Operations Platform",
  description:
    "Discover the Tevvit Service Operations Platform — work order management, automated customer WhatsApp notifications, digital quotation approvals, payment tracking, and live owner visibility across web and mobile.",
  path: "/products/service-operations/",
  keywords: [
    "Service Operations Platform",
    "work order management",
    "repair shop software",
    "WhatsApp quotation approval",
    "home appliance service software",
    "electronics repair management",
  ],
});

const PLATFORM_CAPABILITIES = [
  {
    code: "01",
    icon: Layers,
    title: "Service operations management",
    summary:
      "A unified operational backbone organizing active jobs, team capacity, priority queues, and resource handoffs in real time.",
    highlights: [
      "Centralized operational queue and intake triage",
      "Clear stage visibility across active assignments",
      "Consistent status definitions across teams",
    ],
  },
  {
    code: "02",
    icon: GitBranch,
    title: "Work order lifecycle",
    summary:
      "Structured progression from initial request intake and diagnostics through execution, verification, and completion.",
    highlights: [
      "Configurable stage progression and checkpoints",
      "Full activity timeline attached to every record",
      "Verifiable completion and handoff readiness",
    ],
  },
  {
    code: "03",
    icon: Users,
    title: "Customer management",
    summary:
      "Maintain clean, searchable customer accounts with historical context, contact details, and past service records.",
    highlights: [
      "Structured customer profiles and history",
      "Linked work orders and communication logs",
      "Fast retrieval across desktop and mobile",
    ],
  },
  {
    code: "04",
    icon: MessageSquare,
    title: "Team collaboration",
    summary:
      "Keep coordinators, specialists, and leadership aligned around shared context rather than scattered chat threads.",
    highlights: [
      "Internal notes anchored to operational records",
      "Role-aware task ownership and handoffs",
      "Reduced status-check interruptions",
    ],
  },
  {
    code: "05",
    icon: Bell,
    title: "One-click customer updates",
    summary:
      "Change a job status once and automatically send the customer a clear update as the request moves forward.",
    highlights: [
      "One-click status changes trigger notifications",
      "Customers see progress without calling the team",
      "A complete communication history on every job",
    ],
  },
  {
    code: "06",
    icon: CreditCard,
    title: "Payments and collection",
    summary:
      "Bridge completed operational work cleanly into billing readiness, payment status tracking, and collection clarity.",
    highlights: [
      "Clear link between completed work and settlement",
      "Pending collection visibility without spreadsheet drift",
      "Structured payment milestone records",
    ],
  },
  {
    code: "07",
    icon: BarChart3,
    title: "Business reporting",
    summary:
      "Readable operational reporting focused on turnaround flow, workload balance, and completion visibility.",
    highlights: [
      "Cycle-time and stage-bottleneck awareness",
      "Team workload and throughput overview",
      "Clean exports and executive clarity",
    ],
  },
  {
    code: "08",
    icon: Smartphone,
    title: "Desktop & mobile browser access",
    summary:
      "Works today across counter desktops, tablets, and staff phone browsers — with a dedicated native mobile app planned for future release.",
    highlights: [
      "Full-screen operations workspace on desktop",
      "Touch-friendly responsive workflow on mobile browsers",
      "Synchronized real-time state across every device",
    ],
  },
];

export default function ServiceOperationsPage() {
  return (
    <>
      <JsonLd data={getServiceOperationsSchema()} />
      {/* Dark Architectural Product Hero */}
      <section className="relative overflow-hidden bg-[#101828] pb-20 pt-32 text-white sm:pb-28 sm:pt-40 bg-swiss-grid-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal immediate>
            <div className="flex flex-wrap items-center gap-3">
              <SectionEyebrow
                index="01"
                label="TEVVIT PLATFORM"
                theme="dark"
              />
              <span className="border border-[#818CF8]/40 bg-[#4F46E5]/25 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E0E7FF]">
                Live Platform · Available Now
              </span>
            </div>

            <h1 className="mt-7 max-w-4xl text-[clamp(2.5rem,5.8vw,4.85rem)] font-bold leading-[1.0] tracking-[-0.04em] text-white">
              Service Operations
              <br />
              Platform<span className="text-[#818CF8]">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[17.5px] leading-[1.65] text-white/75">
              Keep every service order organized with reliable job records and
              complete customer history — then speed up estimate approvals and
              keep customers informed automatically via WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <ArchitecturalButton
                href="/demo/register"
                variant="primary"
                size="lg"
              >
                Try interactive demo
              </ArchitecturalButton>
              <ArchitecturalButton
                href="/contact?enquiry=demo"
                variant="secondary-dark"
                size="lg"
              >
                Book a personalized demo
              </ArchitecturalButton>
              <ArchitecturalButton
                href="#capabilities"
                variant="secondary-dark"
                size="lg"
                showArrow={false}
              >
                Explore capabilities
              </ArchitecturalButton>
            </div>
          </Reveal>

          {/* Laptop Dashboard + Mobile App Hardware Showcase */}
          <Reveal immediate delay={0.16} className="mt-16">
            <ProductHardwareShowcase />
          </Reveal>
        </div>
      </section>

      <RibbonDivider from="dark" to="light" />

      {/* Detailed 8-Area Capabilities Breakdown */}
      <section
        id="capabilities"
        className="bg-[#F8FAFC] py-24 text-[#101828] sm:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionEyebrow
              index="02"
              label="PLATFORM ARCHITECTURE"
              theme="light"
            />
            <h2 className="mt-6 max-w-2xl text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em]">
              Eight connected disciplines in one platform<span className="text-[#4F46E5]">.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PLATFORM_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal
                  key={cap.code}
                  delay={(idx % 2) * 0.06}
                  className="flex flex-col justify-between border border-[#E2E8F0] bg-white p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#667085]">
                        {cap.code} / Capability
                      </span>
                    </div>

                    <h3 className="mt-6 text-[22px] font-bold tracking-[-0.025em] text-[#101828]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#475467]">
                      {cap.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#E2E8F0] pt-5 text-[13.5px] text-[#1D2939]">
                    {cap.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#4F46E5]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>

          {/* Live Platform Availability CTA */}
          <Reveal className="mt-16 border border-[#4F46E5]/25 bg-white p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">
                  LIVE PLATFORM · AVAILABLE NOW
                </p>
                <h3 className="mt-2 text-[24px] font-bold tracking-[-0.025em] text-[#101828]">
                  Ready to run your service operations on Tevvit?
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#475467]">
                  The Service Operations Platform is live and in use by repair
                  and service shops today — responsive across desktop, tablet,
                  and mobile browsers. Guided onboarding is available now;
                  dedicated native mobile apps and additional industry modules
                  are planned next.
                </p>
              </div>

              <div className="shrink-0">
                <ArchitecturalButton
                  href="/contact?enquiry=demo"
                  variant="primary"
                  size="lg"
                >
                  Book a personalized demo
                </ArchitecturalButton>
              </div>
            </div>
          </Reveal>
          {/* GEO-Friendly Frequently Asked Questions */}
          <div className="mt-20 border-t border-[#E2E8F0] pt-16">
            <Reveal>
              <SectionEyebrow
                index="03"
                label="FREQUENTLY ASKED QUESTIONS"
                theme="light"
              />
              <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#101828]">
                Common questions about Tevvit Service Operations
                <span className="text-[#4F46E5]">.</span>
              </h2>
            </Reveal>

            <dl className="mt-10 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {SERVICE_OPERATIONS_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:gap-8"
                >
                  <dt className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#101828] lg:col-span-5">
                    {faq.question}
                  </dt>
                  <dd className="text-[15px] leading-[1.7] text-[#475467] lg:col-span-7">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
