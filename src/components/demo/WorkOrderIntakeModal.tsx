"use client";

import React from "react";
import {
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  Phone,
  Sparkles,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import type { IndustryTemplate } from "@/lib/demoTemplates";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { AedInput } from "@/components/currency/TevvitCurrency";

export type IntakeDraft = {
  customer: string;
  customerPhone: string;
  category: string;
  brand: string;
  item: string;
  issue: string;
  amount?: number;
  technician: string;
  whatsappEnabled: boolean;
  progressUpdatesEnabled: boolean;
};

interface WorkOrderIntakeModalProps {
  template: IndustryTemplate;
  defaultDraft: IntakeDraft;
  businessName: string;
  draft: IntakeDraft;
  setDraft: React.Dispatch<React.SetStateAction<IntakeDraft>>;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function WorkOrderIntakeModal({
  template,
  defaultDraft,
  businessName,
  draft,
  setDraft,
  onClose,
  onSubmit,
}: WorkOrderIntakeModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intake-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111E]/75 p-4 backdrop-blur-sm"
    >
      <form
        onSubmit={onSubmit}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white text-[#101828] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#4F46E5] text-white shadow-xs">
              <ClipboardList className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="intake-modal-title"
                className="text-[16px] font-bold tracking-[-0.02em] text-[#101828]"
              >
                New Service Work Order
              </h2>
              <p className="text-[11.5px] text-[#667085]">
                {businessName} · Pre-filled with fictional demo data (edit or
                submit immediately)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-[#667085] transition-colors hover:bg-[#E2E8F0]/60 hover:text-[#101828]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Pre-filled Notice */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#C7D2FE] bg-[#EEF2FF]/70 px-3.5 py-2.5 text-[11.5px] text-[#3730A3]">
            <span className="flex items-center gap-2 font-medium">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
              <span>
                Ready to submit — fictional details are pre-filled so you can
                test the workflow in one click.
              </span>
            </span>
            <button
              type="button"
              onClick={() => setDraft(defaultDraft)}
              className="shrink-0 font-semibold text-[#4F46E5] hover:underline"
            >
              Reset sample
            </button>
          </div>

          {/* Section 1: Customer Identification */}
          <div>
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
              <UserRound className="h-3.5 w-3.5" />
              <span>1. Customer Identification</span>
            </p>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block text-[12px] font-semibold text-[#101828]">
                Customer name
                <input
                  required
                  value={draft.customer}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, customer: e.target.value }))
                  }
                  className="mt-1.5 block w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13px] font-normal outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                />
              </label>

              <label className="block text-[12px] font-semibold text-[#101828]">
                WhatsApp / Contact number
                <span className="relative mt-1.5 block">
                  <Phone className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#667085]" />
                  <input
                    required
                    value={draft.customerPhone}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        customerPhone: e.target.value,
                      }))
                    }
                    placeholder={defaultDraft.customerPhone}
                    className="block w-full rounded-[8px] border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-[13px] font-normal text-[#101828] outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                  />
                </span>
              </label>
            </div>
          </div>

          {/* Section 2: Service Item & Issue */}
          <div>
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
              <Wrench className="h-3.5 w-3.5" />
              <span>2. Service Item &amp; Reported Issue</span>
            </p>
            <div className="grid gap-3.5 sm:grid-cols-3">
              <div className="block text-[12px] font-semibold text-[#101828]">
                <span>Service category</span>
                <CustomSelect
                  ariaLabel="Service category"
                  variant="demo"
                  value={draft.category}
                  options={template.categories.map((cat) => ({
                    value: cat,
                    label: cat,
                  }))}
                  onChange={(val) =>
                    setDraft((prev) => ({ ...prev, category: val }))
                  }
                  className="mt-1.5"
                />
              </div>

              <label className="block text-[12px] font-semibold text-[#101828]">
                Brand
                <input
                  value={draft.brand}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, brand: e.target.value }))
                  }
                  className="mt-1.5 block w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] font-normal outline-none focus:border-[#4F46E5]"
                />
              </label>

              <label className="block text-[12px] font-semibold text-[#101828]">
                Model / Item
                <input
                  required
                  value={draft.item}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, item: e.target.value }))
                  }
                  className="mt-1.5 block w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] font-normal outline-none focus:border-[#4F46E5]"
                />
              </label>
            </div>

            <label className="mt-3.5 block text-[12px] font-semibold text-[#101828]">
              Reported issue
              <textarea
                required
                rows={2}
                value={draft.issue}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, issue: e.target.value }))
                }
                className="mt-1.5 block w-full resize-none rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13px] font-normal outline-none focus:border-[#4F46E5]"
              />
            </label>
          </div>

          <label className="block text-[12px] font-semibold text-[#101828]">
            Estimated service amount <span className="font-normal text-[#667085]">(optional)</span>
            <AedInput
              minAmount={0}
              value={draft.amount ?? null}
              onValueChange={(value) =>
                setDraft((prev) => ({ ...prev, amount: value ?? undefined }))
              }
              placeholder="Leave blank to quote later"
              className="mt-1.5"
              inputClassName="w-full text-[13px] font-normal text-[#101828] outline-none"
            />
            <span className="mt-1 block text-[10.5px] font-normal text-[#667085]">
              Leave blank to keep the estimate pending until you send a quotation from Staff Web.
            </span>
          </label>

          {/* Section 3: Assignment & Communication Preference */}
          <div className="grid gap-3.5 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:grid-cols-2">
            <div className="block text-[12px] font-semibold text-[#101828]">
              <span>Assigned technician</span>
              <CustomSelect
                ariaLabel="Assigned technician"
                variant="demo"
                menuPlacement="top"
                value={draft.technician}
                options={template.technicians.map((tech) => ({
                  value: tech.name,
                  label: tech.name,
                  description: tech.role,
                }))}
                onChange={(val) =>
                  setDraft((prev) => ({ ...prev, technician: val }))
                }
                className="mt-1.5"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-[12px] font-semibold text-[#101828]">
                Customer communication
              </p>
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-[12px] text-[#334155]">
                <input
                  type="checkbox"
                  checked={draft.whatsappEnabled}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      whatsappEnabled: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-[#4F46E5]"
                />
                <MessageCircle className="h-3.5 w-3.5 text-[#075E54]" />
                <span>Send WhatsApp intake &amp; quote alerts</span>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:px-6">
          <span className="text-[11px] text-[#667085]">
            Simulated intake · stays strictly in your browser
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[8px] border border-[#CBD5E1] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#475467] hover:bg-[#F1F5F9]"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-coach="submit-intake-btn"
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#4F46E5] px-5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Create Work Order</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
