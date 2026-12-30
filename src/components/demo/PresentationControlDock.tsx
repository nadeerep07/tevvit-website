"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Maximize2,
  Minimize2,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import {
  DEMO_CHAPTERS,
  type DemoChapterId,
  type DeviceViewport,
} from "./demoTypes";

interface PresentationControlDockProps {
  chapterId: DemoChapterId;
  viewport: DeviceViewport;
  guideEnabled: boolean;
  isPlaying: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onRestart: () => void;
  onSelectChapter: (id: DemoChapterId) => void;
  onChangeViewport: (v: DeviceViewport) => void;
  onToggleGuide: () => void;
  onToggleFullscreen: () => void;
  onOpenNativeApp: () => void;
}

export function PresentationControlDock({
  chapterId,
  viewport,
  guideEnabled,
  isPlaying,
  isFullscreen,
  onPrev,
  onNext,
  onTogglePlay,
  onRestart,
  onSelectChapter,
  onChangeViewport,
  onToggleGuide,
  onToggleFullscreen,
  onOpenNativeApp,
}: PresentationControlDockProps) {
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const currentChapter =
    DEMO_CHAPTERS.find((c) => c.id === chapterId) ?? DEMO_CHAPTERS[0];

  useEffect(() => {
    if (!chaptersOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setChaptersOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChaptersOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [chaptersOpen]);

  return (
    <div
      ref={popoverRef}
      className="fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-24px)] max-w-[920px] -translate-x-1/2 flex-col items-center"
    >
      {/* Collapsible Floating Chapter Selector Popover */}
      {chaptersOpen && (
        <div
          role="dialog"
          aria-label="Select demo chapter"
          className="mb-2.5 w-full max-w-[420px] overflow-hidden rounded-[18px] border border-[#E2E8F0] bg-white/98 p-2 text-[#101828] shadow-[0_24px_60px_-15px_rgba(16,24,40,0.22)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4F46E5]">
              Interactive Chapters
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onRestart();
                  setChaptersOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-semibold text-[#475467] hover:border-[#4F46E5] hover:text-[#4F46E5]"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>Restart</span>
              </button>
              <span className="font-mono text-[10px] text-[#667085]">
                0{chapterId} / 0{DEMO_CHAPTERS.length}
              </span>
            </div>
          </div>
          <div className="space-y-0.5">
            {DEMO_CHAPTERS.map((ch) => {
              const active = ch.id === chapterId;
              const completed = ch.id < chapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(ch.id);
                    setChaptersOpen(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-[12px] px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "bg-[#EEF2FF] text-[#101828] ring-1 ring-[#4F46E5]/25"
                      : "text-[#475467] hover:bg-[#F8FAFC] hover:text-[#101828]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                      active
                        ? "bg-[#4F46E5] text-white"
                        : completed
                        ? "bg-[#EEF2FF] text-[#4F46E5]"
                        : "bg-[#F1F5F9] text-[#667085]"
                    }`}
                  >
                    {completed ? <Check className="h-3 w-3" /> : `0${ch.id}`}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold leading-tight text-[#101828]">
                        {ch.shortTitle}
                      </span>
                      {active && (
                        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#4F46E5]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[#667085]">
                      {ch.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Floating Presentation Control Dock (Light Tevvit Surface — Single Row on Mobile) */}
      <div
        data-dock="presentation"
        role="toolbar"
        aria-label="Presentation controls"
        className="flex w-full max-w-fit items-center justify-center gap-1 rounded-full border border-[#E2E8F0] bg-white/95 px-2 py-1.5 text-[#101828] shadow-[0_18px_45px_-12px_rgba(16,24,40,0.18),0_2px_8px_rgba(16,24,40,0.06)] backdrop-blur-xl sm:gap-2 sm:px-3.5 sm:py-2"
      >
        {/* Group 1: Playback & Step Controls */}
        <div className="flex items-center gap-0.5">
          <DockIconButton
            label="Previous chapter"
            disabled={chapterId <= 1}
            onClick={onPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </DockIconButton>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause auto-walkthrough" : "Play auto-walkthrough"}
            title={isPlaying ? "Pause walkthrough" : "Auto-play walkthrough"}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
              isPlaying
                ? "bg-[#4F46E5] text-white shadow-xs"
                : "bg-[#101828] text-white hover:bg-[#4F46E5]"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Playing</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </button>

          <DockIconButton
            label={chapterId >= 6 ? "Finish presentation" : "Next chapter"}
            onClick={onNext}
          >
            <ChevronRight className="h-4 w-4" />
          </DockIconButton>

          <DockIconButton label="Restart experience" onClick={onRestart} className="hidden sm:inline-flex">
            <RotateCcw className="h-3.5 w-3.5" />
          </DockIconButton>
        </div>

        <Divider />

        {/* Group 2: Chapter Selector + 6-Segment Progress Timeline */}
        <div className="flex items-center gap-2.5 px-1">
          <button
            type="button"
            onClick={() => setChaptersOpen((v) => !v)}
            aria-expanded={chaptersOpen}
            aria-label="Open chapter list"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-left transition-colors hover:bg-[#E2E8F0]"
          >
            <span className="font-mono text-[10px] font-semibold text-[#4F46E5]">
              0{chapterId}
            </span>
            <span className="max-w-[92px] truncate text-[12px] font-semibold text-[#101828]">
              {currentChapter.shortTitle}
            </span>
            <ChevronUp
              className={`h-3.5 w-3.5 text-[#667085] transition-transform duration-200 ${
                chaptersOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* 6-Segment Interactive Progress Timeline */}
          <div
            role="group"
            aria-label="Chapter progress"
            className="hidden items-center gap-1 md:flex"
          >
            {DEMO_CHAPTERS.map((ch) => {
              const isActive = ch.id === chapterId;
              const isCompleted = ch.id < chapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  title={`0${ch.id} · ${ch.shortTitle}: ${ch.title}`}
                  aria-label={`Go to chapter ${ch.id}: ${ch.shortTitle}`}
                  className="group py-2"
                >
                  <span
                    className={`block h-[4px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-[#4F46E5]"
                        : isCompleted
                        ? "w-4 bg-[#818CF8] group-hover:bg-[#4F46E5]"
                        : "w-4 bg-[#CBD5E1] group-hover:bg-[#94A3B8]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <Divider />

        {/* Group 3: Responsive Staff Web Viewport Controls (Shown on Tablet/Desktop >= md) */}
        <div
          data-coach="viewport-switcher"
          role="group"
          aria-label="Resize responsive Staff Web viewport"
          className="hidden items-center gap-0.5 rounded-full bg-[#F1F5F9] p-0.5 md:flex"
        >
          {(
            [
              {
                id: "desktop",
                label: "Staff Web — Desktop view",
                icon: Monitor,
              },
              {
                id: "tablet",
                label: "Staff Web — Tablet view",
                icon: Tablet,
              },
              {
                id: "mobile",
                label: "Staff Web — Mobile browser view",
                icon: Smartphone,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = viewport === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeViewport(item.id)}
                title={item.label}
                aria-label={item.label}
                aria-pressed={active}
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  active
                    ? "bg-[#101828] text-white shadow-xs"
                    : "text-[#667085] hover:text-[#101828]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>

        <Divider />

        {/* Group 4: Presentation Utilities (Guide, Native App, Fullscreen) */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={onToggleGuide}
            title={guideEnabled ? "Hide guided coach marks" : "Show guided coach marks"}
            aria-label={guideEnabled ? "Hide coach marks" : "Show coach marks"}
            aria-pressed={guideEnabled}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
              guideEnabled
                ? "bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#4F46E5]/25"
                : "text-[#475467] hover:bg-[#F1F5F9] hover:text-[#101828]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Guide</span>
          </button>

          <DockIconButton
            label="Planned Mobile App Preview"
            onClick={onOpenNativeApp}
            className="hidden sm:inline-flex"
          >
            <Layers className="h-3.5 w-3.5" />
          </DockIconButton>

          <DockIconButton
            label={isFullscreen ? "Exit full screen" : "Full screen mode"}
            onClick={onToggleFullscreen}
            className="hidden sm:inline-flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </DockIconButton>
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <span aria-hidden="true" className="hidden h-4 w-px bg-[#E2E8F0] sm:block" />;
}

function DockIconButton({
  label,
  onClick,
  disabled = false,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475467] transition-colors hover:bg-[#F1F5F9] hover:text-[#101828] disabled:cursor-not-allowed disabled:opacity-30 ${className}`}
    >
      {children}
    </button>
  );
}
