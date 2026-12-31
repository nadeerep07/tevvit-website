"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Bell,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Home,
  IdCard,
  LayoutGrid,
  Menu,
  MessageCircle,
  PackageCheck,
  Palette,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { AedPrice } from "@/components/currency/TevvitCurrency";
import type { DemoConfig } from "@/lib/demoSession";
import type {
  DemoOrder,
  DemoStatus,
  IndustryTemplate,
} from "@/lib/demoTemplates";
import {
  STATUS_META,
  agreedAmount,
  getInitials,
  getPaymentMeta,
  isOwnerSection,
  type DemoMetrics,
  type DeviceViewport,
  type ShopBrand,
  type StaffSection,
} from "./demoTypes";
import {
  AppButton,
  Badge,
  DemoPhone,
  FIELD_CLASS,
  OrderBadges,
  PHONE_SHADOW,
  ShopMark,
} from "./demoUi";
import { OwnerDashboardView } from "./OwnerDashboardView";
import { BrandingPage, TeamPage } from "./OwnerPages";

type OrderFilter = DemoStatus | "ALL" | "LATE";
type Icon = React.ComponentType<{ className?: string }>;

interface StaffWebWorkspaceProps {
  config: DemoConfig;
  template: IndustryTemplate;
  orders: DemoOrder[];
  metrics: DemoMetrics;
  section: StaffSection;
  setSection: (section: StaffSection) => void;
  brand: ShopBrand;
  setBrand: (brand: ShopBrand) => void;
  viewport: DeviceViewport;
  onOpenOrder: (id: string) => void;
  onNewOrder: () => void;
  onShowMessages: () => void;
  onRequestDemo: () => void;
  /** The open drawer, if any. It stays inside the app, next to the customer's phone. */
  drawer: React.ReactNode;
}

type NavItem = {
  id: StaffSection;
  label: string;
  /** For the narrow menu on a phone. */
  short?: string;
  icon: Icon;
};

const WORKSPACE_NAV: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "orders", label: "Work Orders", icon: ClipboardList },
  { id: "customers", label: "Customers", icon: Users },
  { id: "more", label: "More", icon: Menu },
];

const BUSINESS_NAV: NavItem[] = [
  { id: "owner", label: "Overview", icon: BarChart3 },
  { id: "owner-team", label: "Team Members", short: "Team", icon: IdCard },
  { id: "owner-customers", label: "Customers", icon: Users },
  { id: "owner-branding", label: "Branding", icon: Palette },
];

const STATUS_FILTERS: DemoStatus[] = [
  "NEW",
  "QUOTED",
  "IN_PROGRESS",
  "READY",
  "COMPLETED",
];

const isLate = (order: DemoOrder) =>
  order.status !== "COMPLETED" && Boolean(order.promised?.late);

/**
 * The app frame. Its layout follows the width of the frame, not of the browser
 * window, so the desktop, tablet and phone views are the same app.
 */
export function StaffWebWorkspace(props: StaffWebWorkspaceProps) {
  const { viewport, section, brand, drawer } = props;

  if (viewport === "mobile") {
    const brandTop = section === "dashboard" && !drawer;
    return (
      <DemoPhone
        caption={
          isOwnerSection(section) ? "The owner's phone" : "Your team's phone"
        }
        width={330}
        statusBar={brandTop ? brand.color.main : "#FFFFFF"}
        statusText={brandTop ? "light" : "dark"}
        homeBar="#FFFFFF"
        className={PHONE_SHADOW}
      >
        <App {...props} />
      </DemoPhone>
    );
  }

  return (
    <div
      className={`mx-auto h-full max-h-[690px] w-full overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_24px_70px_-20px_rgba(16,24,40,0.16),0_4px_16px_rgba(16,24,40,0.05)] ${
        viewport === "tablet" ? "max-w-[820px]" : ""
      }`}
    >
      <App {...props} />
    </div>
  );
}

