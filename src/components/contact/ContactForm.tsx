"use client";

import React, { useEffect, useState } from "react";
import { TEVVIT_BRAND } from "@/lib/tokens";
import { getDemoConfig } from "@/lib/demoSession";
import { trackEvent } from "@/lib/analytics";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CheckCircle2, Mail } from "lucide-react";

const ENQUIRY_TYPES = [
  { value: "general", label: "General Enquiry" },
  { value: "product", label: "Product Information (Service Operations Platform)" },
  { value: "support", label: "Support & Account Assistance" },
  { value: "partnership", label: "Partnerships & Collaboration" },
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [enquiryType, setEnquiryType] = useState("general");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sentViaWeb3Forms, setSentViaWeb3Forms] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("enquiry");
    if (q && ENQUIRY_TYPES.some((item) => item.value === q)) {
      setEnquiryType(q);
    }
    const saved = getDemoConfig();
    if (saved) {
      if (saved.name && saved.name !== "Demo visitor") {
        setName((prev) => prev || saved.name);
      }
      if (saved.email) setEmail((prev) => prev || saved.email);
      if (saved.business && saved.business !== "Your business") {
        setCompany((prev) => prev || saved.business);
      }
      if (params.get("source") === "demo") {
        setMessage(
          (prev) =>
            prev ||
            `I just explored the Tevvit interactive demo for ${saved.business} (${saved.industry}) and would like to schedule a personalized product demonstration.`
        );
      }
    }
  }, []);

  const selectedLabel =
    ENQUIRY_TYPES.find((e) => e.value === enquiryType)?.label ??
    "General Enquiry";

  const mailtoHref = `mailto:${TEVVIT_BRAND.email}?subject=${encodeURIComponent(
    `[Tevvit Web] ${selectedLabel}${company ? ` — ${company}` : ""}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\nEnquiry Type: ${selectedLabel}\n\n${message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    if (botcheck.trim()) {
      setSentViaWeb3Forms(true);
      setSubmitted(true);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail.includes("@") || !trimmedMessage) {
      setError("Please fill in your name, a valid email address, and your message.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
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
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Tevvit Contact] ${selectedLabel}${company.trim() ? ` — ${company.trim()}` : ""}`,
          from_name: "Tevvit Website Contact Form",
          replyto: trimmedEmail,
          name: trimmedName,
          email: trimmedEmail,
          company: company.trim() || "Not provided",
          enquiry_type: selectedLabel,
          message: trimmedMessage,
          submitted_at: new Date().toISOString(),
          lead_source: "Official Website — Contact Page",
          botcheck: "",
        }),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }
      setSentViaWeb3Forms(true);
      setSubmitted(true);
      trackEvent("generate_lead", {
        lead_source: "contact_form",
        enquiry_type: enquiryType,
        delivery: "web3forms",
      });
    } catch {
      setError(
        "We could not send your message right now. Please try again or email us directly."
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
          {sentViaWeb3Forms
            ? "Thank you — your message has been sent."
            : "Your message is ready to send."}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#475467]">
          {sentViaWeb3Forms ? (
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
            {sentViaWeb3Forms ? "Send another message" : "Edit message"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
          />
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#475467]"
          >
            Company name <span className="text-[#667085]">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="mt-2.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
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
            options={ENQUIRY_TYPES}
            onChange={setEnquiryType}
            className="mt-2.5"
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
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you're looking to explore or how we can help..."
            className="mt-2.5 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#101828] placeholder:text-[#667085]/70 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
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

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
        <p className="text-[13px] text-[#667085]">
          Direct inbox:{" "}
          <a
            href={`mailto:${TEVVIT_BRAND.email}`}
            className="font-mono text-[#101828] underline hover:text-[#4F46E5]"
          >
            {TEVVIT_BRAND.email}
          </a>
        </p>

        <ArchitecturalButton
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending message…" : "Send message"}
        </ArchitecturalButton>
      </div>
    </form>
  );
}
