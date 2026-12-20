import type { BlogArticle } from "./apps-script";
import { appsScriptArticles } from "./apps-script";
import { sheetsArticles } from "./sheets";
import { whatsappArticles } from "./whatsapp";
import { blogIndexData, businessArticles } from "./business";

export type { BlogArticle };
export { blogIndexData };

/** Newest first. Give every new article its real date, one article a day at most. */
export const blogArticles: BlogArticle[] = [
  ...appsScriptArticles,
  ...sheetsArticles,
  ...whatsappArticles,
  ...businessArticles,
].sort((a, b) => (b.publishedDate ?? "").localeCompare(a.publishedDate ?? ""));

export const formatDate = (iso = "") =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
