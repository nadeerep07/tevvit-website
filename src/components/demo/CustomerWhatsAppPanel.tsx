"use client";

import React from "react";
import { Check, CheckCheck, ShieldCheck, Sparkles } from "lucide-react";
import type { DemoConfig } from "@/lib/demoSession";
import type { DemoOrder } from "@/lib/demoTemplates";
import { getInitials } from "./demoTypes";
import { formatAed } from "@/lib/currency";
import { Pixel8Frame } from "./Pixel8Frame";

interface CustomerWhatsAppPanelProps {
  config: DemoConfig;
  itemTerm: string;
  orders: DemoOrder[];
  order: DemoOrder;
  onSelectOrder: (id: string) => void;
  onPerformAction: (action: string, targetId?: string) => void;
  highlighted?: boolean;
  pulse?: boolean;
}

export function CustomerWhatsAppPanel({
  config,
  itemTerm,
  orders,
  order,
  onSelectOrder,
  onPerformAction,
  highlighted = false,
  pulse = false,
}: CustomerWhatsAppPanelProps) {
  const firstName = order.customer.split(" ")[0] || "Customer";

  return (
    <div
      data-coach="whatsapp-phone"
      className="flex flex-col items-center transition-all duration-300"
    >
      {/* Minimal Floating Context & Conversation Switcher above the bare Pixel 8 */}
      <div className="mb-3 flex w-full max-w-[336px] items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {orders.slice(0, 4).map((item) => {
            const active = item.id === order.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOrder(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#101828] text-white shadow-xs"
                    : "border border-[#E2E8F0] bg-white text-[#475467] hover:border-[#101828] hover:text-[#101828]"
                }`}
              >
                <span>{item.customer.split(" ")[0]}</span>
                {item.quoteState === "SENT" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold transition-colors ${
            pulse
              ? "bg-[#4F46E5] text-white"
              : "border border-[#E2E8F0] bg-white text-[#475467]"
          }`}
        >
          {pulse ? "New update" : order.id}
        </span>
      </div>

      {/* Bare Pixel 8 Hardware Frame with subtle ambient highlight on arrival */}
      <div
        className={`w-full max-w-[336px] rounded-[48px] transition-shadow duration-500 ${
          pulse || highlighted
            ? "shadow-[0_0_55px_-10px_rgba(129,140,248,0.45)]"
            : ""
        }`}
      >
        <Pixel8Frame
          statusBarBg="#075E54"
          statusBarText="light"
          gestureBarBg="#F0F2F5"
          maxWidthClass="max-w-[336px]"
          screenHeightClass="h-[560px]"
        >
        {/* WhatsApp Top Bar */}
        <div className="flex shrink-0 items-center justify-between gap-2 bg-[#075E54] px-3.5 pb-2.5 pt-1 text-white">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold text-white">
              {getInitials(config.business)}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1 truncate text-[12.5px] font-semibold leading-tight">
                <span className="truncate">{config.business}</span>
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
              </p>
              <p className="text-[10px] text-white/75">
                Official Business Account · Simulated
              </p>
            </div>
          </div>
        </div>

        {/* Chat Thread (Clean hidden scrollbar) */}
        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto bg-[#ECE5DD] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex justify-center">
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-medium text-[#475467] shadow-2xs">
              Today · {order.id} · {order.customer}
            </span>
          </div>

          {!order.whatsappEnabled ? (
            <div className="rounded-[10px] border border-[#CBD5E1] bg-white/90 p-3 text-center text-[11.5px] text-[#475467]">
              WhatsApp notifications were turned off at intake for this order.
            </div>
          ) : (
            <>
              {/* 1. Registration Confirmation */}
              <Bubble
                time={order.createdAt.split(", ")[1] ?? "09:15"}
                text={`Hello ${firstName}, your ${itemTerm} has been registered with ${config.business}.\n\nRef: ${order.id}\nItem: ${order.item}\nIssue: ${order.issue}`}
              />

              {/* 2. Quotation Request */}
              {order.quoteState === "SENT" && (
                <Bubble
                  time="Now"
                  highlight
                  badge={
                    order.quoteVersion > 1
                      ? `Revised Quote v${order.quoteVersion}`
                      : "Quotation Ready"
                  }
                  text={`Your service estimate for ${order.item} is ready:\n\nEstimated Total: ${formatAed(order.amount)}\n\nTap below to approve so our team can begin immediately.`}
                  actions={
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        data-coach="whatsapp-approve-btn"
                        onClick={() => onPerformAction("approve", order.id)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3 py-2 text-[11.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#4338CA]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onPerformAction("decline", order.id)}
                        className="flex-1 rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2 text-[11.5px] font-semibold text-[#101828] transition-colors hover:bg-[#F8FAFC]"
                      >
                        Decline
                      </button>
                    </div>
                  }
                />
              )}

              {/* 3a. Declined Response */}
              {order.quoteState === "DECLINED" && (
                <>
                  <Bubble
                    outgoing
                    time="Now"
                    text="Declined — could you review and share a revised estimate?"
                  />
                  <Bubble
                    time="Now"
                    text={`Thank you ${firstName}. Our service team has been notified and will share an updated option shortly.`}
                  />
                </>
              )}

              {/* 3b. Approved Response + Progress Update */}
              {order.quoteState === "APPROVED" && (
                <>
                  <Bubble
                    outgoing
                    time="Just now"
                    text={`Approved — please proceed with ${order.item} (${formatAed(order.amount)}).`}
                  />
                  {order.progressUpdatesEnabled ? (
                    <Bubble
                      time="Just now"
                      text={`Thank you! ${order.technician} has started working on your ${order.item}. We will message you as soon as it is ready.`}
                    />
                  ) : (
                    <div className="rounded-[8px] bg-white/75 px-2.5 py-1.5 text-center text-[10px] text-[#667085]">
                      Progress notifications paused per order preference
                    </div>
                  )}
                </>
              )}

              {/* 4. Ready for Collection */}
              {(order.status === "READY" || order.status === "COMPLETED") && (
                <Bubble
                  time="Now"
                  badge="Ready for Collection"
                  text={`Good news ${firstName}! Your ${order.item} (${order.id}) has passed quality checks and is ready for pickup at ${config.business}.\n\nBalance: ${formatAed(order.amount)}`}
                />
              )}

              {/* 5. Completed Handover Receipt */}
              {order.status === "COMPLETED" && (
                <Bubble
                  time="Now"
                  badge="Handover Receipt"
                  text={`Payment of ${formatAed(order.amount)} received and handover completed for ${order.id}. Thank you for choosing ${config.business}!`}
                />
              )}
            </>
          )}
        </div>

        {/* Simulated Footer Bar */}
        <div className="flex shrink-0 items-center justify-between border-t border-black/10 bg-[#F0F2F5] px-3.5 py-2 text-[10px] text-[#475467]">
          <span className="flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-[#4F46E5]" />
            <span>Simulated preview</span>
          </span>
          <span>No real messages sent</span>
        </div>
        </Pixel8Frame>
      </div>
    </div>
  );
}

function Bubble({
  text,
  time,
  outgoing = false,
  badge,
  highlight = false,
  actions,
}: {
  text: string;
  time: string;
  outgoing?: boolean;
  badge?: string;
  highlight?: boolean;
  actions?: React.ReactNode;
}) {
  return (
    <div className={`flex ${outgoing ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[90%] rounded-[12px] px-3 py-2 text-[11.5px] leading-[1.48] shadow-xs ${
          outgoing
            ? "rounded-tr-[2px] bg-[#DCF8C6] text-[#101828]"
            : highlight
            ? "rounded-tl-[2px] border border-[#4F46E5]/35 bg-white text-[#101828]"
            : "rounded-tl-[2px] bg-white text-[#101828]"
        }`}
      >
        {badge && (
          <p className="mb-1 inline-block rounded bg-[#EEF2FF] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#4F46E5]">
            {badge}
          </p>
        )}
        <p className="whitespace-pre-line">{text}</p>
        {actions}
        <div className="mt-1 flex items-center justify-end gap-1 text-[9.5px] text-[#667085]">
          <span>{time}</span>
          {outgoing && <CheckCheck className="h-3 w-3 text-[#0284C7]" />}
        </div>
      </div>
    </div>
  );
}
