"use client";

import React, { useEffect, useRef } from "react";
import { Check, CheckCheck, Phone, ShieldCheck, Sparkles } from "lucide-react";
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
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const activeChipRef = useRef<HTMLButtonElement>(null);

  const createdParts = order.createdAt.split(", ");
  const dateLabel = createdParts[0] || "Today";
  const timeLabel = createdParts[1] ?? "09:15";
  const hasQuoteHistory =
    order.quoteState === "SENT" ||
    order.quoteState === "APPROVED" ||
    order.quoteState === "DECLINED";

  // Keep newest incoming/outgoing WhatsApp message & Approve/Decline buttons in view
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [
    order.id,
    order.status,
    order.quoteState,
    order.quoteVersion,
    order.paid,
    order.whatsappEnabled,
    order.progressUpdatesEnabled,
  ]);

  // Keep active conversation chip visible when switching to older/newer orders
  useEffect(() => {
    activeChipRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [order.id]);

  return (
    <div
      data-coach="whatsapp-phone"
      className="flex flex-col items-center transition-all duration-300"
    >
      {/* Minimal Floating Conversation Switcher (shows all orders, scrollable) */}
      <div className="mb-3 flex w-full max-w-[336px] items-center justify-between gap-2 px-1">
        <div
          role="tablist"
          aria-label="Customer phone conversations"
          className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {orders.map((item) => {
            const active = item.id === order.id;
            return (
              <button
                key={item.id}
                ref={active ? activeChipRef : null}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectOrder(item.id)}
                title={`${item.customer} (${item.customerPhone}) — ${item.id}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#101828] text-white shadow-xs"
                    : "border border-[#E2E8F0] bg-white text-[#475467] hover:border-[#101828] hover:text-[#101828]"
                }`}
              >
                <span>{item.customer.split(" ")[0]}</span>
                {item.quoteState === "SENT" && (
                  <span
                    aria-label="Quotation awaiting approval"
                    className="h-1.5 w-1.5 rounded-full bg-amber-400"
                  />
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
                <p className="truncate text-[10px] text-white/80">
                  Official Business Account · Simulated
                </p>
              </div>
            </div>
          </div>

          {/* Synced Customer Phone Recipient Strip */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-black/8 bg-[#E4DDD4] px-3 py-1.5 text-[10px] text-[#334155]">
            <span className="flex min-w-0 items-center gap-1.5 font-medium">
              <Phone className="h-3 w-3 shrink-0 text-[#075E54]" />
              <span className="truncate font-semibold text-[#101828]">
                {order.customer}
              </span>
            </span>
            <span className="shrink-0 font-mono text-[10px] font-medium text-[#475467]">
              {order.customerPhone}
            </span>
          </div>

          {/* Chat Thread (Auto-scrolls to newest message) */}
          <div
            ref={chatScrollRef}
            className="min-h-0 flex-1 space-y-2.5 overflow-y-auto bg-[#ECE5DD] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex justify-center">
              <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-[#475467] shadow-2xs">
                {dateLabel} · {order.id}
              </span>
            </div>

            {!order.whatsappEnabled ? (
              <div className="rounded-[10px] border border-[#CBD5E1] bg-white/95 p-3.5 text-center text-[11.5px] leading-relaxed text-[#475467]">
                <p className="font-semibold text-[#101828]">
                  WhatsApp notifications paused
                </p>
                <p className="mt-1">
                  Automated WhatsApp alerts are turned off for{" "}
                  <span className="font-mono">{order.customerPhone}</span>. You
                  can re-enable WhatsApp updates or record in-shop approval
                  directly inside Staff Web.
                </p>
              </div>
            ) : (
              <>
                {/* 1. Registration Confirmation */}
                <Bubble
                  time={timeLabel}
                  text={`Hello ${firstName}, your ${itemTerm} has been registered with ${config.business}.\n\nRef: ${order.id}\nItem: ${order.item}\nIssue: ${order.issue}\nTrack status: web.tevvit.com/t/${order.id.toLowerCase()}`}
                />

                {/* 2. Quotation Request (Persisted in chat history after reply) */}
                {hasQuoteHistory && (
                  <Bubble
                    time={order.quoteState === "SENT" ? "Now" : "Earlier"}
                    highlight={order.quoteState === "SENT"}
                    badge={
                      order.quoteVersion > 1
                        ? `Revised Quote v${order.quoteVersion}`
                        : "Quotation Ready"
                    }
                    statusPill={
                      order.quoteState === "APPROVED"
                        ? { label: "Approved", tone: "approved" }
                        : order.quoteState === "DECLINED"
                        ? { label: "Declined", tone: "declined" }
                        : undefined
                    }
                    text={`Your service estimate for ${order.item} is ready:\n\nEstimated Total: ${formatAed(order.amount)}\n\n${
                      order.quoteState === "SENT"
                        ? "Tap below to approve so our team can begin immediately."
                        : "Thank you for responding to this estimate."
                    }`}
                    actions={
                      order.quoteState === "SENT" ? (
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
                      ) : undefined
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
                    text={`Good news ${firstName}! Your ${order.item} (${order.id}) has passed quality checks and is ready for pickup at ${config.business}.\n\n${
                      order.paid
                        ? `Amount paid: ${formatAed(order.amount)}`
                        : `Balance due: ${formatAed(order.amount)}`
                    }`}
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
  statusPill,
  highlight = false,
  actions,
}: {
  text: string;
  time: string;
  outgoing?: boolean;
  badge?: string;
  statusPill?: { label: string; tone: "approved" | "declined" };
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
        {(badge || statusPill) && (
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            {badge && (
              <p className="inline-block rounded bg-[#EEF2FF] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#4F46E5]">
                {badge}
              </p>
            )}
            {statusPill && (
              <span
                className={`inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider ${
                  statusPill.tone === "approved"
                    ? "bg-[#ECFDF3] text-[#067647]"
                    : "bg-[#FEF2F2] text-[#991B1B]"
                }`}
              >
                {statusPill.label}
              </span>
            )}
          </div>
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
