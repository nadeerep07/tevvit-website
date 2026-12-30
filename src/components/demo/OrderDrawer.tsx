"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { AedInput, AedPrice } from "@/components/currency/TevvitCurrency";
import type { DemoActivityEvent, DemoOrder } from "@/lib/demoTemplates";
import {
  AppButton,
  AppDrawer,
  Badge,
  FIELD_CLASS,
  LocalPicture,
  OrderBadges,
} from "./demoUi";
import { agreedAmount, type OrderTab } from "./demoTypes";

interface OrderDrawerProps {
  order: DemoOrder;
  activities: DemoActivityEvent[];
  tab: OrderTab;
  setTab: (tab: OrderTab) => void;
  price: number | null;
  setPrice: (price: number | null) => void;
  onPerformAction: (action: string) => void;
  onShowCustomerPhone: () => void;
  onShowOwner: () => void;
  onClose: () => void;
}

/** One order: money on top, its parts in tabs, and the next step at the bottom. */
export function OrderDrawer({
  order,
  activities,
  tab,
  setTab,
  price,
  setPrice,
  onPerformAction,
  onShowCustomerPhone,
  onShowOwner,
  onClose,
}: OrderDrawerProps) {
  const [priceMissing, setPriceMissing] = useState(false);
  const firstName = order.customer.split(" ")[0];
  const agreed = agreedAmount(order);
  const paid = order.paid ? agreed : 0;
  const due = agreed - paid;

  const sendEstimate = () => {
    if (!price || price <= 0) {
      setPriceMissing(true);
      return;
    }
    setPriceMissing(false);
    onPerformAction("send_quote");
  };

  const footer = () => {
    if (order.status === "NEW") {
      return tab === "estimate" ? (
        <AppButton data-coach="send-estimate" onClick={sendEstimate}>
          Send estimate to customer
        </AppButton>
      ) : (
        <AppButton
          data-coach="prepare-estimate"
          onClick={() => setTab("estimate")}
        >
          Prepare estimate
        </AppButton>
      );
    }
    if (order.status === "QUOTED") {
      return (
        <AppButton
          variant="outline"
          onClick={() => onPerformAction("approve_in_shop")}
        >
          Customer agreed, start work
        </AppButton>
      );
    }
    if (tab === "payments" && due > 0) {
      return (
        <AppButton onClick={() => onPerformAction("record_payment")}>
          Record payment
        </AppButton>
      );
    }
    if (order.status === "IN_PROGRESS") {
      return (
        <AppButton
          data-coach="mark-ready"
          onClick={() => onPerformAction("mark_ready")}
        >
          Ready for pickup
        </AppButton>
      );
    }
    if (order.status === "READY") {
      return tab === "handover" ? (
        <AppButton
          data-coach="hand-over"
          onClick={() => onPerformAction("complete_handover")}
        >
          {due > 0 ? (
            <span>
              Hand over, <AedPrice amount={due} /> received
            </span>
          ) : (
            "Hand over"
          )}
        </AppButton>
      ) : (
        <AppButton data-coach="open-handover" onClick={() => setTab("handover")}>
          Hand over
        </AppButton>
      );
    }
    return (
      <AppButton
        variant="outline"
        data-coach="see-owner"
        onClick={onShowOwner}
      >
        See what the owner sees
      </AppButton>
    );
  };

  return (
    <AppDrawer
      title={order.id}
      description={`${order.customer} • ${order.item}`}
      width="560px"
      onClose={onClose}
      actions={
        <button
          type="button"
          onClick={onShowCustomerPhone}
          aria-label={`See ${firstName}'s WhatsApp messages`}
          title={`See ${firstName}'s WhatsApp messages`}
          className="-mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#0F172A] hover:bg-[#F1F5F9]"
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      }
      footer={footer()}
    >
      <div className="flex flex-wrap gap-2 pt-4">
        <OrderBadges order={order} />
      </div>

      <section
        aria-label="Money"
        className="mt-3 grid grid-cols-3 gap-2.5 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3"
      >
        <Money label="Agreed total" amount={agreed} />
        <Money label="Paid" amount={paid} className="text-[#006C4A]" />
        <Money
          label="Balance due"
          amount={due}
          className={due > 0 ? "text-[#BF0715]" : ""}
        />
      </section>

      <Tabs order={order} open={tab} onOpen={setTab} />

      <div
        role="tabpanel"
        id="demo-order-panel"
        aria-labelledby={`demo-order-tab-${tab}`}
        className="flex flex-col gap-3.5 pt-4 text-[13.5px] leading-[1.45]"
      >
        {tab === "overview" && (
          <>
            <dl className="grid grid-cols-2 gap-3 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3">
              <Fact label="Customer">
                <strong className="font-semibold">{order.customer}</strong>
                <br />
                {order.customerPhone}
              </Fact>
              <Fact label="Technician">{order.technician}</Fact>
              <Fact label="Item">{order.item}</Fact>
              <Fact label="Type of service">{order.category}</Fact>
            </dl>
            <dl className="grid grid-cols-2 gap-3 px-0.5">
              <Fact label="Reported issue">{order.issue}</Fact>
              <Fact label="Promised date">
                {order.promised?.label ??
                  (order.status === "COMPLETED" ? "Delivered" : "Not set")}
              </Fact>
            </dl>
            {order.photos && order.photos.length > 0 && (
              <section aria-label="Photos" className="px-0.5">
                <h3 className="text-[12px] font-semibold text-[#475569]">
                  Photos
                </h3>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {order.photos.map((photo, index) => (
                    <LocalPicture
                      key={photo}
                      src={photo}
                      alt={`Photo ${index + 1} of the item`}
                      className="h-20 w-full rounded-[8px] border border-[#CBD5E1] object-cover"
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {tab === "estimate" &&
          (order.status === "NEW" ? (
            <>
              <Heading>Set the price</Heading>
              {order.quoteState === "DECLINED" && (
                <p className="rounded-[8px] bg-[#FEF3C7] px-3 py-2.5 text-[13px] text-[#2F1500]">
                  {firstName} said no to <AedPrice amount={order.amount} />. You
                  can offer another price.
                </p>
              )}
              <PriceField
                price={price}
                invalid={priceMissing}
                onChange={(next) => {
                  setPriceMissing(false);
                  setPrice(next);
                }}
              />
            </>
          ) : (
            <section
              aria-label="Estimate"
              className="rounded-[14px] border border-[#E2E8F0] px-4 py-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Heading>Estimate</Heading>
                {order.quoteState === "SENT" ? (
                  <Badge label="Sent" tone="info" />
                ) : (
                  <Badge label="Approved" tone="success" />
                )}
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-3 border-t border-[#E2E8F0] pt-2.5 font-bold">
                <span>Total</span>
                <span className="tabular-nums">
                  <AedPrice amount={order.amount} />
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-[#475569]">
                {order.quoteState === "SENT"
                  ? `Waiting for ${firstName} to answer on WhatsApp.`
                  : order.approvedVia === "shop"
                    ? `Approved by ${firstName} in the shop.`
                    : `Approved by ${firstName} on WhatsApp.`}
              </p>
              {order.quoteState === "SENT" && (
                <AppButton
                  variant="outline"
                  onClick={onShowCustomerPhone}
                  className="mt-3 lg:hidden"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open {firstName}&apos;s phone
                </AppButton>
              )}
            </section>
          ))}

        {tab === "payments" && (
          <>
            {order.paid ? (
              <>
                <div className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E2E8F0] px-4 py-3">
                  <span>Paid {order.changed ? "today" : "yesterday"}</span>
                  <strong className="font-bold tabular-nums">
                    <AedPrice amount={paid} />
                  </strong>
                </div>
                <Muted>Everything is paid.</Muted>
              </>
            ) : (
              <Muted>
                {agreed > 0
                  ? "No payments yet."
                  : "No payments yet. First the customer agrees to a price."}
              </Muted>
            )}
          </>
        )}

        {tab === "handover" && (
          <>
            <Heading>Handover</Heading>
            {order.status === "READY" ? (
              <Collect key={order.id} customer={order.customer} due={due} />
            ) : order.status === "COMPLETED" ? (
              <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3">
                Collected by {order.customer}. Everything is paid.
              </div>
            ) : (
              <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-[#475569]">
                The item is handed over here when the work is done.
              </div>
            )}
          </>
        )}

        {tab === "timeline" && (
          <>
            <Heading>What happened</Heading>
            <ol className="flex flex-col">
              {activities.map((event, index) => (
                <li key={event.id} className="relative flex gap-3 pb-4 last:pb-0">
                  {index < activities.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[5px] top-4 h-full w-px bg-[#E2E8F0]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative mt-1 h-[11px] w-[11px] shrink-0 rounded-full ${
                      index === 0 ? "bg-(--brand)" : "bg-[#CBD5E1]"
                    }`}
                  />
                  <div>
                    <p className="font-semibold">{event.title}</p>
                    <p className="text-[12.5px] text-[#475569]">{event.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </AppDrawer>
  );
}

function Tabs({
  order,
  open,
  onOpen,
}: {
  order: DemoOrder;
  open: OrderTab;
  onOpen: (tab: OrderTab) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabs: { id: OrderTab; label: string; done?: boolean }[] = [
    { id: "overview", label: "Overview" },
    {
      id: "estimate",
      label: "Estimate",
      done: order.quoteState === "APPROVED",
    },
    { id: "payments", label: "Payments", done: order.paid },
    { id: "handover", label: "Handover", done: order.status === "COMPLETED" },
    { id: "timeline", label: "Timeline" },
  ];

  // On a phone the open tab slides into view.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !tab) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = tabs.findIndex((t) => t.id === open);
    const next = tabs[(at + step + tabs.length) % tabs.length];
    onOpen(next.id);
    document
      .getElementById(`demo-order-tab-${next.id}`)
      ?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Work order sections"
      onKeyDown={onKeyDown}
      className="sticky top-0 z-[2] -mx-4 mt-2 flex gap-0.5 overflow-x-auto border-b border-[#E2E8F0] bg-white px-2.5 [scrollbar-width:none] @min-[640px]/app:-mx-5 @min-[640px]/app:px-3.5 [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const selected = tab.id === open;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`demo-order-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls="demo-order-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onOpen(tab.id)}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-1 border-b-[3px] px-2.5 pt-1 text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand) ${
              selected
                ? "border-(--brand) text-[#0F172A]"
                : "border-transparent text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            {tab.label}
            {tab.done && (
              <Check
                aria-label="done"
                strokeWidth={2.6}
                className="h-3.5 w-3.5 text-[#006C4A]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function PriceField({
  price,
  invalid,
  onChange,
}: {
  price: number | null;
  invalid: boolean;
  onChange: (price: number | null) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">
        Price for the customer
      </label>
      <AedInput
        id={id}
        invalid={invalid}
        value={price}
        onValueChange={onChange}
        placeholder="0.00"
        inputClassName="w-full text-[16px] font-semibold text-[#0F172A] sm:text-[14px]"
      />
      {invalid && (
        <p role="alert" className="mt-1.5 text-[12.5px] text-[#BF0715]">
          Enter the amount.
        </p>
      )}
    </div>
  );
}

function Collect({ customer, due }: { customer: string; due: number }) {
  const id = useId();
  const [name, setName] = useState(customer);
  return (
    <>
      <div>
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">
          Collected by
        </label>
        <input
          id={id}
          autoComplete="off"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={FIELD_CLASS}
        />
      </div>
      <div className="flex items-baseline justify-between gap-3 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 font-bold">
        <span>Balance due</span>
        <span className="tabular-nums">
          <AedPrice amount={due} />
        </span>
      </div>
    </>
  );
}

function Money({
  label,
  amount,
  className = "",
}: {
  label: string;
  amount: number;
  className?: string;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-semibold text-[#475569]">{label}</p>
      <p
        className={`truncate text-[14px] font-bold tabular-nums ${className}`}
      >
        <AedPrice amount={amount} />
      </p>
    </div>
  );
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 [overflow-wrap:anywhere]">
      <dt className="text-[12px] font-semibold text-[#475569]">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[16px] font-bold">{children}</h3>;
}

function Muted({ children }: { children: React.ReactNode }) {
  return <p className="text-[13px] text-[#475569]">{children}</p>;
}
