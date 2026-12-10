import type { Metadata } from "next";
import { DemoRegistrationForm } from "@/components/demo/DemoRegistrationForm";

export const metadata: Metadata = {
  title: "Configure Your Demo",
  description: "Tell Tevvit about your business and request early access to a personalized product demo.",
  robots: { index: false, follow: true },
};

export default function DemoRegisterPage() {
  return <DemoRegistrationForm />;
}
