"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Monitor, X } from "lucide-react";
import { TevvitLogo } from "@/components/brand/TevvitLogo";
import { formatAed } from "@/lib/currency";
import { getDemoConfig, type DemoConfig } from "@/lib/demoSession";
import { trackEvent } from "@/lib/analytics";
import {
  getIndustryTemplate,
  type DemoActivityEvent,
  type DemoOrder,
  type IndustryTemplate,
} from "@/lib/demoTemplates";
import {
  DEMO_CHAPTERS,
  type CoachMarkConfig,
  type DemoChapterId,
  type DemoMetrics,
  type DeviceViewport,
  type StaffSection,
} from "./demoTypes";
import { StaffWebWorkspace } from "./StaffWebWorkspace";
import { CustomerWhatsAppPanel } from "./CustomerWhatsAppPanel";
import {
  WorkOrderIntakeModal,
  type IntakeDraft,
} from "./WorkOrderIntakeModal";
import { NativeFlutterPreview } from "./NativeFlutterPreview";
import { CoachMarkOverlay } from "./CoachMarkOverlay";
import { ConclusionOverlay } from "./ConclusionOverlay";
import { PresentationControlDock } from "./PresentationControlDock";

const DEFAULT_CONFIG: DemoConfig = {
  name: "",
  email: "",
  phone: "",
  business: "Al Madina Service Center",
  industry: "Electronics repair",
};

type StageComposition =
  | "staff-hero"
  | "phone-focus"
  | "split"
  | "owner-hero";

function buildDefaultDraft(template: IndustryTemplate): IntakeDraft {
  // Never expose personal visitor contact details inside simulated fictional customer records
  return { ...template.sampleDraft };
}

