import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";

const BUILD_DATE = new Date().toISOString().split("T")[0];

type ChangeFrequency = "weekly" | "monthly" | "yearly" | "always" | "hourly" | "daily" | "never";

const PATHS: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/creation-site-internet", changeFrequency: "monthly", priority: 0.8 },
  { path: "/automatisation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/intelligence-artificielle", changeFrequency: "monthly", priority: 0.8 },
  { path: "/outils-metier", changeFrequency: "monthly", priority: 0.8 },
  { path: "/a-propos", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/mentions-legales", changeFrequency: "yearly", priority: 0.3 },
  { path: "/politique-confidentialite", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified: BUILD_DATE,
    changeFrequency,
    priority,
  }));
}
