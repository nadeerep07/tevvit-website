"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import {
  Layers,
  GitBranch,
  Users,
  MessageSquare,
  Bell,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import {
  ProductHardwareShowcase,
  type ShowcaseHighlight,
} from "@/components/products/ProductHardwareShowcase";

interface Capability {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  previewModule: string;
  previewHeadline: string;
  rows: { ref: string; title: string; stage: string; meta: string }[];
  mobileCardTitle: string;
  mobileCardDetail: string;
}

const CAPABILITIES: Capability[] = [
  {
    id: "connected-ops",
    code: "01",
    title: "Connected business operations",
    description:
      "Unify scheduling, task routing, customer context, and billing readiness inside one coherent operational core.",
    icon: Layers,
    previewModule: "Operations Core",
    previewHeadline: "Unified Operational Stream",
    rows: [
      { ref: "OP-104", title: "Field Dispatch & Intake", stage: "Synchronized", meta: "Web + Mobile" },
      { ref: "OP-105", title: "Resource Allocation Queue", stage: "Active Routing", meta: "Live State" },
      { ref: "OP-106", title: "Service Verification Log", stage: "Ready for Review", meta: "Audit Trail" },
    ],
    mobileCardTitle: "Operations Sync",
    mobileCardDetail: "Intake, assignment, and verification stay aligned across desktop and mobile.",
  },
  {
    id: "workflow",
    code: "02",
    title: "Service workflow management",
    description:
      "Track every service request from initial intake through execution, handoff, and verified completion.",
    icon: GitBranch,
    previewModule: "Workflow Engine",
    previewHeadline: "Structured Work Order Lifecycle",
    rows: [
      { ref: "WO-240", title: "Intake & Diagnostics", stage: "Stage 01 / Scoped", meta: "Checklist" },
      { ref: "WO-241", title: "Execution & Sign-off", stage: "Stage 02 / In Progress", meta: "Assigned" },
      { ref: "WO-242", title: "Completion & Handoff", stage: "Stage 03 / Verified", meta: "Closed Loop" },
    ],
    mobileCardTitle: "Active Work Order",
    mobileCardDetail: "Step-by-step status progression with clear ownership at every stage.",
  },
  {
    id: "customers",
    code: "03",
    title: "Customer management",
    description:
      "Maintain structured customer profiles, service histories, and contextual notes without fragmented spreadsheets.",
    icon: Users,
    previewModule: "Customer Directory",
    previewHeadline: "Structured Account Context",
    rows: [
      { ref: "AC-018", title: "Account Timeline & History", stage: "Indexed", meta: "Full Context" },
      { ref: "AC-019", title: "Preferences & Contacts", stage: "Verified", meta: "Primary Contact" },
      { ref: "AC-020", title: "Recurring Service Records", stage: "Linked", meta: "History" },
    ],
    mobileCardTitle: "Customer Record",
    mobileCardDetail: "Instant access to history, preferences, and open requests on the move.",
  },
  {
    id: "collaboration",
    code: "04",
    title: "Team collaboration",
    description:
      "Coordinate operators, specialists, and coordinators around shared timelines, internal notes, and live handoffs.",
    icon: MessageSquare,
    previewModule: "Team Coordination",
    previewHeadline: "Shared Execution Context",
    rows: [
      { ref: "TM-301", title: "Internal Handoff Note", stage: "Acknowledged", meta: "Operations" },
      { ref: "TM-302", title: "Specialist Assignment", stage: "Confirmed", meta: "Schedule" },
      { ref: "TM-303", title: "Checklist Verification", stage: "Completed", meta: "QA Sign-off" },
    ],
    mobileCardTitle: "Team Handoff",
    mobileCardDetail: "Clear internal threads anchored directly to each operational record.",
  },
  {
    id: "communication",
    code: "05",
    title: "One-click customer updates",
    description:
      "Change the service status once and automatically notify the customer at each important milestone.",
    icon: Bell,
    previewModule: "Dispatch Updates",
    previewHeadline: "Event-Driven Notifications",
    rows: [
      { ref: "NT-401", title: "Intake Confirmation", stage: "Automated Trigger", meta: "On Creation" },
      { ref: "NT-402", title: "Status Milestone Alert", stage: "Automated Trigger", meta: "On Stage Shift" },
      { ref: "NT-403", title: "Completion Summary", stage: "Automated Trigger", meta: "On Sign-off" },
    ],
    mobileCardTitle: "Notify Customer",
    mobileCardDetail: "One status change sends a clear customer update without a phone call.",
  },
  {
    id: "insights",
    code: "06",
    title: "Actionable business insights",
    description:
      "Surface operational bottlenecks, turnaround clarity, and workload balance through clean, structured reporting.",
    icon: BarChart3,
    previewModule: "Operational Reporting",
    previewHeadline: "Clarity Without Noise",
    rows: [
      { ref: "RP-501", title: "Stage Turnaround View", stage: "Structured", meta: "Cycle Flow" },
      { ref: "RP-502", title: "Workload Distribution", stage: "Balanced", meta: "Capacity" },
      { ref: "RP-503", title: "Collection Readiness", stage: "Tracked", meta: "Settlement" },
    ],
    mobileCardTitle: "Operational Snapshot",
    mobileCardDetail: "Understand throughput and pending handoffs at a glance.",
  },
];

