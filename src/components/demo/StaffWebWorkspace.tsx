"use client";

import React, { useMemo, useState } from "react";
import { AedAnimatedPrice, AedInput, AedPrice } from "@/components/currency/TevvitCurrency";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  CreditCard,
  FileText,
  Home,
  Inbox,
  LayoutGrid,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import type { DemoConfig } from "@/lib/demoSession";
import type {
  DemoActivityEvent,
  DemoOrder,
  DemoStatus,
  IndustryTemplate,
} from "@/lib/demoTemplates";
import {
  type DemoMetrics,
  type DeviceViewport,
  type StaffSection,
  getInitials,
  getPaymentMeta,
  getStatusMeta,
} from "./demoTypes";
import { OwnerDashboardView } from "./OwnerDashboardView";
import { Pixel8Frame } from "./Pixel8Frame";

interface StaffWebWorkspaceProps {
  config: DemoConfig;
  template: IndustryTemplate;
  orders: DemoOrder[];
  activities: DemoActivityEvent[];
  selected: DemoOrder;
  metrics: DemoMetrics;
  section: StaffSection;
  setSection: (s: StaffSection) => void;
  viewport: DeviceViewport;
  selectOrder: (id: string) => void;
  quoteAmount: number | null;
  setQuoteAmount: (val: number | null) => void;
  onOpenCreate: () => void;
  onPerformAction: (action: string, targetId?: string) => void;
  onToggleWhatsappEnabled: (orderId: string) => void;
  onToggleProgressNotifications: (orderId: string) => void;
  onFocusWhatsApp: (orderId?: string) => void;
  onOpenNativeApp: () => void;
  onRequestDemo: () => void;
  demoCompletedCount: number;
}

const OPERATIONS_NAV: {
  id: StaffSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "orders", label: "Work Orders", icon: ClipboardList },
  { id: "customers", label: "Customers", icon: Users },
  { id: "quotations", label: "Quotations", icon: FileText },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "team", label: "Team", icon: Wrench },
  { id: "activity", label: "Activity", icon: Activity },
];

