"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  MessageCircle,
  Monitor,
  Sparkles,
  X,
} from "lucide-react";
import { TevvitLogo } from "@/components/brand/TevvitLogo";
import { getDemoConfig, type DemoConfig } from "@/lib/demoSession";
import { hasSeenDemoGuide, rememberDemoGuideSeen } from "@/lib/demoGuide";
import { trackEvent } from "@/lib/analytics";
import {
  buildSampleOrders,
  getIndustryTemplate,
  nextOrderReference,
  type DemoActivityEvent,
  type DemoDraft,
  type DemoOrder,
} from "@/lib/demoTemplates";
import {
  CHAPTER_OF_STATUS,
  DEFAULT_BRAND,
  DEMO_CHAPTERS,
  isOwnerSection,
  openingTab,
  type DemoChapterId,
  type DemoMetrics,
  type DeviceViewport,
  type GuideStep,
  type OrderTab,
  type StaffSection,
} from "./demoTypes";
import { StaffWebWorkspace } from "./StaffWebWorkspace";
import { CustomerWhatsAppPanel } from "./CustomerWhatsAppPanel";
import { NewOrderDrawer } from "./NewOrderDrawer";
import { OrderDrawer } from "./OrderDrawer";
import { GuideSpotlight } from "./GuideSpotlight";
import { ConclusionOverlay } from "./ConclusionOverlay";
import { PresentationControlDock } from "./PresentationControlDock";

const DEFAULT_CONFIG: DemoConfig = {
  name: "",
  email: "",
  phone: "",
  business: "Al Madina Service Center",
  industry: "Electronics repair",
};

const DEFAULT_SAMPLE = buildSampleOrders(
  DEFAULT_CONFIG.industry,
  DEFAULT_CONFIG.business
);