function App({
  config,
  template,
  orders,
  metrics,
  section,
  setSection,
  brand,
  setBrand,
  onOpenOrder,
  onNewOrder,
  onShowMessages,
  onRequestDemo,
  drawer,
}: StaffWebWorkspaceProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<OrderFilter>("ALL");
  const { greeting, today } = useGreeting();

  const isOwner = isOwnerSection(section);
  const nav = isOwner ? BUSINESS_NAV : WORKSPACE_NAV;
  const firstName =
    config.name?.trim() && config.name !== "Demo visitor"
      ? config.name.trim().split(/\s+/)[0]
      : "Team";

  const showOrders = (next: OrderFilter) => {
    setSearch("");
    setFilter(next);
    setSection("orders");
  };

  const page = {
    dashboard: { title: config.business, subtitle: "Live service queue" },
    orders: {
      title: "Work Orders",
      subtitle: "New orders, estimates, payments and handover",
    },
    customers: {
      title: "Customers",
      subtitle: "Everyone you have worked for",
    },
    more: {
      title: "More",
      subtitle: "Lists, messages and your business",
    },
    owner: {
      title: "Overview",
      subtitle: `How ${config.business} is doing today`,
    },
    "owner-team": {
      title: "Team Members",
      subtitle: "The people who work in your shop",
    },
    "owner-customers": {
      title: "Customers",
      subtitle: "Everyone your shop has worked for",
    },
    "owner-branding": {
      title: "Branding",
      subtitle: "Give the apps the look of your shop",
    },
  }[section];

  return (
    <div
      style={
        {
          "--brand": brand.color.main,
          "--brand-dark": brand.color.dark,
          "--brand-soft": brand.color.soft,
          "--brand-light": brand.color.light,
        } as React.CSSProperties
      }
      className="@container/app relative h-full min-h-0 w-full bg-white text-[#0F172A]"
    >
      <div className="flex h-full min-h-0 flex-col @min-[640px]/app:flex-row">
        <aside className="hidden w-[196px] shrink-0 flex-col bg-(--brand) pb-4 pl-3 pt-5 text-white @min-[640px]/app:flex">
          <div className="mb-6 flex min-w-0 items-center gap-2.5 pr-3">
            <ShopMark
              business={config.business}
              brand={brand}
              className="h-8 w-8"
            />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold leading-tight">
                {config.business}
              </p>
              <p className="truncate text-[11.5px] text-white/85">
                {isOwner ? "Tevvit Business" : "Tevvit Workspace"}
              </p>
            </div>
          </div>
          <nav
            aria-label={isOwner ? "Tevvit Business" : "Tevvit Workspace"}
            className="flex flex-col gap-1"
          >
            {nav.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                icon={item.icon}
                active={section === item.id}
                badge={item.id === "orders" ? metrics.active : undefined}
                onClick={() => setSection(item.id)}
              />
            ))}
          </nav>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {section === "dashboard" && (
            <header className="shrink-0 rounded-b-[22px] bg-(--brand) px-4 pb-4 pt-3 text-white @min-[640px]/app:hidden">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ShopMark
                    business={config.business}
                    brand={brand}
                    className="h-9 w-9"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold leading-tight">
                      {config.business}
                    </p>
                    <p className="min-h-[16px] text-[11.5px] text-white/90">
                      {today}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onShowMessages}
                  aria-label={`Messages, ${metrics.pendingApprovals} waiting for an answer`}
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-white/20 bg-white/15"
                >
                  <Bell className="h-[18px] w-[18px]" />
                  {metrics.pendingApprovals > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#BF0715] px-1 text-[11px] font-bold">
                      {metrics.pendingApprovals}
                    </span>
                  )}
                </button>
              </div>
              <p className="mt-3 text-[19px] font-semibold leading-tight">
                {greeting}, {firstName}
              </p>
              <p className="mt-0.5 text-[12.5px] text-white/90">
                {metrics.active} active orders
                {metrics.late > 0 && (
                  <span className="font-semibold"> • {metrics.late} late</span>
                )}
              </p>
            </header>
          )}

          <header
            className={`shrink-0 items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3 @min-[640px]/app:flex @min-[640px]/app:px-5 ${
              section === "dashboard" ? "hidden" : "flex"
            }`}
          >
            <div className="min-w-0">
              <h2 className="truncate text-[17px] font-bold leading-tight tracking-[-0.01em]">
                {page.title}
              </h2>
              <p className="truncate text-[12px] text-[#475569]">
                {page.subtitle}
              </p>
            </div>
            {!isOwner && (
              <div className="hidden shrink-0 items-center gap-2 @min-[640px]/app:flex">
                <AppButton
                  variant="outline"
                  onClick={onShowMessages}
                  className="!min-h-[36px] !px-3 !py-1.5 !text-[12.5px]"
                >
                  Messages
                  {metrics.pendingApprovals > 0 &&
                    ` (${metrics.pendingApprovals})`}
                </AppButton>
                <AppButton
                  data-coach="new-order"
                  onClick={onNewOrder}
                  className="!min-h-[36px] !px-3 !py-1.5 !text-[12.5px]"
                >
                  <Plus className="h-4 w-4" />
                  New Order
                </AppButton>
              </div>
            )}
          </header>

          {/* The key starts every page at the top. On a phone the page ends above
              the floating button. */}
          <div
            key={section}
            className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 @min-[640px]/app:px-5 @min-[640px]/app:pb-4 ${
              isOwner ? "pb-4" : "pb-11"
            }`}
          >
            {section === "dashboard" && (
              <Dashboard
                orders={orders}
                metrics={metrics}
                onFilter={showOrders}
                onOpenOrder={onOpenOrder}
              />
            )}
            {section === "orders" && (
              <OrderList
                orders={orders}
                search={search}
                onSearch={setSearch}
                filter={filter}
                onFilter={setFilter}
                onOpenOrder={onOpenOrder}
              />
            )}
            {section === "customers" && (
              <CustomerList orders={orders} onOpenOrder={onOpenOrder} />
            )}
            {section === "more" && (
              <MorePage
                metrics={metrics}
                onFilter={showOrders}
                onShowMessages={onShowMessages}
                onOpen={setSection}
              />
            )}
            {section === "owner" && (
              <OwnerDashboardView
                template={template}
                orders={orders}
                metrics={metrics}
                onRequestDemo={onRequestDemo}
              />
            )}
            {section === "owner-team" && (
              <TeamPage
                business={config.business}
                names={template.technicians}
              />
            )}
            {section === "owner-customers" && <CustomerList orders={orders} />}
            {section === "owner-branding" && (
              <BrandingPage
                business={config.business}
                brand={brand}
                setBrand={setBrand}
              />
            )}
          </div>

          <nav
            aria-label={`Tevvit ${isOwner ? "Business" : "Workspace"} on a phone`}
            className={`grid shrink-0 items-end border-t border-[#E2E8F0] bg-white px-1 py-1.5 @min-[640px]/app:hidden ${
              isOwner ? "grid-cols-4" : "grid-cols-5"
            }`}
          >
            {isOwner ? (
              BUSINESS_NAV.map((item) => (
                <PhoneTab
                  key={item.id}
                  icon={item.icon}
                  label={item.short ?? item.label}
                  active={section === item.id}
                  onClick={() => setSection(item.id)}
                />
              ))
            ) : (
              <>
                <PhoneTab
                  icon={Home}
                  label="Home"
                  active={section === "dashboard"}
                  onClick={() => setSection("dashboard")}
                />
                <PhoneTab
                  icon={ClipboardList}
                  label="Orders"
                  active={section === "orders"}
                  onClick={() => setSection("orders")}
                />
                <button
                  type="button"
                  onClick={onNewOrder}
                  aria-label="New Order"
                  className="group relative flex min-h-[46px] flex-col items-center justify-end text-[11px] font-semibold text-(--brand) outline-none"
                >
                  <span className="absolute bottom-[19px] rounded-full bg-white p-[5px] shadow-[0_6px_16px_rgba(16,24,40,0.2)] outline-(--brand) transition-transform group-focus-visible:outline-2 group-active:scale-95">
                    <span
                      data-coach="new-order"
                      data-coach-hand="above"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-(--brand) text-white"
                    >
                      <Plus className="h-6 w-6" strokeWidth={2.4} />
                    </span>
                  </span>
                  New
                </button>
                <PhoneTab
                  icon={Users}
                  label="Customers"
                  active={section === "customers"}
                  onClick={() => setSection("customers")}
                />
                <PhoneTab
                  icon={Menu}
                  label="More"
                  active={section === "more"}
                  onClick={() => setSection("more")}
                />
              </>
            )}
          </nav>
        </div>
      </div>

      {drawer}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Pages                                                                      */
/* -------------------------------------------------------------------------- */

function Dashboard({
  orders,
  metrics,
  onFilter,
  onOpenOrder,
}: {
  orders: DemoOrder[];
  metrics: DemoMetrics;
  onFilter: (filter: OrderFilter) => void;
  onOpenOrder: (id: string) => void;
}) {
  const active = orders.filter((order) => order.status !== "COMPLETED");
  const cards: {
    title: string;
    value: number;
    subtitle: string;
    filter: OrderFilter;
  }[] = [
    {
      title: "Total Active",
      value: metrics.active,
      subtitle: "Open orders",
      filter: "ALL",
    },
    {
      title: "Awaiting Approval",
      value: metrics.pendingApprovals,
      subtitle: "Customer estimate pending",
      filter: "QUOTED",
    },
    {
      title: "Ready for Collection",
      value: metrics.readyForCollection,
      subtitle: "Awaiting customer pickup",
      filter: "READY",
    },
    {
      title: "Late Orders",
      value: metrics.late,
      subtitle: "Past the promised date",
      filter: "LATE",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2.5 @min-[900px]/app:grid-cols-4">
        {cards.map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={() => onFilter(card.filter)}
            className="rounded-[12px] border border-[#E2E8F0] bg-white px-3.5 py-3 text-left shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-colors hover:border-(--brand)"
          >
            <span className="block text-[12px] font-semibold text-[#475569]">
              {card.title}
            </span>
            <span className="mt-1 block text-[22px] font-semibold leading-tight tabular-nums">
              {card.value}
            </span>
            <span className="mt-0.5 block text-[11.5px] text-[#475569]">
              {card.subtitle}
            </span>
          </button>
        ))}
      </div>

      <section aria-labelledby="demo-active-queue">
        <h3 id="demo-active-queue" className="text-[15.5px] font-bold">
          Active Queue
        </h3>
        <p className="mb-2.5 text-[12.5px] text-[#475569]">
          Tap an order to send a price, take a payment or hand it over.
        </p>
        <OrderCards orders={active} onOpenOrder={onOpenOrder} />
      </section>
    </div>
  );
}

function OrderList({
  orders,
  search,
  onSearch,
  filter,
  onFilter,
  onOpenOrder,
}: {
  orders: DemoOrder[];
  search: string;
  onSearch: (search: string) => void;
  filter: OrderFilter;
  onFilter: (filter: OrderFilter) => void;
  onOpenOrder: (id: string) => void;
}) {
  const chips = useMemo(
    () =>
      [
        { value: "ALL" as OrderFilter, label: "All", count: orders.length },
        {
          value: "LATE" as OrderFilter,
          label: "Late",
          count: orders.filter(isLate).length,
        },
        ...STATUS_FILTERS.map((status) => ({
          value: status as OrderFilter,
          label: STATUS_META[status].label,
          count: orders.filter((order) => order.status === status).length,
        })),
      ].filter((chip) => chip.count > 0 || chip.value === filter),
    [orders, filter]
  );

  const shown = useMemo(() => {
    const text = search.trim().toLowerCase();
    const digits = text.replace(/\D/g, "");
    return orders.filter((order) => {
      if (filter === "LATE" ? !isLate(order) : filter !== "ALL" && order.status !== filter)
        return false;
      if (!text) return true;
      return (
        [order.id, order.customer, order.item].some((value) =>
          value.toLowerCase().includes(text)
        ) ||
        (digits.length > 2 &&
          order.customerPhone.replace(/\D/g, "").includes(digits))
      );
    });
  }, [orders, search, filter]);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search order, customer or phone..."
          aria-label="Search work orders"
          className={`${FIELD_CLASS} pl-9`}
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {chips.map((chip) => (
          <button
            key={chip.value}
            type="button"
            aria-pressed={filter === chip.value}
            onClick={() => onFilter(chip.value)}
            className={`min-h-[34px] rounded-full border px-3 text-[12.5px] font-semibold transition-colors ${
              filter === chip.value
                ? "border-(--brand) bg-(--brand-soft) text-(--brand)"
                : "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-(--brand)"
            }`}
          >
            {chip.label} <span className="tabular-nums">{chip.count}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#CBD5E1] px-4 py-8 text-center">
          <p className="text-[14px] font-semibold">No orders found</p>
          <AppButton
            variant="outline"
            onClick={() => {
              onSearch("");
              onFilter("ALL");
            }}
            className="mt-3"
          >
            Show all orders
          </AppButton>
        </div>
      ) : (
        <>
          <div className="@min-[820px]/app:hidden">
            <OrderCards orders={shown} onOpenOrder={onOpenOrder} />
          </div>
          <div className="hidden overflow-hidden rounded-[12px] border border-[#E2E8F0] @min-[820px]/app:block">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead className="bg-[#F8FAFC] text-[12px] text-[#475569]">
                <tr>
                  <Th>Reference ID</Th>
                  <Th>Customer &amp; Item</Th>
                  <Th>Status</Th>
                  <Th className="hidden @min-[980px]/app:table-cell">
                    Technician
                  </Th>
                  <Th>Promised</Th>
                  <Th>Payment</Th>
                  <Th className="text-right">Agreed Amount</Th>
                </tr>
              </thead>
              <tbody>
                {shown.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => onOpenOrder(order.id)}
                    className="cursor-pointer border-t border-[#E2E8F0] hover:bg-[#F8FAFC]"
                  >
                    <Td>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onOpenOrder(order.id);
                        }}
                        className="whitespace-nowrap font-mono text-[12px] font-semibold text-(--brand) hover:underline"
                      >
                        {order.id}
                      </button>
                    </Td>
                    <Td>
                      <span className="block font-semibold">
                        {order.customer}
                      </span>
                      <span className="block text-[12px] text-[#475569]">
                        {order.item}
                      </span>
                    </Td>
                    <Td>
                      <Badge {...STATUS_META[order.status]} />
                    </Td>
                    <Td className="hidden @min-[980px]/app:table-cell">
                      {order.technician}
                    </Td>
                    <Td
                      className={
                        isLate(order) ? "font-semibold text-[#BF0715]" : ""
                      }
                    >
                      {order.promised?.label ?? "—"}
                    </Td>
                    <Td>
                      <Badge {...getPaymentMeta(order)} />
                    </Td>
                    <Td className="whitespace-nowrap text-right font-semibold tabular-nums">
                      <AgreedPrice order={order} />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function CustomerList({
  orders,
  onOpenOrder,
}: {
  orders: DemoOrder[];
  /** Without this the list is only for reading. */
  onOpenOrder?: (id: string) => void;
}) {
  const customers = useMemo(() => {
    const byPhone = new Map<string, { latest: DemoOrder; count: number }>();
    for (const order of orders) {
      const known = byPhone.get(order.customerPhone);
      if (known) known.count += 1;
      else byPhone.set(order.customerPhone, { latest: order, count: 1 });
    }
    return Array.from(byPhone.values());
  }, [orders]);
  const Row = onOpenOrder ? "button" : "div";

  return (
    <ul className="overflow-hidden rounded-[12px] border border-[#E2E8F0]">
      {customers.map(({ latest, count }) => (
        <li
          key={latest.customerPhone}
          className="border-t border-[#E2E8F0] first:border-t-0"
        >
          <Row
            type={onOpenOrder && "button"}
            onClick={onOpenOrder && (() => onOpenOrder(latest.id))}
            className={`flex w-full items-center gap-3 px-3.5 py-3 text-left ${
              onOpenOrder ? "hover:bg-[#F8FAFC]" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--brand-soft) text-[12px] font-bold text-(--brand)"
            >
              {getInitials(latest.customer)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold">
                {latest.customer}
              </span>
              <span className="block truncate text-[12.5px] text-[#475569]">
                {latest.customerPhone}
              </span>
            </span>
            {/* A phone has room only for the name, the number and the count */}
            <span className="min-w-0 max-w-[45%] text-right text-[12.5px] text-[#475569]">
              <span className="hidden truncate @min-[440px]/app:block">
                {latest.item}
              </span>
              <span className="block">
                {count} {count === 1 ? "order" : "orders"}
              </span>
            </span>
          </Row>
        </li>
      ))}
    </ul>
  );
}

