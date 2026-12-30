import type { DemoOrder, DemoStatus } from "@/lib/demoTemplates";

export type DeviceViewport = "desktop" | "tablet" | "mobile";

export type StaffSection =
  | "dashboard"
  | "orders"
  | "customers"
  | "quotations"
  | "payments"
  | "team"
  | "activity"
  | "owner";

export type DemoChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export type DemoChapter = {
  id: DemoChapterId;
  shortTitle: string;
  title: string;
  outcome: string;
  defaultSection: StaffSection;
  focusTarget: "staff" | "whatsapp" | "split" | "owner";
};

export const DEMO_CHAPTERS: DemoChapter[] = [
  {
    id: 1,
    shortTitle: "Receive",
    title: "A better way to receive service requests",
    outcome:
      "Log incoming work orders in seconds with structured customer, item, and intake details.",
    defaultSection: "dashboard",
    focusTarget: "staff",
  },
  {
    id: 2,
    shortTitle: "Inform",
    title: "Keep every customer informed",
    outcome:
      "Customers receive an automatic, branded WhatsApp confirmation the moment their request is logged.",
    defaultSection: "orders",
    focusTarget: "whatsapp",
  },
  {
    id: 3,
    shortTitle: "Approve",
    title: "Get approvals faster",
    outcome:
      "Send clear estimates directly to WhatsApp and receive instant approvals without phone tag.",
    defaultSection: "orders",
    focusTarget: "split",
  },
  {
    id: 4,
    shortTitle: "Connect",
    title: "Keep your team connected",
    outcome:
      "Staff Web works today across desktop, tablet, and mobile browsers — keeping your whole team synced without an app download.",
    defaultSection: "orders",
    focusTarget: "staff",
  },
  {
    id: 5,
    shortTitle: "Complete",
    title: "Complete services with confidence",
    outcome:
      "Notify customers when items are ready, record payment, and close the handover cleanly.",
    defaultSection: "orders",
    focusTarget: "split",
  },
  {
    id: 6,
    shortTitle: "Insights",
    title: "Understand your business",
    outcome:
      "Every completed order updates revenue, service volume, and team visibility in real time.",
    defaultSection: "owner",
    focusTarget: "owner",
  },
];

export type DemoMetrics = {
  total: number;
  active: number;
  newlyReceived: number;
  inProgress: number;
  pendingApprovals: number;
  readyForCollection: number;
  completed: number;
  revenue: number;
  outstanding: number;
};

export type CoachMarkConfig = {
  id: string;
  chapterId: DemoChapterId;
  stepLabel?: string;
  canGoBack?: boolean;
  title: string;
  actionHint: string;
  benefit: string;
  targetSelector: string;
  placement: "right" | "left" | "bottom" | "top";
};

export function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return "TV";
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function getStatusMeta(status: DemoStatus): {
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  switch (status) {
    case "NEW":
      return {
        label: "Newly Received",
        badgeClass: "bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]",
        dotClass: "bg-[#4F46E5]",
      };
    case "QUOTED":
      return {
        label: "Awaiting Approval",
        badgeClass: "bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]",
        dotClass: "bg-[#D97706]",
      };
    case "IN_PROGRESS":
      return {
        label: "In Progress",
        badgeClass: "bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD]",
        dotClass: "bg-[#0284C7]",
      };
    case "READY":
      return {
        label: "Ready for Collection",
        badgeClass: "bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0]",
        dotClass: "bg-[#059669]",
      };
    case "COMPLETED":
      return {
        label: "Completed",
        badgeClass: "bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1]",
        dotClass: "bg-[#475569]",
      };
  }
}

export function getPaymentMeta(order: DemoOrder): {
  label: string;
  badgeClass: string;
} {
  if (order.paid) {
    return {
      label: "Paid",
      badgeClass: "bg-[#ECFDF3] text-[#067647] border border-[#ABEFC6]",
    };
  }
  if (order.status === "READY") {
    return {
      label: "Balance Due",
      badgeClass: "bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]",
    };
  }
  if (order.quoteState === "SENT" || order.quoteState === "APPROVED") {
    return {
      label: "Unpaid",
      badgeClass: "bg-[#F8FAFC] text-[#475467] border border-[#E2E8F0]",
    };
  }
  return {
    label: "Pending Quote",
    badgeClass: "bg-[#F8FAFC] text-[#667085] border border-[#E2E8F0]",
  };
}
