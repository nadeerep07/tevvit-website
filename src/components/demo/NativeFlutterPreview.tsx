"use client";

import React, { useState } from "react";
import { AedPrice } from "@/components/currency/TevvitCurrency";
import {
  Bell,
  CheckCircle2,
  Clock,
  Home,
  Inbox,
  Plus,
  Smartphone,
  Wrench,
  X,
} from "lucide-react";
import type { DemoConfig } from "@/lib/demoSession";
import type { DemoOrder } from "@/lib/demoTemplates";
import { type DemoMetrics, getInitials, getStatusMeta } from "./demoTypes";
import { Pixel8Frame } from "./Pixel8Frame";

interface NativeFlutterPreviewProps {
  config: DemoConfig;
  orders: DemoOrder[];
  selected: DemoOrder;
  metrics: DemoMetrics;
  onSelectOrder: (id: string) => void;
  onPerformAction: (action: string, targetId?: string) => void;
  onFocusWhatsApp: (orderId?: string) => void;
  onCreate: () => void;
  onClose: () => void;
}

export function NativeFlutterPreview({
  config,
  orders,
  selected,
  metrics,
  onSelectOrder,
  onPerformAction,
  onFocusWhatsApp,
  onCreate,
  onClose,
}: NativeFlutterPreviewProps) {
  const [activeTab, setActiveTab] = useState<"home" | "jobs">("home");

  const firstName =
    config.name && config.name.trim() && config.name !== "Demo visitor"
      ? config.name.trim().split(/\s+/)[0]
      : "Team";

  const visibleOrders = activeTab === "home" ? orders.slice(0, 4) : orders;

  const getQuickAction = (order: DemoOrder) => {
    if (order.status === "NEW")
      return {
        label: "Send Quote",
        run: () => {
          onPerformAction("send_quote", order.id);
          onClose();
        },
      };
    if (order.status === "QUOTED")
      return {
        label: "Customer Phone",
        run: () => {
          onClose();
          onFocusWhatsApp(order.id);
        },
      };
    if (order.status === "IN_PROGRESS")
      return {
        label: "Mark Ready",
        run: () => onPerformAction("mark_ready", order.id),
      };
    if (order.status === "READY" && !order.paid)
      return {
        label: "Record Payment",
        run: () => onPerformAction("record_payment", order.id),
      };
    if (order.status === "READY")
      return {
        label: "Complete",
        run: () => onPerformAction("complete_handover", order.id),
      };
    return null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="native-app-preview-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#101828]/45 p-4 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div className="relative my-auto flex w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white text-[#101828] shadow-[0_32px_90px_-16px_rgba(16,24,40,0.28)] md:flex-row">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close native mobile app preview"
          className="absolute right-4 top-4 z-20 rounded-full bg-[#F1F5F9] p-1.5 text-[#475467] transition-colors hover:bg-[#E2E8F0] hover:text-[#101828]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Context Column */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
              <Smartphone className="h-3 w-3" />
              Planned Companion · Concept Preview
            </span>
            <h2
              id="native-app-preview-title"
              className="mt-4 text-[24px] font-bold leading-tight tracking-[-0.03em] text-[#101828]"
            >
              Planned Native Mobile Companion
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475467]">
              Today,{" "}
              <strong className="font-semibold text-[#101828]">
                Tevvit Staff Web
              </strong>{" "}
              already works responsively in any desktop, tablet, or mobile
              browser with no download needed. A dedicated native mobile app is
              planned as a future companion — preview how it will stay in sync
              with your workspace.
            </p>

            <ul className="mt-5 space-y-2.5 text-[12.5px] text-[#334155]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                <span>Real-time sync with Staff Web &amp; Owner Overview</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                <span>One-tap technician status updates on the go</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                <span>Instant push alerts for customer approvals</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#101828] px-5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#4F46E5]"
            >
              Return to Staff Web Player
            </button>
          </div>
        </div>

        {/* Right Pixel 8 Hardware Frame */}
        <div className="flex items-center justify-center border-t border-[#E2E8F0] bg-[#F8FAFC] p-5 md:w-[356px] md:border-l md:border-t-0">
          <Pixel8Frame
            statusBarBg="#4F46E5"
            statusBarText="light"
            gestureBarBg="#FFFFFF"
            maxWidthClass="max-w-[306px]"
            screenHeightClass="h-[540px]"
          >
            {/* Curved Header */}
            <div className="shrink-0 rounded-b-[20px] bg-[#4F46E5] px-3.5 pb-3.5 pt-2 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-white text-[11px] font-bold text-[#4F46E5]">
                    {getInitials(config.business)}
                  </span>
                  <div className="leading-tight">
                    <p className="max-w-[140px] truncate text-[11.5px] font-semibold">
                      {config.business}
                    </p>
                    <p className="text-[9.5px] text-[#E2DFFF]">
                      Planned Mobile Preview
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onFocusWhatsApp();
                  }}
                  aria-label="View customer notifications"
                  title="Open customer WhatsApp notifications"
                  className="relative flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#4338CA] text-white transition-colors hover:bg-[#3730A3]"
                >
                  <Bell className="h-3.5 w-3.5" />
                  {metrics.pendingApprovals > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#BF0715] text-[8.5px] font-bold text-white">
                      {metrics.pendingApprovals}
                    </span>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-[15px] font-semibold">
                {activeTab === "home"
                  ? `Good morning, ${firstName}`
                  : `All Jobs (${orders.length})`}
              </p>
              <p className="text-[10px] text-[#E2DFFF]">
                {metrics.active} active · <AedPrice amount={metrics.revenue} />{" "}
                collected
              </p>
            </div>

            {/* Scrollable Body */}
            <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {/* 2x2 Mini KPIs on Home */}
              {activeTab === "home" && (
                <div className="grid grid-cols-2 gap-2 p-3">
                  <MiniTile
                    label="New"
                    val={metrics.newlyReceived}
                    icon={Inbox}
                    color="text-[#4F46E5]"
                  />
                  <MiniTile
                    label="In Progress"
                    val={metrics.inProgress}
                    icon={Wrench}
                    color="text-[#0284C7]"
                  />
                  <MiniTile
                    label="Awaiting"
                    val={metrics.pendingApprovals}
                    icon={Clock}
                    color="text-[#D97706]"
                  />
                  <MiniTile
                    label="Ready"
                    val={metrics.readyForCollection}
                    icon={CheckCircle2}
                    color="text-[#059669]"
                  />
                </div>
              )}

              {/* Live Orders */}
              <div
                className={`space-y-2 px-3 pb-3 ${
                  activeTab === "jobs" ? "pt-3" : ""
                }`}
              >
                {visibleOrders.map((order) => {
                  const st = getStatusMeta(order.status);
                  const quick = getQuickAction(order);
                  return (
                    <div
                      key={order.id}
                      onClick={() => onSelectOrder(order.id)}
                      className={`cursor-pointer rounded-[10px] border bg-white p-2.5 transition-colors ${
                        order.id === selected.id
                          ? "border-[#4F46E5] ring-1 ring-[#4F46E5]/20"
                          : "border-[#E2E8F0] hover:border-[#C7D2FE]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-mono font-semibold text-[#4F46E5]">
                          {order.id}
                        </span>
                        <span className="font-mono font-semibold text-[#101828]">
                          {order.amount > 0 ? (
                            <AedPrice amount={order.amount} />
                          ) : (
                            <span className="text-[9.5px] font-normal text-[#667085]">
                              Pending
                            </span>
                          )}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[11.5px] font-semibold">
                        {order.item}
                      </p>
                      <p className="truncate text-[10px] text-[#667085]">
                        {order.customer} · {order.customerPhone}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between border-t border-[#F1F5F9] pt-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${st.badgeClass}`}
                        >
                          {st.label}
                        </span>
                        {quick && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              quick.run();
                            }}
                            className="text-[10px] font-semibold text-[#4F46E5] hover:underline"
                          >
                            {quick.label}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex shrink-0 items-center justify-around border-t border-[#E2E8F0] bg-white py-2 text-[9px] text-[#667085]">
              <button
                type="button"
                onClick={() => setActiveTab("home")}
                className={`flex flex-col items-center px-3 py-0.5 ${
                  activeTab === "home"
                    ? "font-semibold text-[#4F46E5]"
                    : "text-[#667085] hover:text-[#101828]"
                }`}
              >
                <Home className="h-3.5 w-3.5" />
                <span>Home</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreate();
                }}
                aria-label="New work order"
                className="-mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-md hover:bg-[#4338CA]"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("jobs")}
                className={`flex flex-col items-center px-3 py-0.5 ${
                  activeTab === "jobs"
                    ? "font-semibold text-[#4F46E5]"
                    : "text-[#667085] hover:text-[#101828]"
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>Jobs</span>
              </button>
            </div>
          </Pixel8Frame>
        </div>
      </div>
    </div>
  );
}

function MiniTile({
  label,
  val,
  icon: Icon,
  color,
}: {
  label: string;
  val: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[#667085]">{label}</span>
        <Icon className={`h-3.5 w-3.5 ${color}`} />
      </div>
      <p className="mt-0.5 text-[16px] font-bold tabular-nums text-[#101828]">
        {val}
      </p>
    </div>
  );
}
