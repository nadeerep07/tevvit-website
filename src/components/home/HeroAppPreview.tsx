"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Check,
  CheckCheck,
  ClipboardList,
  Coffee,
  FileText,
  Home,
  LayoutGrid,
  Menu,
  Plus,
  Tv,
  Users,
  WashingMachine,
  Wind,
} from "lucide-react";
import { AedPrice } from "@/components/currency/TevvitCurrency";
import { PhoneFrame } from "@/components/ui/PhoneFrame";

/** waiting: estimate sent. tapped: customer presses Approve. approved: every app updates. */
type Phase = "waiting" | "tapped" | "approved";

type Tone = "amber" | "sky" | "green" | "indigo";

const TONES: Record<Tone, string> = {
  amber: "bg-[#FEF3C7] text-[#7A3E00]",
  sky: "bg-[#E0F2FE] text-[#075985]",
  green: "bg-[#D1FAE5] text-[#065F46]",
  indigo: "bg-[#EEF2FF] text-[#4338CA]",
};

/** Fictional sample orders. The first one is the order the customer approves. */
const ORDERS: {
  id: string;
  item: string;
  customer: string;
  amount: number;
  icon: React.ComponentType<{ className?: string }>;
  status: string;
  tone: Tone;
}[] = [
  { id: "WO-0842", item: '65" QLED TV', customer: "Tariq", amount: 1240, icon: Tv, status: "Awaiting approval", tone: "amber" },
  { id: "WO-0841", item: "Split AC unit", customer: "Nadia", amount: 680, icon: Wind, status: "In progress", tone: "sky" },
  { id: "WO-0831", item: "Washer", customer: "Omar", amount: 850, icon: WashingMachine, status: "Ready", tone: "indigo" },
  { id: "WO-0829", item: "Espresso machine", customer: "Layla", amount: 320, icon: Coffee, status: "In progress", tone: "sky" },
];

const BUSINESS = "Al Madina Electronics";

/** Scales the fixed-size stage to its container, with no JavaScript measuring. */
const FIT_STAGE =
  "translate(-50%, -50%) scale(min(tan(atan2(100cqw, var(--stage-w))), tan(atan2(100cqh, var(--stage-h)))))";

function StatusPill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-[6px] px-2 py-0.5 text-[11px] font-semibold transition-colors duration-500 ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

function orderStatus(index: number, approved: boolean): { status: string; tone: Tone } {
  if (index === 0 && approved) return { status: "Approved", tone: "green" };
  return ORDERS[index];
}

