"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { AedAnimatedPrice } from "@/components/currency/TevvitCurrency";
import type { DemoOrder, IndustryTemplate } from "@/lib/demoTemplates";
import { STATUS_META, type DemoMetrics } from "./demoTypes";
import { Badge } from "./demoUi";

interface OwnerDashboardViewProps {
  template: IndustryTemplate;
  orders: DemoOrder[];
  metrics: DemoMetrics;
  onRequestDemo: () => void;
}

const count = (value: number, word: string) =>
  `${value} ${word}${value === 1 ? "" : "s"}`;

/** Names of the six days before today, oldest first, then "Today". */
function lastSevenDays(): string[] {
  const names = new Intl.DateTimeFormat("en-AE", { weekday: "short" });
  return Array.from({ length: 7 }, (_, index) => {
    if (index === 6) return "Today";
    const day = new Date();
    day.setDate(day.getDate() - (6 - index));
    return names.format(day);
  });
}

/** A short look at the separate owner app. Reports and settings are shown in a personal demo. */
export function OwnerDashboardView({
  template,
  orders,
  metrics,
  onRequestDemo,
}: OwnerDashboardViewProps) {
  const amounts = [...template.previousDays, metrics.collectedToday];
  const week = amounts.reduce((sum, amount) => sum + amount, 0);
  const highest = Math.max(...amounts);
  const days = lastSevenDays();

  return (
    <div className="flex flex-col gap-4">
      <div
        data-coach="owner-kpis"
        className="grid grid-cols-2 gap-2.5 @min-[900px]/app:grid-cols-4"
      >
        <OwnerCard
          title="Active orders"
          value={metrics.active}
          subtitle="Not handed over yet"
        />
        <OwnerCard
          title="Collected today"
          value={<AedAnimatedPrice amount={metrics.collectedToday} />}
          subtitle={count(metrics.paymentsToday, "payment")}
        />
        <OwnerCard
          title="Last 7 days"
          value={<AedAnimatedPrice amount={week} />}
          subtitle="Collected"
        />
        <OwnerCard
          title="Still to be paid"
          value={<AedAnimatedPrice amount={metrics.outstanding} />}
          subtitle={count(metrics.outstandingOrders, "order")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 @min-[820px]/app:grid-cols-[1.15fr_1fr]">
        <section
          aria-label="Collected per day"
          className="flex flex-col rounded-[12px] border border-[#E2E8F0] px-4 py-3.5"
        >
          <h3 className="text-[14.5px] font-bold">Collected per day</h3>
          <p className="text-[12px] text-[#475569]">Sample amounts in AED</p>
          <ol className="mt-3 grid min-h-[168px] flex-1 grid-cols-7 gap-2">
            {amounts.map((amount, index) => {
              const today = index === amounts.length - 1;
              return (
                <li key={days[index] + index} className="flex min-w-0 flex-col">
                  <span className="flex min-h-0 flex-1 flex-col items-center justify-end gap-1">
                    <span className="text-[11px] tabular-nums text-[#475569]">
                      {amount.toLocaleString("en-AE")}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        height: `${Math.round((amount / highest) * 82)}%`,
                      }}
                      className={`min-h-[3px] w-full max-w-[34px] rounded-t-[5px] transition-[height] duration-500 motion-reduce:transition-none ${
                        today ? "bg-(--brand)" : "bg-(--brand-light)"
                      }`}
                    />
                  </span>
                  <span
                    className={`border-t border-[#E2E8F0] pt-1 text-center text-[11.5px] ${
                      today
                        ? "font-semibold text-(--brand)"
                        : "text-[#475569]"
                    }`}
                  >
                    {days[index]}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          aria-label="Recent work orders"
          className="rounded-[12px] border border-[#E2E8F0] px-4 py-3.5"
        >
          <h3 className="text-[14.5px] font-bold">Recent Work Orders</h3>
          <ul className="mt-1.5">
            {orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] py-2 first:border-t-0"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold">
                    {order.item}
                  </span>
                  <span className="block truncate text-[12px] text-[#475569]">
                    {order.customer}
                  </span>
                </span>
                <Badge {...STATUS_META[order.status]} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3">
        <p className="min-w-0 flex-1 basis-[240px] text-[13px] text-[#312E81]">
          <strong className="block text-[14px] font-semibold">
            See how Tevvit can bring your entire service operation together.
          </strong>
          This short preview uses sample data. In a personalized demo we show
          the complete owner app for your shop.
        </p>
        <button
          type="button"
          onClick={onRequestDemo}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] bg-[#4F46E5] px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#4338CA]"
        >
          See the full owner app
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function OwnerCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: React.ReactNode;
  subtitle: string;
}) {
  return (
    <article className="min-w-0 rounded-[12px] border border-[#E2E8F0] px-3.5 py-3 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
      <p className="text-[12px] font-semibold text-[#475569]">{title}</p>
      <p className="mt-1 truncate text-[17px] font-semibold leading-tight tabular-nums @min-[330px]/app:text-[19px]">
        {value}
      </p>
      <p className="mt-0.5 text-[11.5px] text-[#475569]">{subtitle}</p>
    </article>
  );
}
