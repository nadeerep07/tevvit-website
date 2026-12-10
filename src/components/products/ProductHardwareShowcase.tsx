"use client";

import React, { useState } from "react";
import {
  Bell,
  Search,
  Plus,
  LayoutGrid,
  ClipboardList,
  Users,
  FileText,
  Inbox,
  CreditCard,
  MessageSquare,
  BarChart3,
  Settings,
  Home,
  Menu,
  CheckCircle2,
  Clock,
  AlertCircle,
  Lock,
  Mail,
  ArrowRight,
  Monitor,
  Smartphone,
} from "lucide-react";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";
import { TevvitLogo } from "@/components/brand/TevvitLogo";

export type ShowcaseHighlight =
  | "connected-ops"
  | "workflow"
  | "customers"
  | "collaboration"
  | "communication"
  | "insights";

interface ProductHardwareShowcaseProps {
  highlight?: ShowcaseHighlight;
  showScreenToggle?: boolean;
  compact?: boolean;
}

const WEEKLY_BARS = [
  { day: "Sat", height: "42%", active: false },
  { day: "Sun", height: "64%", active: false },
  { day: "Mon", height: "84%", active: true },
  { day: "Tue", height: "54%", active: false },
  { day: "Wed", height: "86%", active: true },
  { day: "Thu", height: "76%", active: true },
  { day: "Fri", height: "28%", active: false },
];

