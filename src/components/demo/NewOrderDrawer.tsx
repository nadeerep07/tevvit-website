"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Camera, Check, Images, Search, X } from "lucide-react";
import type {
  DemoDraft,
  DemoPromise,
  IndustryTemplate,
} from "@/lib/demoTemplates";
import {
  AppButton,
  AppDrawer,
  FIELD_CLASS,
  LocalPicture,
  PicturePicker,
} from "./demoUi";

type Person = { name: string; phone: string };

interface NewOrderDrawerProps {
  template: IndustryTemplate;
  people: Person[];
  draft: DemoDraft;
  setDraft: React.Dispatch<React.SetStateAction<DemoDraft>>;
  step: number;
  setStep: (step: number) => void;
  onClose: () => void;
  onCreate: () => void;
  /** Filled with this form's own Next, for the guide and auto-play. */
  nextRef: React.RefObject<() => void>;
}

const QUESTIONS = [
  "Who is the customer?",
  "What did they bring?",
  "What is wrong with it?",
  "Is everything correct?",
];

const LAST_STEP = QUESTIONS.length - 1;
const MAX_PHOTOS = 4;

const PHOTO_TILE =
  "flex h-20 flex-col items-center justify-center gap-1 rounded-[8px] border-[1.5px] border-dashed bg-[#F8FAFC] text-[12px] font-semibold";

const COMMON_PROBLEMS = [
  "Not turning on",
  "Not working properly",
  "Broken or cracked",
  "Water damage",
  "Strange noise",
  "Battery or charging problem",
];

const READY_DAYS: { label: string; promised: DemoPromise }[] = [
  { label: "Today", promised: { label: "Due today", late: false } },
  { label: "Tomorrow", promised: { label: "Due tomorrow", late: false } },
  { label: "In 3 days", promised: { label: "Due in 3 days", late: false } },
];

