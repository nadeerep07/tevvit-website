"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";
import type { CoachMarkConfig, DeviceViewport } from "./demoTypes";

interface CoachMarkOverlayProps {
  mark: CoachMarkConfig;
  chapterIndex: number;
  totalChapters: number;
  viewport: DeviceViewport;
  layoutKey: string;
  onPrev: () => void;
  onNext: () => void;
  onSkip: () => void;
  onReplay: () => void;
}

type Side = "top" | "bottom" | "left" | "right";

export function CoachMarkOverlay({
  mark,
  chapterIndex,
  totalChapters,
  viewport,
  layoutKey,
  onPrev,
  onNext,
  onSkip,
  onReplay,
}: CoachMarkOverlayProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [rect, setRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [cardSize, setCardSize] = useState({ width: 312, height: 196 });
  const [win, setWin] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Measure actual rendered card dimensions so it NEVER overlaps target controls
  useEffect(() => {
    if (!mounted) return;
    const el = cardRef.current;
    if (!el) return;
    const syncSize = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setCardSize((prev) =>
          Math.abs(prev.width - r.width) > 1 ||
          Math.abs(prev.height - r.height) > 1
            ? { width: Math.ceil(r.width), height: Math.ceil(r.height) }
            : prev
        );
      }
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted, mark.id, mark.title, mark.actionHint, mark.benefit]);

  const [dockHeight, setDockHeight] = useState(72);

  // Measure target element rect & dock height, staying pixel-locked on reflow/scroll/resize
  useEffect(() => {
    if (!mounted) return;
    const measure = () => {
      setWin({ width: window.innerWidth, height: window.innerHeight });
      const dockEl = document.querySelector('[data-dock="presentation"]');
      if (dockEl) {
        const dr = dockEl.getBoundingClientRect();
        if (dr.height > 0) setDockHeight(Math.ceil(dr.height));
      }
      const el = document.querySelector(mark.targetSelector);
      if (!el) {
        setRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) {
        setRect(null);
        return;
      }
      setRect({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      });
    };

    const t1 = window.setTimeout(() => {
      const el = document.querySelector(mark.targetSelector);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > window.innerHeight - 120) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      measure();
    }, 90);
    const t2 = window.setTimeout(measure, 380);

    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [mounted, mark.id, mark.targetSelector, viewport, layoutKey]);

  if (!mounted) return null;

  const cardWidth = Math.min(312, win.width - 24);
  const cardHeight = cardSize.height;
  const gap = 16;
  const pad = 12;
  const topClearance = 64;
  const bottomClearance = dockHeight + 28; // Always safely above the floating bottom dock

  let top = Math.max(topClearance, win.height - cardHeight - bottomClearance);
  let left = Math.max(pad, win.width - cardWidth - pad);
  let chosenSide: Side = mark.placement;

  if (rect && win.width >= 640) {
    const targetRight = rect.left + rect.width;
    const targetBottom = rect.top + rect.height;
    const targetCenterX = rect.left + rect.width / 2;
    const targetCenterY = rect.top + rect.height / 2;

    const fits: Record<Side, boolean> = {
      top: rect.top - gap - cardHeight >= topClearance,
      bottom: targetBottom + gap + cardHeight <= win.height - bottomClearance,
      left: rect.left - gap - cardWidth >= pad,
      right: targetRight + gap + cardWidth <= win.width - pad,
    };

    const order: Side[] = [
      mark.placement,
      ...(
        (["bottom", "top", "left", "right"] as Side[]).filter(
          (s) => s !== mark.placement
        )
      ),
    ];

    chosenSide = order.find((s) => fits[s]) ?? mark.placement;

    if (chosenSide === "top") {
      top = Math.max(topClearance, rect.top - gap - cardHeight);
      left = Math.min(
        Math.max(pad, targetCenterX - cardWidth / 2),
        win.width - cardWidth - pad
      );
    } else if (chosenSide === "bottom") {
      top = Math.min(
        win.height - cardHeight - bottomClearance,
        targetBottom + gap
      );
      left = Math.min(
        Math.max(pad, targetCenterX - cardWidth / 2),
        win.width - cardWidth - pad
      );
    } else if (chosenSide === "left") {
      left = Math.max(pad, rect.left - gap - cardWidth);
      top = Math.min(
        Math.max(topClearance, targetCenterY - cardHeight / 2),
        win.height - cardHeight - bottomClearance
      );
    } else {
      left = Math.min(win.width - cardWidth - pad, targetRight + gap);
      top = Math.min(
        Math.max(topClearance, targetCenterY - cardHeight / 2),
        win.height - cardHeight - bottomClearance
      );
    }

    // Strict non-overlap safety fallback
    const overlapsTarget =
      left < targetRight + 8 &&
      left + cardWidth > rect.left - 8 &&
      top < targetBottom + 8 &&
      top + cardHeight > rect.top - 8;

    if (overlapsTarget) {
      if (rect.left > cardWidth + pad * 2) {
        left = pad;
        top = Math.max(topClearance, win.height - cardHeight - bottomClearance);
      } else if (win.width - targetRight > cardWidth + pad * 2) {
        left = win.width - cardWidth - pad;
        top = Math.max(topClearance, win.height - cardHeight - bottomClearance);
      } else {
        left = Math.max(pad, (win.width - cardWidth) / 2);
        top =
          targetCenterY > win.height / 2
            ? topClearance
            : Math.max(topClearance, win.height - cardHeight - bottomClearance);
      }
    }
  } else {
    left = Math.max(pad, (win.width - cardWidth) / 2);
    if (rect && rect.top + rect.height / 2 > win.height * 0.52) {
      top = topClearance;
    } else {
      top = Math.max(topClearance, win.height - cardHeight - bottomClearance);
    }
  }

  return (
    <>
      {/* Restrained Non-Blocking Spotlight Ring */}
      {rect && (
        <div
          aria-hidden="true"
          style={{
            top: rect.top - 5,
            left: rect.left - 5,
            width: rect.width + 10,
            height: rect.height + 10,
          }}
          className="pointer-events-none fixed z-[60] rounded-[12px] ring-2 ring-[#818CF8]/90 shadow-[0_0_0_4px_rgba(79,70,229,0.2)] transition-all duration-300"
        >
          <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#818CF8] opacity-70" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#4F46E5] ring-2 ring-white" />
          </span>
        </div>
      )}

      {/* Refined Editorial Coach Mark Tooltip */}
      <aside
        ref={cardRef}
        role="region"
        aria-label={`Guided coach mark: ${mark.title}`}
        style={{ top, left, width: cardWidth }}
        className="fixed z-[60] rounded-[14px] border border-white/14 bg-[#101828]/95 p-4 text-white shadow-[0_18px_44px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#818CF8]">
            {mark.stepLabel ?? `Chapter 0${chapterIndex} / 0${totalChapters}`}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onReplay}
              title="Restart experience"
              aria-label="Restart experience"
              className="rounded-full p-1 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={onSkip}
              title="Hide guide"
              aria-label="Hide guide"
              className="rounded-full p-1 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <h3 className="mt-1.5 text-[14px] font-semibold leading-snug tracking-[-0.01em] text-white">
          {mark.title}
        </h3>
        <p className="mt-1 text-[12px] leading-relaxed text-[#E0E7FF]">
          {mark.actionHint}
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-white/55">
          {mark.benefit}
        </p>

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <button
            type="button"
            onClick={onSkip}
            className="text-[11px] font-medium text-white/50 transition-colors hover:text-white"
          >
            Hide guide
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={mark.canGoBack === undefined ? chapterIndex <= 1 : !mark.canGoBack}
              onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#4338CA]"
            >
              <span>{chapterIndex >= totalChapters ? "Finish" : "Next"}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
