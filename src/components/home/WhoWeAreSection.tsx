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
          <div className="lg:col-span-6">
            <Reveal>
              <SectionEyebrow index="01" label="WHO WE ARE" theme="light" />
              <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#101828]">
                Technology
                <br />
                with purpose<span className="text-[#4F46E5]">.</span>
              </h2>
            </Reveal>

            {/* Architectural 60-degree Folded Plane Schematic */}
            <Reveal delay={0.14} className="mt-12 lg:mt-16">
              <div className="relative border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#667085]">
                  <span>FIG. 01 — FOLDED SYSTEM ARCHITECTURE</span>
                  <span className="text-[#4F46E5]">60° AXIS</span>
                </div>

                <svg
                  viewBox="0 0 480 230"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Abstract architectural diagram of interlocking folded software planes"
                >
                  <defs>
                    <linearGradient id="whoPlaneA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#818CF8" />
                    </linearGradient>
                    <linearGradient id="whoPlaneB" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#101828" />
                      <stop offset="100%" stopColor="#1E293B" />
                    </linearGradient>
                  </defs>

                  {/* Precision isometric grid lines */}
                  <g stroke="#E2E8F0" strokeWidth="1">
                    <line x1="20" y1="190" x2="460" y2="190" />
                    <line x1="20" y1="40" x2="460" y2="40" />
                    <line x1="95" y1="210" x2="195" y2="20" strokeDasharray="3 4" />
                    <line x1="215" y1="210" x2="315" y2="20" strokeDasharray="3 4" />
                    <line x1="335" y1="210" x2="435" y2="20" strokeDasharray="3 4" />
                  </g>

                  {/* Rear Midnight structural plane */}
                  <polygon
                    points="100,175 265,175 335,55 170,55"
                    fill="url(#whoPlaneB)"
                    opacity="0.95"
                  />

                  {/* Intersecting Periwinkle bridge fold */}
                  <polygon
                    points="170,150 285,150 355,35 240,35"
                    fill="#818CF8"
                    opacity="0.32"
                  />

                  {/* Foreground Electric Indigo crisp plane */}
                  <polygon
                    points="145,195 235,195 315,60 225,60"
                    fill="url(#whoPlaneA)"
                  />

                  {/* Crisp specular fold edge */}
                  <line
                    x1="145"
                    y1="195"
                    x2="225"
                    y2="60"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />

                  {/* Architectural labels */}
                  <g fill="#475467" fontFamily="monospace" fontSize="9.5">
                    <text x="24" y="30">FOUNDATION</text>
                    <text x="358" y="206">EXPERIENCE LAYER</text>
                  </g>
                </svg>
              </div>
            </Reveal>
          </div>

          {/* Right Offset Editorial Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:col-start-8">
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
