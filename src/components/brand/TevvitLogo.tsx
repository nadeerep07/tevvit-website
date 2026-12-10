"use client";

import React from "react";
import { TevvitSymbol } from "./TevvitSymbol";

interface TevvitLogoProps {
  theme?: "light" | "dark";
  height?: number;
  animateAssembly?: boolean;
  className?: string;
}

/**
 * Official Tevvit logo lockup (symbol + wordmark) using exact extracted brand assets.
 * - theme="light": Official indigo symbol + midnight wordmark lockup for light surfaces.
 * - theme="dark": Official white vector symbol + official white wordmark for dark/indigo surfaces.
 */
export function TevvitLogo({
  theme = "light",
  height = 30,
  animateAssembly = false,
  className = "",
}: TevvitLogoProps) {
  if (theme === "light") {
    const lockupWidth = Math.round(height * (1834 / 416));
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/brand/tevvit-logo-light.png"
          alt="Tevvit"
          width={lockupWidth}
          height={height}
          className="block object-contain"
          style={{ height: `${height}px`, width: "auto" }}
        />
      </span>
    );
  }

  const wordmarkHeight = Math.round(height * 0.92);
  const wordmarkWidth = Math.round(wordmarkHeight * (1199 / 377));
  const gap = Math.max(6, Math.round(height * 0.24));

  return (
    <span
      className={`inline-flex items-start select-none ${className}`}
      style={{ gap: `${gap}px` }}
    >
      <TevvitSymbol
        variant="white"
        size={height}
        animateAssembly={animateAssembly}
      />
      <img
        src="/brand/tevvit-wordmark-white.png"
        alt="Tevvit"
        width={wordmarkWidth}
        height={wordmarkHeight}
        className="block object-contain"
        style={{ height: `${wordmarkHeight}px`, width: "auto" }}
      />
    </span>
  );
}
