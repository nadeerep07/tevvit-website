import type { Metadata } from "next";
import dynamic from "next/dynamic";

const InteractiveDemoExperience = dynamic(
  () =>
    import("@/components/demo/InteractiveDemoExperience").then(
      (mod) => mod.InteractiveDemoExperience
    ),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm text-[#475467]">
        Loading interactive demo workspace…
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Interactive Demo Workspace",
  description: "A simulated Tevvit Service Operations workspace.",
  robots: { index: false, follow: false },
};

export default function DemoExperiencePage() {
  return <InteractiveDemoExperience />;
}
