import React from "react";

interface SectionEyebrowProps {
  index?: string;
  label: string;
  theme?: "light" | "dark" | "indigo";
  className?: string;
}

export function SectionEyebrow({
  index,
  label,
  theme = "light",
  className = "",
}: SectionEyebrowProps) {
  const indexColor =
    theme === "dark"
      ? "text-[#818CF8]"
      : theme === "indigo"
      ? "text-white/80"
      : "text-[#4F46E5]";

  const labelColor =
    theme === "dark"
      ? "text-[#F8FAFC]/80"
      : theme === "indigo"
      ? "text-white"
      : "text-[#101828]/80";

  const markerBg =
    theme === "dark"
      ? "bg-[#4F46E5]"
      : theme === "indigo"
      ? "bg-white"
      : "bg-[#4F46E5]";

  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-3.5 ${markerBg}`}
        style={{
          clipPath: "polygon(28% 0%, 100% 0%, 72% 100%, 0% 100%)",
        }}
      />
      {index && <span className={indexColor}>{index}</span>}
      {index && (
        <span
          aria-hidden="true"
          className={
            theme === "dark" || theme === "indigo"
              ? "text-white/25"
              : "text-[#101828]/25"
          }
        >
          /
        </span>
      )}
      <span className={labelColor}>{label}</span>
    </div>
  );
}
