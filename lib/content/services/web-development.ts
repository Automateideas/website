import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in the route file and
 * components/website.
 */
export const webDevelopmentPage: ContentPageData = {
  type: "page",
  eyebrow: "Software & Web",
  title: "Website Development",
  subtitle:
    "Business websites and landing pages that load fast, are easy for Google to read, and make it simple to contact you. Fixed quote, and you own the code.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "website development",
    "website development company India",
    "business website design",
    "landing page development",
    "Next.js development",
    "SEO friendly website",
    "website redesign",
    "website development Ghaziabad",
  ],
  sections: [],
  faq: [
    {
      q: "How much does a website cost?",
      a: "It depends on the number of pages, and on how much text and how many photos you already have. One landing page costs much less than a full business website. After a short call you get one fixed quote.",
    },
    {
      q: "How long does it take?",
      a: "A landing page usually takes days. A full business website usually takes a few weeks. Writing the content is often the slowest part, so we tell you at the start what we need from you and when.",
    },
    {
      q: "Will the website rank on Google?",
      a: "We build what ranking depends on: speed, clear structure, good titles and a site that works well on phones. Ranking also needs useful content and links over time. Nobody can honestly promise a position, so we do not.",
    },
    {
      q: "Can we edit the website ourselves?",
      a: "Yes. You can change text, pictures and pages without touching code, and we record a video that shows how. If you prefer, we can make the updates for you.",
    },
    {
      q: "Can you work on our existing website?",
      a: "Yes. Speed, structure and contact forms can often be improved without starting again. We look at your current website first, then tell you if a rebuild is worth the money.",
    },
    {
      q: "Who owns the website and the domain?",
      a: "You do. The domain and the hosting are in your name, and the code goes into your own repository. You do not pay us a licence or a monthly fee to keep the website online.",
    },
  ],
  relatedLinks: [
    {
      title: "Custom software development",
      href: "/custom-software-development",
      description: "For portals, bookings and anything with a login.",
    },
    {
      title: "Google Sheets automation",
      href: "/google-sheets-automation",
      description: "Turn each new enquiry into a task for your team.",
    },
    {
      title: "WhatsApp Business API",
      href: "/whatsapp-business-api",
      description: "Answer new enquiries on WhatsApp automatically.",
    },
  ],
};
