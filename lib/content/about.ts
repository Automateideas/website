import type { ContentPageData } from "./types";

/** Meta and links. The page's own sections live in the route file. */
export const aboutPage: ContentPageData = {
  type: "page",
  eyebrow: "About",
  title: "About Automate Ideas",
  subtitle:
    "Automate Ideas is a small software team in Ghaziabad, India. We have built custom software and automation for 50+ businesses. Meet the people who do the work.",
  breadcrumbs: [{ label: "About", href: "/about" }],
  keywords: [
    "business automation company India",
    "custom software company India",
    "Google Workspace consultant",
    "Google Apps Script developer",
    "business process automation services",
  ],
  sections: [],
  relatedLinks: [
    {
      title: "Custom software",
      href: "/custom-software-development",
      description: "Tools, dashboards and portals made for your work.",
    },
    {
      title: "Google Apps Script",
      href: "/google-apps-script-development",
      description: "Automation inside Google Workspace.",
    },
    {
      title: "WhatsApp Business API",
      href: "/whatsapp-business-api",
      description: "Meta’s official platform, connected to your systems.",
    },
    {
      title: "Websites",
      href: "/website-development",
      description: "Fast business websites that you own.",
    },
  ],
};
