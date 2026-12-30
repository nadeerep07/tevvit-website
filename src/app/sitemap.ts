import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  /** Only the legal pages show their own date. */
  updated?: string;
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  {
    path: "/products/service-operations/",
    priority: 0.95,
    changeFrequency: "weekly",
  },
  { path: "/products/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/demo/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/support/", priority: 0.7, changeFrequency: "monthly" },
  {
    path: "/privacy-policy/",
    priority: 0.4,
    changeFrequency: "yearly",
    updated: "2026-12-31",
  },
  {
    path: "/terms-of-service/",
    priority: 0.4,
    changeFrequency: "yearly",
    updated: "2026-12-18",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tevvit.com";

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(route.updated ?? "2026-12-10"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
