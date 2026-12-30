import React from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: React.ReactNode[];
  steps?: React.ReactNode[];
}

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Date of the last change, as YYYY-MM-DD. */
  updated: string;
  sections: LegalSection[];
}

export function LegalLayout({
  eyebrow,
  title,
  subtitle,
  updated,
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
          <p className="mt-4 text-[14px] text-[#475467]">
            Last updated:{" "}
            <time dateTime={updated}>
              {new Date(updated).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#475467]">
            {subtitle}
          </p>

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
                  className="scroll-mt-28 border-b border-[#E2E8F0] pb-10 last:border-b-0"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4F46E5]">
                    Section {sec.number}
                  </span>
                  <h2 id={sec.id} className="mt-2 scroll-mt-28 text-[24px] font-bold tracking-[-0.025em] text-[#101828]">
                    {sec.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-[#475467]">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {sec.steps && (
                      <ol className="list-decimal space-y-3 pl-6">
                        {sec.steps.map((step, i) => <li key={i}>{step}</li>)}
                      </ol>
                    )}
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
