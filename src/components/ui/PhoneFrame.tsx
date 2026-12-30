import React from "react";
import { Battery, Signal, Wifi } from "lucide-react";

/** Every phone drawn with this frame has the shape of the home page hero phone. */
const SHAPE = { width: 212, height: 420 };

export const phoneHeight = (width: number) =>
  (width * SHAPE.height) / SHAPE.width;

interface PhoneFrameProps {
  /** Layout width in pixels. The height and the hardware follow from it. */
  width?: number;
  /** Background of the clock row. Use the color of the app right below it. */
  statusBar: string;
  statusText?: "light" | "dark";
  /** Adds the home line under the app, on this background. */
  homeBar?: string;
  /** For the shadow, which depends on the page behind the phone. */
  className?: string;
  children: React.ReactNode;
}

export function PhoneFrame({
  width = SHAPE.width,
  statusBar,
  statusText = "light",
  homeBar,
  className = "",
  children,
}: PhoneFrameProps) {
  const unit = width / SHAPE.width;

  return (
    <div
      style={{
        width,
        height: phoneHeight(width),
        padding: 2 * unit,
        borderRadius: 32 * unit,
      }}
      className={`bg-gradient-to-b from-[#475569] via-[#1E293B] to-[#334155] ${className}`}
    >
      <div
        style={{ padding: 5 * unit, borderRadius: 30 * unit }}
        className="h-full bg-[#06080E]"
      >
        <div
          style={{ borderRadius: 25 * unit }}
          className="relative flex h-full flex-col overflow-hidden bg-[#F8FAFC] text-[#101828]"
        >
          <div
            aria-hidden="true"
            style={{
              height: 26 * unit,
              padding: `0 ${14 * unit}px`,
              fontSize: 9.5 * unit,
              backgroundColor: statusBar,
            }}
            className={`flex shrink-0 items-center justify-between font-semibold ${
              statusText === "light" ? "text-white" : "text-[#101828]"
            }`}
          >
            <span>9:41</span>
            <span
              style={{ top: 8 * unit, width: 10 * unit, height: 10 * unit }}
              className="absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#06080E]"
            />
            <span style={{ gap: 4 * unit }} className="flex items-center">
              <Signal size={10 * unit} />
              <Wifi size={10 * unit} />
              <Battery size={12 * unit} />
            </span>
          </div>

          {/* The app overlaps the clock row by 1px, so no line shows between them */}
          <div className="relative -mt-px flex min-h-0 flex-1 flex-col">
            {children}
          </div>

          {homeBar && (
            <div
              aria-hidden="true"
              style={{ height: 13 * unit, backgroundColor: homeBar }}
              className="flex shrink-0 items-center justify-center"
            >
              <span
                style={{ width: 68 * unit, height: 2.6 * unit }}
                className="rounded-full bg-[#101828]/25"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
