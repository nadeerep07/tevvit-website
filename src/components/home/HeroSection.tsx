"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { HeroAppPreview } from "./HeroAppPreview";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#101828] pt-16 text-[#F8FAFC] sm:pt-20 bg-swiss-grid-dark">
      {/* Main Editorial Composition: copy and actions left, product preview right */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center gap-8 px-5 py-4 sm:px-8 sm:py-5 lg:grid lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:px-12 lg:py-6 xl:grid-cols-[minmax(0,31rem)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Reveal immediate delay={0.05} className="mb-3.5 flex items-center gap-4 sm:mb-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#101828]/80 px-3.5 py-1.5 backdrop-blur-sm">
              <TevvitSymbol variant="white" size={18} animateAssembly />
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E0E7FF]">
                Product Technology Studio
              </span>
            </div>
          </Reveal>

          {/* Expressive Asymmetric Oversized Typography (Height-aware so full hero fits in one screen) */}
          <Reveal immediate delay={0.14}>
            <h1 className="hero-display-title font-bold tracking-[-0.04em] leading-[0.93]">
              <span className="block text-white">Make</span>
              <span className="block sm:ml-[10%] lg:ml-[33%] text-stroke-white">
                better
              </span>
              <span className="block sm:ml-[4%] lg:ml-[14%] text-white">
                happen<span className="text-[#818CF8]">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal immediate delay={0.24} className="mt-5 sm:mt-6 lg:mt-7">
            <p className="max-w-lg text-[15px] leading-[1.55] text-[#F8FAFC]/85 sm:text-[16.5px]">
              Live{" "}
              <strong className="font-semibold text-white">
                Service Operations Platform
              </strong>{" "}
              for organized service orders, reliable job records, customer
              history, digital estimate approvals, and automated WhatsApp
              updates.
            </p>
          </Reveal>

          <Reveal
            immediate
            delay={0.32}
            className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-3.5"
          >
            <ArchitecturalButton href="/demo/register" variant="primary" size="md">
              Try interactive demo
            </ArchitecturalButton>
            <ArchitecturalButton
              href="/contact?enquiry=demo"
              variant="secondary-dark"
              size="md"
            >
              Book a demo
            </ArchitecturalButton>
          </Reveal>
        </div>

        <div className="aspect-[470/400] w-full min-w-0 sm:mx-auto sm:aspect-[750/580] sm:max-w-[640px] lg:aspect-auto lg:h-full lg:max-w-none">
          <HeroAppPreview />
        </div>
      </div>

      {/* Bottom Swiss Coordinate Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B111E]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            <span className="text-[#818CF8]">tevvit.com</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              /
            </span>
            <span className="hidden sm:inline">Software &amp; SaaS Platforms</span>
          </div>

          <a
            href="#who-we-are"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
          >
            <span>Scroll</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 group-hover:translate-y-0.5">
              <ArrowDown className="h-3 w-3" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
