import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { aircraft } from "@/lib/data/aircraft";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/musee/nos-avions", priority: 0.9, changeFrequency: "monthly" },
    ...aircraft.map((a) => ({
      path: `/musee/nos-avions/${a.slug}`,
      priority: 0.7,
      changeFrequency: "yearly" as const,
    })),
    { path: "/musee/histoire-aerodrome", priority: 0.8, changeFrequency: "monthly" },
    { path: "/musee/conquete-spatiale", priority: 0.8, changeFrequency: "monthly" },
    { path: "/musee/aeronautique", priority: 0.8, changeFrequency: "monthly" },
    { path: "/musee/hangars", priority: 0.7, changeFrequency: "yearly" },
    { path: "/visiter/horaires-tarifs", priority: 0.95, changeFrequency: "monthly" },
    { path: "/visiter/acces", priority: 0.85, changeFrequency: "yearly" },
    { path: "/visiter/groupes-scolaires", priority: 0.8, changeFrequency: "yearly" },
    { path: "/actualite", priority: 0.85, changeFrequency: "weekly" },
    { path: "/soutenir", priority: 0.85, changeFrequency: "monthly" },
    { path: "/soutenir/partenaires", priority: 0.6, changeFrequency: "yearly" },
    { path: "/association", priority: 0.75, changeFrequency: "yearly" },
    { path: "/association/adherer", priority: 0.7, changeFrequency: "yearly" },
    { path: "/revue-de-presse", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.85, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
