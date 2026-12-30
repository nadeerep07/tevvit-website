"use client";

import React, { useEffect, useRef, useState } from "react";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { getDemoConfig } from "@/lib/demoSession";
import { trackEvent } from "@/lib/analytics";
import {
  COUNTRY_DIAL_OPTIONS,
  validateBusinessName,
  validateDemoPhone,
  validateOptionalEmail,
} from "@/lib/demoValidation";
import {
  buildGeneralContactPayload,
  buildPersonalizedDemoPayload,
} from "@/lib/leadPayloads";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Mail,
  MessageCircle,
} from "lucide-react";

type ContactMode = "demo" | "general";

const GENERAL_ENQUIRY_TYPES = [
  { value: "general", label: "General Enquiry" },
  { value: "support", label: "Support & Account Assistance" },
  { value: "partnership", label: "Partnerships & Collaboration" },
];

const TIME_SLOT_OPTIONS = [
  { value: "Anytime", label: "Flexible / Anytime" },
  { value: "Morning (9:00 AM - 12:00 PM)", label: "Morning (9:00 AM – 12:00 PM)" },
  { value: "Afternoon (12:00 PM - 4:00 PM)", label: "Afternoon (12:00 PM – 4:00 PM)" },
  { value: "Evening (4:00 PM - 8:00 PM)", label: "Evening (4:00 PM – 8:00 PM)" },
];

const TIMEZONE_OPTIONS = [
  { value: "UAE / Gulf (GST, UTC+4)", label: "UAE / Gulf (GST, UTC+4)" },
  { value: "India (IST, UTC+5:30)", label: "India (IST, UTC+5:30)" },
  {
    value: "Saudi / Qatar / Kuwait (AST, UTC+3)",
    label: "Saudi / Qatar / Kuwait (AST, UTC+3)",
  },
  { value: "United Kingdom (GMT/BST)", label: "United Kingdom (GMT/BST)" },
  { value: "Other", label: "Other time zone" },
];

function detectDefaultTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
      return "India (IST, UTC+5:30)";
    }
    if (
      tz === "Asia/Riyadh" ||
      tz === "Asia/Qatar" ||
      tz === "Asia/Kuwait" ||
      tz === "Asia/Bahrain"
    ) {
      return "Saudi / Qatar / Kuwait (AST, UTC+3)";
    }
    if (tz === "Europe/London") {
      return "United Kingdom (GMT/BST)";
    }
    if (tz === "Asia/Dubai" || tz === "Asia/Muscat") {
      return "UAE / Gulf (GST, UTC+4)";
    }
  } catch {
    // Fall back to Gulf time zone
  }
  return "UAE / Gulf (GST, UTC+4)";
}

function splitSavedPhone(rawPhone?: string): {
  countryCode: string;
  local: string;
} {
  const cleaned = rawPhone?.trim() || "";
  if (!cleaned) return { countryCode: "AE", local: "" };
  const compact = cleaned.replace(/[\s\-().]/g, "");
  const matched = COUNTRY_DIAL_OPTIONS.find(
    (c) => c.code !== "OTHER" && compact.startsWith(c.dial)
  );
  if (matched) {
    return {
      countryCode: matched.code,
      local: cleaned.slice(matched.dial.length).trim(),
    };
  }
  if (compact.startsWith("+")) {
    return { countryCode: "OTHER", local: cleaned };
  }
  return { countryCode: "AE", local: cleaned };
}

type FieldErrors = Partial<
  Record<"name" | "business" | "phone" | "email" | "message", string>
>;

