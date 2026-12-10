import React from "react";

interface RibbonDividerProps {
  from: "dark" | "light" | "white" | "indigo";
  to: "dark" | "light" | "white" | "indigo";
  flip?: boolean;
}

const COLOR_MAP = {
  dark: "#101828",
  light: "#F8FAFC",
  white: "#FFFFFF",
  indigo: "#4F46E5",
};

/**
 * Architectural 60-degree slanted plane transition inspired by Tevvit's folded ribbon geometry.
 */
export function RibbonDivider({ from, to, flip = false }: RibbonDividerProps) {
  const fromColor = COLOR_MAP[from];
  const toColor = COLOR_MAP[to];

  return (
    <div
      aria-hidden="true"
      className="relative h-10 w-full overflow-hidden sm:h-14"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-full w-full ${flip ? "scale-x-[-1]" : ""}`}
      >
        <polygon points="0,56 1440,0 1440,56" fill={toColor} />
        <line
          x1="0"
          y1="56"
          x2="1440"
          y2="0"
          stroke={from === "dark" || to === "dark" ? "#818CF8" : "#4F46E5"}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