export function ProductHardwareShowcase({
  highlight = "connected-ops",
  showScreenToggle = true,
  compact = false,
}: ProductHardwareShowcaseProps) {
  const [laptopScreen, setLaptopScreen] = useState<"dashboard" | "signin">(
    "dashboard"
  );

  const highlightRing = "ring-2 ring-[#4F46E5] ring-offset-1 shadow-md";

  return (
    <div className="relative overflow-hidden border border-white/15 bg-[#0B111E] p-4 sm:p-7 lg:p-9 bg-swiss-grid-dark">
      {/* Subtle Architectural Studio Glow Behind Hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(79,70,229,0.28)_0%,rgba(129,140,248,0.08)_42%,rgba(11,17,30,0.92)_80%)]"
      />

      {/* Top Showcase Controls */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/75">
          <Monitor className="h-3.5 w-3.5 text-[#818CF8]" />
          <span>Web Dashboard + Mobile App Preview</span>
        </div>

        <div className="flex items-center gap-2">
          {showScreenToggle && (
            <div
              role="group"
              aria-label="Laptop screen preview"
              className="inline-flex rounded-full border border-white/15 bg-[#101828]/90 p-0.5 text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLaptopScreen("dashboard")}
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${laptopScreen === "dashboard"
                  ? "bg-[#4F46E5] text-white"
                  : "text-white/65 hover:text-white"
                  }`}
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => setLaptopScreen("signin")}
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${laptopScreen === "signin"
                  ? "bg-[#4F46E5] text-white"
                  : "text-white/65 hover:text-white"
                  }`}
              >
                Sign In
              </button>
            </div>
          )}

          <span className="hidden border border-[#818CF8]/35 bg-[#4F46E5]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E0E7FF] sm:inline-block">
            In Development
          </span>
        </div>
      </div>

      {/* Hardware Composition Stage (Laptop + Overlapping Phone) */}
      <div
        className={`relative z-10 flex flex-col items-center lg:block ${compact ? "lg:pb-4" : "lg:pb-6"
          }`}
      >
        {/* ================= MACBOOK LAPTOP FRAME ================= */}
        <div className="w-full lg:w-[88%]">
          {/* Lid / Screen Bezel */}
          <div className="relative overflow-hidden rounded-t-[14px] border-[3px] border-[#263248] bg-[#101828] p-1.5 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] sm:rounded-t-[18px] sm:p-2.5">
            {/* Webcam Notch Dot */}
            <div
              aria-hidden="true"
              className="mx-auto mb-1.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-[#1E293B] ring-1 ring-white/10"
            >
              <span className="h-0.5 w-0.5 rounded-full bg-[#818CF8]/60" />
            </div>

            {/* Laptop Screen Viewport */}
            <div className="overflow-hidden rounded-[8px] bg-[#F8FAFC] text-[#101828] shadow-inner">
              {laptopScreen === "dashboard" ? (
                <div className="grid grid-cols-12">
                  {/* Left Electric Indigo Sidebar */}
                  <aside className="hidden flex-col justify-between bg-gradient-to-b from-[#4F46E5] to-[#3B33C9] p-2.5 text-white sm:col-span-3 sm:flex">
                    <div>
                      {/* Workspace Badge */}
                      <div className="flex items-center gap-2 rounded-lg bg-white/10 p-1.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white text-[9px] font-bold text-[#4F46E5]">
                          AM
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[9.5px] font-semibold leading-tight">
                            Al Madina
                          </p>
                          <p className="truncate text-[7.5px] text-white/75">
                            Electronics &amp; Care
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 px-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-white/60">
                        Operations
                      </p>
                      <ul className="mt-1 space-y-0.5 text-[9px]">
                        <li className="flex items-center gap-1.5 rounded-md bg-white px-2 py-1 font-semibold text-[#4F46E5] shadow-sm">
                          <LayoutGrid className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Overview</span>
                        </li>
                        <li className="flex items-center justify-between rounded-md px-2 py-1 text-white/85">
                          <span className="flex items-center gap-1.5 truncate">
                            <ClipboardList className="h-2.5 w-2.5 shrink-0" />
                            <span className="truncate">Work Orders</span>
                          </span>
                          <span className="rounded bg-white/20 px-1 text-[7.5px]">
                            48
                          </span>
                        </li>
                        <li
                          className={`flex items-center gap-1.5 rounded-md px-2 py-1 ${highlight === "customers"
                            ? "bg-white/20 font-semibold text-white"
                            : "text-white/80"
                            }`}
                        >
                          <Users className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Customers</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <FileText className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Quotations</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <Inbox className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Collections</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <CreditCard className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Payments</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <MessageSquare className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Notifications</span>
                        </li>
                      </ul>

                      <p className="mt-3 px-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-white/60">
                        Owner Admin
                      </p>
                      <ul className="mt-1 space-y-0.5 text-[9px]">
                        <li
                          className={`flex items-center gap-1.5 rounded-md px-2 py-1 ${highlight === "collaboration"
                            ? "bg-white/20 font-semibold text-white"
                            : "text-white/80"
                            }`}
                        >
                          <Users className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Team Management</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <BarChart3 className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Reports &amp; Analytics</span>
                        </li>
                        <li className="flex items-center gap-1.5 rounded-md px-2 py-1 text-white/80">
                          <Settings className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">Business Settings</span>
                        </li>
                      </ul>
                    </div>

                    {/* Powered by Tevvit */}
                    <div className="mt-3 flex items-center gap-1.5 border-t border-white/15 pt-2 text-[8px] text-white/80">
                      <TevvitSymbol variant="white" size={11} />
                      <span>Powered by tevvit</span>
                    </div>
                  </aside>

                  {/* Main White Dashboard Workspace */}
                  <div className="col-span-12 bg-[#F8FAFC] p-3 sm:col-span-9 sm:p-4">
                    {/* Top Greeting & Search Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[7.5px] text-[#667085]">
                          Thursday, 10 Dec 2026 · Dubai Service Center
                        </p>
                        <p className="text-[13px] font-bold tracking-[-0.02em] text-[#101828] sm:text-[15px]">
                          Good morning, Rashid
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="hidden items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2 py-1 text-[8px] text-[#667085] md:flex">
                          <Search className="h-2.5 w-2.5" />
                          <span>Search WO ID, customer...</span>
                        </div>
                        <span className="relative flex h-6 w-6 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475467]">
                          <Bell className="h-3 w-3" />
                          <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#4F46E5] text-[6.5px] font-bold text-white">
                            5
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#4F46E5] px-2 py-1 text-[8.5px] font-semibold text-white">
                          <Plus className="h-2.5 w-2.5" />
                          <span>New Work Order</span>
                        </span>
                      </div>
                    </div>

                    {/* 6 KPI Metric Cards */}
                    <div
                      className={`mt-3 grid grid-cols-3 gap-1.5 rounded-lg p-0.5 transition-all sm:grid-cols-6 ${highlight === "connected-ops" ? highlightRing : ""
                        }`}
                    >
                      {[
                        { val: "48", label: "Active Orders", badge: "+6 today", tone: "text-[#4F46E5]" },
                        { val: "6", label: "Newly Received", badge: null, tone: "text-[#101828]" },
                        { val: "11", label: "Inspection", badge: null, tone: "text-[#101828]" },
                        { val: "8", label: "Awaiting OK", badge: null, tone: "text-[#101828]" },
                        { val: "7", label: "Collection", badge: null, tone: "text-[#101828]" },
                        { val: "AED 9,420", label: "Outstanding", badge: null, tone: "text-[#4F46E5]" },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-md border border-[#E2E8F0] bg-white p-2"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-[10.5px] font-bold tracking-[-0.02em] ${kpi.tone}`}>
                              {kpi.val}
                            </span>
                            {kpi.badge && (
                              <span className="hidden rounded bg-[#EEF2FF] px-1 text-[6.5px] font-medium text-[#4F46E5] md:inline">
                                {kpi.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-[7px] text-[#667085]">
                            {kpi.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Middle Row: Weekly Bar Chart + WhatsApp & Pending Actions */}
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-12">
                      {/* Weekly Revenue & Completed Repairs Chart */}
                      <div
                        className={`rounded-md border border-[#E2E8F0] bg-white p-2.5 transition-all sm:col-span-7 ${highlight === "insights" ? highlightRing : ""
                          }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[9.5px] font-semibold text-[#101828]">
                              Weekly Revenue &amp; Completed Repairs
                            </p>
                            <p className="text-[7.5px] text-[#667085]">
                              Total collected: <strong className="text-[#101828]">AED 28,640</strong> (34 repairs)
                            </p>
                          </div>
                          <span className="shrink-0 rounded bg-[#EEF2FF] px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#4F46E5]">
                            +14.2%
                          </span>
                        </div>

                        <div className="mt-3 flex h-16 items-end justify-between gap-2 px-1">
                          {WEEKLY_BARS.map((bar) => (
                            <div
                              key={bar.day}
                              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                            >
                              <div
                                className={`w-full max-w-[20px] rounded-t-sm ${bar.active
                                  ? "bg-[#4F46E5]"
                                  : "bg-[#818CF8]/35"
                                  }`}
                                style={{ height: bar.height }}
                              />
                              <span className="shrink-0 text-[7px] text-[#667085]">
                                {bar.day}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* WhatsApp & Pending Actions */}
                      <div
                        className={`rounded-md border border-[#E2E8F0] bg-white p-2.5 transition-all sm:col-span-5 ${highlight === "communication" ? highlightRing : ""
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-[9.5px] font-semibold text-[#101828]">
                            WhatsApp &amp; Actions
                          </p>
                          <span className="text-[7.5px] font-medium text-[#4F46E5]">
                            View log
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-3 gap-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 text-center">
                          <div>
                            <p className="text-[9px] font-bold text-[#101828]">142</p>
                            <p className="text-[6.5px] text-[#667085]">Delivered</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-[#4F46E5]">4</p>
                            <p className="text-[6.5px] text-[#667085]">Pending</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-[#101828]">1</p>
                            <p className="text-[6.5px] text-[#667085]">Retry</p>
                          </div>
                        </div>

                        <div className="mt-2 space-y-1 text-[7.5px]">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[#475467]">
                              <span className="font-mono text-[#4F46E5]">WO-0842</span> quote awaiting
                            </span>
                            <span className="shrink-0 font-medium text-[#4F46E5]">Resend</span>
                          </div>
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[#475467]">
                              <span className="font-mono text-[#4F46E5]">WO-0839</span> delivery retry
                            </span>
                            <span className="shrink-0 font-medium text-[#101828]">Retry</span>
                          </div>
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[#475467]">
                              <span className="font-mono text-[#4F46E5]">WO-0831</span> ready for pickup
                            </span>
                            <span className="shrink-0 font-medium text-[#4F46E5]">Collect</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Work Orders Table */}
                    <div
                      className={`mt-2.5 rounded-md border border-[#E2E8F0] bg-white p-2.5 transition-all ${highlight === "workflow" ||
                        highlight === "customers" ||
                        highlight === "collaboration"
                        ? highlightRing
                        : ""
                        }`}
                    >
                      <div className="flex items-center justify-between pb-1.5">
                        <p className="text-[9.5px] font-semibold text-[#101828]">
                          Recent Work Orders
                        </p>
                        <span className="text-[7.5px] font-medium text-[#4F46E5]">
                          View all 48 orders →
                        </span>
                      </div>

                      <div className="divide-y divide-[#E2E8F0] text-[8px]">
                        {[
                          {
                            id: "WO-2026-0842",
                            product: 'Samsung 65" QLED Q80C',
                            customer: "Tariq Al Mansoori",
                            tech: "Bilal Ahmed",
                            status: "Awaiting Approval",
                            pill: "bg-[#EEF2FF] text-[#4F46E5]",
                            amount: "AED 1,240",
                          },
                          {
                            id: "WO-2026-0841",
                            product: "LG Dual Inverter Split AC",
                            customer: "Nadia Al Hashimi",
                            tech: "Sana Kapoor",
                            status: "Under Inspection",
                            pill: "bg-[#F1F5F9] text-[#101828]",
                            amount: "AED 680",
                          },
                          {
                            id: "WO-2026-0831",
                            product: "Bosch Serie 6 Front Load",
                            customer: "Omar Al Suwaidi",
                            tech: "Bilal Ahmed",
                            status: "Ready for Collection",
                            pill: "bg-[#4F46E5] text-white",
                            amount: "AED 850",
                          },
                        ].map((row) => (
                          <div
                            key={row.id}
                            className="grid grid-cols-12 items-center gap-1 py-1.5"
                          >
                            <span className="col-span-3 truncate font-mono text-[7.5px] text-[#4F46E5]">
                              {row.id}
                            </span>
                            <span className="col-span-4 truncate font-medium text-[#101828]">
                              {row.product}
                            </span>
                            <span className="hidden truncate text-[#667085] sm:col-span-2 sm:block">
                              {row.customer}
                            </span>
                            <span className="col-span-3 flex justify-end sm:col-span-2 sm:justify-start">
                              <span
                                className={`truncate rounded-full px-1.5 py-0.5 text-[6.8px] font-medium ${row.pill}`}
                              >
                                {row.status}
                              </span>
                            </span>
                            <span className="col-span-2 text-right font-semibold text-[#101828] sm:col-span-1">
                              {row.amount}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Laptop Screen B — Workspace Sign In (Image 2 in Tevvit Theme) */
                <div className="grid min-h-[290px] grid-cols-1 sm:min-h-[340px] sm:grid-cols-12">
                  <div className="relative flex flex-col justify-between overflow-hidden bg-[#F8FAFC] p-5 sm:col-span-6">
                    {/* Geometric Architectural Planes inspired by Image 2 + Tevvit 60° */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 200"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-45"
                    >
                      <polygon points="10,200 60,90 120,90 70,200" fill="#818CF8" fillOpacity="0.45" />
                      <polygon points="85,200 135,55 215,55 165,200" fill="#4F46E5" fillOpacity="0.28" />
                      <polygon points="180,200 230,85 295,85 245,200" fill="#818CF8" fillOpacity="0.38" />
                    </svg>

                    <div className="relative z-10">
                      <TevvitLogo theme="light" height={20} />
                    </div>

                    <div className="relative z-10 my-6">
                      <h3 className="text-[20px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101828]">
                        Your business.
                        <br />
                        Better connected.
                      </h3>
                      <p className="mt-2 max-w-[210px] text-[10.5px] leading-[1.5] text-[#475467]">
                        Bring your people, processes and customers together in
                        one intelligent workspace.
                      </p>
                    </div>

                    <p className="relative z-10 font-mono text-[8.5px] text-[#667085]">
                      Make better happen.
                    </p>
                  </div>

                  <div className="flex flex-col justify-between bg-white p-5 sm:col-span-6 sm:p-6">
                    <div className="text-right font-mono text-[8.5px] text-[#667085]">
                      Workspace Sign In
                    </div>

                    <div className="mx-auto w-full max-w-[230px] py-4">
                      <h4 className="text-[16px] font-bold tracking-[-0.02em] text-[#101828]">
                        Welcome back.
                      </h4>
                      <p className="mt-1 text-[9.5px] text-[#667085]">
                        Enter your credentials to access your organization.
                      </p>

                      <div className="mt-4 space-y-2.5 text-[9.5px]">
                        <div>
                          <span className="block font-medium text-[#101828]">
                            Email address
                          </span>
                          <div className="mt-1 flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-[#475467]">
                            <Mail className="h-3 w-3 text-[#667085]" />
                            <span className="truncate">rashid@almadina-service.ae</span>
                          </div>
                        </div>

                        <div>
                          <span className="block font-medium text-[#101828]">
                            Password
                          </span>
                          <div className="mt-1 flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-[#475467]">
                            <Lock className="h-3 w-3 text-[#667085]" />
                            <span>••••••••••••</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-0.5 text-[8.5px]">
                          <span className="text-[#475467]">Remember me</span>
                          <span className="font-medium text-[#4F46E5]">
                            Forgot password?
                          </span>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 rounded-md bg-[#4F46E5] py-2 font-semibold text-white">
                          <span>Sign In</span>
                          <ArrowRight className="h-3 w-3" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2 text-[7.5px] text-[#667085]">
                      <span>© 2026 Tevvit</span>
                      <span>Privacy &amp; Security</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Machined Laptop Base Lip */}
          <div aria-hidden="true" className="relative mx-auto w-[103%] -ml-[1.5%]">
            <div className="h-2.5 rounded-b-xl border-x border-b border-[#334155] bg-gradient-to-b from-[#334155] via-[#1E293B] to-[#0F172A] shadow-lg sm:h-3.5" />
            <div className="mx-auto -mt-2.5 h-1 w-14 rounded-b-md bg-[#475467]/70 sm:-mt-3.5 sm:h-1.5 sm:w-20" />
          </div>
        </div>

        {/* ================= OVERLAPPING MOBILE PHONE APP FRAME ================= */}
        <div
          className={`mt-6 w-[250px] sm:w-[260px] lg:absolute lg:bottom-2 lg:right-2 lg:mt-0 ${compact ? "lg:w-[195px] xl:w-[210px]" : "lg:w-[220px] xl:w-[240px]"
            }`}
        >
          <div className="relative overflow-hidden rounded-[30px] border-[4px] border-[#263248] bg-[#101828] p-1.5 shadow-[0_28px_65px_-10px_rgba(0,0,0,0.92)]">
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="mx-auto mb-1 mt-0.5 h-3 w-16 rounded-full bg-[#05080F] ring-1 ring-white/10"
            />

            {/* Phone Screen */}
            <div className="overflow-hidden rounded-[22px] bg-[#F8FAFC] text-[#101828]">
              {/* Curved Electric Indigo Mobile Header */}
              <div className="rounded-b-[18px] bg-gradient-to-br from-[#4F46E5] to-[#4338CA] px-3.5 pb-3.5 pt-3 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[8px] font-bold text-[#4F46E5]">
                      AM
                    </span>
                    <div>
                      <p className="text-[9px] font-semibold leading-tight">
                        Al Madina Electronics
                      </p>
                      <p className="text-[7px] text-white/75">
                        Thu, 10 Dec 2026
                      </p>
                    </div>
                  </div>
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                    <Bell className="h-3 w-3" />
                    <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#101828] text-[6px] font-bold text-white">
                      5
                    </span>
                  </span>
                </div>

                <p className="mt-2.5 text-[13px] font-bold tracking-[-0.02em]">
                  Good morning, Rashid
                </p>
                <p className="text-[7.5px] text-white/80">
                  48 active repairs · AED 9,420.00 outstanding
                </p>
              </div>

              {/* 2x2 Status Grid */}
              <div className="grid grid-cols-2 gap-1.5 px-2.5 pt-2.5">
                {[
                  { label: "Newly Received", val: "6", Icon: Inbox },
                  { label: "Under Inspection", val: "11", Icon: Search },
                  { label: "Awaiting Approval", val: "8", Icon: Clock },
                  { label: "Ready for Pickup", val: "7", Icon: CheckCircle2 },
                ].map((tile) => {
                  const TileIcon = tile.Icon;
                  return (
                    <div
                      key={tile.label}
                      className="rounded-lg border border-[#E2E8F0] bg-white p-2"
                    >
                      <p className="text-[7px] text-[#667085]">{tile.label}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[12px] font-bold text-[#101828]">
                          {tile.val}
                        </span>
                        <TileIcon className="h-3 w-3 text-[#4F46E5]" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Alert Strip */}
              <div
                className={`mx-2.5 mt-2 flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 transition-all ${highlight === "communication"
                  ? "border-[#4F46E5] bg-[#EEF2FF]"
                  : "border-[#CBD5E1] bg-white"
                  }`}
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <AlertCircle className="h-3 w-3 shrink-0 text-[#4F46E5]" />
                  <div className="min-w-0">
                    <p className="truncate text-[7.5px] font-semibold text-[#101828]">
                      1 WhatsApp quote failed
                    </p>
                    <p className="truncate text-[6.5px] text-[#667085]">
                      WO-2026-0839 · Tap to retry
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[7px] font-semibold text-[#4F46E5]">
                  Retry
                </span>
              </div>

              {/* Recent Work Orders Cards */}
              <div className="px-2.5 pb-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <p className="text-[8.5px] font-bold text-[#101828]">
                    Recent Work Orders
                  </p>
                  <span className="text-[7px] font-medium text-[#4F46E5]">
                    See all
                  </span>
                </div>

                <div className="mt-1.5 space-y-1.5">
                  <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
                    <div className="flex items-center justify-between font-mono text-[6.8px]">
                      <span className="text-[#4F46E5]">WO-2026-0842</span>
                      <span className="font-semibold text-[#101828]">AED 1,240</span>
                    </div>
                    <p className="mt-0.5 truncate text-[8px] font-semibold text-[#101828]">
                      Samsung 65&quot; QLED Q80C
                    </p>
                    <div className="mt-1.5 flex items-center justify-between text-[6.8px]">
                      <span className="rounded-full bg-[#EEF2FF] px-1.5 py-0.5 font-medium text-[#4F46E5]">
                        Awaiting Approval
                      </span>
                      <span className="font-semibold text-[#4F46E5]">
                        Send Quote
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
                    <div className="flex items-center justify-between font-mono text-[6.8px]">
                      <span className="text-[#4F46E5]">WO-2026-0831</span>
                      <span className="font-semibold text-[#101828]">AED 850</span>
                    </div>
                    <p className="mt-0.5 truncate text-[8px] font-semibold text-[#101828]">
                      Bosch Serie 6 Front Load
                    </p>
                    <div className="mt-1.5 flex items-center justify-between text-[6.8px]">
                      <span className="rounded-full bg-[#101828] px-1.5 py-0.5 font-medium text-white">
                        Ready for Pickup
                      </span>
                      <span className="font-semibold text-[#4F46E5]">
                        Record Payment
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile App Bottom Tab Bar */}
              <div className="flex items-center justify-around border-t border-[#E2E8F0] bg-white px-2 py-1.5 text-[6.5px] text-[#667085]">
                <span className="flex flex-col items-center gap-0.5 font-semibold text-[#4F46E5]">
                  <Home className="h-3 w-3" />
                  <span>Home</span>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <ClipboardList className="h-3 w-3" />
                  <span>Orders</span>
                </span>
                <span className="-mt-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-md">
                  <Plus className="h-3.5 w-3.5" />
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <Users className="h-3 w-3" />
                  <span>Customers</span>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <Menu className="h-3 w-3" />
                  <span>More</span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/55 lg:hidden">
            <Smartphone className="h-3 w-3 text-[#818CF8]" />
            <span>Mobile Companion App</span>
          </div>
        </div>
      </div>
    </div>
  );
}
