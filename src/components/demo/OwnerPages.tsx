"use client";

import React from "react";
import { Check, ImagePlus } from "lucide-react";
import { AppButton, Badge, PicturePicker, ShopMark } from "./demoUi";
import {
  DEFAULT_BRAND,
  SHOP_COLORS,
  getInitials,
  type ShopBrand,
} from "./demoTypes";

/** Names only. Logins, roles and permissions are shown in a personalized demo. */
export function TeamPage({
  business,
  names,
}: {
  business: string;
  names: string[];
}) {
  const initials = getInitials(business);
  const prefix = /^[A-Z0-9]+$/.test(initials) ? initials : "STF";
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] text-[#475569]">
        Your staff pick a name from this list on an order. Nobody here needs an
        email or a password.
      </p>
      <ul className="overflow-hidden rounded-[12px] border border-[#E2E8F0]">
        {names.map((name, index) => (
          <li
            key={name}
            className="flex items-center gap-3 border-t border-[#E2E8F0] px-3.5 py-3 first:border-t-0"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--brand-soft) text-[12px] font-bold text-(--brand)"
            >
              {getInitials(name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold">
                {name}
              </span>
              <span className="block text-[12.5px] text-[#475569]">
                Staff code{" "}
                <span className="font-mono">
                  {prefix}
                  {String(index + 1).padStart(3, "0")}
                </span>
              </span>
            </span>
            <Badge label="Active" tone="success" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The visitor's choice changes both apps at once. Nothing is saved or sent. */
export function BrandingPage({
  business,
  brand,
  setBrand,
}: {
  business: string;
  brand: ShopBrand;
  setBrand: (brand: ShopBrand) => void;
}) {
  const isDefault = !brand.logo && brand.color === DEFAULT_BRAND.color;
  return (
    <div className="grid grid-cols-1 items-start gap-4 @min-[820px]/app:grid-cols-[1.15fr_1fr]">
      <section
        aria-label="Look of your shop"
        className="flex flex-col gap-5 rounded-[12px] border border-[#E2E8F0] px-4 py-3.5"
      >
        <div>
          <h3 className="text-[14.5px] font-bold">Logo</h3>
          <div className="mt-2.5 flex items-center gap-3">
            <ShopMark
              business={business}
              brand={brand}
              className="h-14 w-14 border border-[#E2E8F0] text-[18px]"
            />
            <PicturePicker
              onPick={([logo]) => setBrand({ ...brand, logo })}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[8px] border border-[#CBD5E1] bg-white px-4 text-[13px] font-semibold hover:border-(--brand)"
            >
              <ImagePlus className="h-4 w-4" />
              {brand.logo ? "Change logo" : "Add your logo"}
            </PicturePicker>
          </div>
          <p className="mt-2 text-[12px] text-[#475569]">
            Your logo stays in this browser. It is not sent anywhere.
          </p>
        </div>

        <div role="group" aria-labelledby="demo-shop-color">
          <h3 id="demo-shop-color" className="text-[14.5px] font-bold">
            Color
          </h3>
          <div className="mt-2.5 grid max-w-[290px] grid-cols-6 gap-2.5">
            {SHOP_COLORS.map((color) => {
              const chosen = color === brand.color;
              return (
                <button
                  key={color.name}
                  type="button"
                  aria-label={color.name}
                  title={color.name}
                  aria-pressed={chosen}
                  onClick={() => setBrand({ ...brand, color })}
                  style={{ backgroundColor: color.main }}
                  className={`flex aspect-square w-full items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A] focus-visible:ring-offset-2 ${
                    chosen ? "ring-2 ring-[#0F172A] ring-offset-2" : ""
                  }`}
                >
                  {chosen && <Check aria-hidden="true" className="h-5 w-5" />}
                </button>
              );
            })}
          </div>
        </div>

        <AppButton
          variant="outline"
          disabled={isDefault}
          onClick={() => setBrand(DEFAULT_BRAND)}
          className="self-start disabled:opacity-50"
        >
          Reset to default
        </AppButton>
      </section>

      <section
        aria-label="What your team sees"
        className="rounded-[12px] border border-[#E2E8F0] px-4 py-3.5"
      >
        <h3 className="text-[14.5px] font-bold">What your team sees</h3>
        <div
          aria-hidden="true"
          className="mt-2.5 overflow-hidden rounded-[12px] border border-[#E2E8F0]"
        >
          <div className="flex items-center gap-2.5 bg-(--brand) px-3.5 py-4 text-white">
            <ShopMark
              business={business}
              brand={brand}
              className="h-10 w-10"
            />
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold">
                {business}
              </span>
              <span className="block text-[12px] text-white/90">
                Tevvit Workspace
              </span>
            </span>
          </div>
          <div className="flex flex-wrap gap-2 bg-[#F8FAFC] px-3.5 py-3.5 text-[12.5px] font-semibold">
            <span className="rounded-[8px] border border-(--brand) bg-(--brand) px-3 py-2 text-white">
              + New Order
            </span>
            <span className="rounded-[8px] border border-(--brand) bg-white px-3 py-2 text-(--brand)">
              Work Orders
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[12.5px] text-[#475569]">
          Your name, logo and color show in Tevvit Workspace and Tevvit
          Business. Status colors stay the same, so your team always knows them.
        </p>
      </section>
    </div>
  );
}
