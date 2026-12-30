"use client";

import React, { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, Mail, Phone, UserRound } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { setDemoConfig, type DemoIndustry } from "@/lib/demoSession";
import { trackEvent } from "@/lib/analytics";

const INDUSTRIES: DemoIndustry[] = [
  "Electronics repair",
  "Home appliance services",
  "General service business",
];

type Registration = {
  name: string;
  email: string;
  phone: string;
  business: string;
  industry: DemoIndustry;
};

export function DemoRegistrationForm() {
  const router = useRouter();
  const [form, setForm] = useState<Registration>({
    name: "",
    email: "",
    phone: "",
    business: "",
    industry: INDUSTRIES[0],
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [canContinue, setCanContinue] = useState(false);
  const [botcheck, setBotcheck] = useState("");
  const [submittedFingerprint, setSubmittedFingerprint] = useState("");

  const update = (key: keyof Registration, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
    setCanContinue(false);
  };

  const launchDemo = (override?: Partial<Registration>) => {
    setDemoConfig({
      name: (override?.name ?? form.name).trim() || "Demo visitor",
      email: (override?.email ?? form.email).trim(),
      phone: (override?.phone ?? form.phone).trim(),
      business: (override?.business ?? form.business).trim() || "Al Madina Service Center",
      industry: override?.industry ?? form.industry,
    });
    router.push("/demo/experience");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (botcheck.trim()) {
      launchDemo();
      return;
    }
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedBusiness = form.business.trim();
    if (!trimmedName || !trimmedEmail.includes("@") || !trimmedBusiness) {
      setError("Please enter your name, a valid email, and your business name.");
      return;
    }

    const fingerprint = `${trimmedEmail.toLowerCase()}|${trimmedBusiness.toLowerCase()}|${form.industry}`;
    if (submittedFingerprint === fingerprint) {
      launchDemo();
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      trackEvent("demo_register", {
        industry: form.industry,
        delivery: "local_only",
      });
      launchDemo();
      return;
    }

    setIsSubmitting(true);
    setError("");
    setCanContinue(false);

    const timestamp = new Date().toISOString();
    const payload = {
      access_key: accessKey,
      subject: "New Tevvit Interactive Demo Lead",
      from_name: "Tevvit Interactive Demo",
      replyto: trimmedEmail,
      name: trimmedName,
      email: trimmedEmail,
      phone: form.phone.trim() || "Not provided",
      business_name: trimmedBusiness,
      industry: form.industry,
      registration_timestamp: timestamp,
      lead_source: "Official Website — Interactive Demo",
      botcheck: "",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms submission failed.");
      }
      setSubmittedFingerprint(fingerprint);
      trackEvent("generate_lead", {
        lead_source: "demo_registration",
        industry: form.industry,
        delivery: "web3forms",
      });
      trackEvent("demo_register", {
        industry: form.industry,
        delivery: "web3forms",
      });
      launchDemo();
    } catch {
      setError("We could not send your demo details right now. You can retry or continue to the demo without sending them.");
      setCanContinue(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[80vh] bg-[#F8FAFC] px-5 py-28 text-[#101828] sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1160px]">
        <SectionEyebrow index="01" label="LAUNCH YOUR DEMO" theme="light" />
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h1 className="max-w-2xl text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[.98] tracking-[-.045em]">
              See Tevvit working for your business<span className="text-[#4F46E5]">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-[#475467]">
              Enter five simple details and step directly into a fictional,
              interactive workspace. Your contact details are sent to Tevvit for
              demo-related communication only.
            </p>
            <div className="mt-8 border border-[#4F46E5]/25 bg-[#EEF2FF] p-5 text-[13px] leading-[1.65] text-[#334155]">
              <strong className="text-[#101828]">Demo only:</strong> use fictional
              customer information inside the workspace. Simulated work orders,
              payments and conversations never leave this browser.
            </div>
          </div>

          <form onSubmit={submit} className="border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_60px_-35px_rgba(16,24,40,.35)] sm:p-9 lg:col-span-6">
            <h2 className="text-[25px] font-bold tracking-[-.03em]">Personalize the workspace</h2>
            <p className="mt-2 text-[14px] text-[#667085]">Required fields are marked with an asterisk.</p>
            <div className="mt-7 space-y-5">
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                className="hidden"
              />
              <Field icon={UserRound} label="Full name" value={form.name} required onChange={(value) => update("name", value)} />
              <Field icon={Mail} label="Email address" type="email" value={form.email} required onChange={(value) => update("email", value)} />
              <Field icon={Phone} label="Phone number (optional)" value={form.phone} onChange={(value) => update("phone", value)} placeholder="Include country code" />
              <Field icon={Building2} label="Business name" value={form.business} required onChange={(value) => update("business", value)} />
              <div>
                <span className="block text-[13px] font-semibold">
                  Business industry<span className="text-[#4F46E5]"> *</span>
                </span>
                <CustomSelect
                  ariaLabel="Business industry"
                  variant="website"
                  surface="white"
                  value={form.industry}
                  options={INDUSTRIES.map((industry) => ({
                    value: industry,
                    label: industry,
                  }))}
                  onChange={(val) => update("industry", val)}
                  className="mt-2"
                />
              </div>
            </div>
            {error && <p role="alert" className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-[1.5] text-red-700">{error}</p>}
            <div className="mt-7 flex flex-col gap-3">
              <ArchitecturalButton type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <span className="inline-flex items-center gap-2"><TevvitSymbol variant="white" size={17} /> Preparing your workspace…</span> : "Launch interactive demo"}
              </ArchitecturalButton>
              {canContinue && <button type="button" onClick={() => launchDemo()} className="rounded-full border border-[#101828]/20 px-5 py-3 text-[14px] font-medium text-[#101828] hover:border-[#101828]/60">Continue to demo without sending</button>}
            </div>
            <p className="mt-4 text-center text-[11px] leading-[1.6] text-[#667085]">Your details are used to personalize this demo session and for demo-related follow-up when enabled. No marketing subscription is created.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ icon: Icon, label, value, onChange, type = "text", placeholder, required }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string; required?: boolean }) {
  return <label className="block text-[13px] font-semibold">{label}{required && <span className="text-[#4F46E5]"> *</span>}<span className="relative mt-2 block"><Icon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#667085]" /><input required={required} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="block w-full border border-[#CBD5E1] bg-white py-3 pl-10 pr-4 text-[14px] font-normal outline-none placeholder:text-[#98A2B3] focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15" /></span></label>;
}