export function InteractiveDemoExperience() {
  const router = useRouter();
  const playerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [config, setConfig] = useState<DemoConfig>(DEFAULT_CONFIG);
  const template = useMemo(
    () => getIndustryTemplate(config.industry),
    [config.industry]
  );
  const defaultDraft = useMemo(() => buildDefaultDraft(template), [template]);

  // Player & Presentation State
  const [chapterId, setChapterId] = useState<DemoChapterId>(1);
  const [viewport, setViewport] = useState<DeviceViewport>("desktop");
  const [staffSection, setStaffSection] = useState<StaffSection>("dashboard");
  const [compactStageTab, setCompactStageTab] = useState<"staff" | "whatsapp">(
    "staff"
  );
  const [guideEnabled, setGuideEnabled] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  // Operational Simulation State (Strictly browser-local)
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    getIndustryTemplate(DEFAULT_CONFIG.industry).seedOrders
  );
  const [activities, setActivities] = useState<DemoActivityEvent[]>(() =>
    getIndustryTemplate(DEFAULT_CONFIG.industry).seedActivities
  );
  const [selectedId, setSelectedId] = useState<string>(
    () => getIndustryTemplate(DEFAULT_CONFIG.industry).seedOrders[0].id
  );
  const [quoteAmount, setQuoteAmount] = useState<number | null>(
    () => getIndustryTemplate(DEFAULT_CONFIG.industry).seedOrders[0].amount
  );
  const [demoCompletedCount, setDemoCompletedCount] = useState(0);

  // Overlays & Micro-feedback
  const [showCreate, setShowCreate] = useState(false);
  const [showNativeApp, setShowNativeApp] = useState(false);
  const [showConclusion, setShowConclusion] = useState(false);
  const [whatsappPulse, setWhatsappPulse] = useState(false);
  const [toast, setToast] = useState("");
  const [draft, setDraft] = useState<IntakeDraft>(() =>
    buildDefaultDraft(getIndustryTemplate(DEFAULT_CONFIG.industry))
  );

  const toastTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const launchTrackedRef = useRef(false);

  // Hydrate personalized visitor config from sessionStorage & track demo_launch once
  useEffect(() => {
    const saved = getDemoConfig();
    if (saved) {
      setConfig(saved);
      const nextTemplate = getIndustryTemplate(saved.industry);
      setOrders(nextTemplate.seedOrders);
      setActivities(nextTemplate.seedActivities);
      setSelectedId(nextTemplate.seedOrders[0].id);
      setQuoteAmount(
        nextTemplate.seedOrders[0].amount || nextTemplate.defaultQuoteAmount
      );
      setDraft(buildDefaultDraft(nextTemplate));
    }
    if (!launchTrackedRef.current) {
      launchTrackedRef.current = true;
      trackEvent("demo_launch", {
        industry: saved?.industry ?? DEFAULT_CONFIG.industry,
        entry_source: saved ? "registered" : "direct",
      });
    }
  }, []);

  // Track responsive screen width so coach marks never target hidden dock controls
  useEffect(() => {
    const syncViewportWidth = () => {
      setIsMobileScreen(window.innerWidth < 768);
    };
    syncViewportWidth();
    window.addEventListener("resize", syncViewportWidth);
    return () => window.removeEventListener("resize", syncViewportWidth);
  }, []);

  // Keyboard & fullscreen listener
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowCreate(false);
        setShowNativeApp(false);
        setShowConclusion(false);
      }
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (toastTimerRef.current !== null)
        window.clearTimeout(toastTimerRef.current);
      if (pulseTimerRef.current !== null)
        window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];
  const currentChapter =
    DEMO_CHAPTERS.find((c) => c.id === chapterId) ?? DEMO_CHAPTERS[0];

  const selectedAmount = selected?.amount;
  const selectedOrderId = selected?.id;
  useEffect(() => {
    if (selectedOrderId) {
      setQuoteAmount(
        selectedAmount && selectedAmount > 0
          ? selectedAmount
          : template.defaultQuoteAmount
      );
    }
  }, [selectedOrderId, selectedAmount, template.defaultQuoteAmount]);

  const metrics: DemoMetrics = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== "COMPLETED");
    return {
      total: orders.length,
      active: activeOrders.length,
      newlyReceived: orders.filter((o) => o.status === "NEW").length,
      inProgress: orders.filter((o) => o.status === "IN_PROGRESS").length,
      pendingApprovals: orders.filter((o) => o.quoteState === "SENT").length,
      readyForCollection: orders.filter((o) => o.status === "READY").length,
      completed: orders.filter((o) => o.status === "COMPLETED").length,
      revenue: orders
        .filter((o) => o.paid)
        .reduce((sum, o) => sum + o.amount, 0),
      // Only approved active orders represent true balance due (matching real Tevvit Business)
      outstanding: orders
        .filter(
          (o) =>
            !o.paid &&
            o.status !== "COMPLETED" &&
            o.quoteState === "APPROVED"
        )
        .reduce((sum, o) => sum + o.amount, 0),
    };
  }, [orders]);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null)
      window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast("");
      toastTimerRef.current = null;
    }, 3600);
  };

  const triggerWhatsAppPulse = () => {
    setWhatsappPulse(true);
    if (pulseTimerRef.current !== null)
      window.clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = window.setTimeout(() => {
      setWhatsappPulse(false);
      pulseTimerRef.current = null;
    }, 1800);
  };

  const pushActivity = (
    orderId: string,
    title: string,
    detail: string,
    channel: DemoActivityEvent["channel"]
  ) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        orderId,
        title,
        detail,
        time: "Just now",
        channel,
      },
      ...prev,
    ]);
  };

  const updateOrderById = (orderId: string, patch: Partial<DemoOrder>) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? { ...order, ...patch, updatedAt: "Just now" }
          : order
      )
    );
  };

  /** Focus the Customer Phone panel safely from any section (including Owner Overview). */
  const focusCustomerPhone = (targetOrderId?: string) => {
    setIsPlaying(false);
    if (staffSection === "owner") {
      setStaffSection("orders");
      if (chapterId === 6) setChapterId(3);
    }

    if (targetOrderId) {
      setSelectedId(targetOrderId);
    } else if (selected.quoteState !== "SENT") {
      // Clicking the Bell / Customer Phone badge jumps directly to an order awaiting approval
      const pending = orders.find((o) => o.quoteState === "SENT");
      if (pending) {
        setSelectedId(pending.id);
      }
    }

    setCompactStageTab("whatsapp");
    triggerWhatsAppPulse();
  };

  /* ------------------------------------------------------------------------ */
  /* Chapter Navigation & Dynamic Story Composition                           */
  /* ------------------------------------------------------------------------ */

  const goToChapter = (nextId: DemoChapterId) => {
    const ch = DEMO_CHAPTERS.find((c) => c.id === nextId);
    if (!ch) return;
    setChapterId(nextId);
    setShowCreate(false);
    setShowConclusion(false);
    setStaffSection(ch.defaultSection);
    trackEvent("demo_chapter_view", {
      chapter_id: nextId,
      chapter_name: ch.shortTitle,
    });

    if (nextId === 2) {
      // Ensure Chapter 2 highlights a newly received / intake order
      const candidate =
        selected.status === "NEW"
          ? selected
          : orders.find((o) => o.status === "NEW") ?? orders[0];
      if (candidate) setSelectedId(candidate.id);
      setCompactStageTab("whatsapp");
      triggerWhatsAppPulse();
    } else if (nextId === 3) {
      const candidate =
        orders.find((o) => o.status === "NEW" || o.status === "QUOTED") ??
        selected;
      if (candidate) setSelectedId(candidate.id);
      setCompactStageTab(candidate?.status === "QUOTED" ? "whatsapp" : "staff");
    } else if (nextId === 4) {
      const candidate =
        orders.find((o) => o.status === "IN_PROGRESS") ?? selected;
      if (candidate) setSelectedId(candidate.id);
      setCompactStageTab("staff");
    } else if (nextId === 5) {
      const candidate = orders.find((o) => o.status === "READY") ?? selected;
      if (candidate) setSelectedId(candidate.id);
      setCompactStageTab("staff");
    } else {
      setCompactStageTab("staff");
    }
  };

  // Dynamic composition based on current chapter, viewport, and user tab selection.
  // Clicking "Staff Web" ALWAYS works and is never locked out by chapter state.
  const composition: StageComposition = useMemo(() => {
    if (staffSection === "owner" || chapterId === 6) return "owner-hero";
    if (viewport !== "desktop") {
      return compactStageTab === "whatsapp" ? "phone-focus" : "staff-hero";
    }
    if (compactStageTab === "whatsapp") return "phone-focus";
    if (chapterId === 1 || chapterId === 4) return "staff-hero";
    return "split";
  }, [staffSection, chapterId, viewport, compactStageTab]);

  /* ------------------------------------------------------------------------ */
  /* Simulated Operational Actions                                            */
  /* ------------------------------------------------------------------------ */

  const createOrderFromDraft = () => {
    const customer = draft.customer.trim() || defaultDraft.customer;
    const customerPhone =
      draft.customerPhone.trim() || defaultDraft.customerPhone;
    const item = draft.item.trim() || defaultDraft.item;
    const issue = draft.issue.trim() || defaultDraft.issue;

    const nextNumber = 1043 + (orders.length - template.seedOrders.length);
    const nextId = `WO-${nextNumber}`;
    const initialAmount =
      draft.amount !== undefined && draft.amount > 0 ? draft.amount : 0;

    const newOrder: DemoOrder = {
      id: nextId,
      customer,
      customerPhone,
      category: draft.category || template.categories[0],
      brand: draft.brand.trim() || "Standard",
      item,
      issue,
      technician: draft.technician || template.technicians[0].name,
      status: "NEW",
      quoteState: "NONE",
      quoteVersion: 0,
      amount: initialAmount,
      paid: false,
      whatsappEnabled: draft.whatsappEnabled,
      progressUpdatesEnabled: draft.progressUpdatesEnabled,
      createdAt: "Today, Just now",
      updatedAt: "Just now",
      priority: "Priority",
    };

    setOrders((current) => [newOrder, ...current]);
    setSelectedId(nextId);
    setQuoteAmount(initialAmount > 0 ? initialAmount : template.defaultQuoteAmount);
    setShowCreate(false);
    setDraft(defaultDraft);
    setStaffSection("orders");
    pushActivity(
      nextId,
      "New work order created",
      `${customer} (${customerPhone}) — ${item} assigned to ${newOrder.technician}.`,
      "staff"
    );
    if (newOrder.whatsappEnabled) {
      pushActivity(
        nextId,
        "WhatsApp intake confirmation",
        `Registration message delivered to ${customerPhone} (simulated).`,
        "whatsapp"
      );
      triggerWhatsAppPulse();
    }

    if (chapterId === 1) {
      setChapterId(2);
      setCompactStageTab("whatsapp");
    }
    notify(
      newOrder.whatsappEnabled
        ? `Order ${nextId} created — customer WhatsApp synced.`
        : `Order ${nextId} created (WhatsApp alerts paused).`
    );
  };

  const handleCreateOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPlaying(false);
    createOrderFromDraft();
  };

  const performAction = (
    action: string,
    targetId?: string,
    options?: { keepPlaying?: boolean }
  ) => {
    if (!options?.keepPlaying) {
      setIsPlaying(false);
    }
    const target = targetId
      ? orders.find((o) => o.id === targetId) ?? selected
      : selected;
    if (!target) return;
    if (targetId && targetId !== selectedId) {
      setSelectedId(targetId);
    }

    if (action === "send_quote") {
      const rawAmount =
        targetId && targetId !== selectedId
          ? target.amount > 0
            ? target.amount
            : template.defaultQuoteAmount
          : quoteAmount !== null && quoteAmount > 0
          ? quoteAmount
          : template.defaultQuoteAmount;
      const amt = Math.max(50, rawAmount);
      const nextVersion = target.quoteVersion + 1;
      setQuoteAmount(amt);
      updateOrderById(target.id, {
        status: "QUOTED",
        quoteState: "SENT",
        quoteVersion: nextVersion,
        amount: amt,
      });
      pushActivity(
        target.id,
        nextVersion > 1 ? `Revised quote v${nextVersion} sent` : "Quotation sent",
        target.whatsappEnabled
          ? `${formatAed(amt)} sent via WhatsApp to ${target.customer} (${target.customerPhone}).`
          : `${formatAed(amt)} estimate prepared for ${target.customer} (WhatsApp alerts off).`,
        target.whatsappEnabled ? "whatsapp" : "staff"
      );
      if (target.whatsappEnabled) {
        triggerWhatsAppPulse();
        setCompactStageTab("whatsapp");
      }
      if (chapterId < 3) setChapterId(3);
      notify(
        target.whatsappEnabled
          ? `Quotation (${formatAed(amt)}) sent to ${target.customerPhone}.`
          : `Estimate (${formatAed(amt)}) saved — record approval when customer agrees.`
      );
    } else if (action === "approve" || action === "approve_in_shop") {
      const viaShop = action === "approve_in_shop";
      updateOrderById(target.id, {
        status: "IN_PROGRESS",
        quoteState: "APPROVED",
      });
      pushActivity(
        target.id,
        viaShop ? "In-shop approval recorded" : "Customer approved quotation",
        viaShop
          ? `${target.customer} agreed to ${formatAed(target.amount)} — work started.`
          : `${target.customer} approved ${formatAed(target.amount)} on WhatsApp.`,
        viaShop ? "staff" : "whatsapp"
      );
      if (target.whatsappEnabled) triggerWhatsAppPulse();
      setCompactStageTab("staff");
      setStaffSection("orders");
      if (chapterId === 3) {
        setChapterId(4);
      }
      notify(
        viaShop
          ? "Approval recorded — work order moved to In Progress."
          : "Customer approved — Staff Web moved this order to In Progress."
      );
    } else if (action === "decline") {
      updateOrderById(target.id, {
        status: "NEW",
        quoteState: "DECLINED",
      });
      pushActivity(
        target.id,
        "Quotation declined by customer",
        `${target.customer} requested a revised estimate.`,
        "whatsapp"
      );
      triggerWhatsAppPulse();
      setCompactStageTab("staff");
      setStaffSection("orders");
      notify("Quotation declined — adjust the estimate and resend.");
    } else if (action === "mark_ready") {
      updateOrderById(target.id, { status: "READY" });
      pushActivity(
        target.id,
        target.whatsappEnabled
          ? "Ready for collection alert"
          : "Marked ready for collection",
        target.whatsappEnabled
          ? `Pickup notification sent to ${target.customer} (${target.customerPhone}).`
          : `${target.item} marked ready for pickup (WhatsApp alerts off).`,
        target.whatsappEnabled ? "whatsapp" : "staff"
      );
      if (target.whatsappEnabled) triggerWhatsAppPulse();
      if (chapterId === 4) {
        setChapterId(5);
      }
      notify(
        target.whatsappEnabled
          ? `Ready-for-pickup alert sent to ${target.customerPhone}.`
          : `${target.id} marked ready for pickup.`
      );
    } else if (action === "record_payment") {
      updateOrderById(target.id, { paid: true });
      pushActivity(
        target.id,
        "Simulated payment recorded",
        `${formatAed(target.amount)} collected for ${target.item}.`,
        "payment"
      );
      notify(`Simulated payment of ${formatAed(target.amount)} recorded.`);
    } else if (action === "complete_handover") {
      updateOrderById(target.id, { status: "COMPLETED", paid: true });
      setDemoCompletedCount((c) => c + 1);
      pushActivity(
        target.id,
        "Service handover completed",
        target.whatsappEnabled
          ? `${target.item} handed over to ${target.customer}. WhatsApp receipt sent.`
          : `${target.item} handed over to ${target.customer}.`,
        "payment"
      );
      if (target.whatsappEnabled) triggerWhatsAppPulse();
      if (chapterId === 5) {
        setChapterId(6);
        setStaffSection("owner");
        setCompactStageTab("staff");
      }
      notify("Handover complete — Owner Overview updated live.");
    }
  };

  /** Advance one logical storytelling step (used by both Next button and Auto-Play). */
  const advanceStep = (options?: { keepPlaying?: boolean }) => {
    const keep = options?.keepPlaying ?? false;

    if (chapterId === 1 && !showCreate) {
      setShowCreate(true);
      return;
    }
    if (chapterId === 1 && showCreate) {
      createOrderFromDraft();
      return;
    }
    if (chapterId === 2) {
      goToChapter(3);
      return;
    }
    if (chapterId === 3) {
      if (staffSection !== "orders") {
        setStaffSection("orders");
        setCompactStageTab("staff");
        return;
      }
      if (selected.status === "NEW") {
        performAction("send_quote", selected.id, { keepPlaying: keep });
        return;
      }
      if (selected.status === "QUOTED" && selected.quoteState === "SENT") {
        performAction(
          selected.whatsappEnabled ? "approve" : "approve_in_shop",
          selected.id,
          { keepPlaying: keep }
        );
        return;
      }
      goToChapter(4);
      return;
    }
    if (chapterId === 4) {
      if (selected.status === "IN_PROGRESS") {
        performAction("mark_ready", selected.id, { keepPlaying: keep });
        return;
      }
      goToChapter(5);
      return;
    }
    if (chapterId === 5) {
      if (staffSection !== "orders") {
        setStaffSection("orders");
        setCompactStageTab("staff");
        return;
      }
      if (selected.status === "READY" && !selected.paid) {
        performAction("record_payment", selected.id, { keepPlaying: keep });
        return;
      }
      if (selected.status === "READY" && selected.paid) {
        performAction("complete_handover", selected.id, { keepPlaying: keep });
        return;
      }
      goToChapter(6);
      return;
    }
    setIsPlaying(false);
    setShowConclusion(true);
    trackEvent("demo_complete", {
      industry: config.industry,
    });
  };

  const handleNextChapter = () => advanceStep({ keepPlaying: false });

  const handlePrevChapter = () => {
    if (chapterId === 1 && showCreate) {
      setShowCreate(false);
      return;
    }
    if (chapterId > 1) {
      goToChapter((chapterId - 1) as DemoChapterId);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      notify("Auto-play paused.");
      return;
    }
    setIsPlaying(true);
    notify("Auto-play started — stepping through the live workflow.");
    if (chapterId >= 6) {
      goToChapter(1);
    } else {
      advanceStep({ keepPlaying: true });
    }
  };

  // Auto-play walkthrough: steps smoothly through real interactive milestones every 3.4s
  useEffect(() => {
    if (!isPlaying || showNativeApp || showConclusion) return;
    const timer = window.setTimeout(() => {
      advanceStep({ keepPlaying: true });
    }, 3400);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isPlaying,
    chapterId,
    showCreate,
    showNativeApp,
    showConclusion,
    staffSection,
    selected.id,
    selected.status,
    selected.quoteState,
    selected.paid,
  ]);

  const toggleWhatsappEnabled = (orderId: string) => {
    setOrders((current) =>
      current.map((o) =>
        o.id === orderId ? { ...o, whatsappEnabled: !o.whatsappEnabled } : o
      )
    );
  };

  const toggleProgressNotifications = (orderId: string) => {
    setOrders((current) =>
      current.map((o) =>
        o.id === orderId
          ? { ...o, progressUpdatesEnabled: !o.progressUpdatesEnabled }
          : o
      )
    );
  };

  const restartExperience = () => {
    const fresh = getIndustryTemplate(config.industry);
    const freshDraft = buildDefaultDraft(fresh);
    setOrders(fresh.seedOrders);
    setActivities(fresh.seedActivities);
    setSelectedId(fresh.seedOrders[0].id);
    setQuoteAmount(fresh.seedOrders[0].amount || fresh.defaultQuoteAmount);
    setDraft(freshDraft);
    setDemoCompletedCount(0);
    setViewport("desktop");
    setStaffSection("dashboard");
    setCompactStageTab("staff");
    setChapterId(1);
    setIsPlaying(false);
    setShowCreate(false);
    setShowNativeApp(false);
    setShowConclusion(false);
    setGuideEnabled(true);
    notify("Experience restarted from Chapter 01.");
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && playerRef.current) {
        await playerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser policy
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Contextual, State-Aware Coach Marks                                      */
  /* ------------------------------------------------------------------------ */

  const activeCoachMark: CoachMarkConfig | null = useMemo(() => {
    if (!guideEnabled || showNativeApp || showConclusion) {
      return null;
    }

    if (showCreate) {
      return {
        id: "ch1-submit-intake",
        chapterId: 1,
        stepLabel: "Chapter 01 · Step 2 of 2",
        canGoBack: true,
        title: "Submit the service request",
        actionHint:
          'Review the pre-filled intake details and click "Create Work Order".',
        benefit:
          "Only after creating the order will the automated WhatsApp confirmation be sent to the customer.",
        targetSelector: '[data-coach="submit-intake-btn"]',
        placement: "top",
      };
    }

    if (chapterId === 1) {
      return {
        id: "ch1-new-order",
        chapterId: 1,
        stepLabel: "Chapter 01 · Step 1 of 2",
        canGoBack: false,
        title: "Register a new service request",
        actionHint:
          compactStageTab === "whatsapp" && isMobileScreen
            ? 'Switch to "Staff Web" or tap Next to open the pre-filled intake form.'
            : 'Click "New Work Order" to open the pre-filled intake form.',
        benefit:
          "Capture customer, phone number, item, and issue details cleanly in seconds.",
        targetSelector: '[data-coach="new-work-order"]',
        placement: "bottom",
      };
    }

    if (chapterId === 2) {
      return {
        id: "ch2-whatsapp-confirm",
        chapterId: 2,
        stepLabel: "Chapter 02 / 06",
        title: "Automatic customer confirmation",
        actionHint:
          "Notice the simulated WhatsApp message arrive immediately for the customer's phone number.",
        benefit:
          "Customers receive a clear reference number and status link without calling to check in.",
        targetSelector: '[data-coach="whatsapp-phone"]',
        placement: "left",
      };
    }

    if (chapterId === 3) {
      if (staffSection !== "orders") {
        return {
          id: "ch3-open-orders",
          chapterId: 3,
          stepLabel: "Chapter 03 / 06",
          title: "Open Work Orders to quote",
          actionHint:
            'Open "Work Orders" in the sidebar (or click Next) to send a quotation.',
          benefit:
            "Every estimate stays linked to the work order and syncs to WhatsApp.",
          targetSelector: '[data-coach="nav-orders"]',
          placement: "right",
        };
      }
      if (selected.status === "QUOTED" && selected.quoteState === "SENT") {
        return {
          id: "ch3-approve-quote",
          chapterId: 3,
          stepLabel: "Chapter 03 · Step 2 of 2",
          title: "Instant customer approval",
          actionHint: selected.whatsappEnabled
            ? 'Tap "Approve" (or "Decline") directly on the simulated customer phone.'
            : 'Click "Customer agreed, start work" to record in-shop approval.',
          benefit:
            "Approvals sync back to Staff Web immediately so work begins faster.",
          targetSelector: '[data-coach="whatsapp-approve-btn"]',
          placement: "left",
        };
      }
      return {
        id: "ch3-send-quote",
        chapterId: 3,
        stepLabel: "Chapter 03 · Step 1 of 2",
        title: "Send a clear estimate",
        actionHint:
          'Review the amount and click "Send Quotation" to notify the customer.',
        benefit:
          "Clear digital estimates speed up approvals and eliminate phone tag.",
        targetSelector: '[data-coach="send-quote-btn"]',
        placement: "top",
      };
    }

    if (chapterId === 4) {
      if (isMobileScreen) {
        return {
          id: "ch4-mobile-progress",
          chapterId: 4,
          stepLabel: "Chapter 04 / 06",
          title: "Update service progress anywhere",
          actionHint:
            selected.status === "IN_PROGRESS" && staffSection === "orders"
              ? 'Tap "Mark Ready for Pickup" right from your mobile browser.'
              : "Staff Web adapts automatically to your phone browser while keeping state live.",
          benefit:
            "Your team updates jobs from any browser without losing operational context.",
          targetSelector:
            selected.status === "IN_PROGRESS" && staffSection === "orders"
              ? '[data-coach="mark-ready-btn"]'
              : '[data-coach="order-action-panel"]',
          placement: "top",
        };
      }
      return {
        id: "ch4-responsive-progress",
        chapterId: 4,
        stepLabel: "Chapter 04 / 06",
        title: "One Staff Web, every screen size",
        actionHint:
          selected.status === "IN_PROGRESS"
            ? 'Switch between Desktop, Tablet, and Mobile views in the dock below — or click "Mark Ready for Pickup".'
            : "Try Desktop, Tablet, and Mobile views in the dock below to see Staff Web adapt live.",
        benefit:
          "Your team works from any browser without losing live operational state.",
        targetSelector: '[data-coach="viewport-switcher"]',
        placement: "top",
      };
    }

    if (chapterId === 5) {
      if (staffSection !== "orders") {
        return {
          id: "ch5-open-orders",
          chapterId: 5,
          stepLabel: "Chapter 05 / 06",
          title: "Return to Work Orders",
          actionHint:
            'Open "Work Orders" (or click Next) to record payment and complete handover.',
          benefit:
            "Payment settlement and handover stay tied directly to each job.",
          targetSelector: '[data-coach="nav-orders"]',
          placement: "right",
        };
      }
      if (selected.status === "READY" && !selected.paid) {
        return {
          id: "ch5-record-payment",
          chapterId: 5,
          stepLabel: "Chapter 05 · Step 1 of 2",
          title: "Record payment at pickup",
          actionHint:
            'Click "Record Payment" to log the simulated settlement.',
          benefit: "Keep collections accurate before handing the item back.",
          targetSelector: '[data-coach="record-payment-btn"]',
          placement: "top",
        };
      }
      if (selected.status === "READY" && selected.paid) {
        return {
          id: "ch5-handover",
          chapterId: 5,
          stepLabel: "Chapter 05 · Step 2 of 2",
          title: "Complete customer handover",
          actionHint:
            'Click "Complete Handover" to close the order and send the receipt.',
          benefit:
            "Revenue and completed volume flow immediately to your business overview.",
          targetSelector: '[data-coach="complete-handover-btn"]',
          placement: "top",
        };
      }
      return {
        id: "ch5-overview-ready",
        chapterId: 5,
        stepLabel: "Chapter 05 / 06",
        title: "Complete services with confidence",
        actionHint:
          "Select a Ready order or advance to Insights to see the Owner Overview update.",
        benefit:
          "Every closed service updates business performance in real time.",
        targetSelector: '[data-coach="order-action-panel"]',
        placement: "top",
      };
    }

    return {
      id: "ch6-owner-kpis",
      chapterId: 6,
      stepLabel: "Chapter 06 / 06",
      title: "Real-time owner visibility",
      actionHint:
        "Review live revenue, active operations, and team workload updated from your session.",
      benefit:
        "Run an organized service business without chasing daily status updates.",
      targetSelector: '[data-coach="owner-kpis"]',
      placement: "bottom",
    };
  }, [
    guideEnabled,
    showCreate,
    showNativeApp,
    showConclusion,
    chapterId,
    staffSection,
    compactStageTab,
    isMobileScreen,
    selected.status,
    selected.quoteState,
    selected.paid,
    selected.whatsappEnabled,
  ]);

  const showPhone =
    composition === "split" || composition === "phone-focus";
  const showStaff =
    composition === "staff-hero" ||
    composition === "owner-hero" ||
    composition === "split" ||
    (composition === "phone-focus" && viewport === "desktop");

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      ref={playerRef}
      className="relative flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] text-[#101828]"
    >
      {/* Clean Light Studio Illumination (Matches Tevvit Off-White, zero grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_38%,rgba(79,70,229,0.08)_0%,rgba(129,140,248,0.03)_48%,#F8FAFC_100%)]"
      />

      {/* ================================================================== */}
      {/* MINIMAL PRESENTATION HEADER (Matches Official Light Tevvit Header) */}
      {/* ================================================================== */}
      <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white/85 px-4 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            aria-label="Tevvit — Home"
            className="inline-flex shrink-0 items-center rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <TevvitLogo theme="light" height={21} animateAssembly={false} />
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[#CBD5E1] sm:block"
          />

          <div className="hidden items-center gap-2 text-[12px] sm:flex">
            <span className="text-[#667085]">Interactive Experience</span>
            <span className="text-[#CBD5E1]">·</span>
            <span className="max-w-[200px] truncate font-medium text-[#101828]">
              {config.business}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setShowConclusion(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#101828] px-3.5 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#4F46E5] sm:px-4 sm:text-[12px]"
          >
            <span className="hidden sm:inline">Request Full Demo</span>
            <span className="sm:hidden">Full Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => router.push("/demo")}
            aria-label="Exit interactive experience"
            title="Exit experience"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475467] transition-colors hover:bg-[#F1F5F9] hover:text-[#101828]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* ================================================================== */}
      {/* COMPACT CONTEXTUAL CHAPTER INTRODUCTION                            */}
      {/* ================================================================== */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-4 sm:px-6">
        <motion.div
          key={currentChapter.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="flex flex-wrap items-end justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4F46E5]">
              Chapter 0{currentChapter.id} / {currentChapter.shortTitle}
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h1 className="text-[18px] font-bold tracking-[-0.025em] text-[#101828] sm:text-[21px]">
                {currentChapter.title}
              </h1>
              <p className="text-[13px] text-[#475467]">
                {currentChapter.outcome}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Perspective Switcher Pill (Consistent across Desktop, Laptop, Tablet & Mobile) */}
            {staffSection !== "owner" && (
              <div
                className={`inline-flex rounded-full border border-[#E2E8F0] bg-white p-0.5 shadow-2xs ${
                  viewport === "desktop" && composition === "split"
                    ? "xl:hidden"
                    : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCompactStageTab("staff");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                    compactStageTab === "staff"
                      ? "bg-[#101828] text-white"
                      : "text-[#475467] hover:text-[#101828]"
                  }`}
                >
                  <Monitor className="h-3 w-3" />
                  <span>Staff Web</span>
                </button>
                <button
                  type="button"
                  onClick={() => focusCustomerPhone()}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                    compactStageTab === "whatsapp"
                      ? "bg-[#075E54] text-white"
                      : "text-[#475467] hover:text-[#101828]"
                  }`}
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>Customer Phone</span>
                  {metrics.pendingApprovals > 0 && (
                    <span className="rounded-full bg-[#4F46E5] px-1.5 font-mono text-[9.5px] text-white">
                      {metrics.pendingApprovals}
                    </span>
                  )}
                </button>
              </div>
            )}

            {toast && (
              <span
                role="status"
                aria-live="polite"
                className="rounded-full border border-[#4F46E5]/25 bg-[#EEF2FF] px-3 py-1 text-[11px] font-medium text-[#4338CA]"
              >
                {toast}
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* ================================================================== */}
      {/* HERO PRODUCT PRESENTATION STAGE (Dynamic Composition)              */}
      {/* ================================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-3 pb-28 pt-3 sm:px-6 sm:pb-24 sm:pt-4">
        <div
          className={`grid items-center gap-6 transition-all duration-300 ${
            (composition === "split" ||
              (composition === "phone-focus" && viewport === "desktop"))
              ? "grid-cols-1 xl:grid-cols-[1fr_348px]"
              : "grid-cols-1"
          }`}
        >
          {/* Staff Web Hero Surface */}
          {showStaff && (
            <motion.div
              layout={!prefersReducedMotion}
              transition={transition}
              className={`min-w-0 transition-all duration-300 ${
                composition === "phone-focus" && viewport === "desktop"
                  ? "hidden opacity-80 xl:block xl:scale-[0.99]"
                  : composition === "staff-hero" || composition === "owner-hero"
                  ? "mx-auto w-full max-w-[1260px]"
                  : compactStageTab === "whatsapp" && composition === "split"
                  ? "hidden xl:block"
                  : "block"
              }`}
            >
              <StaffWebWorkspace
                config={config}
                template={template}
                orders={orders}
                activities={activities}
                selected={selected}
                metrics={metrics}
                section={staffSection}
                setSection={(next) => {
                  setIsPlaying(false);
                  setStaffSection(next);
                  if (next === "owner") {
                    setChapterId(6);
                    setCompactStageTab("staff");
                  }
                }}
                viewport={viewport}
                selectOrder={(id) => {
                  setSelectedId(id);
                  if (composition === "phone-focus" && viewport === "desktop") {
                    setCompactStageTab("staff");
                  }
                }}
                quoteAmount={quoteAmount}
                setQuoteAmount={setQuoteAmount}
                onOpenCreate={() => {
                  setIsPlaying(false);
                  setShowCreate(true);
                }}
                onPerformAction={performAction}
                onToggleWhatsappEnabled={toggleWhatsappEnabled}
                onToggleProgressNotifications={toggleProgressNotifications}
                onFocusWhatsApp={focusCustomerPhone}
                onOpenNativeApp={() => {
                  setIsPlaying(false);
                  setShowNativeApp(true);
                }}
                onRequestDemo={() => {
                  setIsPlaying(false);
                  setShowConclusion(true);
                }}
                demoCompletedCount={demoCompletedCount}
              />
            </motion.div>
          )}

          {/* Customer WhatsApp Bare Pixel 8 Stage */}
          {showPhone && staffSection !== "owner" && (
            <motion.div
              key="whatsapp-stage"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={transition}
              className={
                composition === "split"
                  ? compactStageTab === "whatsapp"
                    ? "mx-auto w-full max-w-[356px] xl:max-w-none"
                    : "hidden xl:block"
                  : "mx-auto w-full max-w-[356px]"
              }
            >
              <CustomerWhatsAppPanel
                config={config}
                itemTerm={template.itemTerm}
                orders={orders}
                order={selected}
                onSelectOrder={setSelectedId}
                onPerformAction={performAction}
                highlighted={
                  chapterId === 2 ||
                  (chapterId === 3 && selected.quoteState === "SENT")
                }
                pulse={whatsappPulse}
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* ================================================================== */}
      {/* FLOATING BOTTOM PRESENTATION CONTROL DOCK                          */}
      {/* ================================================================== */}
      <PresentationControlDock
        chapterId={chapterId}
        viewport={viewport}
        guideEnabled={guideEnabled}
        isPlaying={isPlaying}
        isFullscreen={isFullscreen}
        onPrev={() => {
          setIsPlaying(false);
          handlePrevChapter();
        }}
        onNext={() => {
          setIsPlaying(false);
          handleNextChapter();
        }}
        onTogglePlay={handleTogglePlay}
        onRestart={restartExperience}
        onSelectChapter={(id) => {
          setIsPlaying(false);
          goToChapter(id);
        }}
        onChangeViewport={(v) => {
          setIsPlaying(false);
          setViewport(v);
          setCompactStageTab("staff");
        }}
        onToggleGuide={() => setGuideEnabled((g) => !g)}
        onToggleFullscreen={toggleFullscreen}
        onOpenNativeApp={() => {
          setIsPlaying(false);
          setShowNativeApp(true);
        }}
      />

      {/* ================================================================== */}
      {/* MODALS, COACH MARKS & CONCLUSION                                   */}
      {/* ================================================================== */}
      {showCreate && (
        <WorkOrderIntakeModal
          template={template}
          defaultDraft={defaultDraft}
          businessName={config.business}
          draft={draft}
          setDraft={setDraft}
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreateOrder}
        />
      )}

      {showNativeApp && (
        <NativeFlutterPreview
          config={config}
          orders={orders}
          selected={selected}
          metrics={metrics}
          onSelectOrder={setSelectedId}
          onPerformAction={performAction}
          onFocusWhatsApp={focusCustomerPhone}
          onCreate={() => setShowCreate(true)}
          onClose={() => setShowNativeApp(false)}
        />
      )}

      {showConclusion && (
        <ConclusionOverlay
          config={config}
          onReplay={restartExperience}
          onClose={() => setShowConclusion(false)}
        />
      )}

      {activeCoachMark && (
        <CoachMarkOverlay
          mark={activeCoachMark}
          chapterIndex={chapterId}
          totalChapters={DEMO_CHAPTERS.length}
          viewport={viewport}
          layoutKey={`${chapterId}-${composition}-${compactStageTab}-${staffSection}-${showCreate}-${selected.id}-${selected.status}-${selected.quoteState}-${selected.paid}-${isMobileScreen}`}
          onPrev={() => {
            setIsPlaying(false);
            handlePrevChapter();
          }}
          onNext={() => {
            setIsPlaying(false);
            handleNextChapter();
          }}
          onSkip={() => setGuideEnabled(false)}
          onReplay={restartExperience}
        />
      )}
    </div>
  );
}
