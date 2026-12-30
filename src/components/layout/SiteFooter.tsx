"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { TevvitLogo } from "@/components/brand/TevvitLogo";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_RESOURCE_LINKS,
  TEVVIT_BRAND,
} from "@/lib/tokens";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/demo/experience")) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#101828] text-[#F8FAFC]">
      {/* Subtle 60-degree architectural plane linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
      >
        <line x1="920" y1="320" x2="1220" y2="0" stroke="#818CF8" strokeWidth="1.5" />
        <line x1="1080" y1="320" x2="1380" y2="0" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="760" y1="320" x2="1060" y2="0" stroke="#4F46E5" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-[1360px] px-5 pb-12 pt-20 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Tevvit — Home"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
            >
              <TevvitLogo theme="dark" height={34} />
            </Link>

            <p className="mt-6 max-w-sm text-[22px] font-semibold tracking-[-0.025em] text-white">
              {TEVVIT_BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/60">
              A product-focused technology company building thoughtful software,
              SaaS platforms and meaningful digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[12px] text-white/75">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#818CF8]"
                />
                <span>{TEVVIT_BRAND.domain}</span>
              </div>

              <SocialLinksRow theme="dark" />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#818CF8]">
                Company
              </h2>
              <ul className="mt-5 space-y-3.5">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#818CF8]">
                Resources
              </h2>
              <ul className="mt-5 space-y-3.5">
                {FOOTER_RESOURCE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#818CF8]">
                Contact
              </h2>
              <div className="mt-5 space-y-3.5">
                <TrackedContactLink
                  channel="email"
                  location="footer"
                  href={`mailto:${TEVVIT_BRAND.email}`}
                  className="group inline-flex items-center gap-1.5 break-all text-[14px] font-medium text-white transition-colors hover:text-[#818CF8] focus-visible:outline-none focus-visible:underline"
                >
                  <span>{TEVVIT_BRAND.email}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#818CF8]"
                  />
                </TrackedContactLink>
                <div>
                  <TrackedContactLink
                    channel="phone"
                    location="footer"
                    href={TEVVIT_BRAND.phoneHref}
                    className="block font-mono text-[13.5px] text-white/85 transition-colors hover:text-[#818CF8]"
                  >
                    {TEVVIT_BRAND.phone}
                  </TrackedContactLink>
                  <TrackedContactLink
                    channel="whatsapp"
                    location="footer"
                    href={TEVVIT_BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[13px] text-[#818CF8] hover:underline"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </TrackedContactLink>
                </div>
                <p className="text-[13px] leading-relaxed text-white/50">
                  Direct enquiries for products, partnerships and general
                  support.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[12px] text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tevvit. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/40">
            TEVVIT.COM · MAKE BETTER HAPPEN
          </p>
        </div>
      </div>
    </footer>
  );
}
