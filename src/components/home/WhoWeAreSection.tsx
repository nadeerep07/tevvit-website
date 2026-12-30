"use client";

import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="relative overflow-hidden bg-[#F8FAFC] py-24 text-[#101828] sm:py-32 lg:py-36 bg-swiss-grid-light"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Display Column */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <SectionEyebrow index="01" label="WHO WE ARE" theme="light" />
              <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#101828]">
                Technology
                <br />
                with purpose<span className="text-[#4F46E5]">.</span>
              </h2>
            </Reveal>

            {/* Product outcome visual */}
            <Reveal delay={0.14} className="mt-10 lg:mt-14">
              <div className="overflow-hidden border border-[#E2E8F0] bg-[#101828] p-6 text-white sm:p-8">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                  <span>SERVICE OPERATIONS PLATFORM</span>
                  <span className="text-[#818CF8]">LIVE NOW</span>
                </div>
                <p className="mt-8 max-w-md text-[clamp(1.65rem,3.2vw,2.45rem)] font-bold leading-[1.12] tracking-[-0.03em]">
                  Organized service orders, reliable job records, and complete
                  customer history.
                </p>
                <p className="mt-3 max-w-md text-[14px] leading-[1.65] text-white/70">
                  Built for mobile, electronics, and appliance service shops —
                  with clear estimate approvals and automated WhatsApp updates.
                </p>
                <div className="mt-7 grid grid-cols-1 gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80 sm:grid-cols-3">
                  <span className="border border-white/15 bg-white/5 px-3 py-3">
                    Job records &amp; history
                  </span>
                  <span className="border border-[#818CF8]/50 bg-[#4F46E5]/30 px-3 py-3 text-white">
                    Estimate approvals
                  </span>
                  <span className="border border-white/15 bg-white/5 px-3 py-3">
                    WhatsApp updates
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Offset Editorial Narrative Column */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-[21px] font-medium leading-[1.45] tracking-[-0.02em] text-[#101828] sm:text-[24px]">
                Tevvit is a product-focused technology company dedicated to
                solving meaningful real-world problems through disciplined
                design and resilient engineering.
              </p>

              <p className="mt-6 text-[16px] leading-[1.75] text-[#475467]">
                We don&apos;t build software to add noise to crowded workflows. We
                design and engineer our own software platforms from first
                principles—combining clarity of interface, structural security,
                and dependable performance so organizations can work with
                confidence across every surface.
              </p>

              <p className="mt-5 text-[16px] leading-[1.75] text-[#475467]">
                Rather than operating as a bespoke services shop or limiting our
                identity to a single niche, Tevvit is building a durable
                ecosystem of modern software products shaped around how teams
                actually coordinate, decide, and deliver.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-12 border-t border-[#E2E8F0] pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F46E5]">
                    Model
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#101828]">
                    Product Studio
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F46E5]">
                    Focus
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#101828]">
                    SaaS &amp; Systems
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F46E5]">
                    Standard
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#101828]">
                    Craft &amp; Clarity
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <ArchitecturalButton href="/about" variant="secondary-light">
                  More about Tevvit
                </ArchitecturalButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
