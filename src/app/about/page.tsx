import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { RibbonDivider } from "@/components/graphics/RibbonDivider";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Discover Tevvit — our mission, product philosophy, and commitment to building thoughtful, connected software platforms for modern businesses.",
  path: "/about/",
  keywords: ["About Tevvit", "Tevvit technology company", "SaaS product studio"],
});

const PHILOSOPHY_PILLARS = [
  {
    code: "01",
    title: "Purpose over feature bloat",
    body: "Software should clarify decisions and accelerate real work—never bury people beneath configuration sprawl or disconnected screens.",
  },
  {
    code: "02",
    title: "Design and engineering as one craft",
    body: "Interface hierarchy, interaction speed, data architecture, and security are planned together from day one rather than treated as separate phases.",
  },
  {
    code: "03",
    title: "Long-term product stewardship",
    body: "We build our own platforms with patience and precision, evolving each system intentionally alongside the real operational needs it serves.",
  },
];

const PRINCIPLES = [
  {
    code: "01",
    title: "Thoughtful by design.",
    desc: "Every layout, typographic decision, and interaction is measured against human comprehension and daily usability.",
  },
  {
    code: "02",
    title: "Powerful by engineering.",
    desc: "Strong foundations, predictable state management, and performance under load ensure reliability at every scale.",
  },
  {
    code: "03",
    title: "Security by design.",
    desc: "Access boundaries, data integrity, and privacy protections are intrinsic architectural layers rather than afterthoughts.",
  },
  {
    code: "04",
    title: "Built to evolve.",
    desc: "Modular components and clean system contracts enable our platforms to expand naturally as our ecosystem grows.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-[#F8FAFC] pb-20 pt-32 text-[#101828] sm:pb-28 sm:pt-40 bg-swiss-grid-light">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal immediate>
            <SectionEyebrow index="01" label="ABOUT TEVVIT" theme="light" />
            <h1 className="mt-7 max-w-5xl text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#101828]">
              Making better
              <span className="block sm:ml-[8%] text-stroke-indigo">
                software
              </span>
              <span className="block">
                happen<span className="text-[#4F46E5]">.</span>
              </span>
            </h1>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12">
            <Reveal immediate delay={0.1} className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">
                Introduction
              </p>
              <p className="mt-3 text-[22px] font-semibold leading-[1.4] tracking-[-0.025em] text-[#101828]">
                Tevvit is an independent, product-focused technology company
                building software platforms and digital experiences with clarity
                and intent.
              </p>
            </Reveal>

            <Reveal immediate delay={0.18} className="lg:col-span-6 lg:col-start-7">
              <p className="text-[16px] leading-[1.75] text-[#475467]">
                We believe the tools organizations depend on every day deserve
                the same level of architectural rigor, visual restraint, and
                craft as the world&apos;s best consumer products. Rather than
                chasing short-lived trends or building one-off agency deliverables,
                we focus on originating cohesive software products designed for
                lasting utility.
              </p>
              <p className="mt-5 text-[16px] leading-[1.75] text-[#475467]">
                Inspired by the folded-ribbon geometry of our symbol—distinct
                planes converging cleanly into unified momentum—our work brings
                together engineering discipline, contemporary interface design,
                and dependable cross-platform execution.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision Asymmetric Dark Band */}
      <RibbonDivider from="light" to="dark" />
      <section className="relative overflow-hidden bg-[#101828] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Mission */}
            <Reveal className="border border-white/15 bg-[#0B111E] p-8 sm:p-12 lg:col-span-6">
              <SectionEyebrow index="02" label="COMPANY MISSION" theme="dark" />
              <h2 className="mt-6 text-[30px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
                Simplify operational and digital complexity so people can do
                their best work.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-white/70">
                Our mission is to replace fragmented, friction-heavy workflows
                with cohesive software platforms that feel effortless to use and
                dependable to operate—empowering businesses across industries to
                deliver higher standards every day.
              </p>
            </Reveal>

            {/* Vision */}
            <Reveal
              delay={0.1}
              className="relative overflow-hidden border border-[#4F46E5]/50 bg-[#151F33] p-8 sm:p-12 lg:col-span-6"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 opacity-20"
              >
                <polygon points="40,220 120,20 190,20 110,220" fill="#4F46E5" />
                <polygon points="110,220 190,20 230,20 150,220" fill="#818CF8" />
              </svg>

              <SectionEyebrow index="03" label="COMPANY VISION" theme="dark" />
              <h2 className="mt-6 text-[30px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
                Build an enduring ecosystem of purposeful technology products.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-white/70">
                We envision a growing family of Tevvit platforms—starting with
                service operations and expanding into adjacent domains where
                thoughtful systems design creates outsized everyday clarity and
                value.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <RibbonDivider from="dark" to="white" flip />

      {/* Product Philosophy */}
      <section className="bg-white py-24 text-[#101828] sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionEyebrow
                index="04"
                label="PRODUCT PHILOSOPHY"
                theme="light"
              />
              <h2 className="mt-6 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#101828]">
                Software shaped around real execution<span className="text-[#4F46E5]">.</span>
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#475467]">
                Every decision inside a Tevvit product starts with a direct
                question: does this genuinely reduce complexity for the person
                relying on it?
              </p>
            </Reveal>

            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] lg:col-span-6 lg:col-start-7">
              {PHILOSOPHY_PILLARS.map((item) => (
                <Reveal key={item.code} className="py-8 first:pt-2 last:pb-2">
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-[12px] font-medium text-[#4F46E5]">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#101828]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-[#475467]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design & Engineering Principles + Commitment + Future Direction */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-24 text-[#101828] sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionEyebrow
              index="05"
              label="DESIGN & ENGINEERING PRINCIPLES"
              theme="light"
            />
            <h2 className="mt-6 max-w-2xl text-[clamp(2.1rem,4.2vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.035em]">
              How we build every layer<span className="text-[#4F46E5]">.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((p, idx) => (
              <Reveal
                key={p.code}
                delay={idx * 0.06}
                className="border border-[#E2E8F0] bg-white p-8"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">
                  {p.code} / Principle
                </span>
                <h3 className="mt-4 text-[22px] font-bold tracking-[-0.025em] text-[#101828]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#475467]">
                  {p.desc}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Commitment & Future Direction */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionEyebrow
                index="06"
                label="COMMITMENT TO MEANINGFUL TECHNOLOGY"
                theme="light"
              />
              <h3 className="mt-5 text-[26px] font-bold tracking-[-0.025em] text-[#101828]">
                Built for trust, clarity, and longevity.
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#475467]">
                We measure our work by reliability in daily practice, respect for
                user attention, and transparency in how we communicate progress.
                We never inflate availability or fabricate claims—our focus
                remains squarely on shipping thoughtfully crafted software.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionEyebrow
                index="07"
                label="FUTURE DIRECTION"
                theme="light"
              />
              <h3 className="mt-5 text-[26px] font-bold tracking-[-0.025em] text-[#101828]">
                One brand, an expanding ecosystem of software.
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#475467]">
                Our flagship Service Operations Platform is live, helping repair
                and service teams replace status-call friction with connected
                work orders and automated customer updates. In parallel, our
                architecture is structured to support future Tevvit products
                across modern SaaS tooling.
              </p>
              <div className="mt-7">
                <ArchitecturalButton href="/products" variant="primary">
                  Explore Tevvit products
                </ArchitecturalButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
