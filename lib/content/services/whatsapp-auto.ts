import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in the route file and
 * components/whatsapp. This service is our own API, not Meta's. The page says
 * so, and says what that means for the client's number.
 */
export const whatsappAutoPage: ContentPageData = {
  type: "page",
  eyebrow: "WhatsApp Messaging",
  title: "WhatsApp Automation Services",
  subtitle:
    "WhatsApp automation for order updates, reminders and chatbots, connected to Google Sheets. Set up in days on our own API, from ₹2,499 a year.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "WhatsApp automation services",
    "WhatsApp automation",
    "WhatsApp chatbot development",
    "WhatsApp Google Sheets integration",
    "WhatsApp CRM integration",
    "WhatsApp order updates",
  ],
  sections: [],
  faq: [
    {
      q: "Is this the official WhatsApp Business API?",
      a: "No. This service runs on our own API. It needs no approval from Meta, so it is faster to start and costs less. If you want Meta's official platform, choose our WhatsApp Business API service.",
    },
    {
      q: "Can my WhatsApp number get blocked?",
      a: "Yes, it is possible. WhatsApp's rules do not allow bulk or automated messages outside its official business products, and it can block a number, above all when people report the messages. Write only to people who agreed, and do not use a number your business cannot lose. If that risk is too high for you, choose the official API.",
    },
    {
      q: "Who can we send messages to?",
      a: "People who know your business and agreed to hear from you on WhatsApp, such as customers with an open order. We do not send to bought lists. Every message can offer a way to stop, and people who ask to stop are removed.",
    },
    {
      q: "What is a credit?",
      a: "One credit is about one message. The Basic plan has 10,000 credits a year and the Pro plan has 48,000. The Business plan has no limit.",
    },
    {
      q: "Can we import our contacts?",
      a: "Yes, from Google Sheets, Excel or your CRM. We remove duplicates and put people into groups, such as customers or repeat buyers.",
    },
    {
      q: "Does it work with Google Sheets?",
      a: "Yes. A new row in your sheet can send a WhatsApp message, and the reply can be saved in the same sheet.",
    },
  ],
  relatedLinks: [
    {
      title: "WhatsApp Business API",
      href: "/whatsapp-business-api",
      description: "Meta’s official platform, for larger companies.",
    },
    {
      title: "Google Sheets automation",
      href: "/google-sheets-automation",
      description: "The sheet that starts your messages.",
    },
    {
      title: "Sheets to WhatsApp",
      href: "/blog/google-sheets-to-whatsapp-notifications",
      description: "How one new row can send a message.",
    },
    {
      title: "Messages without getting blocked",
      href: "/blog/send-bulk-whatsapp-messages-without-getting-blocked",
      description: "Good habits that protect your number.",
    },
  ],
};
