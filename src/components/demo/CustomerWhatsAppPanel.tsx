"use client";

import React, { useEffect, useRef } from "react";
import { Check, CheckCheck } from "lucide-react";
import type { DemoConfig } from "@/lib/demoSession";
import type { DemoOrder } from "@/lib/demoTemplates";
import { formatAed } from "@/lib/currency";
import { getInitials } from "./demoTypes";
import { DemoPhone, PHONE_SHADOW } from "./demoUi";

interface CustomerWhatsAppPanelProps {
  config: DemoConfig;
  itemTerm: string;
  order: DemoOrder;
  onPerformAction: (action: string, targetId?: string) => void;
  /** True for a moment after a new message. */
  pulse?: boolean;
}

/** The customer's side of the open order. No real message is ever sent. */
export function CustomerWhatsAppPanel({
  config,
  itemTerm,
  order,
  onPerformAction,
  pulse = false,
}: CustomerWhatsAppPanelProps) {
  const firstName = order.customer.split(" ")[0] || "Customer";
  const chatRef = useRef<HTMLDivElement>(null);
  const [day, time = "09:15"] = order.createdAt.split(", ");
  const ready = order.status === "READY" || order.status === "COMPLETED";
  const newest = order.changed ? "Just now" : "Earlier";
  // Keeps "AED" and the number on one line
  const price = formatAed(order.amount).replace(/\s/g, "\u00a0");

  // Keep the newest message, and the buttons to answer it, in view
  useEffect(() => {
    const chat = chatRef.current;
    if (!chat) return;
    const frame = window.requestAnimationFrame(() =>
      chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" })
    );
    return () => window.cancelAnimationFrame(frame);
  }, [order.id, order.status, order.quoteState, order.paid]);

  return (
    <DemoPhone
      caption={
        <>
          {firstName}&apos;s phone
          {pulse && (
            <span className="rounded-full bg-[#4F46E5] px-2 text-[11px] text-white">
              New message
            </span>
          )}
        </>
      }
      width={268}
      statusBar="#075E54"
      homeBar="#F0F2F5"
      className={`transition-shadow duration-500 ${
        pulse ? "shadow-[0_0_55px_-6px_rgba(79,70,229,0.55)]" : PHONE_SHADOW
      }`}
    >
      <div className="flex shrink-0 items-center gap-2.5 bg-[#075E54] px-3 pb-2.5 pt-1.5 text-white">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[12px] font-bold"
        >
          {getInitials(config.business)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold leading-tight">
            {config.business}
          </p>
          <p className="text-[11px] text-white/85">WhatsApp preview</p>
        </div>
      </div>

      <div
        ref={chatRef}
        className="min-h-0 flex-1 space-y-2 overflow-y-auto bg-[#ECE5DD] p-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <p className="text-center text-[10.5px] text-[#475467]">
          <span className="rounded-full bg-white/85 px-2.5 py-0.5">{day}</span>
        </p>

        <Bubble
          time={time}
          text={`Hello ${firstName}, we received your ${itemTerm} at ${config.business}.\n\nOrder: ${order.id}\nItem: ${order.item}\nProblem: ${order.issue}\n\nWe will message you here.`}
        />

        {order.quoteState !== "NONE" && (
          <Bubble
            time={order.quoteState === "SENT" ? newest : "Earlier"}
            badge="Your estimate"
            answer={
              order.quoteState === "APPROVED"
                ? "Approved"
                : order.quoteState === "DECLINED"
                  ? "Declined"
                  : undefined
            }
            text={`The price for ${order.item} is ${price}.${
              order.quoteState === "SENT" ? "\n\nDo you want us to start?" : ""
            }`}
          >
            {order.quoteState === "SENT" && (
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  data-coach="whatsapp-approve-btn"
                  onClick={() => onPerformAction("approve", order.id)}
                  className="flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-[8px] bg-[#4F46E5] text-[12px] font-semibold text-white transition-colors hover:bg-[#4338CA]"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => onPerformAction("decline", order.id)}
                  className="min-h-[36px] flex-1 rounded-[8px] border border-[#CBD5E1] bg-white text-[12px] font-semibold text-[#101828] transition-colors hover:bg-[#F8FAFC]"
                >
                  Decline
                </button>
              </div>
            )}
          </Bubble>
        )}

        {order.quoteState === "DECLINED" && (
          <>
            <Bubble outgoing time={newest} text="Decline" />
            <Bubble
              time={newest}
              text={`Thank you, ${firstName}. We told the team. They will contact you.`}
            />
          </>
        )}

        {order.quoteState === "APPROVED" && order.approvedVia !== "shop" && (
          <>
            <Bubble outgoing time={newest} text="Approve" />
            <Bubble
              time={newest}
              text={`Thank you, ${firstName}. We are starting the work and will message you when it is ready.`}
            />
          </>
        )}

        {ready && (
          <Bubble
            time={newest}
            badge="Ready for pickup"
            text={`Good news, ${firstName}! Your ${order.item} is ready for pickup at ${config.business}.${
              order.paid ? "" : `\n\nTo pay: ${price}`
            }`}
          />
        )}

        {order.status === "COMPLETED" && (
          <Bubble
            time={newest}
            badge="Receipt"
            text={`We received ${price} for order ${order.id}. Thank you for choosing ${config.business}!`}
          />
        )}
      </div>

      <p className="shrink-0 border-t border-black/10 bg-[#F0F2F5] px-3 pt-2 text-center text-[10.5px] text-[#475467]">
        Sample chat. No real message is sent.
      </p>
    </DemoPhone>
  );
}

function Bubble({
  text,
  time,
  outgoing = false,
  badge,
  answer,
  children,
}: {
  text: string;
  time: string;
  outgoing?: boolean;
  badge?: string;
  answer?: "Approved" | "Declined";
  children?: React.ReactNode;
}) {
  return (
    <div className={`flex ${outgoing ? "justify-end" : "justify-start"}`}>
      <div
        data-coach={outgoing ? undefined : "whatsapp-message"}
        className={`max-w-[93%] rounded-[12px] px-2.5 py-2 text-[12.5px] leading-[1.42] text-[#101828] shadow-xs [overflow-wrap:anywhere] ${
          outgoing ? "rounded-tr-[2px] bg-[#DCF8C6]" : "rounded-tl-[2px] bg-white"
        }`}
      >
        {badge && (
          <p className="mb-1 flex flex-wrap gap-1.5 text-[11px] font-semibold">
            <span className="rounded bg-[#EEF2FF] px-1.5 text-[#4338CA]">
              {badge}
            </span>
            {answer && (
              <span
                className={`rounded px-1.5 ${
                  answer === "Approved"
                    ? "bg-[#ECFDF3] text-[#067647]"
                    : "bg-[#FEF2F2] text-[#991B1B]"
                }`}
              >
                {answer}
              </span>
            )}
          </p>
        )}
        <p className="whitespace-pre-line">{text}</p>
        {children}
        <p className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#667085]">
          {time}
          {outgoing && <CheckCheck className="h-3 w-3 text-[#0284C7]" />}
        </p>
      </div>
    </div>
  );
}
