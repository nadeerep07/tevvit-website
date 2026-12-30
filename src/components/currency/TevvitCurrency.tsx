"use client";

import {
  AnimatedDirhamPrice,
  DirhamInput,
  DirhamPrice,
} from "dirham-kit/react";
import type {
  AnimatedDirhamPriceProps,
  DirhamInputProps,
  DirhamPriceProps,
} from "dirham-kit/react";

const sharedCurrencyProps = {
  symbolType: "icon" as const,
  locale: "en-AE",
  decimalDigits: 2,
  roundingMode: "half-expand" as const,
};

/** Tevvit's shared AED presentation: official symbol, en-AE grouping, 2 decimals. */
export function AedPrice(props: Omit<DirhamPriceProps, "symbolType" | "locale" | "decimalDigits" | "roundingMode">) {
  return <DirhamPrice {...sharedCurrencyProps} {...props} />;
}

export function AedAnimatedPrice(
  props: Omit<AnimatedDirhamPriceProps, "symbolType" | "locale" | "decimalDigits" | "roundingMode">,
) {
  return <AnimatedDirhamPrice {...sharedCurrencyProps} {...props} />;
}

export function AedInput({
  className,
  wrapperClassName,
  ...props
}: Omit<DirhamInputProps, "symbolType" | "locale" | "decimalDigits">) {
  // DirhamInput wraps its field in an inline-flex div; wrap in a full-width
  // host so inputs cleanly fill form columns and use Tevvit's Electric Indigo focus ring.
  return (
    <span className={`tevvit-aed-input block w-full ${className ?? ""}`}>
      <DirhamInput
        symbolType={sharedCurrencyProps.symbolType}
        locale={sharedCurrencyProps.locale}
        decimalDigits={sharedCurrencyProps.decimalDigits}
        wrapperClassName={wrapperClassName}
        {...props}
      />
    </span>
  );
}
