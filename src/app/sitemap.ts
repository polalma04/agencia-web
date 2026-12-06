import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    ...services.map((s) => ({ path: `/servicios/${s.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
    { path: "/contacto", priority: 0.8, changeFrequency: "yearly" },
    { path: "/aviso-legal", priority: 0.2, changeFrequency: "yearly" },
    { path: "/privacidad", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
  ];
  return pages.map((p) => ({
    url: `${base}${p.path}`,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
