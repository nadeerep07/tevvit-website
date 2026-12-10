"use client";

import React, { useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";

const DIMENSIONS = [
  {
    id: "quality",
    code: "01",
    label: "Engineering Quality",
    headline: "Predictable systems beneath calm surfaces.",
    detail:
      "Clean state architecture, strict typing, and observable execution paths keep complex multi-step workflows deterministic and resilient.",
  },
  {
    id: "usability",
    code: "02",
    label: "Human Usability",
    headline: "Zero cognitive clutter in daily operations.",
    detail:
      "Keyboard-friendly controls, deliberate visual hierarchy, and unambiguous feedback reduce training time and operational errors.",
  },
  {
    id: "performance",
    code: "03",
    label: "Performance & Reliability",
    headline: "Fast response under real-world demand.",
    detail:
      "Lean bundles, optimistic interactions, and thoughtful caching keep teams moving smoothly even on constrained connections.",
  },
  {
    id: "cross-platform",
    code: "04",
    label: "Cross-Platform Continuity",
    headline: "One coherent experience across web and mobile.",
    detail:
      "Whether coordinating from a 1440px desktop workstation or updating field progress on a 390px phone, context stays synchronized.",
  },
] as const;

export function TechnologyExperienceSection() {
  const [selected, setSelected] = useState<string>(DIMENSIONS[0].id);
  const current =
    DIMENSIONS.find((d) => d.id === selected) ?? DIMENSIONS[0];

  return (
    <section className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F8FAFC] py-24 text-[#101828] sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionEyebrow
                index="04"
                label="TECHNOLOGY & EXPERIENCE"
                theme="light"
              />
              <h2 className="mt-6 text-[clamp(2.35rem,4.8vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#101828]">
                Complex technology.
                <br />
                Effortless experiences<span className="text-[#4F46E5]">.</span>
              </h2>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#475467]">
                Great software absorbs operational and technical complexity so
                the people using it only experience momentum. Instead of exposing
                fragmented tooling, we fold underlying layers into a cohesive,
                dependable interface.
              </p>
            </Reveal>

            {/* Interactive Layer Selector */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {DIMENSIONS.map((dim) => {
                const active = dim.id === current.id;
                return (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => setSelected(dim.id)}
                    className={`border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                      active
                        ? "border-[#101828] bg-[#101828] text-white"
                        : "border-[#E2E8F0] bg-white text-[#101828] hover:border-[#4F46E5]/50"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] tracking-[0.16em] ${
                        active ? "text-[#818CF8]" : "text-[#4F46E5]"
                      }`}
                    >
                      {dim.code}
                    </span>
                    <span className="mt-1 block text-[13.5px] font-semibold tracking-[-0.01em]">
                      {dim.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Abstract Graphic Storytelling Panel */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="border border-[#E2E8F0] bg-white p-6 sm:p-10">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                  <span>LAYER TRANSLATION</span>
                  <span className="text-[#4F46E5]">{current.code} / 04</span>
                </div>

                {/* Abstract Layered Ribbon Plane Graphic */}
                <div className="my-8">
                  <svg
                    viewBox="0 0 500 220"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Abstract folded ribbon graphic illustrating complex systems translated into clean experience"
                  >
                    <defs>
                      <linearGradient id="techRibbonGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#101828" />
                        <stop offset="55%" stopColor="#4F46E5" />
                        <stop offset="100%" stopColor="#818CF8" />
                      </linearGradient>
                    </defs>

                    {/* Left: Multi-strand complexity lines */}
                    <g stroke="#CBD5E1" strokeWidth="1.5" fill="none">
                      <path d="M 15 40 C 110 40, 140 95, 225 110" />
                      <path d="M 15 75 C 100 75, 145 102, 225 110" />
                      <path d="M 15 110 L 225 110" stroke="#818CF8" strokeWidth="2" />
                      <path d="M 15 145 C 100 145, 145 118, 225 110" />
                      <path d="M 15 180 C 110 180, 140 125, 225 110" />
                    </g>

                    {/* Center: 60-degree Folded Ribbon Prism */}
                    <polygon
                      points="210,165 260,165 315,55 265,55"
                      fill="#101828"
                    />
                    <polygon
                      points="245,165 288,165 343,55 300,55"
                      fill="#4F46E5"
                    />
                    <line
                      x1="245"
                      y1="165"
                      x2="300"
                      y2="55"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      strokeOpacity="0.85"
                    />

                    {/* Right: Unified Effortless Output Stream */}
                    <path
                      d="M 318 110 L 485 110"
                      stroke="url(#techRibbonGrad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <circle cx="485" cy="110" r="6" fill="#4F46E5" />

                    {/* Labels */}
                    <g fontFamily="monospace" fontSize="9.5" fill="#667085">
                      <text x="15" y="22">SYSTEMS COMPLEXITY</text>
                      <text x="342" y="22">UNIFIED CLARITY</text>
                    </g>
                  </svg>
                </div>

                {/* Active Dimension Detail */}
                <div className="border-t border-[#E2E8F0] pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4F46E5]">
                    {current.label}
                  </p>
                  <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#101828]">
                    {current.headline}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475467]">
                    {current.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
