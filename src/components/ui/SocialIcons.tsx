import React from "react";
import { SOCIAL_LINKS, type SocialLinkItem } from "@/lib/tokens";

function SocialGlyph({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
  }
}

export function SocialLinksRow({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light";
  className?: string;
}) {
  const activeStyle =
    theme === "dark"
      ? "border-white/15 bg-white/[0.04] text-white/85 hover:border-[#818CF8] hover:bg-[#4F46E5] hover:text-white"
      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#101828] hover:border-[#4F46E5] hover:bg-[#4F46E5] hover:text-white";

  const pendingStyle =
    theme === "dark"
      ? "border-white/10 bg-white/[0.02] text-white/40 cursor-default"
      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#667085]/70 cursor-default";

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map((item) =>
        item.href ? (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Tevvit on ${item.label}`}
            title={item.label}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8] ${activeStyle}`}
          >
            <SocialGlyph id={item.id} />
          </a>
        ) : (
          <span
            key={item.id}
            role="img"
            aria-label={`${item.label} (link coming soon)`}
            title={`${item.label} — link coming soon`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${pendingStyle}`}
          >
            <SocialGlyph id={item.id} />
          </span>
        )
      )}
    </div>
  );
}
