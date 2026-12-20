import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in the route file and
 * components/sheets.
 */
export const sheetsPage: ContentPageData = {
  type: "page",
  eyebrow: "Google Workspace",
  title: "Google Sheets Automation",
  subtitle:
    "Google Sheets automation for invoices, stock, attendance, dashboards and reports. Your team keeps the spreadsheet it knows, and the manual typing stops.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "Google Sheets automation services",
    "Google Sheets automation",
    "automated business reporting",
    "Looker Studio dashboard",
    "invoice automation",
    "Google Sheets CRM",
    "Google Forms automation",
    "Google Sheets inventory management",
  ],
  sections: [],
  faq: [
    {
      q: "Will automation break my existing spreadsheets?",
      a: "No. We build in a copy of your file first. Nothing in your live file changes until the new system is fully tested and you have agreed.",
    },
    {
      q: "How much does Google Sheets automation cost?",
      a: "We look at your sheet in a free call, and then give you a fixed quote. Simple automations start from a few thousand rupees.",
    },
    {
      q: "Can Google Sheets replace accounting or CRM software?",
      a: "For a team of 5 to 100 people, a well-built sheet can often handle leads, invoices, attendance and stock. If you outgrow it later, your data can be exported to any professional tool.",
    },
    {
      q: "Do we need Apps Script to automate Google Sheets?",
      a: "Formulas are enough for simple reports. To create invoices, send emails or react to a new form, the sheet needs Google Apps Script. We write it for you, and it runs inside your Google account with no extra subscription.",
    },
    {
      q: "Who owns the finished system?",
      a: "You do. The sheets, the scripts and the documents are all in your own Google account. There is no subscription to us.",
    },
  ],
  relatedLinks: [
    {
      title: "Google Apps Script development",
      href: "/google-apps-script-development",
      description: "The code that connects your sheet to everything else.",
    },
    {
      title: "Custom software development",
      href: "/custom-software-development",
      description: "For work that no longer fits in a spreadsheet.",
    },
    {
      title: "Sheets automation examples",
      href: "/blog/google-sheets-automation-business-examples",
      description: "11 ways businesses automate their spreadsheets.",
    },
    {
      title: "Send emails from Google Sheets",
      href: "/blog/auto-send-emails-from-google-sheets",
      description: "How to send a personal email to every row.",
    },
  ],
};
