import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in components/software,
 * because each one has its own layout.
 */
export const customSoftwarePage: ContentPageData = {
  type: "page",
  eyebrow: "Software & Web",
  title: "Custom Software Development",
  subtitle:
    "Internal tools, dashboards, customer portals and APIs built around how your business works. Fixed quote, and you own the code and the data.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "custom software development",
    "custom software development company India",
    "bespoke software development",
    "internal tools development",
    "business software development",
    "custom web application development",
    "API development",
    "software development Ghaziabad",
  ],
  sections: [],
  faq: [
    {
      q: "How much does custom software cost in India?",
      a: "It depends on the scope, so we look at your process before we give a figure. We quote a fixed price for the smallest version that is useful to you. You can start small and add to it later.",
    },
    {
      q: "How long does a custom software project take?",
      a: "A focused internal tool or dashboard usually takes weeks, not months. Larger systems are split into stages, so you get something useful early. The timeline is agreed together with the quote.",
    },
    {
      q: "Do we own the code?",
      a: "Yes, completely. The source code goes into your repository, and the database and its data are yours. There is no licence fee. If you move to another developer, they will have everything they need.",
    },
    {
      q: "Can you work with the software we already have?",
      a: "Usually, yes. Most projects connect to something that already exists, such as an accounting package, a CRM, Google Workspace or a supplier system. If it has an API or can export data on a schedule, we can connect to it.",
    },
    {
      q: "What if automation would be cheaper than custom software?",
      a: "Then we will tell you. Many requests that start as a software project can be solved with Google Sheets automation or Apps Script at a much lower cost.",
    },
    {
      q: "Who maintains it after launch?",
      a: "You can, because you own the code and the documentation. Most clients ask us to handle changes and support because it is faster. No retainer is needed to keep the software running.",
    },
  ],
  relatedLinks: [
    {
      title: "Website Development",
      href: "/website-development",
      description: "Business sites and landing pages that load fast and rank.",
    },
    {
      title: "Google Apps Script Development",
      href: "/google-apps-script-development",
      description: "Custom tools inside the Google Workspace you already pay for.",
    },
    {
      title: "Google Sheets Automation",
      href: "/google-sheets-automation",
      description: "Often the cheaper answer, before software is worth building.",
    },
  ],
};