/** Leads only to pages of this demo. Settings are shown in a personalized demo. */
function MorePage({
  metrics,
  onFilter,
  onShowMessages,
  onOpen,
}: {
  metrics: DemoMetrics;
  onFilter: (filter: OrderFilter) => void;
  onShowMessages: () => void;
  onOpen: (section: StaffSection) => void;
}) {
  const ready = metrics.readyForCollection;
  const waiting = metrics.pendingApprovals;
  const groups: {
    title: string;
    rows: { icon: Icon; title: string; subtitle: string; onClick: () => void }[];
  }[] = [
    {
      title: "Operations",
      rows: [
        {
          icon: PackageCheck,
          title: "Ready for Collection",
          subtitle: `${ready} ${ready === 1 ? "order" : "orders"} to pick up`,
          onClick: () => onFilter("READY"),
        },
        {
          icon: ClipboardCheck,
          title: "Awaiting Approval",
          subtitle: `${waiting} ${waiting === 1 ? "estimate" : "estimates"} sent`,
          onClick: () => onFilter("QUOTED"),
        },
        {
          icon: MessageCircle,
          title: "WhatsApp messages",
          subtitle: "What your customers get",
          onClick: onShowMessages,
        },
      ],
    },
    {
      title: "Business",
      rows: [
        {
          icon: BarChart3,
          title: "Overview",
          subtitle: "Money and open orders",
          onClick: () => onOpen("owner"),
        },
        {
          icon: IdCard,
          title: "Team Members",
          subtitle: "Who works in your shop",
          onClick: () => onOpen("owner-team"),
        },
        {
          icon: Palette,
          title: "Branding",
          subtitle: "Your logo and color",
          onClick: () => onOpen("owner-branding"),
        },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-4 @min-[820px]/app:grid-cols-2">
      {groups.map((group) => (
        <section
          key={group.title}
          aria-label={group.title}
          className="overflow-hidden rounded-[12px] border border-[#E2E8F0]"
        >
          <h3 className="bg-[#F8FAFC] px-3.5 py-2 text-[12px] font-semibold text-[#475569]">
            {group.title}
          </h3>
          <ul>
            {group.rows.map(({ icon: RowIcon, title, subtitle, onClick }) => (
              <li key={title} className="border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={onClick}
                  className="flex min-h-[56px] w-full items-center gap-3 px-3.5 py-2 text-left hover:bg-[#F8FAFC]"
                >
                  <RowIcon className="h-5 w-5 shrink-0 text-(--brand)" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold">
                      {title}
                    </span>
                    <span className="block truncate text-[12.5px] text-[#475569]">
                      {subtitle}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Small parts                                                                */
/* -------------------------------------------------------------------------- */

function OrderCards({
  orders,
  onOpenOrder,
}: {
  orders: DemoOrder[];
  onOpenOrder: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2.5 @min-[560px]/app:grid-cols-2">
      {orders.map((order) => (
        <button
          key={order.id}
          type="button"
          onClick={() => onOpenOrder(order.id)}
          className="flex min-w-0 flex-col gap-2 rounded-[12px] border border-[#E2E8F0] bg-white px-3.5 py-3 text-left shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-colors hover:border-(--brand)"
        >
          <span className="font-mono text-[12px] font-semibold text-(--brand)">
            {order.id}
          </span>
          <span className="block min-w-0">
            <span className="block truncate text-[14px] font-semibold">
              {order.customer}
            </span>
            <span className="block truncate text-[12.5px] text-[#475569]">
              {order.item}
            </span>
          </span>
          <span className="flex flex-wrap gap-1.5">
            <OrderBadges order={order} />
            {order.promised && order.status !== "COMPLETED" && (
              <Badge
                label={order.promised.label}
                tone={order.promised.late ? "danger" : "neutral"}
              />
            )}
          </span>
          <span className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2 text-[12.5px]">
            <span className="truncate text-[#475569]">
              Tech: {order.technician}
            </span>
            <span className="shrink-0 font-semibold tabular-nums">
              <AgreedPrice order={order} />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

function AgreedPrice({ order }: { order: DemoOrder }) {
  const agreed = agreedAmount(order);
  return agreed > 0 ? (
    <AedPrice amount={agreed} />
  ) : (
    <span className="font-normal text-[#475569]">—</span>
  );
}

function Th({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <th
      scope="col"
      className={`whitespace-nowrap px-3 py-2.5 font-semibold ${className}`}
    >
      {children}
    </th>
  );
}

function Td({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <td className={`px-3 py-2.5 align-middle ${className}`}>{children}</td>;
}

function SidebarItem({
  label,
  icon: ItemIcon,
  active,
  badge,
  onClick,
}: {
  label: string;
  icon: Icon;
  active: boolean;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center gap-2.5 px-3 py-2.5 text-left text-[13px] transition-colors ${
        active
          ? "rounded-l-[14px] bg-white font-semibold text-(--brand)"
          : "mr-3 rounded-[8px] font-medium text-white hover:bg-white/10"
      }`}
    >
      {active && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[14px] right-0 h-[14px] w-[14px] bg-[radial-gradient(circle_at_0_0,transparent_14px,#FFFFFF_14.5px)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[14px] right-0 h-[14px] w-[14px] bg-[radial-gradient(circle_at_0_100%,transparent_14px,#FFFFFF_14.5px)]"
          />
        </>
      )}
      <ItemIcon className="h-[18px] w-[18px] shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge !== undefined && (
        <span
          className={`rounded-[6px] px-1.5 font-mono text-[11.5px] font-semibold tabular-nums ${
            active ? "bg-(--brand)/12" : "bg-white/18"
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function PhoneTab({
  icon: TabIcon,
  label,
  active,
  onClick,
}: {
  icon: Icon;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-[46px] flex-col items-center justify-end gap-[3px] text-[11px] ${
        active ? "font-bold text-(--brand)" : "font-medium text-[#475569]"
      }`}
    >
      <TabIcon className="h-[22px] w-[22px]" />
      {label}
    </button>
  );
}

/** Set after loading, so the prebuilt page never shows another day or time. */
function useGreeting() {
  const [state, setState] = useState({ greeting: "Welcome", today: "" });
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    setState({
      greeting:
        hour >= 4 && hour < 12
          ? "Good morning"
          : hour >= 12 && hour < 17
            ? "Good afternoon"
            : "Good evening",
      today: new Intl.DateTimeFormat("en-AE", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(now),
    });
  }, []);
  return state;
}
