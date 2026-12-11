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

export function AedInput(
  props: Omit<DirhamInputProps, "symbolType" | "locale" | "decimalDigits">,
) {
  // DirhamInput forwards unknown config props to the native input. Keep the
  // input-specific adapter free of price-only options such as roundingMode.
  return (
    <DirhamInput
      symbolType={sharedCurrencyProps.symbolType}
      locale={sharedCurrencyProps.locale}
      decimalDigits={sharedCurrencyProps.decimalDigits}
      {...props}
    />
  );
}
