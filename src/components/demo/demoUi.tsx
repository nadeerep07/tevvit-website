"use client";

import React, { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { PhoneFrame, phoneHeight } from "@/components/ui/PhoneFrame";
import type { DemoOrder } from "@/lib/demoTemplates";
import {
  STATUS_META,
  getInitials,
  getPaymentMeta,
  type ShopBrand,
  type Tone,
} from "./demoTypes";

export const PHONE_SHADOW =
  "shadow-[0_28px_60px_-22px_rgba(16,24,40,0.55)]";

/**
 * The phone from the home page with a caption. It fills the height it gets and
 * always keeps its shape, because the whole phone is scaled. On large screens
 * its column is as wide as the phone, so the height comes from the window there.
 */
export function DemoPhone({
  caption,
  width,
  children,
  ...frame
}: {
  caption: React.ReactNode;
  /** Layout width of the phone before scaling. Smaller means larger text. */
  width: number;
} & Omit<React.ComponentProps<typeof PhoneFrame>, "width">) {
  const height = phoneHeight(width);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center [--phone-h:min(100cqh_-_30px,600px)] [container-type:size] lg:w-[calc(var(--phone-h)*212/420)] lg:[--phone-h:clamp(470px,100svh_-_174px,600px)]">
      <p className="flex h-[30px] shrink-0 items-start justify-center gap-2 whitespace-nowrap text-[12.5px] font-semibold leading-[20px] text-[#475467]">
        {caption}
      </p>
      <div className="aspect-[212/420] h-[var(--phone-h)] min-w-0 shrink-0">
        <div
          style={{
            width,
            height,
            transform: `scale(tan(atan2(var(--phone-h), ${height}px)))`,
          }}
          className="origin-top-left"
        >
          <PhoneFrame width={width} {...frame}>
            {children}
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}

const TONES: Record<Tone, { badge: string; dot: string }> = {
  success: { badge: "bg-[#D1FAE5] text-[#002114]", dot: "bg-[#006C4A]" },
  warning: { badge: "bg-[#FEF3C7] text-[#2F1500]", dot: "bg-[#904D00]" },
  danger: { badge: "bg-[#FFDAD6] text-[#93000B]", dot: "bg-[#BF0715]" },
  info: { badge: "bg-[#E0F2FE] text-[#001D31]", dot: "bg-[#006398]" },
  indigo: { badge: "bg-[#E2DFFF] text-[#1D00A5]", dot: "bg-[#4F46E5]" },
  neutral: { badge: "bg-[#F1F5F9] text-[#334155]", dot: "bg-[#64748B]" },
};

export function Badge({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2 py-0.5 text-[11px] font-semibold ${TONES[tone].badge}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${TONES[tone].dot}`}
      />
      {label}
    </span>
  );
}

export function OrderBadges({ order }: { order: DemoOrder }) {
  return (
    <>
      <Badge {...STATUS_META[order.status]} />
      <Badge {...getPaymentMeta(order)} />
    </>
  );
}

export function AppButton({
  variant = "primary",
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
}) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand) focus-visible:ring-offset-2 ${
        variant === "primary"
          ? "bg-(--brand) text-white hover:bg-(--brand-dark)"
          : "border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-(--brand)"
      } ${className}`}
    />
  );
}

export const FIELD_CLASS =
  "w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-[16px] text-[#0F172A] outline-none placeholder:text-[#64748B] focus:border-(--brand) focus:ring-2 focus:ring-(--brand)/15 sm:text-[13.5px]";

/** Shows a picture that the visitor chose on this device. */
export function LocalPicture({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  // eslint-disable-next-line @next/next/no-img-element -- next/image cannot load a picture from this device
  return <img src={src} alt={alt} className={className} />;
}

/**
 * Opens the picture picker, or the camera of a phone. The pictures are only
 * shown on this page and never sent.
 */
export function PicturePicker({
  camera = false,
  multiple = false,
  onPick,
  className,
  children,
}: {
  camera?: boolean;
  multiple?: boolean;
  onPick: (pictures: string[]) => void;
  className: string;
  children: React.ReactNode;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={className}
      >
        {children}
      </button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/webp"
        capture={camera ? "environment" : undefined}
        multiple={multiple}
        onChange={(event) => {
          const pictures = Array.from(event.target.files ?? []).filter((file) =>
            /^image\/(jpeg|png|webp)$/.test(file.type)
          );
          // Without this, the same picture cannot be chosen twice.
          event.target.value = "";
          if (pictures.length > 0)
            onPick(pictures.map((file) => URL.createObjectURL(file)));
        }}
      />
    </>
  );
}

/** The shop's logo, or its initials while there is none. */
export function ShopMark({
  business,
  brand,
  className,
}: {
  business: string;
  brand: ShopBrand;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-white text-[13px] font-bold text-(--brand) ${className}`}
    >
      {brand.logo ? (
        <LocalPicture
          src={brand.logo}
          alt=""
          className="h-full w-full object-contain"
        />
      ) : (
        getInitials(business)
      )}
    </span>
  );
}

/** Slides in from the right side of the app, and fills it when the app is phone sized. */
export function AppDrawer({
  title,
  description,
  width,
  actions,
  footer,
  onClose,
  children,
}: {
  title: string;
  description?: string;
  width: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const reduced = useReducedMotion();
  const drawerRef = useRef<HTMLElement>(null);

  // The keyboard moves into the drawer, and back to where it was after closing.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    drawerRef.current?.focus({ preventScroll: true });
    return () => {
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className="absolute inset-0 z-20 flex justify-end overflow-hidden">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-[#101828]/48"
      />
      <motion.section
        ref={drawerRef}
        tabIndex={-1}
        role="dialog"
        aria-labelledby={titleId}
        data-demo-drawer
        initial={reduced ? false : { x: 48, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ maxWidth: width }}
        className="relative flex h-full w-full flex-col bg-white text-[#0F172A] shadow-[0_24px_60px_-12px_rgba(16,24,40,0.4)] outline-none"
      >
        <header className="flex shrink-0 items-start gap-1 border-b border-[#E2E8F0] px-4 pb-3 pt-3.5 @min-[640px]/app:px-5">
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="truncate text-[17px] font-bold leading-tight tracking-[-0.01em]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-0.5 truncate text-[12.5px] text-[#475569]">
                {description}
              </p>
            )}
          </div>
          {actions}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-5 @min-[640px]/app:px-5">
          {children}
        </div>

        {footer && (
          <footer className="flex shrink-0 flex-wrap justify-end gap-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 @min-[640px]/app:px-5">
            {footer}
          </footer>
        )}
      </motion.section>
    </div>
  );
}
