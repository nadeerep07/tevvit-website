"use client";

import React, { useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ShieldCheck,
  Zap,
  Layers,
  Smartphone,
  Check,
} from "lucide-react";

const DIMENSIONS = [
  {
    id: "quality",
    code: "01",
    label: "Engineering Quality",
    headline: "Predictable systems beneath calm surfaces.",
    detail:
      "Clean state architecture, strict typing, and observable execution paths keep complex multi-step workflows deterministic and resilient.",
    icon: ShieldCheck,
    activeLayerIndex: 0,
    highlights: [
      "Deterministic state & clean domain boundaries",
      "Strict data validation across every workflow",
      "Modular architecture built to extend cleanly",
    ],
  },
  {
    id: "usability",
    code: "02",
    label: "Human Usability",
    headline: "Zero cognitive clutter in daily operations.",
    detail:
      "Keyboard-friendly controls, deliberate visual hierarchy, and unambiguous feedback reduce training time and operational errors.",
    icon: Layers,
    activeLayerIndex: 2,
    highlights: [
      "Clear hierarchy with purposeful white space",
      "Consistent patterns across actions and tables",
      "Accessible contrast and keyboard navigation",
    ],
  },
  {
    id: "performance",
    code: "03",
    label: "Performance & Reliability",
    headline: "Fast response under real-world demand.",
    detail:
      "Lean bundles, optimistic interactions, and thoughtful caching keep teams moving smoothly even on constrained connections.",
    icon: Zap,
    activeLayerIndex: 1,
    highlights: [
      "Responsive interactions without interface lag",
      "Dependable synchronization under field conditions",
      "Lightweight static & edge-ready delivery",
    ],
  },
  {
    id: "cross-platform",
    code: "04",
    label: "Cross-Platform Continuity",
    headline: "One coherent experience across web and mobile.",
    detail:
      "Whether coordinating from a desktop workstation or updating field progress on a phone, context stays synchronized.",
    icon: Smartphone,
    activeLayerIndex: 2,
    highlights: [
      "Unified data across desktop, tablet, and mobile browsers",
      "Tailored ergonomics for counter, workshop, and owner roles",
      "Shared design language across every touchpoint",
    ],
  },
] as const;

const ARCHITECTURE_LAYERS = [
  {
    step: "03",
    name: "Experience Surface",
    role: "Focused web consoles & mobile workflows",
  },
  {
    step: "02",
    name: "Operations Engine",
    role: "Real-time state sync, routing & notifications",
  },
  {
    step: "01",
    name: "Core Foundation",
    role: "Security boundaries, data integrity & reliability",
  },
];

export function TechnologyExperienceSection() {
  const [selected, setSelected] = useState<string>(DIMENSIONS[0].id);
  const current =
    DIMENSIONS.find((d) => d.id === selected) ?? DIMENSIONS[0];
  const ActiveIcon = current.icon;

  return (
    <section className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F8FAFC] py-24 text-[#101828] sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Thesis */}
          <div className="min-w-0 lg:col-span-6">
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
                Great software absorbs technical and operational complexity so
                the people using it only experience momentum. Every Tevvit
                platform connects resilient backend engineering directly to
                calm, intuitive human interfaces.
              </p>
            </Reveal>

            {/* Interactive Dimension Selector */}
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

          {/* Right Clear Architectural Stack & Capability Breakdown */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="border border-[#E2E8F0] bg-white p-6 sm:p-9">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#667085]">
                  <span>PLATFORM ARCHITECTURE STACK</span>
                  <span className="text-[#4F46E5]">{current.code} / 04</span>
                </div>

                {/* Clear 3-Tier Interactive Architecture Stack */}
                <div className="my-7 space-y-2.5">
                  {ARCHITECTURE_LAYERS.map((layer, idx) => {
                    // Map layer order (top=2, mid=1, bottom=0) against activeLayerIndex
                    const layerNum = 2 - idx;
                    const highlighted = layerNum === current.activeLayerIndex;
                    return (
                      <div
                        key={layer.step}
                        className={`flex items-center justify-between gap-4 border px-4 py-3.5 transition-all duration-300 ${
                          highlighted
                            ? "border-[#4F46E5] bg-[#EEF2FF]/70 shadow-sm"
                            : "border-[#E2E8F0] bg-[#F8FAFC]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[10.5px] font-semibold ${
                              highlighted
                                ? "bg-[#4F46E5] text-white"
                                : "bg-white text-[#667085] border border-[#E2E8F0]"
                            }`}
                          >
                            {layer.step}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[14px] font-semibold text-[#101828]">
                              {layer.name}
                            </p>
                            <p className="truncate text-[12.5px] text-[#475467]">
                              {layer.role}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] ${
                            highlighted ? "text-[#4F46E5]" : "text-[#667085]"
                          }`}
                        >
                          {highlighted ? "Focused" : "Connected"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Active Dimension Detail */}
                <div className="border-t border-[#E2E8F0] pt-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                      <ActiveIcon className="h-4 w-4" />
                    </span>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4F46E5]">
                      {current.label}
                    </p>
                  </div>

                  <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[#101828]">
                    {current.headline}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475467]">
                    {current.detail}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 text-[13.5px] text-[#1D2939]">
                    {current.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
