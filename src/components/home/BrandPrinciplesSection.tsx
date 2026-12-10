"use client";

import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function BrandPrinciplesSection() {
  return (
    <section
      id="what-drives-us"
      className="relative overflow-hidden bg-[#101828] py-24 text-[#F8FAFC] sm:py-32 lg:py-36 bg-swiss-grid-dark"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow index="03" label="WHAT DRIVES US" theme="dark" />
              <h2 className="mt-6 text-[clamp(2.4rem,5vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
                Better is built
                <br />
                differently<span className="text-[#818CF8]">.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-[16px] leading-[1.7] text-white/65">
                Every Tevvit product is shaped by four non-negotiable
                disciplines—balancing editorial clarity on the surface with
                structural rigor underneath.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Principle Compositions (Not Identical Cards) */}
        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Principle 01 — Wide Feature Composition (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-[#0B111E] p-7 transition-colors duration-300 hover:border-[#818CF8]/50 sm:p-10">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                  01 / Principle
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  Design Discipline
                </span>
              </div>

              <div className="relative z-10 my-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <h3 className="text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[34px]">
                    Thoughtful by design.
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
                    Clarity is an engineering decision. We strip away visual
                    friction, ambiguous controls, and unnecessary steps so every
                    screen communicates hierarchy, intent, and calm precision.
                  </p>
                </div>

                {/* Custom Folded Plane Illustration */}
                <div className="sm:col-span-5">
                  <svg
                    viewBox="0 0 220 150"
                    className="h-auto w-full transition-transform duration-500 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <polygon
                      points="25,120 115,120 155,40 65,40"
                      fill="#1D2939"
                      stroke="#818CF8"
                      strokeOpacity="0.35"
                    />
                    <polygon
                      points="65,105 155,105 195,25 105,25"
                      fill="#4F46E5"
                      fillOpacity="0.88"
                    />
                    <line
                      x1="65"
                      y1="105"
                      x2="105"
                      y2="25"
                      stroke="#FFFFFF"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>

              <div className="relative z-10 border-t border-white/10 pt-4 font-mono text-[11px] text-white/45">
                Typography · Hierarchy · Spatial Restraint
              </div>
            </article>
          </StaggerItem>

          {/* Principle 02 — Vertical Architectural Composition (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-[#151F33] p-7 transition-colors duration-300 hover:border-[#818CF8]/50 sm:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                    02 / Principle
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    Systems Core
                  </span>
                </div>

                <h3 className="mt-8 text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[30px]">
                  Powerful by engineering.
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
                  Beneath clean interfaces sit resilient data models, low-latency
                  workflows, and dependable software architecture built to handle
                  real operational scale without brittleness.
                </p>
              </div>

              {/* Modular Wireframe Ribbon Grid */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <svg
                  viewBox="0 0 300 72"
                  className="h-auto w-full"
                  aria-hidden="true"
                >
                  <g stroke="#818CF8" strokeOpacity="0.3" strokeWidth="1" fill="none">
                    <path d="M8 56 L58 16 L138 16 L88 56 Z" />
                    <path d="M84 56 L134 16 L214 16 L164 56 Z" stroke="#4F46E5" strokeOpacity="0.9" strokeWidth="1.5" />
                    <path d="M160 56 L210 16 L290 16 L240 56 Z" />
                  </g>
                </svg>
              </div>
            </article>
          </StaggerItem>

          {/* Principle 03 — Interlocking Boundary Composition (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-[#151F33] p-7 transition-colors duration-300 hover:border-[#818CF8]/50 sm:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                    03 / Principle
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    Trust Architecture
                  </span>
                </div>

                <h3 className="mt-8 text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[30px]">
                  Security by design.
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
                  Security and privacy are embedded at the architectural layer—not
                  bolted on afterwards. Every workflow enforces strict boundaries,
                  predictable permissions, and responsible data handling.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <svg
                  viewBox="0 0 120 44"
                  className="h-8 w-auto"
                  aria-hidden="true"
                >
                  <polygon points="8,36 28,8 68,8 48,36" fill="#4F46E5" />
                  <polygon
                    points="38,36 58,8 98,8 78,36"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.7"
                    strokeWidth="1.5"
                  />
                </svg>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Boundaries · Auditability
                </span>
              </div>
            </article>
          </StaggerItem>

          {/* Principle 04 — Expanding Trajectory Composition (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#4F46E5]/50 bg-[#4F46E5] p-7 text-white sm:p-10">
              {/* Subtle geometric diagonal accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 260"
                className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-auto opacity-25 transition-transform duration-500 group-hover:scale-105"
              >
                <polygon points="100,260 220,0 310,0 190,260" fill="#101828" />
                <polygon points="210,260 330,0 390,0 270,260" fill="#FFFFFF" />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
                  04 / Principle
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
                  Long-Horizon Ecosystem
                </span>
              </div>

              <div className="relative z-10 my-8 max-w-xl">
                <h3 className="text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[34px]">
                  Built to evolve.
                </h3>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-white/90">
                  Organizations change and technology shifts. We design modular
                  foundations that adapt gracefully—allowing each product to grow
                  in capability while staying unified across the broader Tevvit
                  ecosystem.
                </p>
              </div>

              <div className="relative z-10 border-t border-white/20 pt-4 font-mono text-[11px] text-white/80">
                Modular Architecture · Multi-Product Continuity
              </div>
            </article>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
