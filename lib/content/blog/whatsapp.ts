import type { BlogArticle } from "./apps-script";

/** Meta's prices and rules here were checked in December 2026. */
export const whatsappArticles: BlogArticle[] = [
  {
    type: "blog",
    slug: "whatsapp-business-api-pricing-and-setup",
    cardTitle: "What the WhatsApp Business API costs",
    cardDesc: "The two bills you will get, and the steps before your first message.",
    cluster: "WhatsApp",
    eyebrow: "WhatsApp",
    title: "WhatsApp Business API pricing and setup, explained",
    subtitle:
      "You pay for two things: the platform you use, and the messages Meta delivers. Here is how both work, and what you need before you can start.",
    breadcrumbs: [{ label: "Blog", href: "/blog" }],
    publishedDate: "2026-10-06",
    author: { name: "Amit Kumar", role: "Founder & Lead Developer" },
    tags: ["WhatsApp", "Business API", "Pricing"],
    sections: [
      {
        heading: "You will get two bills",
        paragraphs: [
          "People ask what the WhatsApp Business API costs and expect one number. There are two, and they go to different companies.",
        ],
        list: {
          items: [
            "The platform — The inbox, the chatbot, the templates and the connection to your systems. You pay this to your provider, usually by the month or the year.",
            "Meta's message fees — Meta charges for the messages it delivers. These fees apply with every provider.",
          ],
        },
      },
      {
        heading: "How Meta counts messages",
        paragraphs: [
          "Older guides say that Meta charges for each 24-hour conversation. That has changed. Meta now charges for each delivered message.",
          "The rate depends on two things: the country of the person who receives it, and the type of message.",
        ],
        table: {
          headers: ["Type", "What it is for", "Example"],
          rows: [
            ["Marketing", "Offers, news and invitations", "The new collection is here"],
            ["Utility", "Something the customer already did", "Your order left today"],
            ["Authentication", "Sign-in codes", "Your code is 482913"],
            ["Service", "Your reply to a customer who wrote to you", "Yes, we have it in blue"],
          ],
        },
      },
      {
        heading: "What changed in October 2026",
        paragraphs: [
          "Since 1 October 2026, each business number gets 1,000 free service messages a month. The ones after that are charged. Utility messages are charged too, even when the customer wrote to you in the last 24 hours.",
          "So a busy support inbox now has a cost. Before you choose a plan, count how many replies your team sends in a month. Meta publishes the current rates on its [[pricing page|https://business.whatsapp.com/products/platform-pricing]].",
        ],
      },
      {
        heading: "What you need before you start",
        list: {
          ordered: true,
          items: [
            "A Meta Business account with your company details and a website.",
            "Documents that prove your company is registered. Meta checks them.",
            "A phone number for the API.",
            "Message templates, written by you and approved by Meta.",
            "A platform to send from, and a small test list.",
          ],
        },
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Meta usually finishes the verification within a few days to two weeks. The most common reason for a delay is a company name that does not match on the documents, the website and the Meta account. Fix that first.",
        ],
      },
      {
        heading: "What we charge",
        paragraphs: [
          "Our [[WhatsApp Business API plans|/whatsapp-business-api]] start at ₹12,000 a year and include the setup. Meta's message fees are separate.",
          "We also have [[our own API|/whatsapp-automation-services]] from ₹2,499 a year. It starts faster, but it is not Meta's official platform, and the risk to your number is higher. For customer messages at a large company, choose the official one.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I avoid Meta's fees?",
        a: "No. They apply with every provider. You can keep them low by sending fewer marketing messages and by writing one clear message where you now send three.",
      },
      {
        q: "Does a photo or a header cost more?",
        a: "No. The price depends on the type of message and the country, not on the layout.",
      },
    ],
    relatedLinks: [
      { title: "WhatsApp Business API", href: "/whatsapp-business-api", description: "Our plans, and what the setup includes." },
      { title: "WhatsApp API or Business app?", href: "/blog/whatsapp-business-api-vs-whatsapp-for-business-app", description: "Which one your business needs." },
      { title: "Which template to use", href: "/blog/whatsapp-messages-headers-or-marketing-template", description: "The type of message decides the price." },
    ],
  },
  {
    type: "blog",
    slug: "whatsapp-messages-headers-or-marketing-template",
    cardTitle: "Utility or marketing: which WhatsApp template?",
    cardDesc: "The type decides the price, and Meta decides the type.",
    cluster: "WhatsApp",
    eyebrow: "WhatsApp",
    title: "WhatsApp templates: utility, marketing or authentication?",
    subtitle:
      "Every template has a type, and the type decides its price. Here is how to choose, and why Meta sometimes changes your choice.",
    breadcrumbs: [{ label: "Blog", href: "/blog" }],
    publishedDate: "2026-11-19",
    author: { name: "Amit Kumar", role: "Founder & Lead Developer" },
    tags: ["WhatsApp", "Templates", "Messaging"],
    sections: [
      {
        heading: "When you need a template",
        paragraphs: [
          "When a customer writes to you, a 24-hour window opens. Inside it you can answer in your own words. Outside it, your message must use a template that Meta approved before.",
          "So a template is for the messages you start: an order update, a reminder, an offer, a sign-in code.",
        ],
      },
      {
        heading: "The three types",
        list: {
          items: [
            "Utility — It follows something the customer did, such as an order, a booking or a payment.",
            "Authentication — It carries a code that proves who someone is, and nothing else.",
            "Marketing — Everything else. Offers, news, invitations, and any message that mixes an update with an offer.",
          ],
        },
      },
      {
        heading: "One sentence can change the type",
        paragraphs: [
          "“Your order 1042 has left our shop” is utility. “Your order 1042 has left our shop. Take 10% off your next one” is marketing, because it now contains an offer.",
          "Meta reads the words, not your intention. If you send an offer as utility, Meta can move the template to marketing, and you pay the marketing rate.",
        ],
      },
      {
        heading: "Headers, photos and buttons",
        paragraphs: [
          "A template can start with a line of text, a photo, a video or a document. It can also have buttons. These change how the message looks. They do not change its type or its price.",
        ],
      },
      {
        heading: "Which one to use",
        table: {
          headers: ["Message", "Type"],
          rows: [
            ["Order, delivery or invoice update", "Utility"],
            ["Appointment reminder", "Utility"],
            ["Sign-in code", "Authentication"],
            ["Festival offer", "Marketing"],
            ["New product with a photo", "Marketing"],
            ["Answer to a question from today", "No template needed"],
          ],
        },
      },
      {
        heading: "How to get approved the first time",
        list: {
          items: [
            "Say who you are — Put your company name in the first line.",
            "Give an example for every blank — Meta wants to see what will replace each variable.",
            "Keep one purpose — One update or one offer, never both.",
            "Check your links — They should go to your own website.",
          ],
        },
      },
    ],
    faq: [
      {
        q: "Can I send marketing messages without a template?",
        a: "Only inside the 24-hour window, as part of a conversation the customer started. Outside it, the official API always needs an approved template.",
      },
      {
        q: "What if Meta rejects my template?",
        a: "You can change it and send it again. Most of the time the purpose is unclear, or an example is missing.",
      },
    ],
    relatedLinks: [
      { title: "WhatsApp Business API", href: "/whatsapp-business-api", description: "We write the templates and send them for approval." },
      { title: "What the API costs", href: "/blog/whatsapp-business-api-pricing-and-setup", description: "The two bills, explained." },
      { title: "Bulk messages without getting blocked", href: "/blog/send-bulk-whatsapp-messages-without-getting-blocked", description: "Good habits for larger lists." },
    ],
  },
  {
    type: "blog",
    slug: "send-bulk-whatsapp-messages-without-getting-blocked",
    cardTitle: "Bulk WhatsApp messages without getting blocked",
    cardDesc: "What WhatsApp allows, and the habits that keep people happy to hear from you.",
    cluster: "WhatsApp",
    eyebrow: "WhatsApp",
    title: "How to send bulk WhatsApp messages without getting blocked",
    subtitle:
      "WhatsApp blocks businesses that people did not ask to hear from. Use the official API, write only to people who agreed, and make it easy to stop.",
    breadcrumbs: [{ label: "Blog", href: "/blog" }],
    publishedDate: "2026-12-15",
    author: { name: "Amit Kumar", role: "Founder & Lead Developer" },
    tags: ["WhatsApp", "Bulk Messaging", "Compliance"],
    sections: [
      {
        heading: "First, what WhatsApp allows",
        paragraphs: [
          "WhatsApp does not allow bulk or automated messages outside its business products. Its own [[help page|https://faq.whatsapp.com/5957850900902049]] says so clearly. The permitted way to message many customers is the [[official WhatsApp Business API|/whatsapp-business-api]].",
          "Any other tool, including [[our own API|/whatsapp-automation-services]], carries a higher risk. The number can be blocked. No provider can honestly promise that it will not be.",
        ],
      },
      {
        heading: "Why numbers get blocked",
        paragraphs: [
          "WhatsApp looks at how people react. When many of them report a message or block the sender, the number is in trouble. The official API also gives each number a quality rating, and a low rating limits what you can send.",
          "So the question is simple: would this person be glad to get this message?",
        ],
      },
      {
        heading: "Write only to people who agreed",
        list: {
          items: [
            "Ask clearly — Say what you will send and how often, at checkout or on your form.",
            "Keep a record — Save when and where each person agreed.",
            "Never buy a list — Those people do not know you, and they will report you.",
            "Keep the subjects apart — Someone who agreed to order updates did not agree to offers.",
          ],
        },
      },
      {
        heading: "Before you send",
        list: {
          ordered: true,
          items: [
            "Send it to your own team, and read it on a phone.",
            "Send it to a small group of customers, and watch the replies.",
            "Remove everyone who asked to stop, and every number that does not work.",
            "Send it to the rest at a sensible hour.",
          ],
        },
      },
      {
        heading: "Make it easy to stop",
        paragraphs: [
          "Put “Reply STOP to end these messages” in every campaign, and make it work at once. A person who can stop easily has no reason to report you.",
        ],
      },
      {
        heading: "If your number is restricted",
        paragraphs: [
          "Stop all campaigns. Find the message or the list that caused the reports, and fix it before you send again. On the official API you can see the quality rating and ask Meta for a review.",
          "A blocked number may not come back. This is one more reason not to use your main business number with an unofficial tool.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it legal to send bulk WhatsApp messages?",
        a: "WhatsApp's rules and the law are two different things, and you must follow both. Many countries, including India, have rules about consent and personal data. Ask a lawyer about the countries you send to.",
      },
      {
        q: "How many messages a day are safe?",
        a: "There is no safe number. On the official API, Meta sets a limit for your account and can raise it when your quality stays good. People's reaction matters more than the count.",
      },
    ],
    relatedLinks: [
      { title: "WhatsApp Business API", href: "/whatsapp-business-api", description: "The permitted way to message many customers." },
      { title: "WhatsApp automation", href: "/whatsapp-automation-services", description: "Our own API, and an honest comparison." },
      { title: "Utility or marketing?", href: "/blog/whatsapp-messages-headers-or-marketing-template", description: "Choose the right template." },
    ],
  },
  {
    type: "blog",
    slug: "whatsapp-business-api-vs-whatsapp-for-business-app",
    cardTitle: "WhatsApp Business API or the app?",
    cardDesc: "One is for answering by hand. The other connects to your systems.",
    cluster: "WhatsApp",
    eyebrow: "WhatsApp",
    title: "WhatsApp Business API or WhatsApp Business app: which do you need?",
    subtitle:
      "The app is free and made for answering by hand. The API connects to your systems and lets a whole team answer. Here is how to choose.",
    breadcrumbs: [{ label: "Blog", href: "/blog" }],
    publishedDate: "2026-11-02",
    author: { name: "Amit Kumar", role: "Founder & Lead Developer" },
    tags: ["WhatsApp", "Business App", "API"],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If one or two people answer every message by hand, use the app. If messages should go out on their own, or a team shares the work, you need the API. Both are official WhatsApp products.",
        ],
        table: {
          headers: ["", "Business app", "Business API"],
          rows: [
            ["Price", "Free", "A platform fee and Meta's message fees"],
            ["Who answers", "A few people, by hand", "A team, in a shared inbox"],
            ["Automatic messages", "Greetings and quick replies", "Any event in your systems"],
            ["Connects to your CRM or sheet", "No", "Yes"],
            ["Approval", "None", "Business check and templates"],
          ],
        },
      },
      {
        heading: "Stay with the app if",
        list: {
          items: [
            "You answer every customer yourself, and you can keep up.",
            "You need a profile, opening hours and a small catalogue.",
            "You do not need WhatsApp to talk to another system.",
          ],
        },
      },
      {
        heading: "Move to the API if",
        list: {
          items: [
            "Order updates, reminders or sign-in codes should go out on their own.",
            "Several people answer, and nobody knows who replied last.",
            "Customer details should appear in your CRM or your sheet.",
            "You want to send campaigns to people who agreed to them.",
          ],
        },
      },
      {
        heading: "Can you use both?",
        paragraphs: [
          "Sometimes. Meta now allows some businesses to use the app and the API on the same number, with a few limits. In other cases a second number is the better choice. Check this before you move, because it decides what happens to your old chats.",
        ],
      },
      {
        heading: "What about unofficial tools?",
        paragraphs: [
          "Some tools send WhatsApp messages without Meta's approval. We have [[one too|/whatsapp-automation-services]]. They start faster and cost less, but WhatsApp can block the number. They can suit messages to your own staff. They are the wrong choice for a large customer list.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it hard to move from the app to the API?",
        a: "The technical part is not hard. Plan the number, the templates and the day of the change first. We do this as part of our setup.",
      },
      {
        q: "Will customers see a difference?",
        a: "They see your business name and get faster answers. The chat looks the same on their phone.",
      },
    ],
    relatedLinks: [
      { title: "WhatsApp Business API", href: "/whatsapp-business-api", description: "Shared inbox, chatbot and automatic messages." },
      { title: "What the API costs", href: "/blog/whatsapp-business-api-pricing-and-setup", description: "The two bills, explained." },
      { title: "Sheets to WhatsApp", href: "/blog/google-sheets-to-whatsapp-notifications", description: "Send a message when a sheet changes." },
    ],
  },
];
