export const TEVVIT_BRAND = {
  name: "Tevvit",
  domain: "tevvit.com",
  tagline: "Make better happen.",
  email: "info.tevvit@gmail.com",
  phone: "+971 563088846",
  phoneHref: "tel:+971563088846",
  whatsappHref: "https://wa.me/971563088846",
  colors: {
    indigo: "#4F46E5",
    periwinkle: "#818CF8",
    midnight: "#101828",
    offwhite: "#F8FAFC",
  },
} as const;

export interface SocialLinkItem {
  id: "instagram" | "whatsapp" | "linkedin" | "facebook";
  label: string;
  href: string | null;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/tevvitcom?bqrl=MXR2bHppbTh5ZnhwdQ==",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/971563088846",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: null,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: null,
  },
];

export const NAV_LINKS = [
  { label: "Try Demo", href: "/demo" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Support", href: "/support" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About Tevvit", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Try Interactive Demo", href: "/demo" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_RESOURCE_LINKS = [
  { label: "Support", href: "/support" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
] as const;
