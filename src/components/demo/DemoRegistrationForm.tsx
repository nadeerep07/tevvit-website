"use client";

import React, { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Building2, Mail, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { TevvitSymbol } from "@/components/brand/TevvitSymbol";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { setDemoConfig, type DemoIndustry } from "@/lib/demoSession";
import { buildDemoLeadPayload } from "@/lib/leadPayloads";
import { TEVVIT_BRAND } from "@/lib/tokens";
import {
  COUNTRY_DIAL_OPTIONS,
  validateBusinessName,
  validateDemoPhone,
  validateOptionalEmail,
} from "@/lib/demoValidation";
import { trackEvent } from "@/lib/analytics";

const INDUSTRIES: DemoIndustry[] = [
  "Electronics repair",
  "Home appliance services",
  "General service business",
];

type Registration = {
  business: string;
  countryCode: string;
  phone: string;
  email: string;
  industry: DemoIndustry;
};

type FieldErrors = Partial<Record<"business" | "phone" | "email", string>>;

export function DemoRegistrationForm() {
  const router = useRouter();
  const [form, setForm] = useState<Registration>({
    business: "",
    countryCode: "AE",
    phone: "",
    email: "",
    industry: INDUSTRIES[0],
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [canContinue, setCanContinue] = useState(false);
  const [botcheck, setBotcheck] = useState("");
  const [submittedFingerprint, setSubmittedFingerprint] = useState("");
  const formStartedRef = useRef(false);

  const trackFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent("demo_form_start", { industry: form.industry });
  };

  const activeCountry =
    COUNTRY_DIAL_OPTIONS.find((c) => c.code === form.countryCode) ??
    COUNTRY_DIAL_OPTIONS[0];

  const update = <K extends keyof Registration>(
    key: K,
    value: Registration[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
    setCanContinue(false);
    if (key === "business" || key === "phone" || key === "email") {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (key === "countryCode") {
      setFieldErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const validateAll = () => {
    const biz = validateBusinessName(form.business);
    const ph = validateDemoPhone(form.phone, form.countryCode);
    const em = validateOptionalEmail(form.email);

    const nextErrors: FieldErrors = {};
    if (!biz.valid) nextErrors.business = biz.error;
    if (!ph.valid) nextErrors.phone = ph.error;
    if (!em.valid) nextErrors.email = em.error;

    setFieldErrors(nextErrors);
    return {
      ok: biz.valid && ph.valid && em.valid,
      business: biz.value,
      phoneE164: ph.e164,
      phoneFormatted: ph.formatted,
      email: em.value,
    };
  };

  const launchDemo = (validated: {
    business: string;
    phoneFormatted: string;
    email: string;
  }) => {
    setDemoConfig({
      name: "",
      email: validated.email,
      phone: validated.phoneFormatted,
      business: validated.business || "Al Madina Service Center",
      industry: form.industry,
    });
    router.push("/demo/experience");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const checked = validateAll();
    if (!checked.ok) {
      setError("Please review the highlighted fields before launching the demo.");
      return;
    }

    if (botcheck.trim()) {
      launchDemo(checked);
      return;
    }

    const fingerprint = `${checked.phoneE164}|${checked.business.toLowerCase()}|${form.industry}`;
    if (submittedFingerprint === fingerprint) {
      launchDemo(checked);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      trackEvent("demo_register", {
        industry: form.industry,
        delivery: "local_only",
        has_email: Boolean(checked.email),
      });
      launchDemo(checked);
      return;
    }

    setIsSubmitting(true);
    setError("");
    setCanContinue(false);

    const payload = buildDemoLeadPayload({
      accessKey,
      business: checked.business,
      phoneFormatted: checked.phoneFormatted,
      email: checked.email,
      industry: form.industry,
      timestamp: new Date().toISOString(),
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms submission failed.");
      }
      setSubmittedFingerprint(fingerprint);
      trackEvent("generate_lead", {
        lead_source: "demo_registration",
        industry: form.industry,
        has_email: Boolean(checked.email),
      });
      launchDemo(checked);
    } catch {
      setError(
        "We could not send your demo details right now. You can retry or continue to the demo without sending them."
      );
      setCanContinue(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinueWithoutSending = () => {
    const checked = validateAll();
    if (!checked.ok) return;
    launchDemo(checked);
  };

  return (
    <section className="min-h-[80vh] bg-[#F8FAFC] px-5 py-28 text-[#101828] sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1160px]">
        <SectionEyebrow index="01" label="LAUNCH YOUR DEMO" theme="light" />
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h1 className="max-w-2xl text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[.98] tracking-[-.045em]">
              See Tevvit working for your business
              <span className="text-[#4F46E5]">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-[#475467]">
              Enter your business name, phone number, and industry to step
              directly into a personalized interactive workspace. Your contact
              details are used for demo-related follow-up only.
            </p>
            <div className="mt-8 border border-[#4F46E5]/25 bg-[#EEF2FF] p-5 text-[13px] leading-[1.65] text-[#334155]">
              <strong className="text-[#101828]">Demo only:</strong> your
              contact details are used only for demo follow-up and are never
              placed inside simulated customer records. All simulated work
              orders, payments and conversations stay strictly in your browser.
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-[13.5px] text-[#475467]">
              <a
                href={TEVVIT_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_action", {
                    channel: "whatsapp",
                    location: "demo_register",
                  })
                }
                className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5] hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Prefer WhatsApp? Chat with Tevvit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <form
            noValidate
            onFocus={trackFormStart}
            onSubmit={submit}
            className="border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_60px_-35px_rgba(16,24,40,.35)] sm:p-9 lg:col-span-6"
          >
            <h2 className="text-[25px] font-bold tracking-[-.03em]">
              Personalize the workspace
            </h2>
            <p className="mt-2 text-[14px] text-[#667085]">
              Required fields are marked with an asterisk.
            </p>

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

              {/* 1. Business Name (Required) */}
              <div>
                <label
                  htmlFor="demo-business"
                  className="block text-[13px] font-semibold"
                >
                  Business name<span className="text-[#4F46E5]"> *</span>
                </label>
                <span className="relative mt-2 block">
                  <Building2 className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#667085]" />
                  <input
                    id="demo-business"
                    required
                    autoComplete="organization"
                    value={form.business}
                    placeholder="e.g. Al Madina Electronics Care"
                    aria-invalid={Boolean(fieldErrors.business)}
                    onBlur={() => {
                      if (!form.business.trim()) return;
                      const res = validateBusinessName(form.business);
                      if (!res.valid) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          business: res.error,
                        }));
                      }
                    }}
                    onChange={(event) => update("business", event.target.value)}
                    className={`block w-full border bg-white py-3 pl-10 pr-4 text-[14px] font-normal outline-none placeholder:text-[#98A2B3] focus:ring-2 ${
                      fieldErrors.business
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                        : "border-[#CBD5E1] focus:border-[#4F46E5] focus:ring-[#4F46E5]/15"
                    }`}
                  />
                </span>
                {fieldErrors.business && (
                  <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                    {fieldErrors.business}
                  </p>
                )}
              </div>

              {/* 2. Phone Number (Required, Country Code + Strict Validation) */}
              <div>
                <label
                  htmlFor="demo-phone"
                  className="block text-[13px] font-semibold"
                >
                  Phone / WhatsApp number
                  <span className="text-[#4F46E5]"> *</span>
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-[175px_1fr]">
                  <CustomSelect
                    ariaLabel="Country dialing code"
                    variant="website"
                    surface="white"
                    value={form.countryCode}
                    options={COUNTRY_DIAL_OPTIONS.map((c) => ({
                      value: c.code,
                      label: c.label,
                    }))}
                    onChange={(val) => update("countryCode", val)}
                  />
                  <span className="relative block">
                    <Phone className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#667085]" />
                    <input
                      id="demo-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      placeholder={activeCountry.placeholder}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      onBlur={() => {
                        if (!form.phone.trim()) return;
                        const res = validateDemoPhone(
                          form.phone,
                          form.countryCode
                        );
                        if (!res.valid) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            phone: res.error,
                          }));
                        }
                      }}
                      onChange={(event) => update("phone", event.target.value)}
                      className={`block w-full border bg-white py-3 pl-10 pr-4 text-[14px] font-normal outline-none placeholder:text-[#98A2B3] focus:ring-2 ${
                        fieldErrors.phone
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                          : "border-[#CBD5E1] focus:border-[#4F46E5] focus:ring-[#4F46E5]/15"
                      }`}
                    />
                  </span>
                </div>
                {fieldErrors.phone ? (
                  <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                    {fieldErrors.phone}
                  </p>
                ) : (
                  <p className="mt-1.5 text-[11.5px] text-[#667085]">
                    {activeCountry.code === "OTHER"
                      ? "Start with + and your country code (e.g. +65 8149 2730)."
                      : `Selected ${activeCountry.label}. You can also paste a full number starting with +.`}
                  </p>
                )}
              </div>

              {/* 3. Email Address (Optional, Validated When Provided) */}
              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-[13px] font-semibold"
                >
                  Email address{" "}
                  <span className="font-normal text-[#667085]">(optional)</span>
                </label>
                <span className="relative mt-2 block">
                  <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#667085]" />
                  <input
                    id="demo-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    onBlur={() => {
                      if (!form.email.trim()) return;
                      const res = validateOptionalEmail(form.email);
                      if (!res.valid) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          email: res.error,
                        }));
                      }
                    }}
                    onChange={(event) => update("email", event.target.value)}
                    className={`block w-full border bg-white py-3 pl-10 pr-4 text-[14px] font-normal outline-none placeholder:text-[#98A2B3] focus:ring-2 ${
                      fieldErrors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                        : "border-[#CBD5E1] focus:border-[#4F46E5] focus:ring-[#4F46E5]/15"
                    }`}
                  />
                </span>
                {fieldErrors.email && (
                  <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* 4. Business Industry (Required Dropdown) */}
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
                  onChange={(val) => update("industry", val as DemoIndustry)}
                  className="mt-2"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-[1.5] text-red-700"
              >
                {error}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-3">
              <ArchitecturalButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <TevvitSymbol variant="white" size={17} /> Preparing your
                    workspace…
                  </span>
                ) : (
                  "Launch interactive demo"
                )}
              </ArchitecturalButton>
              {canContinue && (
                <button
                  type="button"
                  onClick={handleContinueWithoutSending}
                  className="rounded-full border border-[#101828]/20 px-5 py-3 text-[14px] font-medium text-[#101828] hover:border-[#101828]/60"
                >
                  Continue to demo without sending
                </button>
              )}
            </div>

            <p className="mt-4 text-center text-[11px] leading-[1.6] text-[#667085]">
              Your details are used to personalize this demo session and for
              demo-related follow-up when enabled. No marketing subscription is
              created.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
