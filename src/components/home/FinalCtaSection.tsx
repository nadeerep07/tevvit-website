"use client";

import React from "react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#4F46E5] py-24 text-white sm:py-32">
      {/* Architectural Folded Ribbon Geometry in Deep Indigo & Periwinkle */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <polygon points="880,520 1160,0 1320,0 1040,520" fill="#4338CA" />
        <polygon
          points="1080,520 1360,0 1440,0 1160,520"
          fill="#818CF8"
          fillOpacity="0.22"
        />
        <line
          x1="880"
          y1="520"
          x2="1160"
          y2="0"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="mb-7 inline-flex items-center gap-3">
                <TevvitSymbol variant="white" size={32} />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
                  TEVVIT.COM
                </span>
              </div>

              <h2 className="text-[clamp(2.65rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white">
                Let&apos;s make better happen.
              </h2>
              <p className="mt-5 max-w-xl text-[18px] leading-[1.6] text-white/85">
                Discover what we&apos;re building and be part of what&apos;s
                next.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Reveal delay={0.12} className="flex flex-wrap gap-3.5">
              <ArchitecturalButton href="/products" variant="white" size="lg">
                Explore our products
              </ArchitecturalButton>
              <ArchitecturalButton
                href="/contact"
                variant="outline-white"
                size="lg"
              >
                Get in touch
              </ArchitecturalButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
