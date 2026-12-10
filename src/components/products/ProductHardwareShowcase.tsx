"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Eye,
  Check,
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

const LAPTOP_VIRTUAL_W = 960;
const LAPTOP_VIRTUAL_H = 600; // True 16:10 MacBook aspect ratio

const PHONE_VIRTUAL_W = 276;
const PHONE_VIRTUAL_H = 576;

export function ProductHardwareShowcase({
  highlight = "connected-ops",
  showScreenToggle = true,
}: ProductHardwareShowcaseProps) {
  const [laptopScreen, setLaptopScreen] = useState<"dashboard" | "signin">(
    "dashboard"
  );

  const laptopScreenRef = useRef<HTMLDivElement>(null);
  const phoneScreenRef = useRef<HTMLDivElement>(null);
  const [laptopScale, setLaptopScale] = useState(0.62);
  const [phoneScale, setPhoneScale] = useState(0.76);

  useEffect(() => {
    const updateScales = () => {
      if (laptopScreenRef.current) {
        const w = laptopScreenRef.current.clientWidth;
        if (w > 0) setLaptopScale(w / LAPTOP_VIRTUAL_W);
      }
      if (phoneScreenRef.current) {
        const w = phoneScreenRef.current.clientWidth;
        if (w > 0) setPhoneScale(w / PHONE_VIRTUAL_W);
      }
    };

    updateScales();
    const ro = new ResizeObserver(updateScales);
    if (laptopScreenRef.current) ro.observe(laptopScreenRef.current);
    if (phoneScreenRef.current) ro.observe(phoneScreenRef.current);
    return () => ro.disconnect();
  }, []);

  const highlightRing = "ring-2 ring-[#4F46E5] ring-offset-2 shadow-md";

  return (
    <div className="relative overflow-hidden border border-white/15 bg-[#0B111E] p-4 sm:p-7 lg:p-9 bg-swiss-grid-dark">
      {/* Architectural Studio Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_45%_50%,rgba(79,70,229,0.26)_0%,rgba(129,140,248,0.08)_44%,rgba(11,17,30,0.94)_82%)]"
      />

      {/* Top Showcase Controls */}
      <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-3">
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
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                  laptopScreen === "dashboard"
                    ? "bg-[#4F46E5] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => setLaptopScreen("signin")}
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                  laptopScreen === "signin"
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

      {/* Hardware Composition Stage: Laptop (left ~75%) + Phone (right ~22%, ZERO dashboard obstruction) */}
      <div className="relative z-10 flex flex-col items-center gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
        {/* ================= MACBOOK PRO 16:10 LAPTOP ================= */}
        <div className="w-full px-3 sm:px-5 lg:w-[75%] lg:px-4">
          {/* Laptop Lid & Screen Bezel */}
          <div className="relative mx-auto rounded-t-[12px] border-[2px] border-[#374151] bg-[#070A12] p-[1.4%] shadow-[0_30px_70px_-18px_rgba(0,0,0,0.9)] sm:rounded-t-[16px]">
            {/* MacBook Camera Notch */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[1.4%] z-20 flex h-[11px] w-[13%] -translate-x-1/2 items-center justify-center rounded-b-[5px] bg-[#070A12]"
            >
              <span className="h-[4px] w-[4px] rounded-full bg-[#1E293B] ring-1 ring-white/15" />
            </div>

            {/* 16:10 True Widescreen Viewport */}
            <div
              ref={laptopScreenRef}
              className="relative w-full overflow-hidden rounded-[6px] bg-[#F8FAFC]"
              style={{ aspectRatio: "16 / 10" }}
            >
              <div
                className="origin-top-left select-none"
                style={{
                  width: `${LAPTOP_VIRTUAL_W}px`,
                  height: `${LAPTOP_VIRTUAL_H}px`,
                  transform: `scale(${laptopScale})`,
                }}
              >
                {laptopScreen === "dashboard" ? (
                  <div className="grid h-full w-full grid-cols-12 bg-[#F8FAFC] text-[#101828]">
                    {/* Left Electric Indigo Sidebar */}
                    <aside className="col-span-3 flex h-full flex-col justify-between bg-gradient-to-b from-[#4F46E5] to-[#3B33C9] p-4 text-white">
                      <div>
                        <div className="flex items-center gap-2.5 rounded-xl bg-white/10 p-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[11px] font-bold text-[#4F46E5]">
                            AM
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold leading-tight">
                              Al Madina
                            </p>
                            <p className="truncate text-[9.5px] text-white/75">
                              Electronics &amp; Care
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 px-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                          Operations
                        </p>
                        <ul className="mt-1.5 space-y-1 text-[11.5px]">
                          <li className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#4F46E5] shadow-sm">
                            <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                            <span>Overview</span>
                          </li>
                          <li className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-white/85">
                            <span className="flex items-center gap-2">
                              <ClipboardList className="h-3.5 w-3.5 shrink-0" />
                              <span>Work Orders</span>
                            </span>
                            <span className="rounded bg-white/20 px-1.5 py-0.5 text-[9.5px]">
                              48
                            </span>
                          </li>
                          <li
                            className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                              highlight === "customers"
                                ? "bg-white/20 font-semibold text-white"
                                : "text-white/80"
                            }`}
                          >
                            <Users className="h-3.5 w-3.5 shrink-0" />
                            <span>Customers</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <FileText className="h-3.5 w-3.5 shrink-0" />
                            <span>Quotations</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <Inbox className="h-3.5 w-3.5 shrink-0" />
                            <span>Collections</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <CreditCard className="h-3.5 w-3.5 shrink-0" />
                            <span>Payments</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                            <span>Notifications</span>
                          </li>
                        </ul>

                        <p className="mt-4 px-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                          Owner Admin
                        </p>
                        <ul className="mt-1.5 space-y-1 text-[11.5px]">
                          <li
                            className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                              highlight === "collaboration"
                                ? "bg-white/20 font-semibold text-white"
                                : "text-white/80"
                            }`}
                          >
                            <Users className="h-3.5 w-3.5 shrink-0" />
                            <span>Team Management</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <BarChart3 className="h-3.5 w-3.5 shrink-0" />
                            <span>Reports &amp; Analytics</span>
                          </li>
                          <li className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-white/80">
                            <Settings className="h-3.5 w-3.5 shrink-0" />
                            <span>Business Settings</span>
                          </li>
                        </ul>
                      </div>

                      <div className="flex items-center gap-2 border-t border-white/15 pt-3 text-[10.5px] text-white/85">
                        <TevvitSymbol variant="white" size={14} />
                        <span>Powered by tevvit</span>
                      </div>
                    </aside>

                    {/* Main White Operations Workspace */}
                    <div className="col-span-9 flex h-full flex-col justify-between p-5">
                      {/* Top Header */}
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] text-[#667085]">
                            Thursday, 10 Dec 2026 · Dubai Service Center
                          </p>
                          <p className="text-[20px] font-bold tracking-[-0.02em] text-[#101828]">
                            Good morning, Rashid
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[10.5px] text-[#667085]">
                            <Search className="h-3.5 w-3.5" />
                            <span>Search WO ID, customer, serial...</span>
                          </div>
                          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475467]">
                            <Bell className="h-3.5 w-3.5" />
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#4F46E5] text-[8.5px] font-bold text-white">
                              5
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3 py-1.5 text-[11px] font-semibold text-white">
                            <Plus className="h-3.5 w-3.5" />
                            <span>New Work Order</span>
                          </span>
                        </div>
                      </div>

                      {/* 6 KPI Metric Cards */}
                      <div
                        className={`grid grid-cols-6 gap-2.5 rounded-xl p-0.5 transition-all ${
                          highlight === "connected-ops" ? highlightRing : ""
                        }`}
                      >
                        {[
                          { val: "48", label: "Active Work Orders", badge: "+6 today", tone: "text-[#101828]" },
                          { val: "6", label: "Newly Received", badge: null, tone: "text-[#101828]" },
                          { val: "11", label: "Under Inspection", badge: null, tone: "text-[#101828]" },
                          { val: "8", label: "Awaiting Approval", badge: null, tone: "text-[#101828]" },
                          { val: "7", label: "Ready Collection", badge: null, tone: "text-[#101828]" },
                          { val: "AED 9,420", label: "Outstanding", badge: null, tone: "text-[#4F46E5]" },
                        ].map((kpi) => (
                          <div
                            key={kpi.label}
                            className="rounded-lg border border-[#E2E8F0] bg-white p-2.5"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className={`text-[15px] font-bold tracking-[-0.02em] ${kpi.tone}`}>
                                {kpi.val}
                              </span>
                              {kpi.badge && (
                                <span className="rounded bg-[#EEF2FF] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#4F46E5]">
                                  {kpi.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 truncate text-[9px] text-[#667085]">
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Middle Row: Weekly Bar Chart + WhatsApp & Pending Actions */}
                      <div className="grid grid-cols-12 gap-3">
                        <div
                          className={`col-span-7 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all ${
                            highlight === "insights" ? highlightRing : ""
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-[12px] font-semibold text-[#101828]">
                                Weekly Revenue &amp; Completed Repairs
                              </p>
                              <p className="text-[9.5px] text-[#667085]">
                                Total collected this week:{" "}
                                <strong className="text-[#101828]">AED 28,640.00</strong> (34 repairs)
                              </p>
                            </div>
                            <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#4F46E5]">
                              +14.2% vs last week
                            </span>
                          </div>

                          <div className="mt-4 flex h-24 items-end justify-between gap-3 px-2">
                            {WEEKLY_BARS.map((bar) => (
                              <div
                                key={bar.day}
                                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                              >
                                <div
                                  className={`w-full max-w-[26px] rounded-t ${
                                    bar.active
                                      ? "bg-[#4F46E5]"
                                      : "bg-[#818CF8]/35"
                                  }`}
                                  style={{ height: bar.height }}
                                />
                                <span className="shrink-0 text-[9.5px] text-[#667085]">
                                  {bar.day}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`col-span-5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all ${
                            highlight === "communication" ? highlightRing : ""
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-[12px] font-semibold text-[#101828]">
                              WhatsApp &amp; Pending Actions
                            </p>
                            <span className="text-[10px] font-medium text-[#4F46E5]">
                              View log
                            </span>
                          </div>

                          <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2 text-center">
                            <div>
                              <p className="text-[13px] font-bold text-[#101828]">142</p>
                              <p className="text-[8.5px] text-[#667085]">Delivered</p>
                            </div>
                            <div>
                              <p className="text-[13px] font-bold text-[#4F46E5]">4</p>
                              <p className="text-[8.5px] text-[#667085]">Pending</p>
                            </div>
                            <div>
                              <p className="text-[13px] font-bold text-[#101828]">1</p>
                              <p className="text-[8.5px] text-[#667085]">Failed (Retry)</p>
                            </div>
                          </div>

                          <div className="mt-2.5 space-y-1.5 text-[9.5px]">
                            <div className="flex items-center justify-between">
                              <span className="truncate text-[#475467]">
                                <span className="font-mono text-[#4F46E5]">WO-2026-0842</span> quote awaiting
                              </span>
                              <span className="font-semibold text-[#4F46E5]">Resend</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="truncate text-[#475467]">
                                <span className="font-mono text-[#4F46E5]">WO-2026-0839</span> delivery failed
                              </span>
                              <span className="font-semibold text-[#101828]">Retry</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="truncate text-[#475467]">
                                <span className="font-mono text-[#4F46E5]">WO-2026-0831</span> ready for pickup
                              </span>
                              <span className="font-semibold text-[#4F46E5]">Collect</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Recent Work Orders Table */}
                      <div
                        className={`rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all ${
                          highlight === "workflow" ||
                          highlight === "customers" ||
                          highlight === "collaboration"
                            ? highlightRing
                            : ""
                        }`}
                      >
                        <div className="flex items-center justify-between pb-2">
                          <p className="text-[12px] font-semibold text-[#101828]">
                            Recent Work Orders
                          </p>
                          <span className="text-[10px] font-medium text-[#4F46E5]">
                            View all 48 orders →
                          </span>
                        </div>

                        <div className="divide-y divide-[#E2E8F0] text-[10.5px]">
                          {[
                            {
                              id: "WO-2026-0842",
                              product: 'Samsung 65" QLED Q80C',
                              customer: "Tariq Al Mansoori",
                              tech: "Bilal Ahmed",
                              status: "Awaiting Approval",
                              pill: "bg-[#EEF2FF] text-[#4F46E5]",
                              amount: "AED 1,240.00",
                            },
                            {
                              id: "WO-2026-0841",
                              product: "LG Dual Inverter Split AC",
                              customer: "Nadia Al Hashimi",
                              tech: "Sana Kapoor",
                              status: "Under Inspection",
                              pill: "bg-[#F1F5F9] text-[#101828]",
                              amount: "AED 680.00",
                            },
                            {
                              id: "WO-2026-0831",
                              product: "Bosch Serie 6 Front Load",
                              customer: "Omar Al Suwaidi",
                              tech: "Bilal Ahmed",
                              status: "Ready for Collection",
                              pill: "bg-[#4F46E5] text-white",
                              amount: "AED 850.00",
                            },
                          ].map((row) => (
                            <div
                              key={row.id}
                              className="grid grid-cols-12 items-center gap-2 py-2"
                            >
                              <span className="col-span-2 font-mono text-[9.5px] text-[#4F46E5]">
                                {row.id}
                              </span>
                              <span className="col-span-3 truncate font-medium text-[#101828]">
                                {row.product}
                              </span>
                              <span className="col-span-2 truncate text-[#475467]">
                                {row.customer}
                              </span>
                              <span className="col-span-2 truncate text-[#667085]">
                                {row.tech}
                              </span>
                              <span className="col-span-2">
                                <span
                                  className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-medium ${row.pill}`}
                                >
                                  {row.status}
                                </span>
                              </span>
                              <span className="col-span-1 text-right font-semibold text-[#101828]">
                                {row.amount.replace(".00", "")}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Laptop Screen B — Workspace Sign In */
                  <div className="grid h-full w-full grid-cols-12 bg-white text-[#101828]">
                    <div className="relative col-span-6 flex flex-col justify-between overflow-hidden bg-[#F8FAFC] p-10">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 420 260"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-60 w-full opacity-45"
                      >
                        <polygon points="20,260 85,115 160,115 95,260" fill="#818CF8" fillOpacity="0.45" />
                        <polygon points="115,260 180,70 280,70 215,260" fill="#4F46E5" fillOpacity="0.28" />
                        <polygon points="240,260 305,110 385,110 320,260" fill="#818CF8" fillOpacity="0.38" />
                      </svg>

                      <div className="relative z-10">
                        <TevvitLogo theme="light" height={28} />
                      </div>

                      <div className="relative z-10">
                        <h3 className="text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#101828]">
                          Your business.
                          <br />
                          Better connected.
                        </h3>
                        <p className="mt-3 max-w-[300px] text-[14px] leading-[1.6] text-[#475467]">
                          Bring your people, processes and customers together in
                          one intelligent workspace.
                        </p>
                      </div>

                      <p className="relative z-10 font-mono text-[11px] text-[#667085]">
                        Make better happen.
                      </p>
                    </div>

                    <div className="col-span-6 flex flex-col justify-between p-10">
                      <div className="text-right font-mono text-[11px] text-[#667085]">
                        Workspace Sign In
                      </div>

                      <div className="mx-auto w-full max-w-[320px]">
                        <h4 className="text-[24px] font-bold tracking-[-0.025em] text-[#101828]">
                          Welcome back.
                        </h4>
                        <p className="mt-1.5 text-[12.5px] text-[#667085]">
                          Enter your credentials to access your organization.
                        </p>

                        <div className="mt-6 space-y-4 text-[12.5px]">
                          <div>
                            <span className="block font-medium text-[#101828]">
                              Email address
                            </span>
                            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[#475467]">
                              <Mail className="h-4 w-4 text-[#667085]" />
                              <span>rashid@almadina-service.ae</span>
                            </div>
                          </div>

                          <div>
                            <span className="block font-medium text-[#101828]">
                              Password
                            </span>
                            <div className="mt-1.5 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[#475467]">
                              <span className="flex items-center gap-2">
                                <Lock className="h-4 w-4 text-[#667085]" />
                                <span>••••••••••••</span>
                              </span>
                              <Eye className="h-4 w-4 text-[#667085]" />
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11.5px]">
                            <span className="inline-flex items-center gap-2 text-[#475467]">
                              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#4F46E5] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                              <span>Remember me</span>
                            </span>
                            <span className="font-medium text-[#4F46E5]">
                              Forgot password?
                            </span>
                          </div>

                          <div className="flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] py-3 font-semibold text-white">
                            <span>Sign In</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[10.5px] text-[#667085]">
                        <span>© 2026 Tevvit</span>
                        <span>Privacy &amp; Security</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Authentic Wide Machined MacBook Base Deck */}
          <div aria-hidden="true" className="relative -mx-[6.5%] w-[113%]">
            <div className="h-[10px] rounded-b-[10px] border-x border-b border-[#475569]/60 bg-gradient-to-b from-[#64748B] via-[#334155] to-[#0F172A] shadow-[0_14px_30px_rgba(0,0,0,0.85)] sm:h-[14px]" />
            <div className="mx-auto -mt-[10px] h-[4px] w-[14%] rounded-b-[5px] bg-[#1E293B] shadow-inner sm:-mt-[14px] sm:h-[5px]" />
            <div className="mx-auto mt-1 h-2 w-[92%] rounded-full bg-black/55 blur-md" />
          </div>
        </div>

        {/* ================= NON-OVERLAPPING MOBILE PHONE FRAME ================= */}
        <div className="w-[225px] shrink-0 sm:w-[240px] lg:w-[22%]">
          <div className="relative rounded-[28px] border-[3.5px] border-[#374151] bg-[#070A12] p-[6px] shadow-[0_26px_60px_-12px_rgba(0,0,0,0.9)]">
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="mx-auto mb-[5px] mt-[2px] h-[11px] w-[30%] rounded-full bg-[#03050A] ring-1 ring-white/10"
            />

            {/* Scaled Crisp Phone Screen */}
            <div
              ref={phoneScreenRef}
              className="relative w-full overflow-hidden rounded-[20px] bg-[#F8FAFC]"
              style={{ aspectRatio: `${PHONE_VIRTUAL_W} / ${PHONE_VIRTUAL_H}` }}
            >
              <div
                className="flex origin-top-left flex-col justify-between select-none bg-[#F8FAFC] text-[#101828]"
                style={{
                  width: `${PHONE_VIRTUAL_W}px`,
                  height: `${PHONE_VIRTUAL_H}px`,
                  transform: `scale(${phoneScale})`,
                }}
              >
                {laptopScreen === "dashboard" ? (
                  <>
                    <div>
                      {/* Curved Electric Indigo Mobile Header */}
                      <div className="rounded-b-[20px] bg-gradient-to-br from-[#4F46E5] to-[#4338CA] px-4 pb-4 pt-3.5 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[9.5px] font-bold text-[#4F46E5]">
                          AM
                        </span>
                        <div>
                          <p className="text-[10.5px] font-semibold leading-tight">
                            Al Madina Electronics
                          </p>
                          <p className="text-[8px] text-white/75">
                            Thu, 10 Dec 2026
                          </p>
                        </div>
                      </div>
                      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                        <Bell className="h-3.5 w-3.5" />
                        <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#101828] text-[7px] font-bold text-white">
                          5
                        </span>
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] font-bold tracking-[-0.02em]">
                      Good morning, Rashid
                    </p>
                    <p className="text-[8.5px] text-white/80">
                      48 active repairs · AED 9,420.00 outstanding
                    </p>
                  </div>

                  {/* 2x2 Status Grid */}
                  <div className="grid grid-cols-2 gap-2 px-3 pt-3">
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
                          className="rounded-xl border border-[#E2E8F0] bg-white p-2.5"
                        >
                          <p className="text-[8px] text-[#667085]">{tile.label}</p>
                          <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-[14px] font-bold text-[#101828]">
                              {tile.val}
                            </span>
                            <TileIcon className="h-3.5 w-3.5 text-[#4F46E5]" />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Alert Strip */}
                  <div
                    className={`mx-3 mt-2.5 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-all ${
                      highlight === "communication"
                        ? "border-[#4F46E5] bg-[#EEF2FF]"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                      <div className="min-w-0">
                        <p className="truncate text-[8.5px] font-semibold text-[#101828]">
                          1 WhatsApp quote failed
                        </p>
                        <p className="truncate text-[7.5px] text-[#667085]">
                          WO-2026-0839 · Tap to retry
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[8px] font-semibold text-[#4F46E5]">
                      Retry
                    </span>
                  </div>

                  {/* Recent Work Orders Cards */}
                  <div className="px-3 pt-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[9.5px] font-bold text-[#101828]">
                        Recent Work Orders
                      </p>
                      <span className="text-[8px] font-medium text-[#4F46E5]">
                        See all
                      </span>
                    </div>

                    <div className="mt-2 space-y-2">
                      <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5">
                        <div className="flex items-center justify-between font-mono text-[8px]">
                          <span className="text-[#4F46E5]">WO-2026-0842</span>
                          <span className="font-semibold text-[#101828]">
                            AED 1,240
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[9.5px] font-semibold text-[#101828]">
                          Samsung 65&quot; QLED Q80C
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[7.5px]">
                          <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 font-medium text-[#4F46E5]">
                            Awaiting Approval
                          </span>
                          <span className="font-semibold text-[#4F46E5]">
                            Send Quote
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5">
                        <div className="flex items-center justify-between font-mono text-[8px]">
                          <span className="text-[#4F46E5]">WO-2026-0831</span>
                          <span className="font-semibold text-[#101828]">
                            AED 850
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[9.5px] font-semibold text-[#101828]">
                          Bosch Serie 6 Front Load
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[7.5px]">
                          <span className="rounded-full bg-[#101828] px-2 py-0.5 font-medium text-white">
                            Ready for Pickup
                          </span>
                          <span className="font-semibold text-[#4F46E5]">
                            Record Payment
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile App Bottom Tab Bar */}
                <div className="flex items-center justify-around border-t border-[#E2E8F0] bg-white px-2 py-2 text-[7.5px] text-[#667085]">
                  <span className="flex flex-col items-center gap-0.5 font-semibold text-[#4F46E5]">
                    <Home className="h-3.5 w-3.5" />
                    <span>Home</span>
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <ClipboardList className="h-3.5 w-3.5" />
                    <span>Orders</span>
                  </span>
                  <span className="-mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-md">
                    <Plus className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Users className="h-3.5 w-3.5" />
                    <span>Customers</span>
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Menu className="h-3.5 w-3.5" />
                    <span>More</span>
                  </span>
                </div>
                  </>
                ) : (
                  /* Phone Screen B — Mobile App Sign In (matching attached mobile login screen) */
                  <div className="flex h-full flex-col justify-between bg-white text-[#101828]">
                    {/* Top Architectural Header Banner */}
                    <div>
                      <div className="relative overflow-hidden rounded-b-[22px] bg-[#F8FAFC] px-4 pb-10 pt-5">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 280 120"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-55"
                        >
                          <circle cx="215" cy="24" r="24" fill="#FFFFFF" />
                          <polygon points="24,120 50,52 92,52 66,120" fill="#818CF8" fillOpacity="0.32" />
                          <polygon points="88,120 116,32 162,32 134,120" fill="#4F46E5" fillOpacity="0.22" />
                          <polygon points="154,120 176,46 218,46 196,120" fill="#818CF8" fillOpacity="0.34" />
                          <polygon points="212,120 232,58 266,58 246,120" fill="#818CF8" fillOpacity="0.26" />
                        </svg>

                        <div className="relative z-10">
                          <TevvitLogo theme="light" height={20} />
                        </div>
                      </div>

                      {/* Mobile Sign-In Form Body */}
                      <div className="px-4 pt-6">
                        <h4 className="text-[20px] font-bold tracking-[-0.025em] text-[#101828]">
                          Welcome back.
                        </h4>
                        <p className="mt-1 text-[10px] text-[#667085]">
                          Sign in to your workspace.
                        </p>

                        <div className="mt-5 space-y-3.5 text-[10px]">
                          <div>
                            <span className="block font-semibold text-[#101828]">
                              Email address
                            </span>
                            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[#101828]">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                              <span className="truncate">rashid@almadina-service.ae</span>
                            </div>
                          </div>

                          <div>
                            <span className="block font-semibold text-[#101828]">
                              Password
                            </span>
                            <div className="mt-1.5 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[#475467]">
                              <span className="flex items-center gap-2">
                                <Lock className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                                <span>••••••••••••</span>
                              </span>
                              <Eye className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-0.5 text-[9.5px]">
                            <span className="inline-flex items-center gap-1.5 text-[#475467]">
                              <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-[#4F46E5] text-white">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                              <span>Remember me</span>
                            </span>
                            <span className="font-medium text-[#4F46E5]">
                              Forgot password?
                            </span>
                          </div>

                          <div className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] py-2.5 text-[11px] font-semibold text-white shadow-sm">
                            <span>Sign In</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#E2E8F0] px-4 py-3 text-center text-[9px] text-[#667085]">
                      Make better happen.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/55 lg:hidden">
            <Smartphone className="h-3 w-3 text-[#818CF8]" />
            <span>Mobile Companion App</span>
          </div>
        </div>
      </div>
    </div>
  );
}
