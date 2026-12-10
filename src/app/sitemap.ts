import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tevvit.com";
  const routes = [
    "",
    "/about/",
    "/products/",
    "/products/service-operations/",
    "/demo/",
    "/contact/",
    "/support/",
    "/privacy-policy/",
    "/terms-of-service/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
