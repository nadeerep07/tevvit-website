"use client";

import React, { useEffect, useRef, useState } from "react";
import { AedPrice } from "@/components/currency/TevvitCurrency";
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
  Palette,
  Award,
  Layers,
  Home,
  Menu,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Lock,
  Mail,
  ArrowRight,
  Monitor,
  Smartphone,
  Eye,
  Check,
  Tv,
  Wind,
  Disc,
  Wrench,
  Wallet,
  PanelLeftClose,
  Wifi,
  Signal,
  Battery,
} from "lucide-react";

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
  { day: "Sat", height: "52%", active: false },
  { day: "Sun", height: "68%", active: false },
  { day: "Mon", height: "84%", active: true },
  { day: "Tue", height: "61%", active: false },
  { day: "Wed", height: "94%", active: true },
  { day: "Thu", height: "78%", active: true },
  { day: "Fri", height: "30%", active: false, dim: true },
];

const LAPTOP_VIRTUAL_W = 1200;
const LAPTOP_VIRTUAL_H = 750; // Exact 16:10 MacBook aspect ratio

const PHONE_VIRTUAL_W = 360;
const PHONE_VIRTUAL_H = 776; // Authentic tall Google Pixel aspect ratio

export function ProductHardwareShowcase({
  highlight = "connected-ops",
  showScreenToggle = true,
}: ProductHardwareShowcaseProps) {
  const [activeScreen, setActiveScreen] = useState<"dashboard" | "signin">(
    "dashboard"
  );

  const laptopScreenRef = useRef<HTMLDivElement>(null);
  const phoneScreenRef = useRef<HTMLDivElement>(null);
  const [laptopScale, setLaptopScale] = useState(0.54);
  const [phoneScale, setPhoneScale] = useState(0.6);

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
              aria-label="Product screen preview"
              className="inline-flex rounded-full border border-white/15 bg-[#101828]/90 p-0.5 text-[11px]"
            >
              <button
                type="button"
                onClick={() => setActiveScreen("dashboard")}
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                  activeScreen === "dashboard"
                    ? "bg-[#4F46E5] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => setActiveScreen("signin")}
                className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                  activeScreen === "signin"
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

      {/* Hardware Composition Stage: 16:10 MacBook (75%) + Phone (22%) */}
      <div className="relative z-10 flex flex-col items-center gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
        {/* ================= MACBOOK PRO 16:10 LAPTOP ================= */}
        <div className="w-full px-3 sm:px-5 lg:w-[75%] lg:px-4">
          <div className="relative mx-auto rounded-t-[12px] border-[2px] border-[#374151] bg-[#070A12] p-[1.4%] shadow-[0_30px_70px_-18px_rgba(0,0,0,0.9)] sm:rounded-t-[16px]">
            {/* MacBook Camera Notch */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[1.4%] z-20 flex h-[11px] w-[13%] -translate-x-1/2 items-center justify-center rounded-b-[5px] bg-[#070A12]"
            >
              <span className="h-[4px] w-[4px] rounded-full bg-[#1E293B] ring-1 ring-white/15" />
            </div>

            {/* True 16:10 Screen Frame */}
            <div
              ref={laptopScreenRef}
              className="relative w-full overflow-hidden rounded-[6px] bg-[#4F46E5]"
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
                {activeScreen === "dashboard" ? (
                  /* Stitch Operational Dashboard (Desktop) — Full 1200x750 Fill */
                  <div className="flex h-full w-full bg-[#4F46E5] p-3 pl-0 text-[#101828]">
                    {/* Full-Height Curved Electric Indigo Sidebar */}
                    <aside className="flex w-[236px] shrink-0 flex-col justify-between pb-2 pt-3 text-white">
                      <div>
                        {/* Tenant Header */}
                        <div className="flex items-center justify-between gap-2 px-4 pb-5">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white text-[14px] font-bold text-[#4F46E5] shadow-sm">
                              AM
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-semibold leading-tight text-white">
                                Al Madina
                              </p>
                              <p className="truncate text-[10.5px] text-[#E2DFFF]">
                                Electronics &amp; Care
                              </p>
                            </div>
                          </div>
                          <span className="flex h-7 w-7 items-center justify-center rounded text-[#E2DFFF]">
                            <PanelLeftClose className="h-4 w-4" />
                          </span>
                        </div>

                        {/* Operations Nav */}
                        <div className="flex flex-col gap-0.5 pl-3">
                          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]">
                            Operations
                          </p>
                          {/* Inverted Curve Active Tab */}
                          <div className="relative flex items-center gap-2.5 rounded-l-[14px] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#4F46E5]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-[14px] right-0 h-[14px] w-[14px]"
                              style={{
                                background:
                                  "radial-gradient(circle at 0 0, transparent 14px, #FFFFFF 14.5px)",
                              }}
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-[14px] right-0 h-[14px] w-[14px]"
                              style={{
                                background:
                                  "radial-gradient(circle at 0 100%, transparent 14px, #FFFFFF 14.5px)",
                              }}
                            />
                            <LayoutGrid className="h-4 w-4 shrink-0" />
                            <span>Overview</span>
                          </div>

                          <div className="mr-3 flex items-center justify-between rounded px-3.5 py-2 text-[13px] font-medium text-white">
                            <span className="flex items-center gap-2.5">
                              <ClipboardList className="h-4 w-4 shrink-0" />
                              <span>Work Orders</span>
                            </span>
                            <span className="rounded bg-[#4953BC] px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums">
                              48
                            </span>
                          </div>
                          <div
                            className={`mr-3 flex items-center gap-2.5 rounded px-3.5 py-2 text-[13px] font-medium ${
                              highlight === "customers"
                                ? "bg-white/20 text-white"
                                : "text-white/95"
                            }`}
                          >
                            <Users className="h-4 w-4 shrink-0" />
                            <span>Customers</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-2 text-[13px] font-medium text-white/95">
                            <FileText className="h-4 w-4 shrink-0" />
                            <span>Quotations</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-2 text-[13px] font-medium text-white/95">
                            <Inbox className="h-4 w-4 shrink-0" />
                            <span>Collections</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-2 text-[13px] font-medium text-white/95">
                            <CreditCard className="h-4 w-4 shrink-0" />
                            <span>Payments</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-2 text-[13px] font-medium text-white/95">
                            <MessageSquare className="h-4 w-4 shrink-0" />
                            <span>Notifications</span>
                          </div>
                        </div>

                        {/* Owner Admin Nav */}
                        <div className="mt-4 flex flex-col gap-0.5 pl-3">
                          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]">
                            Owner Admin
                          </p>
                          <div
                            className={`mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium ${
                              highlight === "collaboration"
                                ? "bg-white/20 text-white"
                                : "text-[#E2DFFF]"
                            }`}
                          >
                            <Users className="h-3.5 w-3.5 shrink-0" />
                            <span>Team Management</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-[#E2DFFF]">
                            <BarChart3 className="h-3.5 w-3.5 shrink-0" />
                            <span>Reports &amp; Analytics</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-[#E2DFFF]">
                            <Layers className="h-3.5 w-3.5 shrink-0" />
                            <span>Product Categories</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-[#E2DFFF]">
                            <Settings className="h-3.5 w-3.5 shrink-0" />
                            <span>Business Settings</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-[#E2DFFF]">
                            <Palette className="h-3.5 w-3.5 shrink-0" />
                            <span>Branding</span>
                          </div>
                          <div className="mr-3 flex items-center gap-2.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-[#E2DFFF]">
                            <Award className="h-3.5 w-3.5 shrink-0" />
                            <span>Subscription</span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-[#4953BC] px-4 pt-3 text-[11.5px] text-white/95">
                        <span>Customer communication</span>
                      </div>
                    </aside>

                    {/* Main Rounded White Workspace */}
                    <main className="flex min-w-0 flex-1 flex-col justify-between rounded-[16px] bg-white p-6 shadow-sm">
                      {/* Header Bar */}
                      <header className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                        <div>
                          <p className="text-[11.5px] text-[#464555]">
                            Thursday, 10 Dec 2026 • Dubai Service Center
                          </p>
                          <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#101828]">
                            Good morning, Rashid
                          </h3>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex w-56 items-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[11.5px] text-[#777587]">
                            <Search className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">
                              Search WO ID, customer, serial...
                            </span>
                          </div>

                          <span className="relative flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#464555]">
                            <Bell className="h-4 w-4" />
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#BF0715] text-[9.5px] font-semibold text-white">
                              5
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 py-2 text-[12px] font-medium text-white shadow-sm">
                            <Plus className="h-4 w-4" />
                            <span>New Work Order</span>
                          </span>

                          <div className="flex items-center gap-2 border-l border-[#E2E8F0] pl-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101828] text-[10.5px] font-semibold text-white">
                              RA
                            </span>
                            <div>
                              <p className="text-[12px] font-semibold leading-tight text-[#101828]">
                                Rashid Al Falasi
                              </p>
                              <p className="text-[10.5px] text-[#464555]">
                                Shop Owner
                              </p>
                            </div>
                          </div>
                        </div>
                      </header>

                      {/* 6 Operational KPI Cards */}
                      <section
                        className={`grid grid-cols-6 gap-3 rounded-xl p-0.5 transition-all ${
                          highlight === "connected-ops" ? highlightRing : ""
                        }`}
                      >
                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <div className="flex items-center justify-between">
                            <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#E2DFFF] text-[#4F46E5]">
                              <ClipboardList className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-[10px] font-semibold text-[#006C4A]">
                              +6 today
                            </span>
                          </div>
                          <p className="text-[20px] font-semibold leading-tight text-[#101828] tabular-nums">
                            48
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Active Work Orders
                          </p>
                        </article>

                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#F1F3FF] text-[#4F46E5]">
                            <Inbox className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[20px] font-semibold leading-tight text-[#101828] tabular-nums">
                            6
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Newly Received
                          </p>
                        </article>

                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#E0F2FE] text-[#006398]">
                            <Wrench className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[20px] font-semibold leading-tight text-[#101828] tabular-nums">
                            11
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Under Inspection
                          </p>
                        </article>

                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#FEF3C7] text-[#904D00]">
                            <Clock className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[20px] font-semibold leading-tight text-[#101828] tabular-nums">
                            8
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Awaiting Approval
                          </p>
                        </article>

                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#D1FAE5] text-[#006C4A]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[20px] font-semibold leading-tight text-[#101828] tabular-nums">
                            7
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Ready for Collection
                          </p>
                        </article>

                        <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#FFDAD6] text-[#BF0715]">
                            <Wallet className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[17px] font-semibold leading-tight text-[#101828] tabular-nums">
                            <AedPrice amount={9420} />
                          </p>
                          <p className="text-[11px] text-[#464555]">
                            Outstanding Payments
                          </p>
                        </article>
                      </section>

                      {/* Middle Row: Weekly Chart + WhatsApp & Pending Actions */}
                      <section className="grid grid-cols-12 gap-4">
                        <article
                          className={`col-span-7 flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4 transition-all ${
                            highlight === "insights" ? highlightRing : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <h4 className="text-[14px] font-semibold text-[#101828]">
                                Weekly Revenue &amp; Completed Repairs
                              </h4>
                              <p className="text-[11.5px] text-[#464555]">
                                Total collected this week:{" "}
                                <strong className="text-[#101828] tabular-nums">
                                  <AedPrice amount={28640} />
                                </strong>{" "}
                                (34 repairs)
                              </p>
                            </div>
                            <span className="rounded bg-[#D1FAE5] px-2.5 py-1 text-[11px] font-medium text-[#002114]">
                              +14.2% vs last week
                            </span>
                          </div>

                          <div className="mt-3 grid h-28 grid-cols-7 items-end gap-3 pt-2">
                            {WEEKLY_BARS.map((bar) => (
                              <div
                                key={bar.day}
                                className="flex h-full flex-col items-center justify-end gap-1.5"
                              >
                                <div
                                  className={`w-full max-w-[32px] rounded-t ${
                                    bar.active
                                      ? "bg-[#4F46E5]"
                                      : bar.dim
                                      ? "bg-[#E9EDFF]"
                                      : "bg-[#E2DFFF]"
                                  }`}
                                  style={{ height: bar.height }}
                                />
                                <span className="shrink-0 text-[10.5px] font-medium text-[#464555]">
                                  {bar.day}
                                </span>
                              </div>
                            ))}
                          </div>
                        </article>

                        <article
                          className={`col-span-5 flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4 transition-all ${
                            highlight === "communication" ? highlightRing : ""
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="text-[14px] font-semibold text-[#101828]">
                              WhatsApp &amp; Pending Actions
                            </h4>
                            <span className="text-[11.5px] font-medium text-[#4F46E5]">
                              View log
                            </span>
                          </div>

                          <div className="my-2 grid grid-cols-3 gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                            <div>
                              <p className="text-[14px] font-semibold text-[#006C4A] tabular-nums">
                                142
                              </p>
                              <p className="text-[10.5px] text-[#464555]">
                                Delivered
                              </p>
                            </div>
                            <div>
                              <p className="text-[14px] font-semibold text-[#904D00] tabular-nums">
                                4
                              </p>
                              <p className="text-[10.5px] text-[#464555]">
                                Pending
                              </p>
                            </div>
                            <div>
                              <p className="text-[14px] font-semibold text-[#BF0715] tabular-nums">
                                1
                              </p>
                              <p className="text-[10.5px] text-[#464555]">
                                Failed (Retry)
                              </p>
                            </div>
                          </div>

                          <ul className="flex flex-col gap-2 text-[11px]">
                            <li className="flex items-center justify-between gap-2">
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-[#904D00]" />
                                <span className="truncate text-[#101828]">
                                  <strong className="font-mono">
                                    WO-2026-0842
                                  </strong>{" "}
                                  quote awaiting reply (2d)
                                </span>
                              </span>
                              <span className="shrink-0 font-medium text-[#4F46E5]">
                                Resend
                              </span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-[#BF0715]" />
                                <span className="truncate text-[#101828]">
                                  <strong className="font-mono">
                                    WO-2026-0839
                                  </strong>{" "}
                                  WhatsApp delivery failed
                                </span>
                              </span>
                              <span className="shrink-0 font-medium text-[#BF0715]">
                                Retry
                              </span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-[#006C4A]" />
                                <span className="truncate text-[#101828]">
                                  <strong className="font-mono">
                                    WO-2026-0831
                                  </strong>{" "}
                                  ready • <AedPrice amount={850} /> due
                                </span>
                              </span>
                              <span className="shrink-0 font-medium text-[#4F46E5]">
                                Collect
                              </span>
                            </li>
                          </ul>
                        </article>
                      </section>

                      {/* Bottom Table: Recent Work Orders */}
                      <section
                        className={`flex flex-col gap-2 rounded-[12px] transition-all ${
                          highlight === "workflow" ||
                          highlight === "customers" ||
                          highlight === "collaboration"
                            ? highlightRing
                            : ""
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-[14px] font-semibold text-[#101828]">
                            Recent Work Orders
                          </h4>
                          <span className="text-[11.5px] font-medium text-[#4F46E5]">
                            View all 48 orders →
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white">
                          <table className="w-full border-collapse text-left">
                            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                              <tr className="text-[11px] font-medium text-[#464555]">
                                <th className="px-3.5 py-2.5">Order ID</th>
                                <th className="px-3.5 py-2.5">Product</th>
                                <th className="px-3.5 py-2.5">Customer</th>
                                <th className="px-3.5 py-2.5">Technician</th>
                                <th className="px-3.5 py-2.5">Repair Status</th>
                                <th className="px-3.5 py-2.5">Payment</th>
                                <th className="px-3.5 py-2.5 text-right">
                                  Estimate
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] text-[12px]">
                              {[
                                {
                                  id: "WO-2026-0842",
                                  Icon: Tv,
                                  product: 'Samsung 65" QLED Q80C',
                                  customer: "Tariq Al Mansoori",
                                  tech: "Bilal Ahmed",
                                  status: "Awaiting Approval",
                                  statusStyle: "bg-[#FEF3C7] text-[#2F1500]",
                                  payment: "Unpaid",
                                  paymentStyle: "bg-[#F1F3FF] text-[#464555]",
                                  estimate: 1240,
                                },
                                {
                                  id: "WO-2026-0841",
                                  Icon: Wind,
                                  product: "LG Dual Inverter Split AC",
                                  customer: "Nadia Al Hashimi",
                                  tech: "Sana Kapoor",
                                  status: "Under Inspection",
                                  statusStyle: "bg-[#E0F2FE] text-[#001D31]",
                                  payment: "Pending Quote",
                                  paymentStyle: "bg-[#F1F3FF] text-[#464555]",
                                  estimate: 680,
                                },
                                {
                                  id: "WO-2026-0831",
                                  Icon: Disc,
                                  product: "Bosch Serie 6 Front Load",
                                  customer: "Omar Al Suwaidi",
                                  tech: "Bilal Ahmed",
                                  status: "Ready for Collection",
                                  statusStyle: "bg-[#D1FAE5] text-[#002114]",
                                  payment: "Balance Due",
                                  paymentStyle: "bg-[#FEF3C7] text-[#2F1500]",
                                  estimate: 850,
                                },
                              ].map((row) => {
                                const ItemIcon = row.Icon;
                                return (
                                  <tr key={row.id}>
                                    <td className="px-3.5 py-2.5 font-mono text-[11px] font-medium text-[#4F46E5]">
                                      {row.id}
                                    </td>
                                    <td className="px-3.5 py-2.5">
                                      <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                                          <ItemIcon className="h-3.5 w-3.5" />
                                        </span>
                                        <span className="font-medium text-[#101828]">
                                          {row.product}
                                        </span>
                                      </div>
                                    </td>
                                    <td className="px-3.5 py-2.5 text-[#101828]">
                                      {row.customer}
                                    </td>
                                    <td className="px-3.5 py-2.5 text-[#464555]">
                                      {row.tech}
                                    </td>
                                    <td className="px-3.5 py-2.5">
                                      <span
                                        className={`inline-flex rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold ${row.statusStyle}`}
                                      >
                                        {row.status}
                                      </span>
                                    </td>
                                    <td className="px-3.5 py-2.5">
                                      <span
                                        className={`inline-flex rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold ${row.paymentStyle}`}
                                      >
                                        {row.payment}
                                      </span>
                                    </td>
                                    <td className="px-3.5 py-2.5 text-right font-medium text-[#101828] tabular-nums">
                                      <AedPrice amount={row.estimate} />
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </main>
                  </div>
                ) : (
                  /* Stitch Desktop Sign In — Full 1200x750 Fill */
                  <div className="grid h-full w-full grid-cols-12 bg-white text-[#101828]">
                    <div className="relative col-span-7 flex flex-col justify-between overflow-hidden border-r border-[#E2E8F0] bg-gradient-to-br from-[#E9EDFF] via-[#F1F3FF] to-[#F8FAFC] p-12">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 840 900"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        preserveAspectRatio="xMidYMid slice"
                      >
                        <path
                          d="M110 260 L470 260 L330 500 L110 500 Z"
                          fill="#4F46E5"
                          fillOpacity="0.12"
                        />
                        <path
                          d="M360 160 L760 160 L540 540 L260 540 Z"
                          fill="#818CF8"
                          fillOpacity="0.18"
                        />
                        <path
                          d="M230 430 L520 430 L380 680 L190 680 Z"
                          fill="#FFFFFF"
                          fillOpacity="0.5"
                        />
                        <path
                          d="M90 310 H240 M510 355 H750 M420 580 H690"
                          stroke="#818CF8"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="4 6"
                        />
                        <circle
                          cx="240"
                          cy="310"
                          r="7"
                          fill="#FFFFFF"
                          stroke="#4F46E5"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="510"
                          cy="355"
                          r="8"
                          fill="#FFFFFF"
                          stroke="#4F46E5"
                          strokeWidth="2.5"
                        />
                      </svg>

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
                          Service Operations
                        </span>
                        <span className="rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-1 text-[12px] font-medium text-[#4F46E5]">
                          Operations Platform
                        </span>
                      </div>

                      <div className="relative z-10 max-w-lg">
                        <h3 className="text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101828]">
                          Intelligent operations for modern businesses.
                        </h3>
                        <p className="mt-4 text-[16px] leading-[1.6] text-[#464555]">
                          Connect your people, workflows and customers in one
                          powerful workspace.
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center gap-6 text-[12.5px] font-medium text-[#464555]">
                        <span>Connected Workflows</span>
                        <span>•</span>
                        <span>Real-Time Visibility</span>
                        <span>•</span>
                        <span>Make better happen.</span>
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between bg-white p-12">
                      <div className="text-right font-mono text-[12px] text-[#777587]">
                        Workspace Sign In
                      </div>

                      <div className="mx-auto w-full max-w-[340px]">
                        <h4 className="text-[28px] font-bold tracking-[-0.025em] text-[#101828]">
                          Welcome back.
                        </h4>
                        <p className="mt-1.5 text-[14px] text-[#464555]">
                          Enter your credentials to access your organization.
                        </p>

                        <div className="mt-7 space-y-5 text-[13.5px]">
                          <div>
                            <span className="block font-medium text-[#101828]">
                              Email address
                            </span>
                            <div className="mt-2 flex items-center gap-2.5 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-[#101828]">
                              <Mail className="h-4 w-4 text-[#777587]" />
                              <span>rashid@almadina-service.ae</span>
                            </div>
                          </div>

                          <div>
                            <span className="block font-medium text-[#101828]">
                              Password
                            </span>
                            <div className="mt-2 flex items-center justify-between rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-[#464555]">
                              <span className="flex items-center gap-2.5">
                                <Lock className="h-4 w-4 text-[#777587]" />
                                <span>••••••••••••</span>
                              </span>
                              <Eye className="h-4 w-4 text-[#777587]" />
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[12.5px]">
                            <span className="inline-flex items-center gap-2 text-[#464555]">
                              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#4F46E5] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                              <span>Remember me</span>
                            </span>
                            <span className="font-medium text-[#4F46E5]">
                              Forgot password?
                            </span>
                          </div>

                          <div className="flex items-center justify-center gap-2 rounded-[8px] bg-[#4F46E5] py-3.5 font-semibold text-white shadow-sm">
                            <span>Sign In</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[11.5px] text-[#777587]">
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

        {/* ================= GOOGLE PIXEL MOBILE PHONE FRAME ================= */}
        <div className="w-[225px] shrink-0 sm:w-[240px] lg:w-[21.5%]">
          <div className="relative rounded-[26px] border-[2px] border-[#64748B]/65 bg-[#080B12] p-[4px] shadow-[0_28px_65px_-12px_rgba(0,0,0,0.92),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            {/* Pixel Hardware Right-Side Power & Volume Buttons */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[4px] top-[20%] h-[28px] w-[3px] rounded-r-sm bg-gradient-to-b from-[#94A3B8] via-[#64748B] to-[#334155]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[4px] top-[30%] h-[52px] w-[3px] rounded-r-sm bg-gradient-to-b from-[#94A3B8] via-[#64748B] to-[#334155]"
            />
            {/* Top Earpiece Micro-Slit */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[1.5px] z-20 h-[2px] w-[16%] -translate-x-1/2 rounded-full bg-[#1E293B]"
            />

            {/* Scaled Edge-to-Edge Pixel OLED Screen (360x776) */}
            <div
              ref={phoneScreenRef}
              className="relative w-full overflow-hidden rounded-[21px] bg-[#F8FAFC]"
              style={{
                aspectRatio: `${PHONE_VIRTUAL_W} / ${PHONE_VIRTUAL_H}`,
              }}
            >
              <div
                className="relative flex origin-top-left flex-col justify-between select-none bg-[#F8FAFC] text-[#101828]"
                style={{
                  width: `${PHONE_VIRTUAL_W}px`,
                  height: `${PHONE_VIRTUAL_H}px`,
                  transform: `scale(${phoneScale})`,
                }}
              >
                {/* Pixel Punch-Hole Camera & Android Status Bar Overlay */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[28px] items-center justify-between px-5 text-[10.5px] font-semibold ${
                    activeScreen === "dashboard"
                      ? "text-white"
                      : "text-[#101828]"
                  }`}
                >
                  <span>9:41</span>
                  {/* Centered Punch-Hole Front Camera Lens */}
                  <span className="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#06080E] ring-1 ring-black/40 shadow-inner">
                    <span className="h-[4px] w-[4px] rounded-full bg-[#1E293B]" />
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Signal className="h-3 w-3" />
                    <Wifi className="h-3 w-3" />
                    <Battery className="h-3.5 w-3.5" />
                  </span>
                </div>

                {activeScreen === "dashboard" ? (
                  /* Stitch Operational Dashboard (Mobile) — Full 360x776 Fill */
                  <>
                    <div>
                      {/* Native-Style Tenant Header (with clearance for Pixel status bar) */}
                      <header className="rounded-b-[24px] bg-[#4F46E5] px-4 pb-5 pt-9 text-white shadow-sm">
                        <div className="mb-3.5 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white text-[13px] font-bold text-[#4F46E5]">
                              AM
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold leading-tight text-white">
                                Al Madina Electronics
                              </p>
                              <p className="text-[10.5px] text-[#E2DFFF]">
                                Thu, 10 Dec 2026
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="relative flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#4953BC] text-white">
                              <Bell className="h-4 w-4" />
                              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#BF0715] text-[9.5px] font-semibold text-white">
                                5
                              </span>
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DFFF]/60 bg-[#101828] text-[11px] font-semibold text-white">
                              RA
                            </span>
                          </div>
                        </div>

                        <h4 className="text-[20px] font-semibold leading-tight tracking-[-0.02em] text-white">
                          Good morning, Rashid
                        </h4>
                        <p className="mt-0.5 text-[11.5px] text-[#E2DFFF]">
                          48 active repairs • <AedPrice amount={9420} /> outstanding
                        </p>
                      </header>

                      {/* Main Mobile Content */}
                      <div className="flex flex-col gap-3.5 px-3.5 pt-3.5">
                        {/* 2x2 Operational Workload Grid */}
                        <div className="grid grid-cols-2 gap-2.5">
                          <article className="flex flex-col gap-1 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <span className="text-[11px] font-medium text-[#464555]">
                              Newly Received
                            </span>
                            <div className="flex items-baseline justify-between">
                              <span className="text-[21px] font-semibold text-[#101828] tabular-nums">
                                6
                              </span>
                              <Inbox className="h-4 w-4 text-[#4F46E5]" />
                            </div>
                          </article>

                          <article className="flex flex-col gap-1 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <span className="text-[11px] font-medium text-[#464555]">
                              Under Inspection
                            </span>
                            <div className="flex items-baseline justify-between">
                              <span className="text-[21px] font-semibold text-[#101828] tabular-nums">
                                11
                              </span>
                              <Wrench className="h-4 w-4 text-[#006398]" />
                            </div>
                          </article>

                          <article className="flex flex-col gap-1 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <span className="text-[11px] font-medium text-[#464555]">
                              Awaiting Approval
                            </span>
                            <div className="flex items-baseline justify-between">
                              <span className="text-[21px] font-semibold text-[#101828] tabular-nums">
                                8
                              </span>
                              <Clock className="h-4 w-4 text-[#904D00]" />
                            </div>
                          </article>

                          <article className="flex flex-col gap-1 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <span className="text-[11px] font-medium text-[#464555]">
                              Ready for Pickup
                            </span>
                            <div className="flex items-baseline justify-between">
                              <span className="text-[21px] font-semibold text-[#101828] tabular-nums">
                                7
                              </span>
                              <CheckCircle2 className="h-4 w-4 text-[#006C4A]" />
                            </div>
                          </article>
                        </div>

                        {/* Amber Pending Attention Banner */}
                        <div
                          className={`flex items-center justify-between gap-2 rounded-[12px] bg-[#FEF3C7] p-3 text-[#2F1500] transition-all ${
                            highlight === "communication" ? highlightRing : ""
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <AlertTriangle className="h-4 w-4 shrink-0 text-[#904D00]" />
                            <div className="min-w-0">
                              <p className="text-[12.5px] font-semibold leading-tight">
                                1 WhatsApp quote failed
                              </p>
                              <p className="truncate text-[11px]">
                                WO-2026-0839 • Tap to retry
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-[6px] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#101828]">
                            Retry
                          </span>
                        </div>

                        {/* Recent Work Order Cards */}
                        <div className="flex flex-col gap-2.5">
                          <div className="flex items-center justify-between">
                            <h5 className="text-[14px] font-semibold text-[#101828]">
                              Recent Work Orders
                            </h5>
                            <span className="text-[11.5px] font-medium text-[#4F46E5]">
                              See all
                            </span>
                          </div>

                          <article className="flex flex-col gap-2.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <div className="flex items-start gap-2.5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                                <Tv className="h-5 w-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[11px] font-medium text-[#4F46E5]">
                                    WO-2026-0842
                                  </span>
                                  <span className="text-[12.5px] font-semibold text-[#101828] tabular-nums">
                                    <AedPrice amount={1240} />
                                  </span>
                                </div>
                                <p className="truncate text-[13px] font-semibold text-[#101828]">
                                  Samsung 65&quot; QLED Q80C
                                </p>
                                <p className="truncate text-[11px] text-[#464555]">
                                  Tariq Al Mansoori • +971 50 482 1930
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                              <span className="rounded-[6px] bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-semibold text-[#2F1500]">
                                Awaiting Approval
                              </span>
                              <span className="text-[11.5px] font-medium text-[#4F46E5]">
                                Send WhatsApp Quote
                              </span>
                            </div>
                          </article>

                          <article className="flex flex-col gap-2.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
                            <div className="flex items-start gap-2.5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                                <Disc className="h-5 w-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[11px] font-medium text-[#4F46E5]">
                                    WO-2026-0831
                                  </span>
                                  <span className="text-[12.5px] font-semibold text-[#101828] tabular-nums">
                                    <AedPrice amount={850} />
                                  </span>
                                </div>
                                <p className="truncate text-[13px] font-semibold text-[#101828]">
                                  Bosch Serie 6 Front Load
                                </p>
                                <p className="truncate text-[11px] text-[#464555]">
                                  Omar Al Suwaidi • +971 55 910 3342
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                              <span className="rounded-[6px] bg-[#D1FAE5] px-2 py-0.5 text-[10.5px] font-semibold text-[#002114]">
                                Ready for Collection
                              </span>
                              <span className="text-[11.5px] font-medium text-[#4F46E5]">
                                Record Payment
                              </span>
                            </div>
                          </article>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation Bar + Android Gesture Pill */}
                    <div className="border-t border-[#E2E8F0] bg-white">
                      <nav className="flex items-center justify-around px-2 pb-1.5 pt-2.5 text-[10px] text-[#464555]">
                        <span className="flex flex-col items-center gap-0.5 font-semibold text-[#4F46E5]">
                          <Home className="h-4 w-4" />
                          <span>Home</span>
                        </span>
                        <span className="flex flex-col items-center gap-0.5">
                          <ClipboardList className="h-4 w-4" />
                          <span>Orders</span>
                        </span>
                        <span className="-mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-lg">
                          <Plus className="h-5 w-5" />
                        </span>
                        <span className="flex flex-col items-center gap-0.5">
                          <Users className="h-4 w-4" />
                          <span>Customers</span>
                        </span>
                        <span className="flex flex-col items-center gap-0.5">
                          <Menu className="h-4 w-4" />
                          <span>More</span>
                        </span>
                      </nav>
                      <div aria-hidden="true" className="pb-1.5 pt-0.5">
                        <div className="mx-auto h-[3.5px] w-[96px] rounded-full bg-[#101828]/25" />
                      </div>
                    </div>
                  </>
                ) : (
                  /* Stitch Mobile Login — Full 360x776 Fill */
                  <div className="flex h-full flex-col justify-between bg-white text-[#101828]">
                    <div>
                      <section className="relative overflow-hidden bg-gradient-to-b from-[#E9EDFF] to-white px-6 pb-4 pt-9">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 342 176"
                          className="pointer-events-none h-40 w-full"
                        >
                          <path
                            d="M16 40 L200 40 L140 144 L16 144 Z"
                            fill="#4F46E5"
                            fillOpacity="0.14"
                          />
                          <path
                            d="M130 14 L326 14 L236 160 L96 160 Z"
                            fill="#818CF8"
                            fillOpacity="0.16"
                          />
                          <path
                            d="M24 68 H96 M216 64 H316"
                            stroke="#818CF8"
                            strokeOpacity="0.45"
                            strokeWidth="1.5"
                            strokeDasharray="3 5"
                          />
                          <circle
                            cx="96"
                            cy="68"
                            r="5"
                            fill="#FFFFFF"
                            stroke="#4F46E5"
                            strokeWidth="2"
                          />
                          <circle
                            cx="216"
                            cy="64"
                            r="5.5"
                            fill="#FFFFFF"
                            stroke="#4F46E5"
                            strokeWidth="2"
                          />
                        </svg>

                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F46E5]">
                          Secure workspace
                        </p>
                      </section>

                      <section className="px-6 pt-3">
                        <h4 className="text-[26px] font-bold tracking-[-0.025em] text-[#101828]">
                          Welcome back
                        </h4>
                        <p className="mt-1 text-[13px] leading-snug text-[#464555]">
                          Sign in to your workspace and keep your business
                          moving.
                        </p>

                        <div className="mt-6 space-y-4 text-[13px]">
                          <div>
                            <span className="block font-medium text-[#101828]">
                              Email address
                            </span>
                            <div className="mt-1.5 flex items-center gap-2.5 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[#101828]">
                              <Mail className="h-4 w-4 shrink-0 text-[#777587]" />
                              <span className="truncate">
                                rashid@almadina-service.ae
                              </span>
                            </div>
                          </div>

                          <div>
                            <span className="block font-medium text-[#101828]">
                              Password
                            </span>
                            <div className="mt-1.5 flex items-center justify-between rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[#464555]">
                              <span className="flex items-center gap-2.5">
                                <Lock className="h-4 w-4 shrink-0 text-[#777587]" />
                                <span>••••••••••••</span>
                              </span>
                              <Eye className="h-4 w-4 shrink-0 text-[#777587]" />
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-0.5 text-[12px]">
                            <span className="inline-flex items-center gap-2 text-[#464555]">
                              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#4F46E5] text-white">
                                <Check className="h-3 w-3" />
                              </span>
                              <span>Remember me</span>
                            </span>
                            <span className="font-medium text-[#4F46E5]">
                              Forgot password?
                            </span>
                          </div>

                          <div className="mt-2 flex items-center justify-center gap-2 rounded-[8px] bg-[#4F46E5] py-3 text-[13.5px] font-semibold text-white shadow-sm">
                            <span>Sign In</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </section>
                    </div>

                    <div className="border-t border-[#E2E8F0] px-6 pb-2.5 pt-3.5 text-center text-[11px] text-[#777587]">
                      <p>Make better happen.</p>
                      <div aria-hidden="true" className="mt-2">
                        <div className="mx-auto h-[3.5px] w-[96px] rounded-full bg-[#101828]/25" />
                      </div>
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
