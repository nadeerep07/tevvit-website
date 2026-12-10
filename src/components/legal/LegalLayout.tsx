import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { AlertCircle } from "lucide-react";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
}

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export function LegalLayout({
  eyebrow,
  title,
  subtitle,
  sections,
}: LegalLayoutProps) {
  return (
    <section className="min-h-screen bg-[#F8FAFC] pb-24 pt-32 text-[#101828] sm:pb-32 sm:pt-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#E2E8F0] pb-12">
          <SectionEyebrow index="LEGAL" label={eyebrow} theme="light" />
          <h1 className="mt-6 text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#101828]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#475467]">
            {subtitle}
          </p>

          {/* Explicit Draft / Unapproved Placeholder Notice */}
          <div className="mt-8 flex items-start gap-3.5 border border-[#4F46E5]/30 bg-white p-5">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]"
            />
            <div className="text-[14px] leading-[1.6] text-[#475467]">
              <strong className="font-semibold text-[#101828]">
                Draft Structural Layout Notice:
              </strong>{" "}
              The sections below represent a structured placeholder template for
              Tevvit&apos;s website architecture and have not yet been finalized
              or legally approved. Final legal terms will be published prior to
              public product availability. Questions can be directed to{" "}
              <a
                href={`mailto:${TEVVIT_BRAND.email}`}
                className="font-medium text-[#4F46E5] underline"
              >
                {TEVVIT_BRAND.email}
              </a>
              .
            </div>
          </div>
        </div>

        {/* Sticky Section Navigation + Accessible Reading Column */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 border border-[#E2E8F0] bg-white p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">
                Sections
              </p>
              <nav aria-label={`${title} Sections`} className="mt-4">
                <ul className="space-y-2.5">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="flex items-baseline gap-3 py-1 text-[14px] text-[#475467] transition-colors hover:text-[#101828] focus-visible:outline-none focus-visible:underline"
                      >
                        <span className="font-mono text-[11px] text-[#4F46E5]">
                          {sec.number}
                        </span>
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="max-w-[65ch] space-y-12">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 border-b border-[#E2E8F0] pb-10 last:border-b-0"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4F46E5]">
                    Section {sec.number}
                  </span>
                  <h2 className="mt-2 text-[24px] font-bold tracking-[-0.025em] text-[#101828]">
                    {sec.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-[#475467]">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
