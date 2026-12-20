import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in the route file and
 * components/script. Limits come from Google's quota page:
 * https://developers.google.com/apps-script/guides/services/quotas
 */
export const appsScriptPage: ContentPageData = {
  type: "page",
  eyebrow: "Google Workspace",
  title: "Google Apps Script Development",
  subtitle:
    "Custom Google Apps Script automation for Sheets, Gmail, Drive, Docs, Calendar and Forms. Fixed quote, code you own, and most projects live in 1 to 3 weeks.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "Google Apps Script development",
    "Apps Script developer",
    "Apps Script consultant",
    "Google Workspace automation",
    "Google Workspace consultant",
    "Apps Script web app",
    "AppSheet development services",
  ],
  sections: [],
  faq: [
    {
      q: "Is Google Apps Script free to use?",
      a: "Yes, it is part of your Google account, and there is no extra subscription. Google sets daily limits. For example, a Workspace account can email 1,500 people outside the company each day from a script. We design the scripts to stay inside these limits.",
    },
    {
      q: "Can our manual process be automated?",
      a: "Very often, yes. If you repeat a task every week and it uses Sheets, Gmail, Drive, Forms or Calendar, there is a good chance. We check this with you in a free call before any work starts.",
    },
    {
      q: "What happens if a script stops working?",
      a: "Every script checks for errors and sends an email alert when something needs attention. You also get a warranty period after delivery, and you can choose ongoing support.",
    },
    {
      q: "Do we need technical staff to maintain it?",
      a: "No. It runs in the background of tools your team already uses. We train your team and leave a simple guide. If you want changes later, we can make them for you.",
    },
    {
      q: "How long does an Apps Script project take?",
      a: "Simple automations are often live in 3 to 5 days. Larger ones, such as web apps or work with many steps, usually take 1 to 3 weeks. You get the timeline and a fixed quote before we begin.",
    },
  ],
  relatedLinks: [
    {
      title: "Google Sheets automation",
      href: "/google-sheets-automation",
      description: "Dashboards, invoices and trackers that update themselves.",
    },
    {
      title: "Custom software development",
      href: "/custom-software-development",
      description: "For work that has outgrown Apps Script.",
    },
    {
      title: "What is Google Apps Script?",
      href: "/blog/google-apps-script-what-is-it-and-what-can-you-automate",
      description: "A simple introduction, without technical words.",
    },
    {
      title: "Apps Script examples",
      href: "/blog/google-apps-script-automation-examples",
      description: "12 automations you can use in your own business.",
    },
  ],
};
