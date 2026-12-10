"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant =
  | "primary"
  | "secondary-dark"
  | "secondary-light"
  | "white"
  | "outline-white";

interface ArchitecturalButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  showArrow?: boolean;
  className?: string;
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[#4F46E5] text-white border border-[#4F46E5] hover:bg-[#4338CA] hover:border-[#4338CA] shadow-[0_12px_30px_-10px_rgba(79,70,229,0.5)]",
  "secondary-dark":
    "bg-transparent text-[#F8FAFC] border border-white/25 hover:border-white/60 hover:bg-white/[0.06]",
  "secondary-light":
    "bg-transparent text-[#101828] border border-[#101828]/20 hover:border-[#101828]/60 hover:bg-[#101828]/[0.04]",
  white:
    "bg-white text-[#101828] border border-white hover:bg-[#F8FAFC] shadow-[0_12px_30px_-10px_rgba(16,24,40,0.28)]",
  "outline-white":
    "bg-transparent text-white border border-white/35 hover:border-white hover:bg-white/10",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-[13px] gap-2",
  md: "px-6 py-3.5 text-[14px] gap-2.5",
  lg: "px-7 py-4 text-[15px] gap-3",
};

export function ArchitecturalButton({
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  children,
  showArrow = true,
  className = "",
  disabled = false,
}: ArchitecturalButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8] focus-visible:ring-offset-2 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {content}
    </button>
  );
}
