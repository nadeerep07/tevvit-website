export const TEVVIT_BRAND = {
  name: "Tevvit",
  domain: "tevvit.com",
  tagline: "Make better happen.",
  email: "info.tevvit@gmail.com",
  colors: {
    indigo: "#4F46E5",
    periwinkle: "#818CF8",
    midnight: "#101828",
    offwhite: "#F8FAFC",
  },
} as const;

export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Support", href: "/support" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About Tevvit", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_RESOURCE_LINKS = [
  { label: "Support", href: "/support" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
] as const;