export function InteractiveDemoExperience() {
  const router = useRouter();
  const playerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const intakeNextRef = useRef<() => void>(() => {});
  const prefersReducedMotion = useReducedMotion();

  const [config, setConfig] = useState<DemoConfig>(DEFAULT_CONFIG);
  const template = useMemo(
    () => getIndustryTemplate(config.industry),
    [config.industry]
  );

  // Player
  const [chapterId, setChapterId] = useState<DemoChapterId>(1);
  const [viewport, setViewport] = useState<DeviceViewport>("desktop");
  const [compactStageTab, setCompactStageTab] = useState<"staff" | "whatsapp">(
    "staff"
  );
  const [guideEnabled, setGuideEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // The simulated shop. It lives only in this browser tab.
  const [orders, setOrders] = useState<DemoOrder[]>(DEFAULT_SAMPLE.orders);
  const [activities, setActivities] = useState<DemoActivityEvent[]>(
    DEFAULT_SAMPLE.activities
  );
  const [selectedId, setSelectedId] = useState(DEFAULT_SAMPLE.orders[0].id);

  // Where the visitor is inside the app
  const [staffSection, setStaffSection] = useState<StaffSection>("dashboard");
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderTab, setOrderTab] = useState<OrderTab>("overview");
  const [price, setPrice] = useState<number | null>(template.suggestedPrice);
  const [showCreate, setShowCreate] = useState(false);
  const [intakeStep, setIntakeStep] = useState(0);
  const [draft, setDraft] = useState<DemoDraft>(template.sampleDraft);
  const [brand, setBrand] = useState(DEFAULT_BRAND);

  const [showConclusion, setShowConclusion] = useState(false);
  const [whatsappPulse, setWhatsappPulse] = useState(false);
  const [toast, setToast] = useState("");

  const toastTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const launchTrackedRef = useRef(false);

  // Personalize with the visitor's shop, and open the guide on the first visit only
  useEffect(() => {
    const saved = getDemoConfig();
    if (saved) {
      const sample = buildSampleOrders(saved.industry, saved.business);
      setConfig(saved);
      setOrders(sample.orders);
      setActivities(sample.activities);
      setSelectedId(sample.orders[0].id);
      setDraft(getIndustryTemplate(saved.industry).sampleDraft);
    }
    if (!launchTrackedRef.current) {
      launchTrackedRef.current = true;
      if (!hasSeenDemoGuide()) {
        setGuideEnabled(true);
        rememberDemoGuideSeen();
      }
      trackEvent("demo_launch", {
        industry: saved?.industry ?? DEFAULT_CONFIG.industry,
        entry_source: saved ? "registered" : "direct",
      });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setShowCreate(false);
      setOrderOpen(false);
      setShowConclusion(false);
    };
    const onFullscreenChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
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

  const isOwner = isOwnerSection(staffSection);
  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];
  const currentChapter =
    DEMO_CHAPTERS.find((c) => c.id === chapterId) ?? DEMO_CHAPTERS[0];

  // The price field starts with a sensible sample price for the chosen order
  const suggestedPrice =
    selected.amount > 0 ? selected.amount : template.suggestedPrice;
  useEffect(() => {
    setPrice(suggestedPrice);
  }, [selected.id, suggestedPrice]);

  const people = useMemo(() => {
    const known = [
      {
        name: template.sampleDraft.customer,
        phone: template.sampleDraft.customerPhone,
      },
      ...orders.map((o) => ({ name: o.customer, phone: o.customerPhone })),
    ];
    return known.filter(
      (person, index) =>
        known.findIndex((p) => p.phone === person.phone) === index
    );
  }, [orders, template]);

  const metrics: DemoMetrics = useMemo(() => {
    const active = orders.filter((o) => o.status !== "COMPLETED");
    const unpaid = active.filter((o) => o.quoteState === "APPROVED" && !o.paid);
    const paidToday = orders.filter((o) => o.paid && o.changed);
    const total = (list: DemoOrder[]) =>
      list.reduce((sum, o) => sum + o.amount, 0);
    return {
      active: active.length,
      pendingApprovals: orders.filter((o) => o.quoteState === "SENT").length,
      readyForCollection: orders.filter((o) => o.status === "READY").length,
      late: active.filter((o) => o.promised?.late).length,
      collectedToday: total(paidToday),
      paymentsToday: paidToday.length,
      outstanding: total(unpaid),
      outstandingOrders: unpaid.length,
    };
  }, [orders]);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null)
      window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 4200);
  };

  const pulsePhone = () => {
    setWhatsappPulse(true);
    if (pulseTimerRef.current !== null)
      window.clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = window.setTimeout(
      () => setWhatsappPulse(false),
      1800
    );
  };

  const addToTimeline = (orderId: string, ...titles: string[]) => {
    const stamp = Date.now();
    setActivities((prev) => [
      ...titles
        .map((title, index) => ({
          id: `${orderId}-${stamp}-${index}`,
          orderId,
          title,
          time: "Just now",
        }))
        .reverse(),
      ...prev,
    ]);
  };

  const patchOrder = (orderId: string, patch: Partial<DemoOrder>) =>
    setOrders((current) =>
      current.map((o) =>
        o.id === orderId ? { ...o, ...patch, changed: true } : o
      )
    );

  const showOrder = (order: DemoOrder, tab: OrderTab = openingTab(order)) => {
    setSelectedId(order.id);
    setOrderTab(tab);
    setOrderOpen(true);
    setShowCreate(false);
    setStaffSection("orders");
    setCompactStageTab("staff");
  };

  const openNewOrder = () => {
    setToast("");
    setOrderOpen(false);
    setIntakeStep(0);
    setShowCreate(true);
    setCompactStageTab("staff");
  };

  /** Show the customer's phone, on the chat that waits for an answer if there is one. */
  const showCustomerPhone = (orderId?: string) => {
    if (isOwner) setStaffSection("orders");
    if (chapterId === 6) setChapterId(3);
    const waiting = orders.find((o) => o.quoteState === "SENT");
    if (orderId) setSelectedId(orderId);
    else if (!orderOpen && selected.quoteState !== "SENT" && waiting)
      setSelectedId(waiting.id);
    setCompactStageTab("whatsapp");
    pulsePhone();
  };

  const showSection = (next: StaffSection) => {
    setToast("");
    setOrderOpen(false);
    setShowCreate(false);
    setCompactStageTab("staff");
    setStaffSection(next);
    if (isOwnerSection(next)) setChapterId(6);
    else if (chapterId === 6) setChapterId(5);
  };

  /* ------------------------------------------------------------------------ */
  /* Chapters                                                                 */
  /* ------------------------------------------------------------------------ */

  const goToChapter = (nextId: DemoChapterId) => {
    setChapterId(nextId);
    setToast("");
    setShowCreate(false);
    setShowConclusion(false);
    setCompactStageTab("staff");
    trackEvent("demo_chapter_view", {
      chapter_id: nextId,
      chapter_name: DEMO_CHAPTERS[nextId - 1].shortTitle,
    });

    const pick = (...statuses: DemoOrder["status"][]) =>
      statuses.includes(selected.status)
        ? selected
        : orders.find((o) => statuses.includes(o.status)) ?? selected;

    if (nextId === 1 || nextId === 6) {
      setOrderOpen(false);
      setStaffSection(nextId === 6 ? "owner" : "dashboard");
    } else if (nextId === 2) {
      showOrder(pick("NEW"), "overview");
      setCompactStageTab("whatsapp");
      pulsePhone();
    } else if (nextId === 3) {
      const order = pick("NEW", "QUOTED");
      showOrder(order, "estimate");
      if (order.status === "QUOTED") setCompactStageTab("whatsapp");
    } else if (nextId === 4) {
      showOrder(pick("IN_PROGRESS"), "overview");
    } else {
      showOrder(pick("READY"), "handover");
    }
  };

  // From chapter 2 to 5 the shop and the customer's phone are side by side on
  // large screens. On small screens one of them is shown at a time.
  const withPhone =
    !isOwner && (chapterId > 1 || compactStageTab === "whatsapp");

  /* ------------------------------------------------------------------------ */
  /* What people in the shop, and the customer, can do                        */
  /* ------------------------------------------------------------------------ */

  const createOrder = () => {
    const sample = template.sampleDraft;
    const order: DemoOrder = {
      id: nextOrderReference(config.business, orders.length),
      customer: draft.customer.trim() || sample.customer,
      customerPhone: draft.customerPhone.trim() || sample.customerPhone,
      category: draft.category || sample.category,
      item: draft.item.trim() || sample.item,
      issue: draft.issue.trim() || sample.issue,
      technician: template.technicians[0],
      status: "NEW",
      quoteState: "NONE",
      amount: 0,
      paid: false,
      createdAt: "Today, Just now",
      promised: draft.promised,
      photos: draft.photos,
      changed: true,
    };
    setOrders((current) => [order, ...current]);
    addToTimeline(order.id, "Order received");
    setDraft(sample);
    showOrder(order, "overview");
    setCompactStageTab("whatsapp");
    setChapterId(2);
    pulsePhone();
  };

  const performAction = (action: string, targetId?: string) => {
    const target = orders.find((o) => o.id === targetId) ?? selected;
    const firstName = target.customer.split(" ")[0];
    if (target.id !== selectedId) setSelectedId(target.id);

    if (action === "send_quote") {
      const amount = price && price > 0 ? price : suggestedPrice;
      patchOrder(target.id, { status: "QUOTED", quoteState: "SENT", amount });
      addToTimeline(target.id, "Estimate sent on WhatsApp");
      setCompactStageTab("whatsapp");
      pulsePhone();
      setChapterId(3);
    } else if (action === "approve" || action === "approve_in_shop") {
      const inShop = action === "approve_in_shop";
      patchOrder(target.id, {
        status: "IN_PROGRESS",
        quoteState: "APPROVED",
        approvedVia: inShop ? "shop" : "whatsapp",
      });
      addToTimeline(
        target.id,
        inShop
          ? `${firstName} agreed to the price in the shop`
          : `${firstName} approved the estimate on WhatsApp`,
        "Work started"
      );
      setStaffSection("orders");
      setOrderTab("estimate");
      setOrderOpen(true);
      setCompactStageTab("staff");
      setChapterId(4);
      pulsePhone();
      if (!inShop)
        notify(
          "Imagine receiving customer approvals without making another phone call."
        );
    } else if (action === "decline") {
      patchOrder(target.id, { status: "NEW", quoteState: "DECLINED" });
      addToTimeline(target.id, `${firstName} said no to the price`);
      setStaffSection("orders");
      setOrderTab("estimate");
      setOrderOpen(true);
      setCompactStageTab("staff");
      setChapterId(3);
    } else if (action === "mark_ready") {
      patchOrder(target.id, { status: "READY" });
      addToTimeline(target.id, "Ready for pickup, customer informed");
      setOrderTab("handover");
      setChapterId(5);
      pulsePhone();
      notify(
        "Keep every customer informed while your team focuses on the work."
      );
    } else if (action === "record_payment") {
      patchOrder(target.id, { paid: true });
      addToTimeline(target.id, "Payment received");
    } else if (action === "complete_handover") {
      patchOrder(target.id, { status: "COMPLETED", paid: true });
      addToTimeline(
        target.id,
        ...(target.paid ? [] : ["Payment received"]),
        "Handed over"
      );
      setChapterId(5);
      pulsePhone();
    }
  };

  /** One step of the story. Used by Next and by auto-play. */
  const advanceStep = () => {
    if (chapterId === 1) {
      if (showCreate) intakeNextRef.current();
      else openNewOrder();
      return;
    }
    if (chapterId === 2) {
      goToChapter(3);
      return;
    }
    if (chapterId === 6) {
      setIsPlaying(false);
      setGuideEnabled(false);
      setShowConclusion(true);
      trackEvent("demo_complete", { industry: config.industry });
      return;
    }
    if (!orderOpen) {
      goToChapter(chapterId);
      return;
    }
    if (chapterId === 3 && selected.status === "NEW") {
      if (orderTab === "estimate") performAction("send_quote");
      else setOrderTab("estimate");
    } else if (chapterId === 3 && selected.status === "QUOTED") {
      performAction("approve");
    } else if (chapterId === 4 && selected.status === "IN_PROGRESS") {
      performAction("mark_ready");
    } else if (chapterId === 5 && selected.status === "READY") {
      if (orderTab === "handover") performAction("complete_handover");
      else setOrderTab("handover");
    } else {
      goToChapter((chapterId + 1) as DemoChapterId);
    }
  };

  const goBack = () => {
    setIsPlaying(false);
    if (chapterId === 1 && showCreate) {
      if (intakeStep > 0) setIntakeStep(intakeStep - 1);
      else setShowCreate(false);
    } else if (chapterId > 1) {
      goToChapter((chapterId - 1) as DemoChapterId);
    }
  };

  const goNext = () => {
    setIsPlaying(false);
    advanceStep();
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    if (chapterId === 6) goToChapter(1);
    else advanceStep();
  };

  // Auto-play waits longer where there is something to read
  useEffect(() => {
    if (!isPlaying || showConclusion) return;
    const timer = window.setTimeout(advanceStep, showCreate ? 2200 : 3800);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isPlaying,
    showConclusion,
    chapterId,
    showCreate,
    intakeStep,
    orderOpen,
    orderTab,
    selected.id,
    selected.status,
  ]);

  const restartExperience = () => {
    const sample = buildSampleOrders(config.industry, config.business);
    setOrders(sample.orders);
    setActivities(sample.activities);
    setSelectedId(sample.orders[0].id);
    setDraft(template.sampleDraft);
    setPrice(template.suggestedPrice);
    setViewport("desktop");
    setStaffSection("dashboard");
    setCompactStageTab("staff");
    setChapterId(1);
    setIsPlaying(false);
    setShowCreate(false);
    setOrderOpen(false);
    setShowConclusion(false);
    setToast("");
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

  // Everything fits in most windows. In a short one, show the lower part when
  // the story moves on: that is where the next button and the newest message are.
  const scrollToStage = useCallback(() => {
    stageRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [prefersReducedMotion]);
  const stageKey = `${chapterId}-${compactStageTab}-${showCreate}-${orderOpen}`;
  const lastStageKeyRef = useRef(stageKey);
  useEffect(() => {
    if (lastStageKeyRef.current === stageKey) return;
    lastStageKeyRef.current = stageKey;
    const timer = window.setTimeout(scrollToStage, 60);
    return () => window.clearTimeout(timer);
  }, [stageKey, scrollToStage]);

  /* ------------------------------------------------------------------------ */
  /* Guide: one short sentence and a ring around the next thing to tap        */
  /* ------------------------------------------------------------------------ */

  const customerName = selected.customer.split(" ")[0];
  const guideStep: GuideStep = (() => {
    if (showCreate) {
      return [
        {
          hint: `Tap ${draft.customer.split(" ")[0]}, a made-up customer.`,
          targetSelector: '[data-coach="intake-customer"]',
          tap: true,
        },
        {
          hint: "The sample item is filled in. A photo is optional. Tap Next.",
          targetSelector: '[data-coach="intake-next"]',
          tap: true,
        },
        {
          hint: "This is what the customer told you. Tap Next.",
          targetSelector: '[data-coach="intake-next"]',
          tap: true,
        },
        {
          hint: "All correct? Tap Create order.",
          targetSelector: '[data-coach="intake-next"]',
          tap: true,
        },
      ][intakeStep];
    }
    if (chapterId === 1) {
      return {
        hint: "Tap New Order to book in an item.",
        targetSelector: '[data-coach="new-order"]',
        tap: true,
      };
    }
    if (chapterId === 6) {
      return {
        hint:
          staffSection === "owner"
            ? "The owner sees money and open orders right away. Try Branding, or tap Finish."
            : "Look around as the owner. Tap Finish when you are done.",
        targetSelector: '[data-coach="owner-kpis"]',
      };
    }
    if (chapterId === 2) {
      return {
        hint: `${customerName} got this message by itself. Tap Next.`,
        targetSelector: '[data-coach="whatsapp-message"]',
      };
    }
    if (selected.status === "NEW" && orderOpen) {
      return orderTab === "estimate"
        ? {
            hint: "Check the price, then send it to the customer.",
            targetSelector: '[data-coach="send-estimate"]',
            tap: true,
          }
        : {
            hint: "Tap Prepare estimate to set the price.",
            targetSelector: '[data-coach="prepare-estimate"]',
            tap: true,
          };
    }
    if (selected.status === "QUOTED") {
      return {
        hint: `Now you are ${customerName}. Tap Approve on the phone.`,
        targetSelector: '[data-coach="whatsapp-approve-btn"]',
        tap: true,
      };
    }
    if (selected.status === "IN_PROGRESS" && orderOpen) {
      return {
        hint: "Work done? Tap Ready for pickup.",
        targetSelector: '[data-coach="mark-ready"]',
        tap: true,
      };
    }
    if (selected.status === "READY" && orderOpen) {
      return orderTab === "handover"
        ? {
            hint: "Take the payment and hand it over with one tap.",
            targetSelector: '[data-coach="hand-over"]',
            tap: true,
          }
        : {
            hint: "Tap Hand over.",
            targetSelector: '[data-coach="open-handover"]',
            tap: true,
          };
    }
    if (selected.status === "COMPLETED" && orderOpen) {
      return {
        hint: "Done, and the customer has a receipt. Now see the owner's side.",
        targetSelector: '[data-coach="see-owner"]',
        tap: true,
      };
    }
    return {
      hint: "Tap Next to go on, or open any order.",
      targetSelector: '[data-coach="none"]',
    };
  })();

  // Large screens: the customer's phone stands next to the app. When the app
  // itself is shown on a phone, the texts move to the left of the phones.
  const onPhone = viewport === "mobile";
  const customerOnly = withPhone && compactStageTab === "whatsapp";
  const layout = [
    onPhone || customerOnly
      ? "grid-rows-[auto_minmax(470px,1fr)]"
      : "grid-rows-[auto_minmax(380px,1fr)]",
    onPhone &&
      `lg:justify-center lg:gap-x-10 lg:grid-rows-[minmax(500px,1fr)] ${
        withPhone
          ? "lg:grid-cols-[minmax(0,420px)_auto_auto]"
          : "lg:grid-cols-[minmax(0,420px)_auto]"
      }`,
    !onPhone &&
      withPhone &&
      "lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_minmax(400px,1fr)]",
  ]
    .filter(Boolean)
    .join(" ");

  // Small screens show one of the two at a time. When the next step is on the
  // other one, the guide first points at the button that leads there.
  const targetOnPhone = guideStep.targetSelector.includes("whatsapp");
  const detour =
    isOwner || targetOnPhone === customerOnly || !guideStep.tap
      ? null
      : targetOnPhone
        ? {
            hint: `Tap Customer to see ${customerName}'s phone.`,
            selector: '[data-coach="show-customer"]',
          }
        : {
            hint: `This is ${customerName}'s phone. Tap Shop team to go back.`,
            selector: '[data-coach="show-shop"]',
          };

  const showGuide = guideEnabled && !showConclusion;
  const canGoBack = chapterId > 1 || showCreate;

  const perspectives = [
    {
      id: "shop",
      label: "Shop team",
      icon: Monitor,
      active: !isOwner && compactStageTab === "staff",
      onClick: () => {
        if (isOwner) showSection("orders");
        setCompactStageTab("staff");
      },
    },
    {
      id: "customer",
      label: "Customer",
      icon: MessageCircle,
      active: !isOwner && compactStageTab === "whatsapp",
      onClick: () => showCustomerPhone(orderOpen ? selected.id : undefined),
    },
    {
      id: "owner",
      label: "Owner",
      icon: BarChart3,
      active: isOwner,
      onClick: () => showSection("owner"),
    },
  ];

  const drawer = showCreate ? (
    <NewOrderDrawer
      template={template}
      people={people}
      draft={draft}
      setDraft={setDraft}
      step={intakeStep}
      setStep={setIntakeStep}
      onClose={() => setShowCreate(false)}
      onCreate={createOrder}
      nextRef={intakeNextRef}
    />
  ) : orderOpen && !isOwner ? (
    <OrderDrawer
      key={selected.id}
      order={selected}
      activities={activities.filter((a) => a.orderId === selected.id)}
      tab={orderTab}
      setTab={(tab) => {
        setOrderTab(tab);
        if (tab === "estimate" && chapterId === 2) setChapterId(3);
      }}
      price={price}
      setPrice={setPrice}
      onPerformAction={performAction}
      onShowCustomerPhone={() => showCustomerPhone(selected.id)}
      onShowOwner={() => showSection("owner")}
      onClose={() => setOrderOpen(false)}
    />
  ) : null;

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      ref={playerRef}
      className="relative flex min-h-svh flex-col overflow-x-clip bg-[#F8FAFC] text-[#101828] [&:fullscreen]:overflow-y-auto"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_38%,rgba(79,70,229,0.08)_0%,rgba(129,140,248,0.03)_48%,#F8FAFC_100%)]"
      />

      <header className="relative z-10 flex h-14 shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white/85 px-4 backdrop-blur-md sm:px-6">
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
          <p className="hidden text-[12.5px] text-[#475467] sm:block">
            Interactive preview with sample data
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setShowConclusion(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#101828] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#4F46E5] sm:px-4"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#475467] transition-colors hover:bg-[#F1F5F9] hover:text-[#101828]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* 56px header above, 76px for the dock below. Auto-play stops as soon as
          the visitor does something here. */}
      <div
        ref={stageRef}
        onClickCapture={() => setIsPlaying(false)}
        onKeyDownCapture={() => setIsPlaying(false)}
        className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-3 pb-[76px] pt-3 sm:px-6"
      >
        <div
          className={`grid min-h-[min(calc(100svh-144px),800px)] grid-cols-1 gap-x-6 gap-y-3 ${layout}`}
        >
          {/* Chapter, whose screen to show, and what to do now */}
          <div
            className={`flex min-w-0 flex-wrap items-center justify-between gap-x-6 gap-y-2 ${
              onPhone ? "lg:self-center" : ""
            }`}
          >
            <div className="contents min-w-0 sm:block">
              <p className="text-[12px] font-semibold text-[#4F46E5]">
                {currentChapter.id} of {DEMO_CHAPTERS.length}
                <span className="hidden sm:inline">
                  {" "}
                  · {currentChapter.shortTitle}
                </span>
              </p>
              <div
                className={`order-2 w-full sm:order-none ${
                  showGuide ? "sr-only sm:not-sr-only" : ""
                }`}
              >
                <h1 className="text-[17px] font-bold leading-tight tracking-[-0.02em] text-[#101828] sm:text-[20px]">
                  {currentChapter.title}
                </h1>
                {!showGuide && (
                  <p className="mt-0.5 text-[13px] text-[#475467]">
                    {currentChapter.outcome}
                  </p>
                )}
              </div>
            </div>

            <div
              role="group"
              aria-label="Whose screen to show"
              className="order-1 inline-flex rounded-full border border-[#E2E8F0] bg-white p-0.5 sm:order-none"
            >
              {perspectives.map(
                ({ id, label, icon: Icon, active, onClick }) => {
                  const beside = id === "customer" && withPhone;
                  const shownAsActive = active || (id === "shop" && withPhone);
                  return (
                    <button
                      key={id}
                      type="button"
                      data-coach={`show-${id}`}
                      aria-pressed={active}
                      onClick={onClick}
                      className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold transition-colors sm:px-3 ${
                        active
                          ? "bg-[#101828] text-white"
                          : shownAsActive
                            ? "text-[#475467] hover:text-[#101828] lg:bg-[#101828] lg:text-white lg:hover:text-white"
                            : "text-[#475467] hover:text-[#101828]"
                      } ${beside ? "lg:hidden" : ""}`}
                    >
                      <Icon className="hidden h-3.5 w-3.5 sm:block" />
                      {label}
                      {id === "customer" && metrics.pendingApprovals > 0 && (
                        <span className="rounded-full bg-[#4F46E5] px-1.5 text-[11px] text-white">
                          {metrics.pendingApprovals}
                        </span>
                      )}
                    </button>
                  );
                }
              )}
            </div>

            {showGuide && (
              <section
                aria-label="Guide"
                className="order-3 flex w-full items-center gap-2 rounded-[12px] border border-[#C7D2FE] bg-[#EEF2FF] py-1 pl-3 pr-1 sm:order-none"
              >
                <Sparkles
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-[#4F46E5] sm:block"
                />
                <p
                  aria-live="polite"
                  className="min-w-0 flex-1 text-[13px] font-medium leading-snug text-[#312E81] sm:text-[13.5px]"
                >
                  <span className={detour ? "hidden lg:inline" : ""}>
                    {guideStep.hint}
                  </span>
                  {detour && <span className="lg:hidden">{detour.hint}</span>}
                </p>
                {canGoBack && (
                  <button
                    type="button"
                    onClick={goBack}
                    className="hidden min-h-[34px] rounded-[8px] px-2.5 text-[12.5px] font-semibold text-[#4338CA] hover:bg-white sm:block"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[34px] shrink-0 rounded-[8px] bg-[#4F46E5] px-3 text-[12.5px] font-semibold text-white hover:bg-[#4338CA]"
                >
                  {chapterId === 6 ? "Finish" : "Next"}
                </button>
                <button
                  type="button"
                  onClick={() => setGuideEnabled(false)}
                  aria-label="Close the guide"
                  title="Close the guide"
                  className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] text-[#4338CA] hover:bg-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </section>
            )}
          </div>

          {/* The app. A size container, so its content never stretches the page */}
          <motion.div
            layout={prefersReducedMotion ? false : "position"}
            transition={transition}
            className={`min-w-0 ${customerOnly ? "hidden lg:block" : ""} ${
              onPhone
                ? ""
                : `[container-type:size] ${
                    withPhone ? "" : "mx-auto w-full max-w-[1260px]"
                  }`
            }`}
          >
            <StaffWebWorkspace
              config={config}
              template={template}
              orders={orders}
              metrics={metrics}
              section={staffSection}
              setSection={showSection}
              brand={brand}
              setBrand={setBrand}
              viewport={viewport}
              onOpenOrder={(id) => {
                const order = orders.find((o) => o.id === id);
                if (!order) return;
                setChapterId(CHAPTER_OF_STATUS[order.status]);
                showOrder(order);
              }}
              onNewOrder={() => {
                setChapterId(1);
                openNewOrder();
              }}
              onShowMessages={() => showCustomerPhone()}
              onRequestDemo={() => setShowConclusion(true)}
              drawer={drawer}
            />
          </motion.div>

          {withPhone && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={transition}
              className={`min-w-0 ${
                onPhone ? "" : "lg:col-start-2 lg:row-span-2 lg:row-start-1"
              } ${customerOnly ? "" : "hidden lg:block"}`}
            >
              <CustomerWhatsAppPanel
                config={config}
                itemTerm={template.itemTerm}
                order={selected}
                onPerformAction={performAction}
                pulse={whatsappPulse}
              />
            </motion.div>
          )}
        </div>
      </div>

      <PresentationControlDock
        chapterId={chapterId}
        viewport={viewport}
        guideEnabled={guideEnabled}
        isPlaying={isPlaying}
        isFullscreen={isFullscreen}
        canGoBack={canGoBack}
        onPrev={goBack}
        onNext={goNext}
        onTogglePlay={togglePlay}
        onRestart={restartExperience}
        onSelectChapter={(id) => {
          setIsPlaying(false);
          goToChapter(id);
        }}
        onChangeViewport={(next) => {
          setIsPlaying(false);
          setViewport(next);
          setCompactStageTab("staff");
        }}
        onToggleGuide={() => setGuideEnabled((on) => !on)}
        onToggleFullscreen={toggleFullscreen}
      />

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-3 top-2.5 z-40 flex justify-center"
      >
        {toast && !showConclusion && (
          <p className="rounded-full bg-[#101828] px-4 py-2 text-center text-[13px] font-medium text-white shadow-[0_10px_28px_rgba(16,24,40,0.28)]">
            {toast}
          </p>
        )}
      </div>

      {showConclusion && (
        <ConclusionOverlay
          config={config}
          onReplay={restartExperience}
          onClose={() => setShowConclusion(false)}
        />
      )}

      {showGuide && (
        <GuideSpotlight
          targetSelector={guideStep.targetSelector}
          fallbackSelector={detour?.selector}
          tap={guideStep.tap}
        />
      )}
    </div>
  );
}
