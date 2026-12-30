import type { DemoIndustry } from "./demoSession";

export interface DemoLeadPayloadInput {
  accessKey: string;
  business: string;
  phoneFormatted: string;
  email?: string;
  industry: DemoIndustry;
  timestamp: string;
}

export function buildDemoLeadPayload(
  input: DemoLeadPayloadInput
): Record<string, string> {
  const cleanEmail = input.email?.trim() || "";
  const payload: Record<string, string> = {
    access_key: input.accessKey,
    subject: `New Tevvit Interactive Demo Lead — ${input.business}`,
    from_name: "Tevvit Interactive Demo",
    name: input.business,
    business_name: input.business,
    phone: input.phoneFormatted,
    email: cleanEmail || "Not provided",
    industry: input.industry,
    registration_timestamp: input.timestamp,
    lead_source: "Official Website — Interactive Demo",
    botcheck: "",
  };
  if (cleanEmail) {
    payload.replyto = cleanEmail;
  }
  return payload;
}

export interface PersonalizedDemoPayloadInput {
  accessKey: string;
  business: string;
  phoneFormatted: string;
  preferredDate?: string;
  preferredTime?: string;
  timeZone: string;
  name?: string;
  email?: string;
  notes?: string;
  timestamp: string;
}

export function buildPersonalizedDemoPayload(
  input: PersonalizedDemoPayloadInput
): Record<string, string> {
  const cleanName = input.name?.trim() || "";
  const cleanEmail = input.email?.trim() || "";
  const cleanNotes = input.notes?.trim() || "";
  const scheduleParts = [
    input.preferredDate?.trim() || "Flexible date",
    input.preferredTime?.trim() || "Anytime",
    input.timeZone,
  ].join(" · ");

  const payload: Record<string, string> = {
    access_key: input.accessKey,
    subject: `[Tevvit Personalized Demo] ${input.business} — ${input.phoneFormatted}`,
    from_name: "Tevvit Personalized Demo Request",
    enquiry_category: "Personalized Demo Request",
    name: cleanName || input.business,
    business_name: input.business,
    phone: input.phoneFormatted,
    email: cleanEmail || "Not provided",
    preferred_schedule: scheduleParts,
    preferred_date: input.preferredDate?.trim() || "Flexible",
    preferred_time: input.preferredTime?.trim() || "Anytime",
    time_zone: input.timeZone,
    message:
      cleanNotes ||
      `Personalized demo requested for ${input.business}. Preferred schedule: ${scheduleParts}.`,
    submitted_at: input.timestamp,
    lead_source: "Official Website — Personalized Demo Request",
    botcheck: "",
  };
  if (cleanEmail) {
    payload.replyto = cleanEmail;
  }
  return payload;
}

export interface GeneralContactPayloadInput {
  accessKey: string;
  name: string;
  email: string;
  phoneFormatted?: string;
  company?: string;
  enquiryLabel: string;
  message: string;
  timestamp: string;
}

export function buildGeneralContactPayload(
  input: GeneralContactPayloadInput
): Record<string, string> {
  const cleanCompany = input.company?.trim() || "";
  const cleanPhone = input.phoneFormatted?.trim() || "";
  const payload: Record<string, string> = {
    access_key: input.accessKey,
    subject: `[Tevvit Contact] ${input.enquiryLabel}${
      cleanCompany ? ` — ${cleanCompany}` : ""
    }`,
    from_name: "Tevvit Website Contact Form",
    enquiry_category: input.enquiryLabel,
    replyto: input.email,
    name: input.name,
    email: input.email,
    phone: cleanPhone || "Not provided",
    company: cleanCompany || "Not provided",
    enquiry_type: input.enquiryLabel,
    message: input.message,
    submitted_at: input.timestamp,
    lead_source: "Official Website — Contact Page",
    botcheck: "",
  };
  return payload;
}
