"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { HeroRibbonSculpture } from "./HeroRibbonSculpture";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#101828] pt-24 text-[#F8FAFC] sm:min-h-screen sm:pt-28 bg-swiss-grid-dark">
      {/* 3D Architectural Folded Ribbon Sculpture */}
      <HeroRibbonSculpture />

      {/* Readability Vignette Behind Left Editorial Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_46%,rgba(16,24,40,0.88)_0%,rgba(16,24,40,0.45)_54%,rgba(11,17,30,0.65)_100%)]"
      />

      {/* Main Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <Reveal immediate delay={0.05} className="mb-8 flex items-center gap-4 sm:mb-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#101828]/80 px-4 py-2 backdrop-blur-sm">
            <TevvitSymbol variant="white" size={20} animateAssembly />
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0E7FF]">
              Product Technology Studio
            </span>
          </div>
        </Reveal>

        {/* Expressive Asymmetric Oversized Typography */}
        <Reveal immediate delay={0.14}>
          <h1 className="max-w-[1160px] font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3.15rem,13vw,7.5rem)]">
            <span className="block text-white">Make</span>
            <span className="block sm:ml-[10%] lg:ml-[14%] text-stroke-white">
              better
            </span>
            <span className="block sm:ml-[4%] lg:ml-[6%] text-white">
              happen<span className="text-[#818CF8]">.</span>
            </span>
          </h1>
        </Reveal>

        {/* Supporting Copy + Asymmetric Actions */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <Reveal immediate delay={0.24} className="min-w-0 lg:col-span-6 lg:col-start-2">
            <p className="max-w-xl text-[16px] leading-[1.6] text-[#F8FAFC]/85 sm:text-[18.5px]">
              We build thoughtful software for modern businesses — starting with
              our live{" "}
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
            className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-3.5 lg:col-span-5 lg:justify-end"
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
      </div>

      {/* Bottom Swiss Coordinate Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B111E]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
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
