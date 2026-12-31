import type { DemoOrder, DemoStatus } from "@/lib/demoTemplates";

export type DeviceViewport = "desktop" | "tablet" | "mobile";

/** Pages of Tevvit Workspace, and of the separate owner app, Tevvit Business. */
export type StaffSection =
  | "dashboard"
  | "orders"
  | "customers"
  | "more"
  | "owner"
  | "owner-team"
  | "owner-customers"
  | "owner-branding";

export const isOwnerSection = (section: StaffSection) =>
  section.startsWith("owner");

/** Colors to try for the shop. White text is easy to read on each "main" color. */
export const SHOP_COLORS = [
  {
    name: "Indigo",
    main: "#4F46E5",
    dark: "#4338CA",
    soft: "#EEF2FF",
    light: "#C7D2FE",
  },
  {
    name: "Blue",
    main: "#1D4ED8",
    dark: "#1E40AF",
    soft: "#EFF6FF",
    light: "#BFDBFE",
  },
  {
    name: "Teal",
    main: "#0F766E",
    dark: "#115E59",
    soft: "#F0FDFA",
    light: "#99F6E4",
  },
  {
    name: "Orange",
    main: "#C2410C",
    dark: "#9A3412",
    soft: "#FFF7ED",
    light: "#FED7AA",
  },
  {
    name: "Red",
    main: "#BE123C",
    dark: "#9F1239",
    soft: "#FFF1F2",
    light: "#FECDD3",
  },
  {
    name: "Gray",
    main: "#334155",
    dark: "#1E293B",
    soft: "#F1F5F9",
    light: "#CBD5E1",
  },
];

/** The look of the shop's apps. It lives only in this browser tab. */
export type ShopBrand = {
  color: (typeof SHOP_COLORS)[number];
  /** Address of a picture on the visitor's device. */
  logo: string | null;
};

export const DEFAULT_BRAND: ShopBrand = { color: SHOP_COLORS[0], logo: null };

export type OrderTab =
  | "overview"
  | "estimate"
  | "payments"
  | "handover"
  | "timeline";

export type DemoChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export type DemoChapter = {
  id: DemoChapterId;
  shortTitle: string;
  title: string;
  outcome: string;
};

export const DEMO_CHAPTERS: DemoChapter[] = [
  {
    id: 1,
    shortTitle: "Receive",
    title: "A better way to receive service requests",
    outcome: "Book in an item in four short steps.",
  },
  {
    id: 2,
    shortTitle: "Inform",
    title: "Keep every customer informed",
    outcome: "The customer gets a WhatsApp message as soon as the order is saved.",
  },
  {
    id: 3,
    shortTitle: "Approve",
    title: "Get approvals faster",
    outcome: "Send the price and get a yes on WhatsApp, without a phone call.",
  },
  {
    id: 4,
    shortTitle: "Connect",
    title: "Keep your team connected",
    outcome: "The same order on a computer, tablet or phone, in the browser.",
  },
  {
    id: 5,
    shortTitle: "Complete",
    title: "Complete services with confidence",
    outcome: "Take the payment and hand the item over with one tap.",
  },
  {
    id: 6,
    shortTitle: "Insights",
    title: "Understand your business",
    outcome: "Owners see money collected and open orders at any time.",
  },
];

/** The part of the story an existing order is in. */
export const CHAPTER_OF_STATUS: Record<DemoStatus, DemoChapterId> = {
  NEW: 3,
  QUOTED: 3,
  IN_PROGRESS: 4,
  READY: 5,
  COMPLETED: 5,
};

export type DemoMetrics = {
  active: number;
  pendingApprovals: number;
  readyForCollection: number;
  late: number;
  collectedToday: number;
  paymentsToday: number;
  outstanding: number;
  outstandingOrders: number;
};

export type GuideStep = {
  /** What to do now, in one short sentence. */
  hint: string;
  targetSelector: string;
  /** Shows a small "Tap here" next to the target. Leave out when there is nothing to tap. */
  tap?: boolean;
};

export function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return "TV";
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export type Tone =
  | "info"
  | "warning"
  | "success"
  | "danger"
  | "neutral"
  | "indigo";

export const STATUS_META: Record<DemoStatus, { label: string; tone: Tone }> = {
  NEW: { label: "Received", tone: "info" },
  QUOTED: { label: "Awaiting Approval", tone: "warning" },
  IN_PROGRESS: { label: "In Progress", tone: "indigo" },
  READY: { label: "Ready for Collection", tone: "success" },
  COMPLETED: { label: "Delivered", tone: "success" },
};

export function getPaymentMeta(order: DemoOrder): {
  label: string;
  tone: Tone;
} {
  return order.paid
    ? { label: "Paid", tone: "success" }
    : { label: "Unpaid", tone: "danger" };
}

/** The price the customer said yes to, or 0 while nothing is agreed. */
export function agreedAmount(order: DemoOrder): number {
  return order.quoteState === "APPROVED" ? order.amount : 0;
}

/** The part of the order a person most likely wants to see first. */
export function openingTab(order: DemoOrder): OrderTab {
  if (order.status === "QUOTED") return "estimate";
  if (order.status === "READY") return "handover";
  return "overview";
}
