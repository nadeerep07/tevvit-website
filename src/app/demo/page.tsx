import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Try the Interactive Demo",
  description:
    "Experience Tevvit Service Operations tailored to your business in an interactive browser demo — test work orders, WhatsApp approvals, the responsive Tevvit Workspace, and live owner metrics.",
  path: "/demo/",
  keywords: [
    "Tevvit interactive demo",
    "service operations demo",
    "work order software demo",
    "WhatsApp quotation demo",
  ],
});

const DEMO_STEPS = [
  ["01", "Enter your business details", "Add your business name, phone number with country code, and industry."],
  ["02", "Launch your workspace immediately", "Step straight into a fictional service workspace with organized job records and customer history."],
  ["03", "Test quotes & WhatsApp updates", "Send a simulated estimate, tap Approve on the customer phone, and watch revenue update live."],
];

export default function DemoPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Interactive Demo", path: "/demo/" },
        ])}
      />
      <section className="relative overflow-hidden bg-[#101828] pb-20 pt-32 text-white sm:pb-28 sm:pt-40 bg-swiss-grid-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal immediate>
            <SectionEyebrow index="01" label="INTERACTIVE DEMO" theme="dark" />
            <h1 className="mt-7 max-w-5xl text-[clamp(2.8rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.045em]">
              Experience Tevvit,
              <br />
              tailored to your business<span className="text-[#818CF8]">.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-[18px] leading-[1.7] text-white/75">
              See how Tevvit keeps service orders, reliable job records, and
              customer history organized — with digital estimate approvals and
              automated WhatsApp updates in one responsive web workspace.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <ArchitecturalButton href="/demo/register" variant="primary" size="lg">
                Try interactive demo
              </ArchitecturalButton>
              <ArchitecturalButton href="/contact?enquiry=demo" variant="secondary-dark" size="lg">
                Book a personalized demo
              </ArchitecturalButton>
              <TrackedContactLink
                channel="whatsapp"
                location="demo_hero"
                href={TEVVIT_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-medium text-[#C7D2FE] underline underline-offset-4 transition-colors hover:text-white"
              >
                <span>Or chat on WhatsApp</span>
              </TrackedContactLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 text-[#101828] sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionEyebrow index="02" label="HOW IT WORKS" theme="light" />
            <h2 className="mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.03] tracking-[-0.04em]">
              A product preview that starts with your reality.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DEMO_STEPS.map(([code, title, body]) => (
              <Reveal key={code} className="border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">{code}</span>
                <h3 className="mt-6 text-[22px] font-bold tracking-[-0.025em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#475467]">{body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-col justify-between gap-5 border border-[#4F46E5]/25 bg-[#EEF2FF] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4F46E5]">Interactive demo</p>
              <p className="mt-2 text-[17px] font-semibold text-[#101828]">Launch a personalized fictional workspace in seconds.</p>
              <p className="mt-1 text-[14px] leading-[1.6] text-[#475467]">No account or password required — enter your business name and phone number to start immediately in your browser.</p>
            </div>
            <ArchitecturalButton href="/demo/register" variant="primary">Launch interactive demo</ArchitecturalButton>
          </div>
        </div>
      </section>
    </>
  );
}
