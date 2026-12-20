import type { ContentPageData } from "../types";

/**
 * Meta, FAQ and links. The page's own sections live in components/whatsapp.
 * Message charges follow Meta's pricing page, rules effective 1 October 2026:
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
 */
export const whatsappApiPage: ContentPageData = {
  type: "page",
  eyebrow: "WhatsApp Messaging",
  title: "WhatsApp Business API",
  subtitle:
    "Official WhatsApp Business API setup and integration: verification, templates, chatbots and a team inbox, connected to your own systems. From ₹12,000 a year.",
  breadcrumbs: [{ label: "Services", href: "/#services" }],
  keywords: [
    "WhatsApp Business API integration",
    "WhatsApp Business API India",
    "WhatsApp chatbot development",
    "WhatsApp CRM integration",
    "WhatsApp automation services",
    "WhatsApp Business API pricing",
    "WhatsApp Business API setup",
  ],
  sections: [],
  faq: [
    {
      q: "How long does WhatsApp Business API approval take?",
      a: "Meta usually finishes the verification within a few days to two weeks. We prepare your business documents and brand details before we apply, and follow up with Meta until it is done.",
    },
    {
      q: "Do I need a new phone number for the Business API?",
      a: "Not always. Meta now allows some businesses to use the WhatsApp Business app and the API on the same number, with a few limits. In other cases a separate number is better. We check your number first and tell you which option fits.",
    },
    {
      q: "Can customers reply to our messages?",
      a: "Yes. When a customer writes to you, a 24-hour window opens and your team can answer freely from a shared inbox. After it closes, you can reach the customer again with a template that Meta has approved.",
    },
    {
      q: "Is the WhatsApp Business API better than the Business app?",
      a: "For automation and for teams, yes. The app is made for a small business that answers by hand. The API connects to your systems, sends messages automatically and lets several people answer from one inbox.",
    },
    {
      q: "What does Meta charge for messages?",
      a: "Meta charges for each delivered message. The rate depends on the customer's country and the type of message: marketing, utility, authentication or service. Since 1 October 2026, each business number gets 1,000 free service messages a month, and the ones after that are charged. These fees are separate from our plan.",
    },
    {
      q: "Will we get the blue tick?",
      a: "We set up your profile and help you apply. Meta alone decides who gets the tick, so nobody can promise it. Your API works with or without it.",
    },
  ],
  relatedLinks: [
    {
      title: "WhatsApp automation, our custom API",
      href: "/whatsapp-automation-services",
      description: "Faster to start, with no Meta approval process.",
    },
    {
      title: "Custom software development",
      href: "/custom-software-development",
      description: "The system that tells WhatsApp what to send, and when.",
    },
    {
      title: "API or Business app?",
      href: "/blog/whatsapp-business-api-vs-whatsapp-for-business-app",
      description: "A full comparison, to help you choose.",
    },
    {
      title: "Bulk messages without getting blocked",
      href: "/blog/send-bulk-whatsapp-messages-without-getting-blocked",
      description: "How to reach many customers and keep your number safe.",
    },
  ],
};
