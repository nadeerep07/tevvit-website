"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Compass,
  MessageCircle,
  MonitorSmartphone,
  RotateCcw,
  Wallet,
  X,
} from "lucide-react";
import { TevvitLogo } from "@/components/brand/TevvitLogo";
import type { DemoConfig } from "@/lib/demoSession";
import type { DemoChapterId } from "./demoTypes";

interface ConclusionOverlayProps {
  config: DemoConfig;
  onReplay: () => void;
  onExploreChapter: (chapter: DemoChapterId) => void;
  onClose: () => void;
}

const EXPERIENCED_CAPABILITIES = [
  {
    icon: ClipboardList,
    title: "Structured Service Intake",
    detail:
      "Fast, organized work orders with customer, item, and issue clarity.",
  },
  {
    icon: MessageCircle,
    title: "Connected WhatsApp Updates",
    detail: "Automatic confirmations, quotation approvals, and pickup alerts.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Across Every Device",
    detail:
      "Staff Web adapts to desktop, tablet, and mobile browsers — plus native mobile.",
  },
  {
    icon: Wallet,
    title: "Clean Payment & Handover",
    detail: "Record payments and close completed jobs with full traceability.",
  },
  {
    icon: BarChart3,
    title: "Live Owner Visibility",
    detail: "Revenue, active operations, and team workload updated in real time.",
  },
];

export function ConclusionOverlay({
  config,
  onReplay,
  onExploreChapter,
  onClose,
}: ConclusionOverlayProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="conclusion-headline"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101828]/45 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="relative my-auto w-full max-w-3xl overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white p-6 text-[#101828] shadow-[0_32px_90px_-16px_rgba(16,24,40,0.28)] sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close summary"
          className="absolute right-5 top-5 rounded-full p-1.5 text-[#667085] transition-colors hover:bg-[#F1F5F9] hover:text-[#101828]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <TevvitLogo theme="light" height={20} animateAssembly={false} />
          <span aria-hidden="true" className="h-4 w-px bg-[#CBD5E1]" />
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4F46E5]">
            Service Operations Platform
          </p>
        </div>

        <h2
          id="conclusion-headline"
          className="mt-4 text-[clamp(1.85rem,4vw,2.85rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[#101828]"
        >
          Your business. Connected differently
          <span className="text-[#4F46E5]">.</span>
        </h2>

        <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.68] text-[#475467]">
          You just experienced a curated preview of how{" "}
          <strong className="font-semibold text-[#101828]">
            {config.business !== "Your business"
              ? config.business
              : "your team"}
          </strong>{" "}
          can unify intake, customer communication, daily service work, and
          owner visibility. The complete Tevvit platform — including full
          reporting, multi-user permissions, and custom workflows — is available
          in a personalized walkthrough.
        </p>

        {/* Capability Summary Grid */}
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCED_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
              >
                <div className="flex items-center gap-2 text-[#4F46E5]">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-[12.5px] font-semibold text-[#101828]">
                    {cap.title}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#475467]">
                  {cap.detail}
                </p>
              </div>
            );
          })}
          <div className="flex flex-col justify-center rounded-[12px] border border-[#C7D2FE] bg-[#EEF2FF]/75 p-3.5">
            <div className="flex items-center gap-2 text-[#4F46E5]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span className="text-[12.5px] font-semibold text-[#101828]">
                Tailored to Your Team
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#3730A3]">
              See the full production platform configured for your service
              workflow in a live session.
            </p>
          </div>
        </div>

        {/* Primary & Secondary CTAs */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact?enquiry=product&source=demo"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
          >
            <span>Request a Personalized Demo</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact?enquiry=general&source=demo"
            className="inline-flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-[14px] font-semibold text-[#101828] transition-colors hover:border-[#101828] hover:bg-[#F8FAFC]"
          >
            Talk to Tevvit
          </Link>
        </div>

        {/* Additional Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-5 text-[12px] text-[#475467]">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5] transition-colors hover:text-[#3730A3]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Experience</span>
            </button>
            <button
              type="button"
              onClick={() => onExploreChapter(1)}
              className="inline-flex items-center gap-1.5 font-medium text-[#475467] transition-colors hover:text-[#101828]"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explore Another Chapter</span>
            </button>
          </div>
          <Link
            href="/"
            className="font-medium text-[#475467] transition-colors hover:text-[#101828]"
          >
            Return to Website →
          </Link>
        </div>
      </div>
    </div>
  );
}