export function ContactForm() {
  const [mode, setMode] = useState<ContactMode>("demo");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("AE");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOT_OPTIONS[0].value);
  const [timeZone, setTimeZone] = useState(TIMEZONE_OPTIONS[0].value);
  const [enquiryType, setEnquiryType] = useState("general");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<ContactMode>("demo");
  const [sentViaWeb3Forms, setSentViaWeb3Forms] = useState(false);
  const [minDate, setMinDate] = useState("");
  const formStartedRef = useRef(false);

  const activeCountry =
    COUNTRY_DIAL_OPTIONS.find((c) => c.code === countryCode) ??
    COUNTRY_DIAL_OPTIONS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    setTimeZone(detectDefaultTimeZone());
    setMinDate(new Date().toISOString().split("T")[0] ?? "");

    const params = new URLSearchParams(window.location.search);
    const q = params.get("enquiry");
    const source = params.get("source");

    if (q === "demo" || q === "product" || (!q && source === "demo")) {
      setMode("demo");
    } else if (q && GENERAL_ENQUIRY_TYPES.some((item) => item.value === q)) {
      setMode("general");
      setEnquiryType(q);
    }

    const saved = getDemoConfig();
    if (saved) {
      const savedName = saved.name?.trim();
      const savedEmail = saved.email?.trim();
      if (savedName && savedName !== "Demo visitor") {
        setName((prev) => prev || savedName);
      }
      if (savedEmail) {
        setEmail((prev) => prev || savedEmail);
      }
      if (saved.business && saved.business !== "Your business") {
        setBusiness((prev) => prev || saved.business);
      }
      if (saved.phone) {
        const parsed = splitSavedPhone(saved.phone);
        setCountryCode(parsed.countryCode);
        setPhone((prev) => prev || parsed.local);
      }
    }
  }, []);

  const trackFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent("contact_form_start", { form_mode: mode });
  };

  const clearFieldError = (key: keyof FieldErrors) => {
    setError("");
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const selectedLabel =
    GENERAL_ENQUIRY_TYPES.find((e) => e.value === enquiryType)?.label ??
    "General Enquiry";

  const mailtoHref = `mailto:${TEVVIT_BRAND.email}?subject=${encodeURIComponent(
    mode === "demo"
      ? `[Tevvit Personalized Demo] ${business || "Demo Request"}`
      : `[Tevvit Web] ${selectedLabel}${business ? ` — ${business}` : ""}`
  )}&body=${encodeURIComponent(
    mode === "demo"
      ? `Business: ${business}\nPhone: ${phone}\nPreferred Date: ${preferredDate || "Flexible"}\nPreferred Time: ${preferredTime}\nTime Zone: ${timeZone}\nName: ${name || "Not provided"}\nEmail: ${email || "Not provided"}\n\n${message}`
      : `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nBusiness: ${business || "Not provided"}\nEnquiry Type: ${selectedLabel}\n\n${message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (mode === "demo") {
      const bizCheck = validateBusinessName(business);
      const phoneCheck = validateDemoPhone(phone, countryCode);
      const emailCheck = validateOptionalEmail(email);

      const nextErrors: FieldErrors = {};
      if (!bizCheck.valid) nextErrors.business = bizCheck.error;
      if (!phoneCheck.valid) nextErrors.phone = phoneCheck.error;
      if (!emailCheck.valid) nextErrors.email = emailCheck.error;
      setFieldErrors(nextErrors);

      if (!bizCheck.valid || !phoneCheck.valid || !emailCheck.valid) {
        setError("Please check the highlighted fields before submitting.");
        return;
      }

      if (botcheck.trim()) {
        setSubmittedMode("demo");
        setSentViaWeb3Forms(true);
        setSubmitted(true);
        return;
      }

      if (!accessKey) {
        setSubmittedMode("demo");
        setSentViaWeb3Forms(false);
        setSubmitted(true);
        trackEvent("generate_lead", {
          lead_source: "personalized_demo",
          delivery: "mailto_fallback",
          has_email: Boolean(emailCheck.value),
          has_preferred_date: Boolean(preferredDate),
        });
        return;
      }

      setIsSubmitting(true);
      try {
        const payload = buildPersonalizedDemoPayload({
          accessKey,
          business: bizCheck.value,
          phoneFormatted: phoneCheck.formatted,
          preferredDate,
          preferredTime,
          timeZone,
          name,
          email: emailCheck.value,
          notes: message,
          timestamp: new Date().toISOString(),
        });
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
          throw new Error(result.message || "Submission failed.");
        }
        setSubmittedMode("demo");
        setSentViaWeb3Forms(true);
        setSubmitted(true);
        trackEvent("generate_lead", {
          lead_source: "personalized_demo",
          delivery: "web3forms",
          has_email: Boolean(emailCheck.value),
          has_preferred_date: Boolean(preferredDate),
        });
      } catch {
        setError(
          "We could not send your demo request right now. Please try again or message us directly on WhatsApp."
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // General / Support / Partnership mode
    const trimmedName = name.trim();
    const emailCheck = validateOptionalEmail(email);
    const trimmedMessage = message.trim();
    const phoneCheck = phone.trim()
      ? validateDemoPhone(phone, countryCode)
      : { valid: true, formatted: "", e164: "", error: undefined };

    const nextErrors: FieldErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !emailCheck.valid) {
      nextErrors.email = emailCheck.error || "Please enter a valid email address.";
    }
    if (!phoneCheck.valid) {
      nextErrors.phone = phoneCheck.error;
    }
    if (trimmedMessage.length < 5) {
      nextErrors.message = "Please enter a short message so we know how to help.";
    }
    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setError("Please check the highlighted fields before sending.");
      return;
    }

    if (botcheck.trim()) {
      setSubmittedMode("general");
      setSentViaWeb3Forms(true);
      setSubmitted(true);
      return;
    }

    if (!accessKey) {
      setSubmittedMode("general");
      setSentViaWeb3Forms(false);
      setSubmitted(true);
      trackEvent("generate_lead", {
        lead_source: "contact_form",
        enquiry_type: enquiryType,
        delivery: "mailto_fallback",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = buildGeneralContactPayload({
        accessKey,
        name: trimmedName,
        email: emailCheck.value,
        phoneFormatted: phoneCheck.formatted,
        company: business,
        enquiryLabel: selectedLabel,
        message: trimmedMessage,
        timestamp: new Date().toISOString(),
      });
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
        throw new Error(result.message || "Submission failed.");
      }
      setSubmittedMode("general");
      setSentViaWeb3Forms(true);
      setSubmitted(true);
      trackEvent("generate_lead", {
        lead_source: "contact_form",
        enquiry_type: enquiryType,
        delivery: "web3forms",
      });
    } catch {
      setError(
        "We could not send your message right now. Please try again or reach us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#4F46E5]/30 bg-white p-8 sm:p-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h2 className="mt-5 text-[24px] font-bold tracking-[-0.025em] text-[#101828]">
          {submittedMode === "demo"
            ? sentViaWeb3Forms
              ? "Your personalized demo request is in."
              : "Your demo request is ready to send."
            : sentViaWeb3Forms
            ? "Thank you — your message has been sent."
            : "Your message is ready to send."}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#475467]">
          {submittedMode === "demo" ? (
            <>
              Our team will confirm your preferred schedule via WhatsApp or
              phone shortly. Need an immediate answer? Message us directly on{" "}
              <a
                href={TEVVIT_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_action", {
                    channel: "whatsapp",
                    location: "contact_confirmation",
                  })
                }
                className="font-semibold text-[#4F46E5] underline"
              >
                WhatsApp ({TEVVIT_BRAND.phone})
              </a>
              .
            </>
          ) : sentViaWeb3Forms ? (
            <>
              We&apos;ve received your enquiry and will respond to{" "}
              <strong className="font-semibold text-[#101828]">{email}</strong>{" "}
              shortly. You can also reach us directly at{" "}
              <a
                href={`mailto:${TEVVIT_BRAND.email}`}
                className="font-medium text-[#4F46E5] underline"
              >
                {TEVVIT_BRAND.email}
              </a>
              .
            </>
          ) : (
            <>
              Click below to open your email client with your message
              pre-filled for{" "}
              <a
                href={`mailto:${TEVVIT_BRAND.email}`}
                className="font-medium text-[#4F46E5] underline"
              >
                {TEVVIT_BRAND.email}
              </a>
              .
            </>
          )}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {!sentViaWeb3Forms && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#4338CA]"
            >
              <Mail className="h-4 w-4" />
              <span>Open in Email Client</span>
            </a>
          )}
          <a
            href={TEVVIT_BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("contact_action", {
                channel: "whatsapp",
                location: "contact_confirmation_btn",
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#075E54] px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#064E46]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Message on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              if (sentViaWeb3Forms) {
                setMessage("");
              }
            }}
            className="cursor-pointer rounded-full border border-[#E2E8F0] px-6 py-3.5 text-[14px] font-medium text-[#101828] transition-colors hover:border-[#101828]"
          >
            {sentViaWeb3Forms ? "Send another request" : "Edit details"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onFocus={trackFormStart}
      onSubmit={handleSubmit}
      className="border border-[#E2E8F0] bg-white p-7 sm:p-10"
    >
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

      {/* Mode Switcher: Personalized Demo vs General Enquiry */}
      <div
        role="tablist"
        aria-label="Contact request type"
        className="mb-7 grid grid-cols-1 gap-2 border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 sm:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "demo"}
          onClick={() => {
            setMode("demo");
            setFieldErrors({});
            setError("");
          }}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
            mode === "demo"
              ? "bg-[#4F46E5] text-white shadow-xs"
              : "text-[#475467] hover:bg-white hover:text-[#101828]"
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Request a Personalized Demo</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "general"}
          onClick={() => {
            setMode("general");
            setFieldErrors({});
            setError("");
          }}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
            mode === "general"
              ? "bg-[#101828] text-white shadow-xs"
              : "text-[#475467] hover:bg-white hover:text-[#101828]"
          }`}
        >
          <Mail className="h-4 w-4" />
          <span>General Enquiry &amp; Support</span>
        </button>
      </div>

      {mode === "demo" ? (
        <div className="space-y-6">
          <div className="border-l-2 border-[#4F46E5] bg-[#F8FAFC] px-4 py-3 text-[13.5px] leading-[1.6] text-[#475467]">
            <strong className="font-semibold text-[#101828]">
              Live walkthrough for your shop:
            </strong>{" "}
            share your business name, phone number, and preferred time. Our team
            will confirm the schedule via WhatsApp or phone — no email required.
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Business Name * */}
            <div className="sm:col-span-2">
              <label
                htmlFor="demo-req-business"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Business name <span className="text-[#4F46E5]">*</span>
              </label>
              <input
                id="demo-req-business"
                type="text"
                required
                autoComplete="organization"
                value={business}
                onChange={(e) => {
                  setBusiness(e.target.value);
                  clearFieldError("business");
                }}
                placeholder="e.g. Al Madina Mobile & Electronics Care"
                aria-invalid={Boolean(fieldErrors.business)}
                className={`mt-2 w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                  fieldErrors.business
                    ? "border-red-400 focus:border-red-500"
                    : "border-[#CBD5E1] focus:border-[#4F46E5]"
                }`}
              />
              {fieldErrors.business && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                  {fieldErrors.business}
                </p>
              )}
            </div>

            {/* Phone / WhatsApp with Country Code * */}
            <div className="sm:col-span-2">
              <label
                htmlFor="demo-req-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Phone / WhatsApp number{" "}
                <span className="text-[#4F46E5]">*</span>
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-[185px_1fr]">
                <CustomSelect
                  ariaLabel="Country dialing code"
                  variant="website"
                  surface="offwhite"
                  value={countryCode}
                  options={COUNTRY_DIAL_OPTIONS.map((c) => ({
                    value: c.code,
                    label: c.label,
                  }))}
                  onChange={(val) => {
                    setCountryCode(val);
                    clearFieldError("phone");
                  }}
                />
                <input
                  id="demo-req-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearFieldError("phone");
                  }}
                  placeholder={activeCountry.placeholder}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className={`w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                    fieldErrors.phone
                      ? "border-red-400 focus:border-red-500"
                      : "border-[#CBD5E1] focus:border-[#4F46E5]"
                  }`}
                />
              </div>
              {fieldErrors.phone && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            {/* Preferred Date (optional) */}
            <div>
              <label
                htmlFor="demo-req-date"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Preferred date{" "}
                <span className="text-[#667085]">(optional)</span>
              </label>
              <input
                id="demo-req-date"
                type="date"
                min={minDate}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-2 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[14.5px] text-[#101828] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Preferred Time (optional) */}
            <div>
              <label
                htmlFor="demo-req-time"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Preferred time{" "}
                <span className="text-[#667085]">(optional)</span>
              </label>
              <CustomSelect
                id="demo-req-time"
                ariaLabel="Preferred time slot"
                variant="website"
                surface="offwhite"
                value={preferredTime}
                options={TIME_SLOT_OPTIONS}
                onChange={setPreferredTime}
                className="mt-2"
              />
            </div>

            {/* Time Zone */}
            <div className="sm:col-span-2">
              <label
                htmlFor="demo-req-tz"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Time zone
              </label>
              <CustomSelect
                id="demo-req-tz"
                ariaLabel="Time zone"
                variant="website"
                surface="offwhite"
                value={timeZone}
                options={TIMEZONE_OPTIONS}
                onChange={setTimeZone}
                className="mt-2"
              />
            </div>

            {/* Optional Name */}
            <div>
              <label
                htmlFor="demo-req-name"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Your name <span className="text-[#667085]">(optional)</span>
              </label>
              <input
                id="demo-req-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Optional Email */}
            <div>
              <label
                htmlFor="demo-req-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Email <span className="text-[#667085]">(optional)</span>
              </label>
              <input
                id="demo-req-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                placeholder="you@company.com"
                aria-invalid={Boolean(fieldErrors.email)}
                className={`mt-2 w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                  fieldErrors.email
                    ? "border-red-400 focus:border-red-500"
                    : "border-[#CBD5E1] focus:border-[#4F46E5]"
                }`}
              />
              {fieldErrors.email && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* Optional Notes */}
            <div className="sm:col-span-2">
              <label
                htmlFor="demo-req-notes"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
              >
                Notes <span className="text-[#667085]">(optional)</span>
              </label>
              <textarea
                id="demo-req-notes"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Optional — e.g. mobile repair shop, number of branches, or specific questions..."
                className="mt-2 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[14.5px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Name <span className="text-[#4F46E5]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearFieldError("name");
              }}
              placeholder="Your full name"
              aria-invalid={Boolean(fieldErrors.name)}
              className={`mt-2 w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                fieldErrors.name
                  ? "border-red-400 focus:border-red-500"
                  : "border-[#CBD5E1] focus:border-[#4F46E5]"
              }`}
            />
            {fieldErrors.name && (
              <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Email address <span className="text-[#4F46E5]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder="you@company.com"
              aria-invalid={Boolean(fieldErrors.email)}
              className={`mt-2 w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                fieldErrors.email
                  ? "border-red-400 focus:border-red-500"
                  : "border-[#CBD5E1] focus:border-[#4F46E5]"
              }`}
            />
            {fieldErrors.email && (
              <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-phone"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Phone / WhatsApp{" "}
              <span className="text-[#667085]">(optional)</span>
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-[185px_1fr]">
              <CustomSelect
                ariaLabel="Country dialing code"
                variant="website"
                surface="offwhite"
                value={countryCode}
                options={COUNTRY_DIAL_OPTIONS.map((c) => ({
                  value: c.code,
                  label: c.label,
                }))}
                onChange={(val) => {
                  setCountryCode(val);
                  clearFieldError("phone");
                }}
              />
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearFieldError("phone");
                }}
                placeholder={activeCountry.placeholder}
                aria-invalid={Boolean(fieldErrors.phone)}
                className={`w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                  fieldErrors.phone
                    ? "border-red-400 focus:border-red-500"
                    : "border-[#CBD5E1] focus:border-[#4F46E5]"
                }`}
              />
            </div>
            {fieldErrors.phone && (
              <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Business name <span className="text-[#667085]">(optional)</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="Organization name"
              className="mt-2 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-enquiry"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Enquiry type <span className="text-[#4F46E5]">*</span>
            </label>
            <CustomSelect
              id="contact-enquiry"
              ariaLabel="Enquiry type"
              variant="website"
              surface="offwhite"
              value={enquiryType}
              options={GENERAL_ENQUIRY_TYPES}
              onChange={setEnquiryType}
              className="mt-2"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
            >
              Message <span className="text-[#4F46E5]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFieldError("message");
              }}
              placeholder="Tell us how we can help..."
              aria-invalid={Boolean(fieldErrors.message)}
              className={`mt-2 w-full border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:bg-white focus:outline-none ${
                fieldErrors.message
                  ? "border-red-400 focus:border-red-500"
                  : "border-[#CBD5E1] focus:border-[#4F46E5]"
              }`}
            />
            {fieldErrors.message && (
              <p role="alert" className="mt-1.5 text-[12px] text-red-600">
                {fieldErrors.message}
              </p>
            )}
          </div>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-[1.5] text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
        <div className="space-y-1 text-[13px] text-[#667085]">
          {mode === "demo" ? (
            <p>Our team will confirm your schedule via WhatsApp or phone.</p>
          ) : (
            <p>
              Direct inbox:{" "}
              <a
                href={`mailto:${TEVVIT_BRAND.email}`}
                onClick={() =>
                  trackEvent("contact_action", {
                    channel: "email",
                    location: "contact_form_footer",
                  })
                }
                className="font-mono text-[#101828] underline hover:text-[#4F46E5]"
              >
                {TEVVIT_BRAND.email}
              </a>
            </p>
          )}
          <a
            href={TEVVIT_BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("contact_action", {
                channel: "whatsapp",
                location: "contact_form_footer",
              })
            }
            className="inline-flex items-center gap-1.5 font-semibold text-[#075E54] hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Or message us directly on WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <ArchitecturalButton
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Sending…"
            : mode === "demo"
            ? "Request personalized demo"
            : "Send message"}
        </ArchitecturalButton>
      </div>
    </form>
  );
}
