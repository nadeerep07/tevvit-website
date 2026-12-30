"use client";

import React from "react";
import { AedAnimatedPrice, AedPrice } from "@/components/currency/TevvitCurrency";
import { formatAed } from "@/lib/currency";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Clock,
  CreditCard,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import type { DemoConfig } from "@/lib/demoSession";
import type {
  DemoActivityEvent,
  DemoOrder,
  IndustryTemplate,
} from "@/lib/demoTemplates";
import {
  type DemoMetrics,
  type DeviceViewport,
  getInitials,
  getStatusMeta,
} from "./demoTypes";

interface OwnerDashboardViewProps {
  config: DemoConfig;
  template: IndustryTemplate;
  orders: DemoOrder[];
  activities: DemoActivityEvent[];
  metrics: DemoMetrics;
  viewport: DeviceViewport;
  demoCompletedCount: number;
  onSelectOrder: (id: string) => void;
  onRequestDemo: () => void;
}

export function OwnerDashboardView({
  config,
  template,
  orders,
  activities,
  metrics,
  viewport,
  demoCompletedCount,
  onSelectOrder,
  onRequestDemo,
}: OwnerDashboardViewProps) {
  const isMobile = viewport === "mobile";
  const isTablet = viewport === "tablet";

  // Combine weekly baseline with live demo revenue & completed orders
  const baselineRevenue = template.weeklyBaseline.reduce(
    (sum, d) => sum + d.revenue,
    0
  );
  const baselineCompleted = template.weeklyBaseline.reduce(
    (sum, d) => sum + d.completed,
    0
  );
  const totalWeeklyRevenue = baselineRevenue + metrics.revenue;
  const totalWeeklyCompleted = baselineCompleted + metrics.completed;

  const chartDays = [
    ...template.weeklyBaseline,
    {
      day: "Today",
      revenue: metrics.revenue,
      completed: metrics.completed,
      isToday: true,
    },
  ];
  const maxRev = Math.max(1, ...chartDays.map((d) => d.revenue));

  const settledOrActiveApproved = orders.filter(
    (o) => o.paid || o.quoteState === "APPROVED"
  );
  const collectionRate =
    settledOrActiveApproved.length > 0
      ? Math.round(
          ((orders.filter((o) => o.paid).length + 12) /
            (settledOrActiveApproved.length + 12)) *
            100
        )
      : 92;

  return (
    <div className="space-y-5">
      {/* Owner Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] via-[#F8FAFC] to-white p-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[10px] font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              Owner Business Overview
            </span>
            <span className="text-[11px] font-medium text-[#464555]">
              business.tevvit.com · Live Snapshot
            </span>
          </div>
          <h2 className="mt-1.5 text-[18px] font-bold tracking-[-0.025em] text-[#101828]">
            {config.business} — Performance &amp; Visibility
          </h2>
          <p className="mt-0.5 text-[12px] text-[#475467]">
            {demoCompletedCount > 0
              ? "Live impact: Your demo actions updated collected revenue and active workflow metrics in real time."
              : "Every work order, approval, and payment in Staff Web updates this overview automatically."}
          </p>
        </div>

        <button
          type="button"
          onClick={onRequestDemo}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
        >
          <span>See Full Owner Reporting</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Primary KPI Grid */}
      <div
        data-coach="owner-kpis"
        className={`grid gap-3 ${
          isMobile
            ? "grid-cols-2"
            : isTablet
            ? "grid-cols-3"
            : "grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
        }`}
      >
        <OwnerKpiCard
          label="Weekly Revenue"
          value={<AedAnimatedPrice amount={totalWeeklyRevenue} />}
          delta={<><span>+</span><AedPrice amount={metrics.revenue} /> <span>live</span></>}
          deltaPositive
          icon={CreditCard}
          iconTone="bg-[#EEF2FF] text-[#4F46E5]"
        />
        <OwnerKpiCard
          label="Service Volume"
          value={`${totalWeeklyCompleted + metrics.active}`}
          delta={`${metrics.total} in queue`}
          icon={ClipboardList}
          iconTone="bg-[#F1F3FF] text-[#4F46E5]"
        />
        <OwnerKpiCard
          label="Active Operations"
          value={metrics.active}
          delta={`${metrics.inProgress} in progress`}
          icon={Activity}
          iconTone="bg-[#E0F2FE] text-[#006398]"
        />
        <OwnerKpiCard
          label="Pending Approvals"
          value={metrics.pendingApprovals}
          delta="Via WhatsApp"
          icon={Clock}
          iconTone="bg-[#FEF3C7] text-[#904D00]"
        />
        <OwnerKpiCard
          label="Completed Services"
          value={totalWeeklyCompleted}
          delta={`${metrics.completed} today`}
          deltaPositive
          icon={CheckCircle2}
          iconTone="bg-[#D1FAE5] text-[#006C4A]"
        />
        <OwnerKpiCard
          label="Still to Be Paid"
          value={<AedAnimatedPrice amount={metrics.outstanding} />}
          delta={`${collectionRate}% collected`}
          icon={Wallet}
          iconTone="bg-[#FCE7F3] text-[#9D174D]"
        />
      </div>

      {/* Analytics Row: Weekly Revenue & Volume Trend + Collection Performance */}
      <div
        className={`grid gap-4 ${
          isMobile || isTablet ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
        }`}
      >
        {/* Weekly Revenue & Volume Chart */}
        <article
          className={`${
            isMobile || isTablet ? "" : "lg:col-span-7"
          } flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-semibold text-[#101828]">
                Weekly Revenue &amp; Service Throughput
              </h3>
              <p className="mt-0.5 text-[11.5px] text-[#667085]">
                Collected this week:{" "}
                <strong className="tabular-nums text-[#101828]">
                  <AedPrice amount={totalWeeklyRevenue} />
                </strong>{" "}
                across {totalWeeklyCompleted} completed jobs
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#D1FAE5] px-2.5 py-1 text-[11px] font-semibold text-[#065F46]">
              <TrendingUp className="h-3 w-3" />
              Live synced
            </span>
          </div>

          <div className="mt-5 grid h-40 grid-cols-7 items-end gap-2 border-b border-[#E2E8F0] pb-2 pt-4 sm:gap-3">
            {chartDays.map((bar) => {
              const pct =
                bar.revenue === 0
                  ? 12
                  : Math.max(20, Math.round((bar.revenue / maxRev) * 100));
              const isToday = "isToday" in bar && bar.isToday;
              const compactLabel =
                bar.revenue >= 1000
                  ? `${(bar.revenue / 1000).toFixed(1)}k`
                  : `${Math.round(bar.revenue)}`;
              return (
                <div
                  key={bar.day}
                  className="flex h-full flex-col items-center justify-end gap-1.5"
                >
                  <span className="hidden font-mono text-[9.5px] font-medium text-[#667085] sm:inline">
                    {compactLabel}
                  </span>
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      className={`w-full max-w-[34px] rounded-t-[6px] transition-all duration-500 ${
                        isToday
                          ? "bg-[#4F46E5] shadow-[0_4px_14px_rgba(79,70,229,0.35)]"
                          : "bg-[#C7D2FE] hover:bg-[#818CF8]"
                      }`}
                      style={{ height: `${pct}%` }}
                      title={`${bar.day}: ${formatAed(bar.revenue)} (${bar.completed} jobs)`}
                    />
                  </div>
                  <span
                    className={`text-[10.5px] font-medium ${
                      isToday ? "font-bold text-[#4F46E5]" : "text-[#667085]"
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        {/* Team Activity & Operational Breakdown */}
        <article
          className={`${
            isMobile || isTablet ? "" : "lg:col-span-5"
          } flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5`}
        >
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-[#101828]">
                Team Activity &amp; Capacity
              </h3>
              <Users className="h-4 w-4 text-[#4F46E5]" />
            </div>
            <p className="mt-0.5 text-[11.5px] text-[#667085]">
              Active workload distribution across technicians
            </p>

            <div className="mt-4 space-y-3">
              {template.technicians.map((tech) => {
                const activeJobs = orders.filter(
                  (o) => o.technician === tech.name && o.status !== "COMPLETED"
                ).length;
                const completedJobs =
                  tech.completedWeek +
                  orders.filter(
                    (o) =>
                      o.technician === tech.name && o.status === "COMPLETED"
                  ).length;
                const pct = Math.min(100, Math.max(24, activeJobs * 28));
                return (
                  <div
                    key={tech.name}
                    className="rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#4F46E5]">
                          {tech.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-semibold text-[#101828]">
                            {tech.name}
                          </p>
                          <p className="truncate text-[10.5px] text-[#667085]">
                            {tech.role}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                          {activeJobs} active
                        </p>
                        <p className="text-[10px] text-[#667085]">
                          {completedJobs} done/wk
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                      <div
                        className="h-full rounded-full bg-[#4F46E5] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </article>
      </div>

      {/* Bottom Row: Recent Business Activity + Live Order Status Summary */}
      <div
        className={`grid gap-4 ${
          isMobile || isTablet ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
        }`}
      >
        <article
          className={`${
            isMobile || isTablet ? "" : "lg:col-span-6"
          } rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-semibold text-[#101828]">
              Recent Business Activity
            </h3>
            <span className="font-mono text-[10.5px] text-[#4F46E5]">
              Live Feed
            </span>
          </div>
          <ul className="mt-3.5 divide-y divide-[#F1F5F9]">
            {activities.slice(0, 5).map((act) => (
              <li
                key={act.id}
                className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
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
                      <BarChart3 className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold text-[#101828]">
                      {act.title}{" "}
                      <span className="font-mono text-[10.5px] font-medium text-[#4F46E5]">
                        {act.orderId}
                      </span>
                    </p>
                    <p className="truncate text-[11px] text-[#667085]">
                      {act.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-[#98A2B3]">
                  {act.time}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article
          className={`${
            isMobile || isTablet ? "" : "lg:col-span-6"
          } rounded-[12px] border border-[#E2E8F0] bg-white p-4 sm:p-5`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-semibold text-[#101828]">
              Orders Impacting Today&apos;s Metrics
            </h3>
            <span className="text-[11px] text-[#667085]">
              Click any order to inspect
            </span>
          </div>
          <div className="mt-3.5 space-y-2">
            {orders.slice(0, 6).map((order) => {
              const statusMeta = getStatusMeta(order.status);
              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => onSelectOrder(order.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-left transition-colors hover:border-[#4F46E5] hover:bg-[#EEF2FF]/40"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[10.5px] font-bold text-[#4F46E5] shadow-xs">
                      {getInitials(order.customer)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-[#101828]">
                        {order.item}
                      </p>
                      <p className="truncate text-[10.5px] text-[#667085]">
                        {order.id} · {order.customer} · {order.customerPhone}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`hidden rounded-[6px] px-2 py-0.5 text-[10px] font-semibold sm:inline-flex ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                    <span className="font-mono text-[11.5px] font-semibold tabular-nums text-[#101828]">
                      {order.amount > 0 ? (
                        <AedPrice amount={order.amount} />
                      ) : (
                        <span className="text-[10.5px] font-normal text-[#667085]">
                          Pending
                        </span>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </article>
      </div>
    </div>
  );
}

function OwnerKpiCard({
  label,
  value,
  delta,
  deltaPositive,
  icon: Icon,
  iconTone,
}: {
  label: string;
  value: React.ReactNode;
  delta: React.ReactNode;
  deltaPositive?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  iconTone: string;
}) {
  return (
    <article className="flex flex-col justify-between gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-[6px] ${iconTone}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span
          className={`truncate text-[10px] font-semibold ${
            deltaPositive ? "text-[#067647]" : "text-[#667085]"
          }`}
        >
          {delta}
        </span>
      </div>
      <div className="mt-1">
        <p className="truncate text-[18px] font-bold leading-tight tracking-[-0.02em] text-[#101828] tabular-nums">
          {value}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-[#475467]">{label}</p>
      </div>
    </article>
  );
}