/** One question per screen, like the real Tevvit Workspace. Everything is sample data. */
export function NewOrderDrawer({
  template,
  people,
  draft,
  setDraft,
  step,
  setStep,
  onClose,
  onCreate,
  nextRef,
}: NewOrderDrawerProps) {
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const [newPerson, setNewPerson] = useState<Person>({ name: "", phone: "" });
  const [showMissing, setShowMissing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocusRef = useRef(false);
  const ids = useId();

  const patch = (next: Partial<DemoDraft>) =>
    setDraft((current) => ({ ...current, ...next }));

  const photos = draft.photos ?? [];
  const addPhotos = (added: string[]) =>
    patch({ photos: [...photos, ...added].slice(0, MAX_PHOTOS) });

  const goTo = (next: number) => {
    moveFocusRef.current = true;
    setShowMissing(false);
    setAdding(false);
    setStep(next);
  };

  // Screen readers and keyboards continue at the new question.
  useEffect(() => {
    if (!moveFocusRef.current) return;
    moveFocusRef.current = false;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const matches = useMemo(() => {
    const text = search.trim().toLowerCase();
    const digits = text.replace(/\D/g, "");
    const found = text
      ? people.filter(
          (p) =>
            p.name.toLowerCase().includes(text) ||
            (digits.length > 2 && p.phone.replace(/\D/g, "").includes(digits))
        )
      : people;
    return found.slice(0, 4);
  }, [people, search]);

  const missing = adding
    ? [
        !newPerson.name.trim() && "Type the customer name.",
        newPerson.phone.replace(/\D/g, "").length < 7 &&
          "Type the phone number.",
      ].filter(Boolean)
    : step === 1
      ? [!draft.item.trim() && "Type the name of the item."].filter(Boolean)
      : step === 2
        ? [
            !draft.issue.trim() && "Tap a problem or type a few words.",
          ].filter(Boolean)
        : [];

  const proceed = () => {
    if (missing.length > 0) {
      setShowMissing(true);
      return;
    }
    if (adding) {
      patch({
        customer: newPerson.name.trim(),
        customerPhone: newPerson.phone.trim(),
      });
      goTo(1);
    } else if (step < LAST_STEP) {
      goTo(step + 1);
    } else {
      onCreate();
    }
  };

  useEffect(() => {
    nextRef.current = proceed;
  });

  const addProblem = (problem: string) => {
    const text = draft.issue.trim();
    if (text.toLowerCase().includes(problem.toLowerCase())) return;
    patch({
      issue: text
        ? `${text.replace(/[.,;]$/, "")}, ${problem.toLowerCase()}`
        : problem,
    });
  };

  return (
    <AppDrawer
      title="New order"
      width="500px"
      onClose={onClose}
      footer={
        <>
          <AppButton
            variant="outline"
            onClick={() =>
              adding ? setAdding(false) : step === 0 ? onClose() : goTo(step - 1)
            }
          >
            {step === 0 && !adding ? "Cancel" : "Back"}
          </AppButton>
          <AppButton
            data-coach="intake-next"
            onClick={proceed}
            className="flex-1"
          >
            {adding
              ? "Save and continue"
              : step === LAST_STEP
                ? "Create order"
                : "Next"}
          </AppButton>
        </>
      }
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          proceed();
        }}
        className="flex flex-col gap-4 pt-4"
      >
        <div>
          <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
            {QUESTIONS.map((question, index) => (
              <span
                key={question}
                className={`h-1.5 rounded-full transition-colors ${
                  index <= step ? "bg-(--brand)" : "bg-[#E2E8F0]"
                }`}
              />
            ))}
          </div>
          <p className="mt-2 text-[12px] text-[#475569]">
            Step {step + 1} of {QUESTIONS.length}
          </p>
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="mt-0.5 text-[19px] font-bold leading-snug tracking-[-0.01em] outline-none"
          >
            {adding ? "New customer" : QUESTIONS[step]}
          </h3>
        </div>

        {showMissing && missing.length > 0 && (
          <div
            role="alert"
            className="rounded-[8px] bg-[#FEE2E2] px-3 py-2.5 text-[13px] text-[#7F1D1D]"
          >
            <strong className="font-semibold">
              {missing.length === 1
                ? "One thing is missing:"
                : "Some things are missing:"}
            </strong>
            <ul className="mt-1 list-disc pl-5">
              {missing.map((text) => (
                <li key={String(text)}>{text}</li>
              ))}
            </ul>
          </div>
        )}

        {step === 0 && !adding && (
          <>
            <div className="flex gap-2">
              <div className="relative min-w-0 flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Phone number or name"
                  aria-label="Search customer by name or phone"
                  className={`${FIELD_CLASS} pl-9`}
                />
              </div>
              <AppButton
                variant="outline"
                onClick={() => {
                  setShowMissing(false);
                  setAdding(true);
                }}
                className="shrink-0 px-3"
              >
                + New customer
              </AppButton>
            </div>
            <ul className="overflow-hidden rounded-[12px] border border-[#CBD5E1]">
              {matches.map((person) => {
                const chosen =
                  person.name === draft.customer &&
                  person.phone === draft.customerPhone;
                return (
                  <li
                    key={person.phone + person.name}
                    className="border-t border-[#E2E8F0] first:border-t-0"
                  >
                    <button
                      type="button"
                      data-coach={chosen ? "intake-customer" : undefined}
                      onClick={() => {
                        patch({
                          customer: person.name,
                          customerPhone: person.phone,
                        });
                        goTo(1);
                      }}
                      className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left ${
                        chosen ? "bg-(--brand-soft)" : "bg-white hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-semibold">
                          {person.name}
                        </span>
                        <span className="block text-[12.5px] text-[#475569]">
                          {person.phone}
                        </span>
                      </span>
                      {chosen && (
                        <Check
                          aria-label="Chosen"
                          className="h-4 w-4 shrink-0 text-(--brand)"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
              {matches.length === 0 && (
                <li className="px-3.5 py-4 text-[13px] text-[#475569]">
                  No customer found. Tap New customer to add one.
                </li>
              )}
            </ul>
            <p className="text-[12px] text-[#475569]">
              All customers here are made up.
            </p>
          </>
        )}

        {step === 0 && adding && (
          <>
            <Field label="Customer name" htmlFor={`${ids}-name`}>
              <input
                id={`${ids}-name`}
                autoFocus
                autoComplete="off"
                value={newPerson.name}
                onChange={(event) =>
                  setNewPerson((p) => ({ ...p, name: event.target.value }))
                }
                placeholder="e.g., Rashid Al Mansoori"
                className={FIELD_CLASS}
              />
            </Field>
            <Field label="Phone number" htmlFor={`${ids}-phone`}>
              <input
                id={`${ids}-phone`}
                type="tel"
                autoComplete="off"
                value={newPerson.phone}
                onChange={(event) =>
                  setNewPerson((p) => ({ ...p, phone: event.target.value }))
                }
                placeholder="e.g., 050 000 0000"
                className={FIELD_CLASS}
              />
            </Field>
            <p className="text-[12px] text-[#475569]">
              Use any made-up name. It stays in this browser and no message is
              sent.
            </p>
          </>
        )}

        {step === 1 && (
          <>
            <div role="group" aria-label="Type of service">
              <p className="mb-2 text-[13px] font-semibold">Type of service</p>
              <div className="flex flex-wrap gap-2">
                {template.categories.map((category) => (
                  <Chip
                    key={category}
                    pressed={draft.category === category}
                    onClick={() => patch({ category })}
                  >
                    {category}
                  </Chip>
                ))}
              </div>
            </div>
            <Field label="Name of the item" htmlFor={`${ids}-item`}>
              <input
                id={`${ids}-item`}
                autoComplete="off"
                value={draft.item}
                onChange={(event) => patch({ item: event.target.value })}
                placeholder="e.g., iPhone 15, split AC, steam iron"
                className={FIELD_CLASS}
              />
            </Field>
            <div role="group" aria-label="Photos of the item">
              <p className="mb-2 text-[13px] font-semibold">
                Photos of the item (optional)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {photos.map((photo, index) => (
                  <div key={photo} className="relative h-20">
                    <LocalPicture
                      src={photo}
                      alt={`Photo ${index + 1} of the item`}
                      className="h-full w-full rounded-[8px] border border-[#CBD5E1] object-cover"
                    />
                    <button
                      type="button"
                      aria-label={`Remove photo ${index + 1}`}
                      onClick={() =>
                        patch({ photos: photos.filter((p) => p !== photo) })
                      }
                      className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#101828]/75 text-white hover:bg-[#101828]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                {photos.length < MAX_PHOTOS && (
                  <>
                    <PicturePicker
                      camera
                      onPick={addPhotos}
                      className={`${PHOTO_TILE} border-(--brand) text-(--brand)`}
                    >
                      <Camera className="h-5 w-5" />
                      Camera
                    </PicturePicker>
                    <PicturePicker
                      multiple
                      onPick={addPhotos}
                      className={`${PHOTO_TILE} border-[#64748B] text-[#475569] hover:border-(--brand)`}
                    >
                      <Images className="h-5 w-5" />
                      Gallery
                    </PicturePicker>
                  </>
                )}
              </div>
              <p className="mt-2 text-[12px] text-[#475569]">
                Your photos stay in this browser. They are not sent anywhere.
              </p>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div role="group" aria-label="Common problems">
              <p className="mb-2 text-[13px] font-semibold">
                Tap what fits, or type it below
              </p>
              <div className="flex flex-wrap gap-2">
                {COMMON_PROBLEMS.map((problem) => (
                  <Chip
                    key={problem}
                    pressed={draft.issue
                      .toLowerCase()
                      .includes(problem.toLowerCase())}
                    onClick={() => addProblem(problem)}
                  >
                    {problem}
                  </Chip>
                ))}
              </div>
            </div>
            <Field label="What the customer says" htmlFor={`${ids}-issue`}>
              <textarea
                id={`${ids}-issue`}
                rows={3}
                value={draft.issue}
                onChange={(event) => patch({ issue: event.target.value })}
                placeholder="e.g., It stopped working yesterday after it fell"
                className={`${FIELD_CLASS} resize-none`}
              />
            </Field>
          </>
        )}

        {step === LAST_STEP && (
          <>
            <dl className="overflow-hidden rounded-[12px] border border-[#CBD5E1] text-[13.5px]">
              <SummaryRow label="Customer" onChange={() => goTo(0)}>
                <strong className="font-semibold">{draft.customer}</strong>
                <br />
                {draft.customerPhone}
              </SummaryRow>
              <SummaryRow label="Item" onChange={() => goTo(1)}>
                <strong className="font-semibold">{draft.item}</strong>
                <br />
                {draft.category}
                {photos.length > 0 &&
                  ` · ${photos.length} ${photos.length === 1 ? "photo" : "photos"}`}
              </SummaryRow>
              <SummaryRow label="Problem" onChange={() => goTo(2)}>
                {draft.issue}
              </SummaryRow>
            </dl>
            <div role="group" aria-label="When will it be ready?">
              <p className="mb-2 text-[13px] font-semibold">
                When will it be ready? (optional)
              </p>
              <div className="flex flex-wrap gap-2">
                {READY_DAYS.map(({ label, promised }) => {
                  const pressed = draft.promised?.label === promised.label;
                  return (
                    <Chip
                      key={label}
                      pressed={pressed}
                      onClick={() =>
                        patch({ promised: pressed ? null : promised })
                      }
                    >
                      {label}
                    </Chip>
                  );
                })}
              </div>
            </div>
          </>
        )}
        {/* Lets the Enter key continue from a text field. */}
        <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
      </form>
    </AppDrawer>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[13px] font-semibold"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
        pressed
          ? "border-(--brand) bg-(--brand-soft) text-(--brand) ring-1 ring-(--brand)"
          : "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-(--brand)"
      }`}
    >
      {children}
    </button>
  );
}

function SummaryRow({
  label,
  onChange,
  children,
}: {
  label: string;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 border-t border-[#E2E8F0] py-2.5 pl-3.5 pr-1.5 first:border-t-0">
      <dt className="w-[68px] shrink-0 text-[12.5px] text-[#475569]">
        {label}
      </dt>
      <dd className="min-w-0 flex-1 [overflow-wrap:anywhere]">{children}</dd>
      <dd className="shrink-0">
        <button
          type="button"
          onClick={onChange}
          aria-label={`Change ${label.toLowerCase()}`}
          className="min-h-[40px] rounded-[8px] px-2.5 text-[13px] font-semibold text-(--brand) hover:bg-(--brand-soft)"
        >
          Change
        </button>
      </dd>
    </div>
  );
}
