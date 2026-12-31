"use client";

import React, { useEffect, useRef } from "react";
import { Pointer } from "lucide-react";

interface GuideSpotlightProps {
  targetSelector: string;
  /** What to ring when the target is on the screen that is not shown now. */
  fallbackSelector?: string;
  /** Adds a small hand, for something to tap. */
  tap?: boolean;
}

const EDGE = 6;
/** The control dock covers this much of the window. */
const DOCK = 70;

function findVisible(...selectors: (string | undefined)[]) {
  for (const selector of selectors) {
    if (!selector) continue;
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      if (el.getClientRects().length > 0) return el;
    }
  }
  return null;
}

/** Where the scroll areas around the target begin and end. They cut it off there. */
function visibleArea(target: HTMLElement) {
  let top = -Infinity;
  let bottom = Infinity;
  let el = target.parentElement;
  for (; el && el !== document.body; el = el.parentElement) {
    if (!/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    const rect = el.getBoundingClientRect();
    top = Math.max(top, rect.top);
    bottom = Math.min(bottom, rect.bottom);
  }
  return { top, bottom };
}

/**
 * A thin ring around the next thing to tap. It never covers the app: the words
 * of the guide are in the page header.
 */
export function GuideSpotlight({
  targetSelector,
  fallbackSelector,
  tap,
}: GuideSpotlightProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const follow = () => {
      const box = boxRef.current;
      const ring = ringRef.current;
      if (!box || !ring) return;
      const target = findVisible(targetSelector, fallbackSelector);
      if (!target) {
        box.style.opacity = "0";
        return;
      }
      const rect = target.getBoundingClientRect();
      const top = rect.top - EDGE;
      const bottom = rect.bottom + EDGE;
      box.style.opacity = "1";
      box.style.transform = `translate(${rect.left - EDGE}px, ${top}px)`;
      box.style.width = `${rect.width + EDGE * 2}px`;
      box.style.height = `${bottom - top}px`;
      // Round around something round
      const corner = parseFloat(getComputedStyle(target).borderTopLeftRadius);
      ring.style.borderRadius = `${Math.max(corner + EDGE, 14)}px`;

      // When the target scrolls out of the app, the ring goes with it instead
      // of covering the rest of the page. Uncut sides keep room for the glow.
      const area = visibleArea(target);
      const cutTop = Math.max(area.top - top, -EDGE);
      const cutBottom = Math.max(bottom - area.bottom, -EDGE);
      ring.style.clipPath = `inset(${cutTop}px -${EDGE}px ${cutBottom}px)`;
      const hand = handRef.current;
      if (hand) {
        const reachable =
          rect.bottom > area.top && rect.bottom <= area.bottom + 1;
        hand.style.opacity = reachable ? "1" : "0";
        hand.toggleAttribute("data-above", target.dataset.coachHand === "above");
      }
    };

    follow();
    const timer = window.setInterval(follow, 90);
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);

    // Bring the target into view once the app has settled. Something to tap must
    // also be in view inside the app.
    const reveal = window.setTimeout(() => {
      const target = findVisible(targetSelector, fallbackSelector);
      if (!target) return;
      const { top, bottom } = target.getBoundingClientRect();
      const area = visibleArea(target);
      const cutOff = tap && (top < area.top || bottom > area.bottom);
      if (cutOff || top < 0 || bottom > window.innerHeight - DOCK) {
        target.scrollIntoView({ block: "center" });
      }
    }, 700);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(reveal);
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [targetSelector, fallbackSelector, tap]);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      data-guide-ring
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-20 transition-opacity duration-200"
    >
      <div
        ref={ringRef}
        className="absolute inset-0 ring-2 ring-[#4F46E5] shadow-[0_0_0_6px_rgba(79,70,229,0.18)]"
      />
      {tap && (
        <span
          ref={handRef}
          className="group absolute -bottom-6 left-1/2 -ml-3.5 flex h-7 w-7 data-above:-top-6 data-above:bottom-auto items-center justify-center rounded-full bg-[#101828] text-white shadow-[0_6px_16px_rgba(16,24,40,0.3)] transition-opacity duration-200 motion-safe:animate-bounce"
        >
          <Pointer className="h-4 w-4 group-data-above:rotate-180" />
        </span>
      )}
    </div>
  );
}
