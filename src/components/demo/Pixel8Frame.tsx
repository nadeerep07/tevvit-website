"use client";

import React from "react";
import { Battery, Signal, Wifi } from "lucide-react";

interface Pixel8FrameProps {
  children: React.ReactNode;
  statusBarBg?: string;
  statusBarText?: "light" | "dark";
  gestureBarBg?: string;
  maxWidthClass?: string;
  screenHeightClass?: string;
}

export function Pixel8Frame({
  children,
  statusBarBg = "#4F46E5",
  statusBarText = "light",
  gestureBarBg = "#FFFFFF",
  maxWidthClass = "max-w-[366px]",
  screenHeightClass = "h-[690px]",
}: Pixel8FrameProps) {
  return (
    <div className={`relative mx-auto w-full ${maxWidthClass} select-none`}>
      {/* Pixel 8 Machined Aluminum Outer Frame */}
      <div className="relative rounded-[46px] bg-gradient-to-b from-[#475569] via-[#1E293B] to-[#334155] p-[2.5px] shadow-[0_32px_75px_-16px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)]">
        {/* Pixel 8 Right-Side Power Button (Above Volume Rocker, Pixel Signature) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3.5px] top-[21%] h-[38px] w-[3.5px] rounded-r-[2px] bg-gradient-to-b from-[#94A3B8] via-[#475569] to-[#1E293B] shadow-xs"
        />
        {/* Pixel 8 Right-Side Volume Rocker */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3.5px] top-[30%] h-[74px] w-[3.5px] rounded-r-[2px] bg-gradient-to-b from-[#94A3B8] via-[#475569] to-[#1E293B] shadow-xs"
        />
        {/* Subtle Antenna Bands */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[14%] h-[3px] w-[2.5px] bg-white/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[14%] h-[3px] w-[2.5px] bg-white/15"
        />

        {/* Inner Obsidian Glass Bezel */}
        <div className="relative rounded-[43.5px] bg-[#06080E] p-[8px]">
          {/* Top Earpiece Micro-Slit */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[3px] z-30 h-[2.5px] w-[54px] -translate-x-1/2 rounded-full bg-[#1E293B]"
          />

          {/* Edge-to-Edge Actua OLED Screen */}
          <div
            className={`relative flex ${screenHeightClass} flex-col overflow-hidden rounded-[36px] bg-[#F8FAFC] text-[#101828]`}
          >
            {/* Android Status Bar + Centered Pixel 8 Punch-Hole Camera */}
            <div
              style={{ backgroundColor: statusBarBg }}
              className={`relative z-20 flex h-[32px] shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold ${
                statusBarText === "light" ? "text-white" : "text-[#101828]"
              }`}
            >
              <span className="tabular-nums tracking-tight">9:41</span>

              {/* Pixel 8 Centered Punch-Hole Front Camera */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[9px] flex h-[14px] w-[14px] -translate-x-1/2 items-center justify-center rounded-full bg-[#04060B] ring-1 ring-black/60 shadow-inner"
              >
                <span className="h-[5px] w-[5px] rounded-full bg-[#1E293B] ring-1 ring-[#38BDF8]/25" />
              </span>

              <span className="flex items-center gap-1.5">
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
                <Battery className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* App / Browser Content */}
            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
              {children}
            </div>

            {/* Android Gesture Navigation Pill */}
            <div
              style={{ backgroundColor: gestureBarBg }}
              className="flex shrink-0 items-center justify-center pb-2 pt-1.5"
            >
              <span className="h-[4px] w-[108px] rounded-full bg-[#101828]/25" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
