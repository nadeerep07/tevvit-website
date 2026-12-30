"use client";

import React, { Suspense, useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import {
  GA_MEASUREMENT_ID,
  IS_ANALYTICS_ENABLED,
  trackPageView,
} from "@/lib/analytics";

function RoutePageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? "";
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!IS_ANALYTICS_ENABLED || !pathname) return;
    const currentPath = search ? `${pathname}?${search}` : pathname;
    // Initial landing page view is captured by gtag('config', ...) to preserve referrer & UTMs.
    if (previousPathRef.current === null) {
      previousPathRef.current = currentPath;
      return;
    }
    if (previousPathRef.current !== currentPath) {
      previousPathRef.current = currentPath;
      trackPageView(currentPath);
    }
  }, [pathname, search]);

  return null;
}

export function GoogleAnalytics() {
  if (!IS_ANALYTICS_ENABLED) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="tevvit-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true
          });
        `}
      </Script>
      <Suspense fallback={null}>
        <RoutePageViewTracker />
      </Suspense>
    </>
  );
}
