"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { TevvitLogo } from "@/components/brand/TevvitLogo";
import { NAV_LINKS, TEVVIT_BRAND } from "@/lib/tokens";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Hide marketing header inside the full-screen interactive demo workspace
  const isDemoWorkspace = pathname?.startsWith("/demo/experience") ?? false;
  if (isDemoWorkspace) {
    return null;
  }

  // Dark header mode at top of dark-hero pages or whenever mobile drawer is open
  const isDarkHeroPage =
    isHome ||
    pathname === "/products/service-operations" ||
    pathname === "/products/service-operations/" ||
    pathname === "/demo" ||
    pathname === "/demo/";
  const darkSurface = (isDarkHeroPage && !scrolled) || mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          darkSurface
            ? "border-b border-white/[0.08] bg-[#101828]/70 backdrop-blur-md"
            : "border-b border-[#E2E8F0] bg-[#F8FAFC]/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="Tevvit — Home"
            className="inline-flex items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            <TevvitLogo
              theme={darkSurface ? "dark" : "light"}
              height={28}
              animateAssembly={false}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                pathname === `${item.href}/` ||
                (item.href === "/products" && pathname.startsWith("/products")) ||
                (item.href === "/demo" && pathname.startsWith("/demo"));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 rounded-sm ${
                    darkSurface
                      ? active
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                      : active
                      ? "text-[#101828]"
                      : "text-[#475467] hover:text-[#101828]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#4F46E5] transition-transform duration-300 ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden items-center md:flex">
            <Link
              href="/demo"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[-0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8] focus-visible:ring-offset-2 ${
                darkSurface
                  ? "bg-white text-[#101828] hover:bg-[#E0E7FF]"
                  : "bg-[#101828] text-white hover:bg-[#4F46E5]"
              }`}
            >
              <span>Try Interactive Demo</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="tevvit-mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
              darkSurface
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[#101828]/15 text-[#101828] hover:bg-[#101828]/5"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="tevvit-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101828] px-6 pb-10 pt-24 text-[#F8FAFC] md:hidden bg-swiss-grid-dark overflow-y-auto"
          >
            <nav aria-label="Mobile Primary" className="relative z-10 mt-4 flex flex-col">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#818CF8]">
                Navigation
              </p>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {NAV_LINKS.map((item, idx) => {
                  const active =
                    pathname === item.href || pathname === `${item.href}/`;
                  return (
                    <motion.li
                      key={item.href}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -12 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 * idx }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-5 text-[28px] font-semibold tracking-[-0.03em] text-white transition-colors hover:text-[#818CF8]"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[12px] font-normal text-[#818CF8]">
                            0{idx + 1}
                          </span>
                          <span className={active ? "text-[#818CF8]" : ""}>
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-white/40" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-between rounded-full bg-[#4F46E5] px-6 py-4 text-[15px] font-medium text-white transition-colors hover:bg-[#4338CA]"
                >
                  <span>Explore Products</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>

            <div className="relative z-10 mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${TEVVIT_BRAND.email}`}
                  className="font-mono text-white/90 hover:text-[#818CF8]"
                >
                  {TEVVIT_BRAND.email}
                </a>
                <a
                  href={TEVVIT_BRAND.phoneHref}
                  className="font-mono text-white/85 hover:text-[#818CF8]"
                >
                  {TEVVIT_BRAND.phone}
                </a>
              </div>
              <div className="flex items-center justify-between text-[12px] text-white/45">
                <span>{TEVVIT_BRAND.domain}</span>
                <span>{TEVVIT_BRAND.tagline}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
