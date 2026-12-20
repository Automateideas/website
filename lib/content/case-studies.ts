import type { ContentPageData } from "./types";

type CaseSlug = "vercha-jewels" | "copier-world" | "cranex-limited" | "dhanvi-diamonds";

export interface CaseStudy extends ContentPageData {
  slug: CaseSlug;
  /** Matches `title` in the testimonials list, which holds the quote and logo. */
  client: string;
  industry: string;
  /** The logo colour this story wears. */
  colour: "blue" | "amber" | "green";
  /** One line for the index page. */
  summary: string;
  problem: string[];
  built: [title: string, body: string][];
  changes: [before: string, now: string][];
  tools: { label: string; href: string }[];
}

const SHEETS = { label: "Google Sheets", href: "/google-sheets-automation" };
const SCRIPT = { label: "Google Apps Script", href: "/google-apps-script-development" };
const WHATSAPP = { label: "WhatsApp", href: "/whatsapp-business-api" };

const base = {
  type: "case-study" as const,
  eyebrow: "Case study",
  breadcrumbs: [{ label: "Case Studies", href: "/case-studies" }],
  sections: [],
};

export const caseStudies: CaseStudy[] = [
  {
    ...base,
    slug: "vercha-jewels",
    client: "Vercha Jewels",
    industry: "Jewellery and retail",
    colour: "green",
    title: "How Vercha Jewels keeps track of every piece",
    subtitle:
      "A jewellery business had stockouts and order mistakes. Now stock and orders are tracked live on one Google Sheets dashboard.",
    summary: "Stock and orders, tracked live on one dashboard.",
    problem: [
      "Vercha Jewels ran on paper, phone calls and several spreadsheets. Stock moved quickly, and the records could not keep up.",
      "Pieces that were in stock looked sold out. Orders went wrong because two records did not agree.",
    ],
    built: [
      ["One live dashboard", "Stock, orders and recent activity on a single screen."],
      ["Records that file themselves", "Every sale, purchase and movement updates the sheet automatically."],
      ["Order forms", "The piece, the record and the customer stay together from the first step."],
      ["Alerts", "When two numbers do not match, someone is told."],
    ],
    changes: [
      ["Stock levels kept in memory", "Stock levels on the dashboard"],
      ["Orders noted in different places", "One form for every order"],
      ["Mistakes found by the customer", "Mistakes shown by an alert"],
      ["A daily report made by hand", "A report that is always ready"],
    ],
    tools: [SHEETS, SCRIPT],
    faq: [
      {
        q: "Can this work without technical staff?",
        a: "Yes. The team at Vercha uses a normal spreadsheet, and the automation runs in the background. We do the setup, the testing and the training.",
      },
      {
        q: "How long did it take?",
        a: "The main system was running within a few weeks. The client had a fixed quote and a timeline before we started.",
      },
    ],
  },
  {
    ...base,
    slug: "copier-world",
    client: "Copier World",
    industry: "Office equipment",
    colour: "amber",
    title: "How Copier World saves several hours every week",
    subtitle:
      "An office equipment dealer connected Google Workspace and WhatsApp. Leads, tasks and payments now move through one system.",
    summary: "Leads, tasks and payments, connected to WhatsApp.",
    problem: [
      "The team handled leads, tasks and payments through calls, messages and files. Details were lost on the way.",
      "A lead was written down but never called. A task was given but forgotten. A payment was recorded late.",
    ],
    built: [
      ["One list of leads", "Every new lead enters in the same place, and everyone sees the same list."],
      ["Tasks with an owner", "Each follow-up belongs to a person and stays visible until it is done."],
      ["Payment records", "The record changes as soon as the money arrives."],
      ["WhatsApp in the same flow", "The team writes to customers without leaving the system."],
    ],
    changes: [
      ["Leads in many different places", "Leads in one list"],
      ["Follow-ups when someone remembers", "Follow-ups that happen automatically"],
      ["Payments checked by hand", "Payments and tasks in one view"],
    ],
    tools: [SHEETS, SCRIPT, WHATSAPP],
    faq: [
      {
        q: "Do we have to change the tools we use?",
        a: "Usually not. Copier World stayed with Google Workspace and WhatsApp, and we connected the two.",
      },
      {
        q: "Will it still work when the team grows?",
        a: "Yes. Data, tasks and messages are kept apart, so new people only need access and the right permissions.",
      },
    ],
  },
  {
    ...base,
    slug: "cranex-limited",
    client: "Cranex Limited",
    industry: "Engineering and manufacturing",
    colour: "blue",
    title: "How Cranex Limited automated payroll and leave",
    subtitle:
      "An engineering company moved payroll, leave and compliance into one automated Google Workspace system, so its team has that time back.",
    summary: "Payroll, leave and compliance that run on their own.",
    problem: [
      "Payroll, leave and compliance took hours that the team at Cranex did not have.",
      "Salaries were calculated by hand. Leave records were behind. Compliance dates depended on someone’s memory.",
    ],
    built: [
      ["Attendance and leave", "Requests come in through a form, and every balance is current."],
      ["Payroll that calculates itself", "The figures come from the same attendance and leave records."],
      ["A compliance calendar", "Each deadline shows up before it arrives."],
      ["A history of changes", "You can see every calculation, and who changed what."],
    ],
    changes: [
      ["Salaries calculated by hand", "Salaries calculated, then checked by a person"],
      ["Leave records that were a week old", "Leave balances that are current"],
      ["Deadlines kept in memory", "Deadlines shown in advance"],
    ],
    tools: [SHEETS, SCRIPT],
    faq: [
      {
        q: "Can we trust automated payroll?",
        a: "The same rules run the same way every month, and every change is recorded. Your team still checks the result before payday.",
      },
      {
        q: "What about special cases, such as unpaid leave?",
        a: "We agree the rules with you before we build. Leave types, part months and exceptions are then handled by the system.",
      },
    ],
  },
  {
    ...base,
    slug: "dhanvi-diamonds",
    client: "Dhanvi Diamonds",
    industry: "Diamond trading",
    colour: "blue",
    title: "How Dhanvi Diamonds gets month-end reports on time",
    subtitle:
      "A diamond trader automated invoices and GST in Google Sheets. Each sale creates its own invoice, and month-end reports are ready on time.",
    summary: "GST invoices and month-end reports, ready on time.",
    problem: [
      "At the end of every month, invoices had to be collected from several records, and GST details were checked by hand.",
      "Reports were made under pressure. One mistake meant doing the whole set again.",
    ],
    built: [
      ["Invoices from each sale", "A new sale creates its invoice, with the GST fields filled in."],
      ["Checks before sending", "Missing or wrong details are found before the invoice leaves."],
      ["One path for the data", "The sale, the invoice and the report use the same record."],
      ["Reports that build themselves", "The finance team opens them and starts the review."],
    ],
    changes: [
      ["Invoices collected from many records", "An invoice created with every sale"],
      ["GST details checked by hand", "GST details filled in and checked"],
      ["Reports made in a hurry", "Reports ready on time"],
    ],
    tools: [SHEETS, SCRIPT],
    faq: [
      {
        q: "Does it follow GST invoice rules?",
        a: "We set the invoice format and the required fields with you, and the system checks them before an invoice is sent. Your accountant should confirm the format.",
      },
      {
        q: "Can invoices go to customers by email?",
        a: "Yes. The system can create a PDF and email it as soon as the invoice is ready.",
      },
    ],
  },
];

export const caseStudiesIndexSection = {
  eyebrow: "Case studies",
  title: "Case Studies",
  subtitle:
    "How companies in jewellery, office equipment, engineering and diamonds replaced manual work with systems built by Automate Ideas.",
  keywords: [
    "business automation case studies",
    "Google Sheets automation examples",
    "WhatsApp automation examples",
    "payroll automation case study",
    "Google Apps Script projects",
  ],
};
