import type { Metadata } from "next";
import { DemoRegistrationForm } from "@/components/demo/DemoRegistrationForm";

export const metadata: Metadata = {
  title: "Configure Your Demo",
  description: "Configure a personalized Tevvit Service Operations workspace and launch the interactive demo in your browser.",
  robots: { index: false, follow: true },
};

export default function DemoRegisterPage() {
  return <DemoRegistrationForm />;
}
