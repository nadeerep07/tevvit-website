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

/**
 * A thin ring around the next thing to tap. It never covers the app: the words
 * of the guide are in the page header.
 */
export function GuideSpotlight({
  targetSelector,
  fallbackSelector,
  tap,
}: GuideSpotlightProps) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const follow = () => {
      const ring = ringRef.current;
      if (!ring) return;
      const rect = findVisible(
        targetSelector,
        fallbackSelector
      )?.getBoundingClientRect();
      if (!rect) {
        ring.style.opacity = "0";
        return;
      }
      ring.style.opacity = "1";
      ring.style.transform = `translate(${rect.left - EDGE}px, ${rect.top - EDGE}px)`;
      ring.style.width = `${rect.width + EDGE * 2}px`;
      ring.style.height = `${rect.height + EDGE * 2}px`;
    };

    follow();
    const timer = window.setInterval(follow, 90);
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);

    // Bring the target into view once the app has settled.
    const reveal = window.setTimeout(() => {
      const target = findVisible(targetSelector, fallbackSelector);
      if (!target) return;
      const { top, bottom } = target.getBoundingClientRect();
      if (top < 0 || bottom > window.innerHeight - DOCK) {
        target.scrollIntoView({ block: "center" });
      }
    }, 700);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(reveal);
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [targetSelector, fallbackSelector]);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-guide-ring
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-20 rounded-[14px] ring-2 ring-[#4F46E5] shadow-[0_0_0_6px_rgba(79,70,229,0.18)] transition-opacity duration-200"
    >
      {tap && (
        <span className="absolute -bottom-6 left-1/2 -ml-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#101828] text-white shadow-[0_6px_16px_rgba(16,24,40,0.3)] motion-safe:animate-bounce">
          <Pointer className="h-4 w-4" />
        </span>
      )}
    </div>
  );
}
