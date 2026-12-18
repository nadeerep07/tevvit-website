import type { ReactNode } from "react";

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="font-medium text-[#4F46E5] underline underline-offset-2">{children}</a>;
}

export function OperatorDetails() {
  return <>Tevvit is currently operated by Muhammed Yaseen, an individual based in Dubai, United Arab Emirates. When Tevvit is incorporated, this policy will be updated with the company&apos;s details.</>;
}

export function ContactDetails() {
  return <>Email: <LegalLink href="mailto:info.tevvit@gmail.com">info.tevvit@gmail.com</LegalLink>. Phone: <LegalLink href="tel:+971563088846">+971 563088846</LegalLink>. <LegalLink href="https://wa.me/971563088846">WhatsApp: +971 563088846</LegalLink>.</>;
}