export function ProductShowcaseSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const active =
    CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      id="what-we-build"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-24 text-[#101828] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E8F0] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow index="02" label="WHAT WE BUILD" theme="light" />
              <h2 className="mt-6 text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#101828]">
                Better tools.
                <br />
                Better possibilities<span className="text-[#4F46E5]">.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 border border-[#4F46E5]/25 bg-[#4F46E5]/[0.06] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F46E5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                <span>Live for repair &amp; service shops</span>
              </div>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#475467]">
                Our{" "}
                <strong className="font-semibold text-[#101828]">
                  Service Operations Platform
                </strong>{" "}
                keeps service orders, job records, and customer history
                organized in one place — with digital estimate approvals and
                automated WhatsApp updates that cut out repeat status calls.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left Capability Selector */}
          <div className="min-w-0 lg:col-span-4">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#667085]">
              Core Platform Capabilities
            </p>
            <div
              role="tablist"
              aria-label="Service Operations Platform Capabilities"
              className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]"
            >
              {CAPABILITIES.map((cap) => {
                const isActive = cap.id === active.id;
                const Icon = cap.icon;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(cap.id)}
                    className={`group flex w-full items-start gap-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F46E5] cursor-pointer ${
                      isActive ? "bg-[#F8FAFC]" : "hover:bg-[#F8FAFC]/60"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isActive
                          ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                          : "border-[#E2E8F0] bg-white text-[#667085] group-hover:border-[#4F46E5]/40 group-hover:text-[#101828]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[15px] font-semibold tracking-[-0.015em] ${
                            isActive ? "text-[#101828]" : "text-[#1D2939]"
                          }`}
                        >
                          {cap.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#667085]">
                          {cap.code}
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475467]">
                          {cap.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ArchitecturalButton href="/demo/register" variant="primary">
                Try interactive demo
              </ArchitecturalButton>
              <ArchitecturalButton
                href="/contact?enquiry=demo"
                variant="secondary-light"
              >
                Book a demo
              </ArchitecturalButton>
              <ArchitecturalButton
                href="/products/service-operations"
                variant="secondary-light"
                showArrow={false}
              >
                Platform details
              </ArchitecturalButton>
            </div>
          </div>

          {/* Right Desktop Laptop + Mobile App Product Presentation Stage */}
          <div className="min-w-0 lg:col-span-8">
            <ProductHardwareShowcase highlight={active.id as ShowcaseHighlight} />

            {/* Expandable Ecosystem Roadmap Strip */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href="/products/service-operations"
                className="flex items-center justify-between border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 transition-colors hover:border-[#4F46E5]/50 hover:bg-[#EEF2FF]/40"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4F46E5]">
                    Product 01 · Live Now
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#101828]">
                    Service Operations Platform
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#4F46E5]" />
              </Link>

              <div className="flex items-center justify-between border border-dashed border-[#CBD5E1] bg-white px-5 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#667085]">
                    Ecosystem Expansion · Future
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#475467]">
                    Additional Tevvit Platforms
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#667085]">
                  Roadmap
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