function WebApp({ approved }: { approved: boolean }) {
  const tiles = [
    { label: "Active", detail: " orders", value: 48 },
    { label: "Awaiting", detail: " approval", value: approved ? 7 : 8 },
    { label: "Ready", detail: " to collect", value: 7 },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden rounded-[14px] bg-[#4F46E5] p-[7px] pl-0 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.75)]">
      <div className="flex w-[50px] shrink-0 flex-col items-center gap-2 pt-2 text-white/80 sm:w-[56px]">
        <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-[8px] bg-white text-[12px] font-bold text-[#4F46E5]">
          AM
        </span>
        <span className="flex h-9 w-9 items-center justify-center">
          <LayoutGrid className="h-[17px] w-[17px]" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-white text-[#4F46E5]">
          <ClipboardList className="h-[17px] w-[17px]" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center">
          <Users className="h-[17px] w-[17px]" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center">
          <FileText className="h-[17px] w-[17px]" />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col rounded-[10px] bg-white px-4 pt-3.5 text-[#101828] sm:px-5 sm:pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#667085]">{BUSINESS}</p>
            <p className="text-[19px] font-semibold leading-tight tracking-[-0.02em]">
              Work orders
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#4F46E5] px-3 py-1.5 text-[12px] font-medium text-white">
            <Plus className="h-3.5 w-3.5" />
            New order
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-2.5">
          {tiles.map((tile) => (
            <div key={tile.label} className="rounded-[10px] border border-[#E2E8F0] px-3 py-2">
              <p className="text-[20px] font-semibold leading-tight tabular-nums">{tile.value}</p>
              <p className="truncate text-[11px] text-[#667085]">
                {tile.label}
                <span className="hidden sm:inline">{tile.detail}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] sm:mt-4">
          {ORDERS.map((order, i) => {
            const { status, tone } = orderStatus(i, approved);
            const Icon = order.icon;
            return (
              <div
                key={order.id}
                className={`-mx-2 flex items-center gap-3 px-2 py-2.5 transition-colors duration-700 ${
                  i === 0 && approved ? "bg-[#ECFDF5]" : "bg-transparent"
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 sm:flex-none sm:basis-[176px]">
                  <span className="block truncate text-[13px] font-semibold leading-tight">
                    {order.item}
                  </span>
                  <span className="hidden truncate text-[11px] text-[#667085] sm:block">
                    {order.id} · {order.customer}
                  </span>
                  {/* On phones the mobile app covers the status column, so show it here */}
                  <span className="mt-0.5 block sm:hidden">
                    <StatusPill tone={tone}>{status}</StatusPill>
                  </span>
                </span>
                <span className="hidden w-[96px] shrink-0 text-[12.5px] font-semibold tabular-nums sm:block">
                  <AedPrice amount={order.amount} />
                </span>
                <span className="hidden shrink-0 sm:block">
                  <StatusPill tone={tone}>{status}</StatusPill>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MobileApp({ approved }: { approved: boolean }) {
  return (
    <PhoneFrame
      statusBar="#4F46E5"
      className="shadow-[0_36px_70px_-18px_rgba(0,0,0,0.85)]"
    >
      <div className="rounded-b-[18px] bg-[#4F46E5] px-3.5 pb-3.5 pt-[7px] text-white">
        <p className="text-[11px] text-[#E0E7FF]">{BUSINESS}</p>
        <p className="text-[17px] font-semibold leading-tight tracking-[-0.02em]">
          Good morning
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-2.5 pt-2.5">
        {ORDERS.slice(0, 3).map((order, i) => {
          const { status, tone } = orderStatus(i, approved);
          return (
            <div
              key={order.id}
              className={`rounded-[11px] border bg-white px-2.5 py-2 transition-colors duration-700 ${
                i === 0 && approved ? "border-[#34D399]" : "border-[#E2E8F0]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[12.5px] font-semibold">{order.item}</span>
                <span className="shrink-0 text-[11px] font-semibold tabular-nums">
                  <AedPrice amount={order.amount} />
                </span>
              </div>
              <p className="mb-1.5 text-[10.5px] text-[#667085]">
                {order.id} · {order.customer}
              </p>
              <StatusPill tone={tone}>{status}</StatusPill>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 flex items-center justify-around border-t border-[#E2E8F0] bg-white pb-3 pt-2 text-[#667085]">
        <Home className="h-4 w-4 text-[#4F46E5]" />
        <ClipboardList className="h-4 w-4" />
        <span className="-mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-lg">
          <Plus className="h-4 w-4" />
        </span>
        <Users className="h-4 w-4" />
        <Menu className="h-4 w-4" />
      </div>
    </PhoneFrame>
  );
}

function WhatsAppMessage({ phase }: { phase: Phase }) {
  const approved = phase === "approved";
  return (
    <div className="overflow-hidden rounded-[14px] bg-[#ECE5DD] text-[#101828] shadow-[0_30px_60px_-18px_rgba(0,0,0,0.75)]">
      <div className="flex items-center justify-between bg-[#075E54] px-3 py-1.5 text-white">
        <span className="text-[12px] font-semibold">{BUSINESS}</span>
        <span className="text-[10.5px] text-white/80">WhatsApp</span>
      </div>
      <div className="px-2.5 pb-2.5 pt-2">
        <div className="rounded-[10px] rounded-tl-[2px] bg-white px-3 py-2 text-[12px] leading-[1.45]">
          Hello Tariq, your TV estimate is ready:{" "}
          <span className="whitespace-nowrap font-semibold">
            <AedPrice amount={ORDERS[0].amount} />
          </span>
        </div>

        {/* Both replies share one row so the card never changes height */}
        <div className="relative mt-2 h-[32px]">
          <div
            className={`absolute inset-0 flex gap-2 transition-opacity duration-300 ${
              approved ? "opacity-0" : "opacity-100"
            }`}
          >
            <span
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#4F46E5] text-[12px] font-semibold text-white transition-[transform,box-shadow] duration-200 ${
                phase === "tapped" ? "scale-95 shadow-[0_0_0_5px_rgba(79,70,229,0.28)]" : ""
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              Approve
            </span>
            <span className="flex flex-1 items-center justify-center rounded-[8px] border border-[#CBD5E1] bg-white text-[12px] font-semibold">
              Decline
            </span>
          </div>
          <div
            className={`absolute inset-y-0 right-0 flex items-center gap-1.5 rounded-[10px] rounded-tr-[2px] bg-[#DCF8C6] px-3 text-[12px] transition-[opacity,transform] duration-300 ${
              approved ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
            }`}
          >
            Approved, please go ahead
            <CheckCheck className="h-3.5 w-3.5 text-[#0284C7]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Hero product preview built from fictional sample data: a customer approves an
 * estimate on WhatsApp, and Tevvit updates on the computer and on the phone.
 * Curated for marketing; it shares only the phone frame with the interactive demo.
 */
export function HeroAppPreview() {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.4 });
  const [phase, setPhase] = useState<Phase>("waiting");

  // The story plays once per visit to the hero, then rests on the outcome.
  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("approved");
      return;
    }
    if (!inView) return;
    setPhase("waiting");
    const tap = setTimeout(() => setPhase("tapped"), 2400);
    const approve = setTimeout(() => setPhase("approved"), 2850);
    return () => {
      clearTimeout(tap);
      clearTimeout(approve);
    };
  }, [inView, prefersReducedMotion]);

  const pointerX = useSpring(0, { stiffness: 60, damping: 18 });
  const pointerY = useSpring(0, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(pointerX, (v) => -9 + v * 3);
  const rotateX = useTransform(pointerY, (v) => 4 - v * 2);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX.set((e.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY, prefersReducedMotion]);

  const approved = phase === "approved";

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Tevvit preview with sample data: a customer approves an estimate on WhatsApp, and the order updates in Tevvit on a computer and on a phone."
      className="pointer-events-none relative h-full w-full select-none [container-type:size] [--stage-h:400px] [--stage-w:470px] sm:[--stage-h:580px] sm:[--stage-w:750px]"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[var(--stage-h)] w-[var(--stage-w)] [perspective:1600px]"
        style={{ transform: FIT_STAGE }}
      >
        {/* 60-degree brand planes, as in the closing call-to-action section */}
        <svg
          viewBox="0 0 750 580"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <polygon points="60,580 395,0 520,0 185,580" fill="#1D2939" />
          <polygon points="285,580 620,0 750,0 415,580" fill="#4F46E5" />
          <line x1="455" y1="580" x2="790" y2="0" stroke="#818CF8" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>

        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ rotateX, rotateY }}
        >
          <div
            data-hero-device="web"
            className="absolute left-0 top-[8px] h-[300px] w-[400px] sm:top-[34px] sm:h-[400px] sm:w-[570px]"
          >
            <WebApp approved={approved} />
          </div>
          <div
            data-hero-device="mobile"
            className="absolute bottom-0 right-0 h-[420px] w-[212px] origin-bottom-right [transform:translateZ(50px)_scale(0.78)] sm:bottom-[14px] sm:[transform:translateZ(50px)]"
          >
            <MobileApp approved={approved} />
          </div>
          <div
            data-hero-device="whatsapp"
            className="absolute bottom-[6px] left-[14px] w-[270px] [transform:translateZ(80px)] sm:bottom-[26px] sm:left-[120px] sm:w-[300px]"
          >
            <WhatsAppMessage phase={phase} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