export function StaffWebWorkspace({
  config,
  template,
  orders,
  activities,
  selected,
  metrics,
  section,
  setSection,
  viewport,
  selectOrder,
  quoteAmount,
  setQuoteAmount,
  onOpenCreate,
  onPerformAction,
  onToggleWhatsappEnabled,
  onToggleProgressNotifications,
  onFocusWhatsApp,
  onOpenNativeApp,
  onRequestDemo,
  demoCompletedCount,
}: StaffWebWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DemoStatus | "ALL">("ALL");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDesktop = viewport === "desktop";
  const isTablet = viewport === "tablet";
  const isMobile = viewport === "mobile";

  const firstName =
    config.name && config.name.trim() && config.name !== "Demo visitor"
      ? config.name.trim().split(/\s+/)[0]
      : "Team";

  const formattedToday = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-AE", {
        weekday: "long",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date());
    } catch {
      return "Today";
    }
  }, []);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, "");
    return orders.filter((order) => {
      if (statusFilter !== "ALL" && order.status !== statusFilter) return false;
      if (!q) return true;
      const phoneLower = order.customerPhone.toLowerCase();
      const phoneDigits = order.customerPhone.replace(/\D/g, "");
      return (
        order.id.toLowerCase().includes(q) ||
        order.customer.toLowerCase().includes(q) ||
        phoneLower.includes(q) ||
        (qDigits.length >= 3 && phoneDigits.includes(qDigits)) ||
        order.item.toLowerCase().includes(q) ||
        order.brand.toLowerCase().includes(q) ||
        order.category.toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, statusFilter]);

  const customers = useMemo(() => {
    const map = new Map<
      string,
      {
        key: string;
        name: string;
        phone: string;
        count: number;
        totalValue: number;
        latest: DemoOrder;
      }
    >();
    for (const o of orders) {
      const key = o.customer.trim().toLowerCase();
      const prev = map.get(key);
      if (prev) {
        prev.count += 1;
        prev.totalValue += o.amount;
      } else {
        map.set(key, {
          key,
          name: o.customer.trim(),
          phone: o.customerPhone,
          count: 1,
          totalValue: o.amount,
          latest: o,
        });
      }
    }
    return Array.from(map.values());
  }, [orders]);

  const handleOpenOrder = (id: string) => {
    selectOrder(id);
    setSection("orders");
  };

  const navigateTo = (next: StaffSection) => {
    setSection(next);
    setMobileMenuOpen(false);
  };

  /* ------------------------------------------------------------------------ */
  /* MOBILE RESPONSIVE STAFF WEB (PWA INSIDE PIXEL 8 HARDWARE FRAME)          */
  /* ------------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <Pixel8Frame
        statusBarBg="#101828"
        statusBarText="light"
        gestureBarBg="#FFFFFF"
        maxWidthClass="max-w-[368px]"
        screenHeightClass="h-[610px]"
      >
        {/* Chrome Mobile Address Bar (Clearly indicates Responsive Staff Web / PWA) */}
        <div className="flex shrink-0 items-center justify-between bg-[#101828] px-3.5 pb-2 pt-0.5 text-[10px] text-white/75">
          <span className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] text-[#E0E7FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span>{section === "owner" ? "business.tevvit.com" : "web.tevvit.com"}</span>
            <span className="text-white/45">· Mobile Web</span>
          </span>
        </div>

        {/* Responsive Staff Web App Container */}
        <div className="relative flex min-h-0 flex-1 flex-col bg-[#F8FAFC] text-[#101828]">
          {/* Curved Electric Indigo Mobile Header */}
          <header className="shrink-0 rounded-b-[20px] bg-[#4F46E5] px-4 pb-3.5 pt-3 text-white shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open Staff Web navigation menu"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white/15 text-white hover:bg-white/25"
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold leading-tight">
                    {config.business}
                  </p>
                  <p className="truncate text-[9.5px] text-[#E2DFFF]">
                    Staff Web · Mobile Browser
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onFocusWhatsApp()}
                  aria-label="Open customer notifications"
                  className="relative flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#4338CA] text-white"
                >
                  <Bell className="h-4 w-4" />
                  {metrics.pendingApprovals > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#BF0715] text-[9px] font-bold text-white">
                      {metrics.pendingApprovals}
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between">
              <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
                {section === "dashboard"
                  ? `Good morning, ${firstName}`
                  : section === "owner"
                  ? "Owner Overview"
                  : OPERATIONS_NAV.find((n) => n.id === section)?.label ??
                    "Workspace"}
              </h2>
              <span className="text-[10px] text-[#E2DFFF]">
                {metrics.active} active
              </span>
            </div>
          </header>

          {/* Scrollable Mobile Content (Clean hidden scrollbar like a real phone) */}
          <div className="min-h-0 flex-1 overflow-y-auto px-3.5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {renderMainSection({
              section,
              config,
              template,
              orders,
              filteredOrders,
              activities,
              selected,
              metrics,
              customers,
              viewport,
              searchQuery,
              setSearchQuery,
              statusFilter,
              setStatusFilter,
              quoteAmount,
              setQuoteAmount,
              handleOpenOrder,
              selectOrder,
              setSection,
              onPerformAction,
              onToggleWhatsappEnabled,
              onToggleProgressNotifications,
              onFocusWhatsApp,
              onOpenNativeApp,
              onRequestDemo,
              demoCompletedCount,
            })}
          </div>

          {/* Mobile Bottom Navigation */}
          <nav
            aria-label="Mobile Staff Web navigation"
            className="shrink-0 border-t border-[#E2E8F0] bg-white px-2 pb-1 pt-1.5"
          >
            <div className="flex items-center justify-around text-[10px] text-[#475467]">
              <MobileTabBtn
                active={section === "dashboard"}
                icon={Home}
                label="Home"
                onClick={() => navigateTo("dashboard")}
              />
              <MobileTabBtn
                active={section === "orders"}
                icon={ClipboardList}
                label="Orders"
                onClick={() => navigateTo("orders")}
              />
              <button
                type="button"
                data-coach="new-work-order"
                onClick={onOpenCreate}
                aria-label="Create new work order"
                className="-mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-md hover:bg-[#4338CA]"
              >
                <Plus className="h-5 w-5" />
              </button>
              <MobileTabBtn
                active={section === "customers"}
                icon={Users}
                label="Customers"
                onClick={() => navigateTo("customers")}
              />
              <MobileTabBtn
                active={section === "owner"}
                icon={BarChart3}
                label="Owner"
                onClick={() => navigateTo("owner")}
              />
            </div>
          </nav>

          {/* Slide-over Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="absolute inset-0 z-30 flex bg-[#101828]/50 backdrop-blur-[1px]">
              <div className="flex h-full w-[236px] flex-col justify-between bg-[#4F46E5] p-4 text-white shadow-2xl">
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-white text-xs font-bold text-[#4F46E5]">
                        {getInitials(config.business)}
                      </span>
                      <span className="truncate text-xs font-semibold">
                        {config.business}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Close navigation menu"
                      className="rounded p-1 text-white/80 hover:bg-white/15"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]">
                    Operations
                  </p>
                  <div className="space-y-0.5">
                    {OPERATIONS_NAV.map((item) => {
                      const Icon = item.icon;
                      const active = section === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => navigateTo(item.id)}
                          className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-xs font-medium ${
                            active
                              ? "bg-white font-semibold text-[#4F46E5]"
                              : "text-white/90 hover:bg-white/10"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </span>
                          {item.id === "orders" && (
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                                active
                                  ? "bg-[#EEF2FF] text-[#4F46E5]"
                                  : "bg-[#4338CA] text-white"
                              }`}
                            >
                              {metrics.active}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]">
                    Business Insights
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo("owner")}
                    className={`flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-xs font-medium ${
                      section === "owner"
                        ? "bg-white font-semibold text-[#4F46E5]"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    <BarChart3 className="h-4 w-4" />
                    <span>Owner Overview</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenNativeApp();
                  }}
                  className="flex items-center gap-2 rounded-[8px] border border-white/20 bg-white/10 px-3 py-2 text-left text-[11px] font-medium text-white hover:bg-white/20"
                >
                  <Smartphone className="h-3.5 w-3.5 shrink-0" />
                  <span>Mobile App Preview (Planned)</span>
                </button>
              </div>
              <button
                type="button"
                aria-label="Dismiss navigation"
                className="flex-1"
                onClick={() => setMobileMenuOpen(false)}
              />
            </div>
          )}
        </div>
      </Pixel8Frame>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* DESKTOP & TABLET RESPONSIVE STAFF WEB (REFINED THIN APPLICATION FRAME)   */
  /* ------------------------------------------------------------------------ */
  return (
    <div
      className={`mx-auto w-full overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_24px_70px_-20px_rgba(16,24,40,0.16),0_4px_16px_rgba(16,24,40,0.05)] transition-all duration-300 ${
        isTablet ? "max-w-[820px]" : "w-full"
      }`}
    >
      {/* Subtle Tablet Browser Bar when in Tablet preview */}
      {isTablet && (
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-[10.5px] text-[#475467]">
          <span className="font-mono text-[10px] text-[#667085]">
            Tablet Browser · 768px
          </span>
          <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-0.5 font-mono text-[10px] text-[#101828]">
            {section === "owner" ? "business.tevvit.com" : "web.tevvit.com"}
          </span>
          <span className="text-[10px] text-[#667085]">Responsive Web</span>
        </div>
      )}

      <div
        className={`flex ${
          isTablet
            ? "h-[640px] flex-col"
            : "min-h-[640px] flex-col lg:h-[680px] lg:flex-row"
        }`}
      >
        {/* Electric Indigo Sidebar (Desktop flush left / Tablet compact top rail) */}
        <aside
          className={`shrink-0 bg-[#4F46E5] text-white ${
            isTablet
              ? "flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
              : "flex flex-col justify-between px-3 py-3 lg:w-[214px] lg:px-0 lg:pb-3 lg:pt-4"
          }`}
        >
          <div className={isTablet ? "flex flex-wrap items-center gap-2" : ""}>
            {/* Tenant Header */}
            <div
              className={`flex items-center gap-2.5 ${
                isTablet ? "pr-2" : "px-3 pb-4 lg:px-4 lg:pb-5"
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-[13px] font-bold text-[#4F46E5] shadow-sm">
                {getInitials(config.business)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold leading-tight text-white">
                  {config.business}
                </p>
                <p className="truncate text-[10px] text-[#E2DFFF]">
                  {config.industry}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Tevvit Staff Web Navigation"
              className={
                isTablet
                  ? "flex flex-wrap items-center gap-1"
                  : "flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0 lg:pl-3"
              }
            >
              {isDesktop && (
                <p className="hidden px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]/90 lg:block">
                  Operations
                </p>
              )}

              {OPERATIONS_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = section === item.id;
                const badgeCount =
                  item.id === "orders"
                    ? metrics.active
                    : item.id === "quotations" && metrics.pendingApprovals > 0
                    ? metrics.pendingApprovals
                    : null;

                return (
                  <button
                    key={item.id}
                    type="button"
                    data-coach={
                      item.id === "dashboard"
                        ? "nav-dashboard"
                        : item.id === "orders"
                        ? "nav-orders"
                        : undefined
                    }
                    onClick={() => navigateTo(item.id)}
                    className={`relative flex shrink-0 items-center justify-between gap-2 px-3 py-2 text-left text-[12.5px] transition-colors ${
                      isActive
                        ? isDesktop
                          ? "rounded-[8px] bg-white font-semibold text-[#4F46E5] lg:w-full lg:rounded-l-[14px] lg:rounded-r-none"
                          : "rounded-[8px] bg-white font-semibold text-[#4F46E5]"
                        : isDesktop
                        ? "rounded-[8px] font-medium text-white/90 hover:bg-white/10 hover:text-white lg:mr-3"
                        : "rounded-[8px] font-medium text-white/85 hover:bg-white/10"
                    }`}
                  >
                    {/* Approved Stitch Inverted Corner Curves (Desktop Active Tab) */}
                    {isActive && isDesktop && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-[14px] right-0 hidden h-[14px] w-[14px] lg:block"
                          style={{
                            background:
                              "radial-gradient(circle at 0 0, transparent 14px, #FFFFFF 14.5px)",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-[14px] right-0 hidden h-[14px] w-[14px] lg:block"
                          style={{
                            background:
                              "radial-gradient(circle at 0 100%, transparent 14px, #FFFFFF 14.5px)",
                          }}
                        />
                      </>
                    )}
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {badgeCount !== null && (
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                          isActive
                            ? "bg-[#EEF2FF] text-[#4F46E5]"
                            : "bg-[#4338CA] text-white"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}

              {isDesktop && (
                <p className="mt-3 hidden px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFFF]/90 lg:block">
                  Business Insights
                </p>
              )}

              <button
                type="button"
                data-coach="nav-owner"
                onClick={() => navigateTo("owner")}
                className={`relative flex shrink-0 items-center gap-2 px-3 py-2 text-left text-[12.5px] transition-colors ${
                  section === "owner"
                    ? isDesktop
                      ? "rounded-[8px] bg-white font-semibold text-[#4F46E5] lg:w-full lg:rounded-l-[14px] lg:rounded-r-none"
                      : "rounded-[8px] bg-white font-semibold text-[#4F46E5]"
                    : isDesktop
                    ? "rounded-[8px] font-medium text-[#E2DFFF] hover:bg-white/10 hover:text-white lg:mr-3"
                    : "rounded-[8px] font-medium text-[#E2DFFF] hover:bg-white/10"
                }`}
              >
                {section === "owner" && isDesktop && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[14px] right-0 hidden h-[14px] w-[14px] lg:block"
                      style={{
                        background:
                          "radial-gradient(circle at 0 0, transparent 14px, #FFFFFF 14.5px)",
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[14px] right-0 hidden h-[14px] w-[14px] lg:block"
                      style={{
                        background:
                          "radial-gradient(circle at 0 100%, transparent 14px, #FFFFFF 14.5px)",
                      }}
                    />
                  </>
                )}
                <BarChart3 className="h-4 w-4 shrink-0" />
                <span>Owner Overview</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Bottom: Native Flutter App Optional Preview */}
          {isDesktop && (
            <div className="mt-4 hidden border-t border-white/15 px-4 pt-3 lg:block">
              <button
                type="button"
                onClick={onOpenNativeApp}
                className="flex w-full items-center gap-2 rounded-[8px] bg-white/10 px-2.5 py-2 text-left text-[11px] font-medium text-[#E2DFFF] transition-colors hover:bg-white/20 hover:text-white"
              >
                <Smartphone className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Mobile App (Planned)</span>
              </button>
            </div>
          )}
        </aside>

        {/* Main White Workspace */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-white p-4 text-[#101828] sm:p-5 lg:p-6">
          {/* Stitch Top Workspace Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div className="min-w-0">
              <p className="text-[11px] text-[#667085]">
                {formattedToday} • {template.serviceCenterLabel}
              </p>
              <h1 className="truncate text-[20px] font-bold leading-tight tracking-[-0.025em] text-[#101828] sm:text-[22px]">
                {section === "dashboard"
                  ? `Good morning, ${firstName}`
                  : section === "owner"
                  ? "Owner Business Overview"
                  : OPERATIONS_NAV.find((n) => n.id === section)?.label ??
                    "Workspace"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search Box */}
              <div className="relative hidden sm:block">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#667085]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (section !== "orders" && e.target.value.trim()) {
                      setSection("orders");
                    }
                  }}
                  placeholder="Search ID, name, phone..."
                  aria-label="Search work orders by ID, customer name, or phone"
                  className="w-44 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pl-8 pr-3 text-[12px] text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#4F46E5] focus:bg-white xl:w-52"
                />
              </div>

              {/* Notification Bell */}
              <button
                type="button"
                onClick={() => onFocusWhatsApp()}
                title="View customer WhatsApp updates"
                className="relative flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#475467] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5]"
              >
                <Bell className="h-4 w-4" />
                {metrics.pendingApprovals > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#BF0715] text-[9.5px] font-bold text-white">
                    {metrics.pendingApprovals}
                  </span>
                )}
              </button>

              {/* Primary CTA: New Work Order */}
              <button
                type="button"
                data-coach="new-work-order"
                onClick={onOpenCreate}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
              >
                <Plus className="h-4 w-4" />
                <span>New Work Order</span>
              </button>

              {/* User Pill (Desktop only) */}
              {isDesktop && (
                <div className="hidden items-center gap-2 border-l border-[#E2E8F0] pl-2.5 xl:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101828] text-[10.5px] font-semibold text-white">
                    {getInitials(firstName)}
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11.5px] font-semibold text-[#101828]">
                      {firstName}
                    </p>
                    <p className="text-[10px] text-[#667085]">Operations</p>
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Dynamic Section Content (Internal scroll keeps desktop frame height rock-solid) */}
          <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-0.5">
            {renderMainSection({
              section,
              config,
              template,
              orders,
              filteredOrders,
              activities,
              selected,
              metrics,
              customers,
              viewport,
              searchQuery,
              setSearchQuery,
              statusFilter,
              setStatusFilter,
              quoteAmount,
              setQuoteAmount,
              handleOpenOrder,
              selectOrder,
              setSection,
              onPerformAction,
              onToggleWhatsappEnabled,
              onToggleProgressNotifications,
              onFocusWhatsApp,
              onOpenNativeApp,
              onRequestDemo,
              demoCompletedCount,
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Section Renderer (Shared across Desktop, Tablet, Mobile)                   */
/* -------------------------------------------------------------------------- */

function renderMainSection(props: {
  section: StaffSection;
  config: DemoConfig;
  template: IndustryTemplate;
  orders: DemoOrder[];
  filteredOrders: DemoOrder[];
  activities: DemoActivityEvent[];
  selected: DemoOrder;
  metrics: DemoMetrics;
  customers: {
    key: string;
    name: string;
    phone: string;
    count: number;
    totalValue: number;
    latest: DemoOrder;
  }[];
  viewport: DeviceViewport;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  statusFilter: DemoStatus | "ALL";
  setStatusFilter: (s: DemoStatus | "ALL") => void;
  quoteAmount: number | null;
  setQuoteAmount: (v: number | null) => void;
  handleOpenOrder: (id: string) => void;
  selectOrder: (id: string) => void;
  setSection: (s: StaffSection) => void;
  onPerformAction: (action: string, targetId?: string) => void;
  onToggleWhatsappEnabled: (orderId: string) => void;
  onToggleProgressNotifications: (orderId: string) => void;
  onFocusWhatsApp: (orderId?: string) => void;
  onOpenNativeApp: () => void;
  onRequestDemo: () => void;
  demoCompletedCount: number;
}) {
  const {
    section,
    config,
    template,
    orders,
    filteredOrders,
    activities,
    selected,
    metrics,
    customers,
    viewport,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    quoteAmount,
    setQuoteAmount,
    handleOpenOrder,
    selectOrder,
    setSection,
    onPerformAction,
    onToggleWhatsappEnabled,
    onToggleProgressNotifications,
    onFocusWhatsApp,
    onRequestDemo,
    demoCompletedCount,
  } = props;

  const isMobile = viewport === "mobile";
  const isTablet = viewport === "tablet";

  if (section === "owner") {
    return (
      <OwnerDashboardView
        config={config}
        template={template}
        orders={orders}
        activities={activities}
        metrics={metrics}
        viewport={viewport}
        demoCompletedCount={demoCompletedCount}
        onSelectOrder={handleOpenOrder}
        onRequestDemo={onRequestDemo}
      />
    );
  }

  /* ------------------------------ DASHBOARD ------------------------------- */
  if (section === "dashboard") {
    const weeklyData = [
      ...template.weeklyBaseline,
      {
        day: "Today",
        revenue: metrics.revenue,
        completed: metrics.completed,
      },
    ];
    const maxVal = Math.max(1, ...weeklyData.map((d) => d.revenue));

    return (
      <div className="space-y-4">
        {/* 6 Stitch Operational KPI Cards */}
        <div
          className={`grid gap-2.5 ${
            isMobile
              ? "grid-cols-2"
              : isTablet
              ? "grid-cols-3"
              : "grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"
          }`}
        >
          <KpiCard
            label="Active Orders"
            value={metrics.active}
            badge={`+${metrics.newlyReceived} new`}
            icon={ClipboardList}
            iconBg="bg-[#E2DFFF] text-[#4F46E5]"
          />
          <KpiCard
            label="Newly Received"
            value={metrics.newlyReceived}
            icon={Inbox}
            iconBg="bg-[#F1F3FF] text-[#4F46E5]"
          />
          <KpiCard
            label="In Progress"
            value={metrics.inProgress}
            icon={Wrench}
            iconBg="bg-[#E0F2FE] text-[#006398]"
          />
          <KpiCard
            label="Awaiting Approval"
            value={metrics.pendingApprovals}
            icon={Clock}
            iconBg="bg-[#FEF3C7] text-[#904D00]"
          />
          <KpiCard
            label="Ready for Pickup"
            value={metrics.readyForCollection}
            icon={CheckCircle2}
            iconBg="bg-[#D1FAE5] text-[#006C4A]"
          />
          <KpiCard
            label="Collected"
            value={<AedAnimatedPrice amount={metrics.revenue} />}
            icon={Wallet}
            iconBg="bg-[#ECFDF3] text-[#067647]"
          />
        </div>

        {/* Middle Row: Weekly Performance + WhatsApp & Pending Actions */}
        {!isMobile && (
          <div
            className={`grid gap-4 ${
              isTablet ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
            }`}
          >
            <article
              className={`${
                isTablet ? "" : "lg:col-span-7"
              } flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-[13.5px] font-semibold text-[#101828]">
                    Weekly Revenue &amp; Completed Repairs
                  </h2>
                  <p className="text-[11px] text-[#667085]">
                    Live collected in demo:{" "}
                    <strong className="tabular-nums text-[#101828]">
                      <AedPrice amount={metrics.revenue} />
                    </strong>
                  </p>
                </div>
                <span className="rounded-[6px] bg-[#D1FAE5] px-2 py-0.5 text-[10.5px] font-semibold text-[#065F46]">
                  Live synced
                </span>
              </div>

              <div className="mt-3 grid h-24 grid-cols-7 items-end gap-2 pt-2">
                {weeklyData.map((bar) => {
                  const pct =
                    bar.revenue === 0
                      ? 14
                      : Math.max(20, Math.round((bar.revenue / maxVal) * 100));
                  const isToday = bar.day === "Today";
                  return (
                    <div
                      key={bar.day}
                      className="flex h-full flex-col items-center justify-end gap-1"
                    >
                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className={`w-full max-w-[28px] rounded-t ${
                            isToday ? "bg-[#4F46E5]" : "bg-[#E2DFFF]"
                          }`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span
                        className={`text-[10px] font-medium ${
                          isToday ? "font-semibold text-[#4F46E5]" : "text-[#667085]"
                        }`}
                      >
                        {bar.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>

            <article
              className={`${
                isTablet ? "" : "lg:col-span-5"
              } flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[13.5px] font-semibold text-[#101828]">
                  WhatsApp &amp; Pending Actions
                </h2>
                <button
                  type="button"
                  onClick={() => setSection("activity")}
                  className="text-[11px] font-semibold text-[#4F46E5] hover:underline"
                >
                  View activity
                </button>
              </div>

              <div className="my-2 grid grid-cols-3 gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <div>
                  <p className="text-[13px] font-bold tabular-nums text-[#067647]">
                    {orders.filter((o) => o.whatsappEnabled).length + 24}
                  </p>
                  <p className="text-[10px] text-[#667085]">Delivered</p>
                </div>
                <div>
                  <p className="text-[13px] font-bold tabular-nums text-[#92400E]">
                    {metrics.pendingApprovals}
                  </p>
                  <p className="text-[10px] text-[#667085]">Awaiting Reply</p>
                </div>
                <div>
                  <p className="text-[13px] font-bold tabular-nums text-[#4F46E5]">
                    {metrics.readyForCollection}
                  </p>
                  <p className="text-[10px] text-[#667085]">Ready Pickup</p>
                </div>
              </div>

              <ul className="space-y-1.5 text-[11px]">
                {orders.slice(0, 3).map((order) => (
                  <li
                    key={order.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          getStatusMeta(order.status).dotClass
                        }`}
                      />
                      <span className="truncate text-[#101828]">
                        <strong className="font-mono">{order.id}</strong>{" "}
                        {order.customer.split(" ")[0]} · {order.item}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenOrder(order.id)}
                      className="shrink-0 font-semibold text-[#4F46E5] hover:underline"
                    >
                      Open
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        )}

        {/* Recent Work Orders Table (Desktop/Tablet) or Cards (Mobile) */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[13.5px] font-semibold text-[#101828]">
              Recent Work Orders
            </h2>
            <button
              type="button"
              onClick={() => setSection("orders")}
              className="text-[11.5px] font-semibold text-[#4F46E5] hover:underline"
            >
              Manage all {orders.length} orders →
            </button>
          </div>

          {isMobile ? (
            <div className="space-y-2.5">
              {orders.slice(0, 4).map((order) => (
                <MobileOrderCard
                  key={order.id}
                  order={order}
                  selected={order.id === selected.id}
                  onSelect={() => handleOpenOrder(order.id)}
                />
              ))}
            </div>
          ) : (
            <>
              {/* Clean mobile cards on real narrow phone screens */}
              <div className="space-y-2.5 sm:hidden">
                {orders.slice(0, 4).map((order) => (
                  <MobileOrderCard
                    key={order.id}
                    order={order}
                    selected={order.id === selected.id}
                    onSelect={() => handleOpenOrder(order.id)}
                  />
                ))}
              </div>
              {/* Desktop/Tablet full data table */}
              <div className="hidden overflow-x-auto rounded-[10px] border border-[#E2E8F0] bg-white sm:block">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <tr className="text-[10.5px] font-semibold uppercase tracking-wider text-[#667085]">
                    <th className="px-3 py-2.5">Order ID</th>
                    <th className="px-3 py-2.5">Service Item</th>
                    <th className="px-3 py-2.5">Customer</th>
                    <th className="px-3 py-2.5">Technician</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Payment</th>
                    <th className="px-3 py-2.5 text-right">Estimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[12px]">
                  {orders.slice(0, 5).map((order) => {
                    const st = getStatusMeta(order.status);
                    const pm = getPaymentMeta(order);
                    const isSelected = order.id === selected.id;
                    return (
                      <tr
                        key={order.id}
                        onClick={() => handleOpenOrder(order.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-[#EEF2FF]/70"
                            : "hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <td className="px-3 py-2.5 font-mono text-[11px] font-semibold text-[#4F46E5]">
                          {order.id}
                        </td>
                        <td className="px-3 py-2.5">
                          <p className="font-semibold text-[#101828]">
                            {order.item}
                          </p>
                          <p className="text-[10.5px] text-[#667085]">
                            {order.category}
                          </p>
                        </td>
                        <td className="px-3 py-2.5 text-[#101828]">
                          <p className="font-medium text-[#101828]">
                            {order.customer}
                          </p>
                          <p className="font-mono text-[10px] text-[#667085]">
                            {order.customerPhone}
                          </p>
                        </td>
                        <td className="px-3 py-2.5 text-[#475467]">
                          {order.technician}
                        </td>
                        <td className="px-3 py-2.5">
                          <span
                            className={`inline-flex rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold ${st.badgeClass}`}
                          >
                            {st.label}
                          </span>
                        </td>
                        <td className="px-3 py-2.5">
                          <span
                            className={`inline-flex rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold ${pm.badgeClass}`}
                          >
                            {pm.label}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-[11.5px] font-semibold tabular-nums text-[#101828]">
                          {order.amount > 0 ? (
                            <AedPrice amount={order.amount} />
                          ) : (
                            <span className="font-sans text-[11px] font-normal text-[#667085]">
                              Pending quote
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            </>
          )}
        </section>
      </div>
    );
  }

  /* ----------------------------- WORK ORDERS ------------------------------ */
  if (section === "orders") {
    const agreedAmount =
      selected.quoteState === "APPROVED" || selected.paid
        ? selected.amount
        : 0;
    const paidAmount = selected.paid ? selected.amount : 0;
    const balanceDue = Math.max(0, agreedAmount - paidAmount);
    const paymentMeta = getPaymentMeta(selected);
    const quoteBelowMin = quoteAmount !== null && quoteAmount < 50;

    return (
      <div className="space-y-3.5">
        {/* Filter Pills + Compact Mobile Search */}
        <div className="space-y-2">
          <div className={isMobile ? "block" : "block sm:hidden"}>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#667085]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID, name, phone..."
                aria-label="Search work orders"
                className="w-full rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pl-8 pr-3 text-[12px] text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#4F46E5] focus:bg-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ["ALL", `All (${orders.length})`],
                ["NEW", "New"],
                ["QUOTED", "Awaiting Approval"],
                ["IN_PROGRESS", "In Progress"],
                ["READY", "Ready"],
                ["COMPLETED", "Completed"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  statusFilter === val
                    ? "bg-[#4F46E5] text-white"
                    : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#475467] hover:border-[#4F46E5]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Split Queue + Active Order Workspace */}
        <div
          className={`grid gap-4 ${
            isMobile || isTablet ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Order Queue List */}
          <div
            className={`${
              isMobile || isTablet ? "" : "lg:col-span-5"
            } space-y-2 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-3`}
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-[11.5px] font-semibold text-[#101828]">
                Service Queue
              </span>
              <span className="font-mono text-[10.5px] text-[#667085]">
                {filteredOrders.length} shown
              </span>
            </div>

            <div className="max-h-[420px] space-y-2 overflow-y-auto pr-0.5">
              {filteredOrders.length === 0 ? (
                <div className="rounded-[10px] border border-dashed border-[#CBD5E1] bg-white px-4 py-8 text-center">
                  <p className="text-[12.5px] font-semibold text-[#101828]">
                    No matching work orders
                  </p>
                  <p className="mt-1 text-[11px] text-[#667085]">
                    Try another customer name, phone number, or status filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setStatusFilter("ALL");
                    }}
                    className="mt-3 rounded-[8px] border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-semibold text-[#4F46E5] hover:border-[#4F46E5]"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const st = getStatusMeta(order.status);
                  const isSelected = order.id === selected.id;
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => selectOrder(order.id)}
                      className={`w-full rounded-[10px] border p-3 text-left transition-all ${
                        isSelected
                          ? "border-[#4F46E5] bg-white shadow-sm ring-2 ring-[#4F46E5]/15"
                          : "border-[#E2E8F0] bg-white hover:border-[#C7D2FE]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                          {order.id}
                        </span>
                        <span
                          className={`rounded-[6px] px-2 py-0.5 text-[10px] font-semibold ${st.badgeClass}`}
                        >
                          {st.label}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[13px] font-semibold text-[#101828]">
                        {order.item}
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#667085]">
                        <span className="truncate">
                          {order.customer} · {order.customerPhone}
                        </span>
                        <span className="shrink-0 font-mono font-semibold text-[#101828]">
                          {order.amount > 0 ? (
                            <AedPrice amount={order.amount} />
                          ) : (
                            <span className="font-sans text-[10px] font-normal text-[#667085]">
                              Pending
                            </span>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Active Order Detail & Action Workspace (Aligned with Current Tevvit App UI) */}
          <div
            data-coach="order-action-panel"
            className={`${
              isMobile || isTablet ? "" : "lg:col-span-7"
            } rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-3.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11.5px] font-semibold text-[#4F46E5]">
                    {selected.id}
                  </span>
                  <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-medium text-[#475467]">
                    {selected.category}
                  </span>
                  {selected.priority === "Priority" && (
                    <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-semibold text-[#92400E]">
                      Priority
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-[17px] font-bold text-[#101828]">
                  {selected.item}
                </h2>
                <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12px] text-[#475467]">
                  <span className="font-semibold text-[#101828]">
                    {selected.customer}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#475467]">
                    <Phone className="h-3 w-3 text-[#4F46E5]" />
                    <span>{selected.customerPhone}</span>
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${
                    getStatusMeta(selected.status).badgeClass
                  }`}
                >
                  {getStatusMeta(selected.status).label}
                </span>
                <span
                  className={`rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${paymentMeta.badgeClass}`}
                >
                  {paymentMeta.label}
                </span>
              </div>
            </div>

            {/* Tevvit Order Money Summary Strip (Agreed Total · Paid · Balance Due) */}
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
              <div>
                <p className="text-[10px] font-medium text-[#667085]">
                  Agreed total
                </p>
                <p className="mt-0.5 font-mono text-[12.5px] font-bold tabular-nums text-[#101828]">
                  <AedPrice amount={agreedAmount} />
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-[#667085]">Paid</p>
                <p className="mt-0.5 font-mono text-[12.5px] font-bold tabular-nums text-[#067647]">
                  <AedPrice amount={paidAmount} />
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-[#667085]">
                  Balance due
                </p>
                <p
                  className={`mt-0.5 font-mono text-[12.5px] font-bold tabular-nums ${
                    balanceDue > 0 ? "text-[#B42318]" : "text-[#101828]"
                  }`}
                >
                  <AedPrice amount={balanceDue} />
                </p>
              </div>
            </div>

            {/* Issue & Assignment Summary */}
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085]">
                  Reported Issue
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#334155]">
                  {selected.issue}
                </p>
              </div>
              <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085]">
                  Assignment &amp; Communication
                </p>
                <p className="mt-1 text-[12px] font-semibold text-[#101828]">
                  {selected.technician}
                </p>
                <label className="mt-1.5 flex cursor-pointer items-center gap-2 text-[11px] text-[#334155]">
                  <input
                    type="checkbox"
                    checked={selected.whatsappEnabled}
                    onChange={() => onToggleWhatsappEnabled(selected.id)}
                    className="h-3.5 w-3.5 rounded accent-[#4F46E5]"
                  />
                  <span>WhatsApp customer alerts enabled</span>
                </label>
                <label
                  className={`mt-1 flex items-center gap-2 text-[11px] ${
                    selected.whatsappEnabled
                      ? "cursor-pointer text-[#475467]"
                      : "cursor-not-allowed text-[#98A2B3]"
                  }`}
                >
                  <input
                    type="checkbox"
                    disabled={!selected.whatsappEnabled}
                    checked={
                      selected.whatsappEnabled &&
                      selected.progressUpdatesEnabled
                    }
                    onChange={() => onToggleProgressNotifications(selected.id)}
                    className="h-3.5 w-3.5 rounded accent-[#4F46E5] disabled:opacity-50"
                  />
                  <span>Progress updates enabled</span>
                </label>
              </div>
            </div>

            {/* 4-Stage Service Stepper */}
            <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px] font-medium text-[#667085]">
              <StagePill label="Intake" done />
              <StagePill
                label="Estimate"
                done={
                  selected.quoteState === "SENT" ||
                  selected.quoteState === "APPROVED"
                }
              />
              <StagePill
                label="In Repair"
                done={
                  selected.status === "IN_PROGRESS" ||
                  selected.status === "READY" ||
                  selected.status === "COMPLETED"
                }
              />
              <StagePill
                label="Handover"
                done={selected.status === "COMPLETED"}
              />
            </div>

            {/* Contextual Primary Workflow Action */}
            <div className="mt-4 rounded-[10px] border border-[#C7D2FE] bg-[#F8FAFF] p-3.5">
              {selected.status === "NEW" && (
                <div className="space-y-3">
                  {selected.quoteState === "DECLINED" && (
                    <div className="rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[11.5px] font-medium text-[#991B1B]">
                      Customer declined the previous estimate. Adjust the
                      amount below and send a revised quotation.
                    </div>
                  )}
                  <div className="flex flex-wrap items-end gap-3">
                    <label className="min-w-[160px] flex-1 text-[11px] font-semibold text-[#101828]">
                      {selected.quoteState === "DECLINED"
                        ? "Revised estimate"
                        : "Set the price"}
                      <AedInput
                        minAmount={50}
                        invalid={quoteBelowMin}
                        value={quoteAmount}
                        onValueChange={(value) => setQuoteAmount(value)}
                        placeholder={`${template.defaultQuoteAmount}`}
                        className="mt-1"
                        inputClassName="w-full font-mono text-[13px] font-semibold text-[#101828]"
                      />
                    </label>
                    <button
                      type="button"
                      data-coach="send-quote-btn"
                      onClick={() => onPerformAction("send_quote")}
                      className="inline-flex items-center gap-2 rounded-[8px] bg-[#4F46E5] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {selected.quoteState === "DECLINED"
                          ? "Send Revised Quote"
                          : selected.whatsappEnabled
                          ? "Send Quotation"
                          : "Save Estimate"}
                      </span>
                    </button>
                  </div>
                  {quoteBelowMin && (
                    <p className="text-[11px] font-medium text-[#B42318]">
                      Minimum demo quotation is AED 50.00 (default{" "}
                      <AedPrice amount={template.defaultQuoteAmount} /> will be
                      used if left blank).
                    </p>
                  )}
                </div>
              )}

              {selected.status === "QUOTED" && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold text-[#3730A3]">
                      {selected.whatsappEnabled ? "Quotation sent" : "Estimate prepared"} —{" "}
                      <AedPrice amount={selected.amount} />
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#475467]">
                      {selected.whatsappEnabled ? (
                        <>
                          Waiting for {selected.customer.split(" ")[0]} (
                          <span className="font-mono">{selected.customerPhone}</span>
                          ) to tap <strong>Approve</strong> or{" "}
                          <strong>Decline</strong> on the simulated WhatsApp
                          phone.
                        </>
                      ) : (
                        <>
                          WhatsApp alerts are off for this order. Record
                          in-shop/phone approval directly or re-enable WhatsApp
                          above.
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {selected.whatsappEnabled ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onFocusWhatsApp(selected.id)}
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#075E54] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#064E46]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Open Customer Phone</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onPerformAction("approve_in_shop", selected.id)
                          }
                          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2 text-[12px] font-semibold text-[#101828] hover:border-[#4F46E5] hover:text-[#4F46E5]"
                        >
                          <span>Customer agreed, start work</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        data-coach="whatsapp-approve-btn"
                        onClick={() =>
                          onPerformAction("approve_in_shop", selected.id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#4338CA]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Customer agreed, start work</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {selected.status === "IN_PROGRESS" && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#101828]">
                      Approved · Service in progress
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#475467]">
                      Assigned to {selected.technician}. Mark ready when
                      testing is complete.
                    </p>
                  </div>
                  <button
                    type="button"
                    data-coach="mark-ready-btn"
                    onClick={() => onPerformAction("mark_ready")}
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#4F46E5] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm hover:bg-[#4338CA]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Mark Ready for Pickup</span>
                  </button>
                </div>
              )}

              {selected.status === "READY" && (
                <div className="space-y-2.5">
                  <p className="text-[12px] font-medium text-[#065F46]">
                    {selected.whatsappEnabled
                      ? `${selected.customer.split(" ")[0]} has been notified on WhatsApp that ${selected.item} is ready for pickup.`
                      : `${selected.item} is ready for pickup (WhatsApp alerts off).`}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      data-coach="record-payment-btn"
                      disabled={selected.paid}
                      onClick={() => onPerformAction("record_payment")}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-[8px] px-4 py-2.5 text-[12.5px] font-semibold transition-colors ${
                        selected.paid
                          ? "bg-[#ECFDF3] text-[#067647]"
                          : "bg-[#4F46E5] text-white hover:bg-[#4338CA]"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>
                        {selected.paid ? (
                          <>
                            <span>Paid (</span>
                            <AedPrice amount={selected.amount} />
                            <span>)</span>
                          </>
                        ) : (
                          <>
                            <span>Record Payment (</span>
                            <AedPrice amount={selected.amount} />
                            <span>)</span>
                          </>
                        )}
                      </span>
                    </button>
                    <button
                      type="button"
                      data-coach="complete-handover-btn"
                      disabled={!selected.paid}
                      onClick={() => onPerformAction("complete_handover")}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#101828] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1D2939] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span>Complete Handover</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {selected.status === "COMPLETED" && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#067647]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span className="text-[12.5px] font-semibold">
                      Handover completed · <AedPrice amount={selected.amount} />{" "}
                      collected
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection("owner")}
                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#4338CA]"
                  >
                    <span>See Impact in Owner Overview</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------ CUSTOMERS ------------------------------- */
  if (section === "customers") {
    return (
      <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div>
            <h2 className="text-[14px] font-semibold text-[#101828]">
              Customer Directory
            </h2>
            <p className="text-[11.5px] text-[#667085]">
              Fictional customer profiles synced with active service history
            </p>
          </div>
          <span className="rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
            {customers.length} profiles
          </span>
        </div>

        <div className="mt-3 divide-y divide-[#E2E8F0]">
          {customers.map((c) => (
            <div
              key={c.key}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-bold text-[#4F46E5]">
                  {getInitials(c.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#101828]">
                    {c.name}
                  </p>
                  <p className="flex items-center gap-1.5 truncate text-[11px] text-[#667085]">
                    <Phone className="h-3 w-3 shrink-0" />
                    <span>{c.phone}</span>
                    <span>·</span>
                    <span>{c.latest.item}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-mono text-[12px] font-semibold text-[#101828]">
                    <AedPrice amount={c.totalValue} />
                  </p>
                  <p className="text-[10.5px] text-[#667085]">
                    {c.count} {c.count === 1 ? "order" : "orders"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenOrder(c.latest.id)}
                  className="rounded-[8px] border border-[#CBD5E1] px-3 py-1.5 text-[11.5px] font-semibold text-[#101828] hover:border-[#4F46E5] hover:text-[#4F46E5]"
                >
                  Open Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ------------------------------ QUOTATIONS ------------------------------ */
  if (section === "quotations") {
    return (
      <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div>
            <h2 className="text-[14px] font-semibold text-[#101828]">
              Quotations &amp; Customer Approvals
            </h2>
            <p className="text-[11.5px] text-[#667085]">
              Track sent estimates and instant WhatsApp approvals
            </p>
          </div>
          <span className="rounded-full bg-[#FEF3C7] px-3 py-1 font-mono text-[11px] font-semibold text-[#92400E]">
            {metrics.pendingApprovals} awaiting reply
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                    {order.id}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#101828]">
                    {order.item}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#667085]">
                  {order.customer} ({order.customerPhone}) · Quote status:{" "}
                  <strong className="text-[#101828]">
                    {order.quoteState === "NONE"
                      ? "Not sent yet"
                      : order.quoteState === "SENT"
                      ? order.whatsappEnabled
                        ? "Sent via WhatsApp"
                        : "Prepared (WhatsApp off)"
                      : order.quoteState === "APPROVED"
                      ? "Approved by customer"
                      : "Declined — needs revision"}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[12.5px] font-semibold text-[#101828]">
                  {order.amount > 0 ? (
                    <AedPrice amount={order.amount} />
                  ) : (
                    <span className="font-sans text-[11px] font-normal text-[#667085]">
                      Pending
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenOrder(order.id)}
                  className="rounded-[8px] bg-[#4F46E5] px-3 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#4338CA]"
                >
                  {order.quoteState === "NONE" ? "Prepare Quote" : "View"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ------------------------------- PAYMENTS ------------------------------- */
  if (section === "payments") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4">
            <p className="text-[11px] font-medium text-[#667085]">
              Collected in Session
            </p>
            <p className="mt-1 text-[22px] font-bold tabular-nums text-[#067647]">
              <AedPrice amount={metrics.revenue} />
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4">
            <p className="text-[11px] font-medium text-[#667085]">
              Balance Due (Active)
            </p>
            <p className="mt-1 text-[22px] font-bold tabular-nums text-[#92400E]">
              <AedPrice amount={metrics.outstanding} />
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4">
            <p className="text-[11px] font-medium text-[#667085]">
              Settled Work Orders
            </p>
            <p className="mt-1 text-[22px] font-bold tabular-nums text-[#101828]">
              {orders.filter((o) => o.paid).length} / {orders.length}
            </p>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4">
          <h2 className="text-[14px] font-semibold text-[#101828]">
            Simulated Payment Ledger
          </h2>
          <p className="text-[11px] text-[#667085]">
            All payments are local browser simulations — no real charges occur.
          </p>
          <div className="mt-3 divide-y divide-[#E2E8F0]">
            {orders.map((order) => {
              const pm = getPaymentMeta(order);
              return (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#101828]">
                      <span className="font-mono text-[#4F46E5]">
                        {order.id}
                      </span>{" "}
                      · {order.customer}
                    </p>
                    <p className="text-[11px] text-[#667085]">{order.item}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold ${pm.badgeClass}`}
                    >
                      {pm.label}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#101828]">
                      <AedPrice amount={order.amount} />
                    </span>
                    {order.status === "READY" && !order.paid && (
                      <button
                        type="button"
                        onClick={() => onPerformAction("record_payment", order.id)}
                        className="rounded-[8px] bg-[#4F46E5] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#4338CA]"
                      >
                        Record
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------- TEAM --------------------------------- */
  if (section === "team") {
    return (
      <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div>
            <h2 className="text-[14px] font-semibold text-[#101828]">
              Team Workload &amp; Assignments
            </h2>
            <p className="text-[11.5px] text-[#667085]">
              Representative preview — role permissions and scheduling are
              covered in a personalized demo
            </p>
          </div>
          <span className="rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
            {template.technicians.length} specialists
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {template.technicians.map((tech) => {
            const assigned = orders.filter(
              (o) => o.technician === tech.name && o.status !== "COMPLETED"
            );
            return (
              <div
                key={tech.name}
                className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
                    {tech.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[#101828]">
                      {tech.name}
                    </p>
                    <p className="truncate text-[11px] text-[#667085]">
                      {tech.role}
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11.5px]">
                  <span className="font-semibold text-[#4F46E5]">
                    {assigned.length} active jobs
                  </span>
                  <span className="text-[#667085]">
                    {tech.completedWeek} completed this week
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ------------------------------- ACTIVITY ------------------------------- */
  return (
    <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
        <div>
          <h2 className="text-[14px] font-semibold text-[#101828]">
            Live Operational &amp; Communication Activity
          </h2>
          <p className="text-[11.5px] text-[#667085]">
            Every action you take in the demo is logged here automatically
          </p>
        </div>
        <Sparkles className="h-4 w-4 text-[#4F46E5]" />
      </div>

      <ul className="mt-3 divide-y divide-[#F1F5F9]">
        {activities.map((act) => (
          <li
            key={act.id}
            className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] ${
                  act.channel === "whatsapp"
                    ? "bg-[#D1FAE5] text-[#065F46]"
                    : act.channel === "payment"
                    ? "bg-[#EEF2FF] text-[#4F46E5]"
                    : "bg-[#F1F5F9] text-[#475467]"
                }`}
              >
                {act.channel === "whatsapp" ? (
                  <MessageSquare className="h-3.5 w-3.5" />
                ) : act.channel === "payment" ? (
                  <CreditCard className="h-3.5 w-3.5" />
                ) : (
                  <ClipboardList className="h-3.5 w-3.5" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-[#101828]">
                  {act.title}{" "}
                  <button
                    type="button"
                    onClick={() => handleOpenOrder(act.orderId)}
                    className="font-mono text-[11px] font-semibold text-[#4F46E5] hover:underline"
                  >
                    {act.orderId}
                  </button>
                </p>
                <p className="text-[11.5px] text-[#667085]">{act.detail}</p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-[10.5px] text-[#98A2B3]">
              {act.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Compact UI Subcomponents                                                   */
/* -------------------------------------------------------------------------- */

function KpiCard({
  label,
  value,
  badge,
  icon: Icon,
  iconBg,
}: {
  label: string;
  value: React.ReactNode;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
}) {
  return (
    <article className="flex flex-col gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3">
      <div className="flex items-center justify-between gap-1">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-[6px] ${iconBg}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        {badge && (
          <span className="text-[10px] font-semibold text-[#067647]">
            {badge}
          </span>
        )}
      </div>
      <p className="truncate text-[18px] font-bold leading-tight text-[#101828] tabular-nums">
        {value}
      </p>
      <p className="truncate text-[10.5px] text-[#475467]">{label}</p>
    </article>
  );
}

function StagePill({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full ${
          done ? "bg-[#4F46E5] text-white" : "bg-[#E2E8F0] text-[#98A2B3]"
        }`}
      >
        {done && <Check className="h-3 w-3" />}
      </span>
      <span className="mt-1 truncate">{label}</span>
    </div>
  );
}

function MobileOrderCard({
  order,
  selected,
  onSelect,
}: {
  order: DemoOrder;
  selected: boolean;
  onSelect: () => void;
}) {
  const st = getStatusMeta(order.status);
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-[12px] border bg-white p-3 text-left transition-all ${
        selected
          ? "border-[#4F46E5] ring-2 ring-[#4F46E5]/15"
          : "border-[#E2E8F0]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold text-[#4F46E5]">
          {order.id}
        </span>
        <span className="font-mono text-[12px] font-semibold text-[#101828]">
          {order.amount > 0 ? (
            <AedPrice amount={order.amount} />
          ) : (
            <span className="font-sans text-[10.5px] font-normal text-[#667085]">
              Pending
            </span>
          )}
        </span>
      </div>
      <p className="mt-0.5 truncate text-[13px] font-semibold text-[#101828]">
        {order.item}
      </p>
      <p className="truncate text-[11px] text-[#667085]">
        {order.customer} · {order.customerPhone}
      </p>
      <div className="mt-2 flex items-center justify-between border-t border-[#F1F5F9] pt-2">
        <span
          className={`rounded-[6px] px-2 py-0.5 text-[10px] font-semibold ${st.badgeClass}`}
        >
          {st.label}
        </span>
        <span className="text-[11px] font-semibold text-[#4F46E5]">
          Manage →
        </span>
      </div>
    </button>
  );
}

function MobileTabBtn({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 px-2 py-1 ${
        active ? "font-semibold text-[#4F46E5]" : "text-[#667085]"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
