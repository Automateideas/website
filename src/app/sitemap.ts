import type { MetadataRoute } from "next";
import { blogArticles } from "@/lib/content/blog";
import { caseStudies } from "@/lib/content/case-studies";

const BASE = "https://automateideas.in";
const updated = "2026-12-20";

type SitemapEntry = MetadataRoute.Sitemap[number];

function entry(
  url: string,
  changeFrequency: SitemapEntry["changeFrequency"],
  priority: number,
): SitemapEntry {
  return { url, lastModified: updated, changeFrequency, priority };
}

const servicePages = [
  "/google-apps-script-development",
  "/google-sheets-automation",
  "/whatsapp-business-api",
  "/whatsapp-automation-services",
  "/custom-software-development",
  "/website-development",
];

const caseStudyPaths = caseStudies.map((c) => `/case-studies/${c.slug}`);
const blogPaths = blogArticles.map((a) => `/blog/${a.slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry(BASE, "weekly", 1),
    ...servicePages.map((path) => entry(`${BASE}${path}`, "monthly", 0.9)),
    entry(`${BASE}/about`, "monthly", 0.8),
    entry(`${BASE}/case-studies`, "monthly", 0.8),
    ...caseStudyPaths.map((path) => entry(`${BASE}${path}`, "yearly", 0.6)),
    entry(`${BASE}/blog`, "weekly", 0.8),
    ...blogPaths.map((path) => entry(`${BASE}${path}`, "monthly", 0.6)),
    entry(`${BASE}/privacy-policy`, "yearly", 0.3),
    entry(`${BASE}/terms`, "yearly", 0.3),
  ];
}