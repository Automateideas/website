import {
  Repeat,
  LayoutDashboard,
  BarChart3,
  MessageCircle,
  Smartphone,
  Search,
  Megaphone,
  TrendingUp,
  Mail,
  ShieldCheck,
  Zap,
  Crown,
  UsersRound,
  Star,
  LaptopMinimalCheck,
  Building2,
  Code2,
  Globe,
  type LucideIcon,
} from "lucide-react";

export const BOOK_CALL_URL = "https://calendar.app.google/tQGZDNw8JgBJekHeA";

// ── Services Data ─────────────────────────────────────────────────────────────
export interface ServiceEntry {
  name: string;
  icon: LucideIcon;
  tag: string;
  category: string;
  page?: string;
  color: string;
  description: string;
  highlights: string[];
}

export const servicesData: ServiceEntry[] = [
  {
    name: "Google Workspace Automation",
    icon: Repeat,
    tag: "Automation",
    category: "Google Workspace",
    page: "/google-apps-script-development",
    color: "blue",
    description:
      "Automate your entire business workflow inside Google Workspace \u2014 Sheets pipelines, Gmail triggers, Drive file management, Calendar scheduling, and cross-app automations using Apps Script.",
    highlights: [
      "Google Sheets automation & live dashboards",
      "Gmail triggers, auto-replies & notifications",
      "Google Drive document management workflows",
      "Looker Studio & intranet portals in Google Sites",
    ],
  },
  {
    name: "App Development",
    icon: LayoutDashboard,
    tag: "Development",
    category: "Google Workspace",
    page: "/google-apps-script-development",
    color: "blue",
    description:
      "Build tailored applications \u2014 from full custom web apps using Google Apps Script to no-code mobile & web apps with AppSheet.",
    highlights: [
      "Custom web apps with Google Apps Script",
      "AppSheet mobile & web apps (no-code/low-code)",
      "CRM, project tracking & approval systems",
      "Google Forms with conditional logic & routing",
    ],
  },
  {
    name: "Data Analytics & Reporting",
    icon: BarChart3,
    tag: "Analytics",
    category: "Google Workspace",
    page: "/google-sheets-automation",
    color: "blue",
    description:
      "Turn raw business data into clear, actionable insights. Custom Looker Studio dashboards, automated reporting pipelines, KPI tracking systems.",
    highlights: [
      "Looker Studio dashboards connected to live data",
      "Automated daily / weekly / monthly reports",
      "KPI tracking & threshold-based alerts",
      "Multi-source data consolidation in Sheets",
    ],
  },
  {
    name: "WhatsApp Business API (Meta)",
    icon: MessageCircle,
    tag: "WhatsApp Meta",
    category: "WhatsApp",
    page: "/whatsapp-business-api",
    color: "green",
    description:
      "Integrate the official WhatsApp Business Platform (Meta) into your operations. Send transactional messages, order confirmations, OTPs at scale.",
    highlights: [
      "Official Meta-verified green-tick business account",
      "Transactional messages \u2014 invoices, OTPs, alerts",
      "Automated chatbot flows & customer support",
      "CRM & Google Sheets integration",
    ],
  },
  {
    name: "WhatsApp Automation (Custom API)",
    icon: Smartphone,
    tag: "WhatsApp API",
    category: "WhatsApp",
    page: "/whatsapp-automation-services",
    color: "green",
    description:
      "High-volume, flexible WhatsApp messaging without Meta's approval process. Send bulk notifications, automate order updates, run chatbot workflows.",
    highlights: [
      "Bulk messaging & broadcast campaigns",
      "Automated order, delivery & reminder messages",
      "Chatbot with keyword-based response flows",
      "Google Sheets & web app integration",
    ],
  },
  {
    name: "Search Engine Optimization",
    icon: Search,
    tag: "SEO",
    category: "Digital Marketing",
    color: "gold",
    description:
      "Grow your organic visibility and attract customers actively searching for your services. Technical SEO, on-page optimization, keyword research.",
    highlights: [
      "Technical SEO audit & implementation",
      "Keyword research & on-page optimization",
      "Local SEO & Google Business Profile",
      "Monthly ranking & traffic reports",
    ],
  },
  {
    name: "Social Media Management",
    icon: Megaphone,
    tag: "Social Media",
    category: "Digital Marketing",
    color: "gold",
    description:
      "Build a strong, consistent brand presence across Instagram, Facebook, LinkedIn, and more. Content calendars, design posts, manage engagement.",
    highlights: [
      "Content calendar & post scheduling",
      "Graphic design & copywriting",
      "Community management & engagement",
      "Monthly analytics & performance reports",
    ],
  },
  {
    name: "Google Ads & Paid Marketing",
    icon: TrendingUp,
    tag: "Paid Ads",
    category: "Digital Marketing",
    color: "gold",
    description:
      "Drive immediate, high-intent traffic with expertly managed Google Search, Display, and YouTube Ads. Campaign setup, audience targeting, bid optimization.",
    highlights: [
      "Google Search, Display & YouTube Ads",
      "Audience targeting & remarketing",
      "A/B testing of ad copy & creatives",
      "Conversion tracking & ROI reporting",
    ],
  },
  {
    name: "Email Marketing Campaigns",
    icon: Mail,
    tag: "Email Marketing",
    category: "Digital Marketing",
    color: "gold",
    description:
      "Design, automate, and optimize email campaigns that convert. Onboarding sequences, promotional blasts, re-engagement flows.",
    highlights: [
      "Campaign design, copywriting & scheduling",
      "Automated drip & nurture sequences",
      "List segmentation & personalization",
      "Open rate, CTR & conversion analytics",
    ],
  },
  {
    name: "Security, Compliance & Support",
    icon: ShieldCheck,
    tag: "Support",
    category: "Support",
    color: "red",
    description:
      "Keep your Google Workspace environment secure, compliant, and running smoothly. Access controls, audit trails, data loss prevention.",
    highlights: [
      "Google Workspace security audit & hardening",
      "Admin controls, roles & access management",
      "Staff training & onboarding programmes",
      "Priority ongoing support & maintenance",
    ],
  },
  {
    name: "Custom Software Development",
    icon: Code2,
    tag: "Development",
    category: "Software & Web",
    page: "/custom-software-development",
    color: "violet",
    description:
      "Software built around how your business actually works — internal tools, dashboards, portals, and APIs, when a spreadsheet or an off-the-shelf product stops being enough.",
    highlights: [
      "Internal tools, admin panels & dashboards",
      "Customer, vendor & partner portals",
      "REST APIs and integrations between systems",
      "Migration from spreadsheets to a real database",
    ],
  },
  {
    name: "Website Development",
    icon: Globe,
    tag: "Web",
    category: "Software & Web",
    page: "/website-development",
    color: "violet",
    description:
      "Fast, search-ready business websites — marketing sites, landing pages, and catalogues built to load quickly, rank, and turn visitors into enquiries.",
    highlights: [
      "Business & marketing websites",
      "Landing pages built to convert",
      "SEO-ready structure, schema & sitemaps",
      "Enquiry forms wired into Sheets or WhatsApp",
    ],
  },
];

export const svcCategories = [
  {
    id: "google-workspace",
    label: "Google Workspace",
    eyebrow: "Automation & Development",
    color: "blue",
    desc: "The full power of Google Workspace \u2014 automated, extended, and customized for your exact business needs.",
    grid: "svc-grid-3",
  },
  {
    id: "software-web",
    label: "Software & Web",
    eyebrow: "Custom Builds",
    color: "violet",
    desc: "When the off-the-shelf tool does not fit, we build the thing itself — custom software and websites, owned by you.",
    grid: "svc-grid-2",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    eyebrow: "Messaging Integration",
    color: "green",
    desc: "Connect with customers instantly and at scale. Choose the official Meta-verified platform or a flexible high-volume solution.",
    grid: "svc-grid-2",
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    eyebrow: "Growth & Visibility",
    color: "gold",
    desc: "Attract, engage, and convert your ideal customers. SEO, social, paid ads, and email \u2014 all measured and optimized.",
    grid: "svc-grid-2x2",
  },
  {
    id: "support",
    label: "Security & Support",
    eyebrow: "Always-On Partnership",
    color: "red",
    desc: "Your workspace stays secure, your team stays trained, and you always have expert backup when you need it.",
    grid: "svc-grid-1",
  },
];

export const svcStats = [
  { num: "10+", label: "Services offered" },
  { num: "50+", label: "Businesses served" },
  { num: "100%", label: "Custom built" },
  { num: "4", label: "Service areas" },
];

export const C = {
  blue: {
    ey: "svc-ey-blue",
    card: "c-blue",
    num: "n-blue",
    icon: "i-blue",
    tag: "t-blue",
    hc: "hc-blue",
    tab: "svc-tab-blue",
    count: "svc-count-blue",
  },
  green: {
    ey: "svc-ey-green",
    card: "c-green",
    num: "n-green",
    icon: "i-green",
    tag: "t-green",
    hc: "hc-green",
    tab: "svc-tab-green",
    count: "svc-count-green",
  },
  gold: {
    ey: "svc-ey-gold",
    card: "c-gold",
    num: "n-gold",
    icon: "i-gold",
    tag: "t-gold",
    hc: "hc-gold",
    tab: "svc-tab-gold",
    count: "svc-count-gold",
  },
  red: {
    ey: "svc-ey-red",
    card: "c-red",
    num: "n-red",
    icon: "i-red",
    tag: "t-red",
    hc: "hc-red",
    tab: "svc-tab-red",
    count: "svc-count-red",
  },
  violet: {
    ey: "svc-ey-violet",
    card: "c-violet",
    num: "n-violet",
    icon: "i-violet",
    tag: "t-violet",
    hc: "hc-violet",
    tab: "svc-tab-violet",
    count: "svc-count-violet",
  },
} as const;
export type ColorKey = keyof typeof C;

// ── Pricing Data ──────────────────────────────────────────────────────────────
export const whatsappPlans = [
  {
    id: 1,
    name: "Basic",
    title: "Basic Plan",
    price: "\u20B92,499",
    period: "/ year\nexcl. GST 18%",
    credits: "10,000",
    icon: MessageCircle,
    iconClass: "pr-icon-blue",
    btnClass: "pr-plan-btn-outline",
    btnLabel: "Get Started",
    popular: false,
    badge: null,
    badgeClass: "",
    features: ["Up to 10,000 Credits", "API Access", "Basic Analytics"],
  },
  {
    id: 2,
    name: "Pro",
    title: "Pro Plan",
    price: "\u20B97,680",
    period: "/ year\nexcl. GST 18%",
    credits: "48,000",
    icon: Zap,
    iconClass: "pr-icon-red",
    btnClass: "pr-plan-btn-filled",
    btnLabel: "Get Started",
    popular: true,
    badge: "Most Popular",
    badgeClass: "",
    features: [
      "Up to 48,000 Messages",
      "Priority API Access",
      "Priority Support",
      "99.9% Uptime SLA",
    ],
  },
  {
    id: 3,
    name: "Business",
    title: "Business Plan",
    price: "\u20B912,000",
    period: "/ year\nexcl. GST 18%",
    credits: "Unlimited",
    icon: Crown,
    iconClass: "pr-icon-gold",
    btnClass: "pr-plan-btn-dark",
    btnLabel: "Contact Us",
    popular: false,
    badge: "Enterprise",
    badgeClass: "pr-badge-gold",
    features: [
      "Premium API Access",
      "Real-time Analytics",
      "Custom Integrations",
    ],
  },
];

export const customChips = [
  "Web Applications",
  "Google Sheets + WhatsApp",
  "Custom Web Forms",
  "Custom Solutions",
];

// ── Meta WhatsApp Business API Plans ──────────────────────────────────────────
export type MetaPlan = {
  id: string;
  name: string;
  title: string;
  popular: boolean;
  badge: string | null;
  icon: LucideIcon;
  iconClass: string;
  btnClass: string;
  btnLabel: string;
  yearly: number | null;
  monthly: number | null;
  features: string[];
};

export type CompareRow = { label: string; values: Array<string | boolean> };
export type CompareGroup = { group: string; rows: CompareRow[] };

export const metaWhatsAppPlans: MetaPlan[] = [
  {
    id: "meta-basic",
    name: "Basic Plan",
    title: "Perfect for small businesses starting their WhatsApp journey",
    popular: false,
    badge: null,
    icon: Smartphone,
    iconClass: "mw-icon-blue",
    btnClass: "mw-btn-outline",
    btnLabel: "Start Basic Plan",
    yearly: 12000,
    monthly: 1250,
    features: [
      "WhatsApp Business API dashboard",
      "Basic drag-and-drop chatbot builder",
      "Developer-friendly API & webhooks",
      "Bulk template message sending",
      "Template creation & approval tracking",
      "Google Sheets integration (with API)",
      "Message scheduler",
      "Message & campaign reports with filters",
      "Single-send: template, text, media, interactive",
      "Visual flow builder saving responses to Sheets",
      "Contact filters, labels, attributes & block contact",
      "WhatsApp chat link generator",
      "No charges over Meta messaging fees",
    ],
  },
  {
    id: "meta-standard",
    name: "Standard Plan",
    title: "Enhanced features for growing businesses & team collaboration",
    popular: true,
    badge: "Most Popular",
    icon: UsersRound,
    iconClass: "mw-icon-green",
    btnClass: "mw-btn-filled",
    btnLabel: "Start Standard Plan",
    yearly: 24000,
    monthly: 2500,
    features: [
      "Everything in Basic Plan",
      "Team Inbox system with a single agent",
      "Contact management with labels & attributes",
      "Up to 5 chatbot automations",
      "OpenAI node add-on @ \u20B912,000/year",
      "More chatbots available on request",
    ],
  },
  {
    id: "meta-advanced",
    name: "Advanced Plan",
    title: "Complete solution with advanced collaboration & AI automation",
    popular: false,
    badge: null,
    icon: Crown,
    iconClass: "mw-icon-gold",
    btnClass: "mw-btn-dark",
    btnLabel: "Start Advanced Plan",
    yearly: 36000,
    monthly: 3750,
    features: [
      "Everything in Standard Plan",
      "Team Inbox with 10 agents",
      "Extra agents @ \u20B9600 per agent / month",
      "Dialogflow & ChatGPT integration",
      "Automation rules in team inbox",
      "Department creation in inbox system",
      "Conditional webhooks under team inbox",
      "WhatsApp Business API calling",
      "Up to 10 chatbot automations",
      "OpenAI node add-on @ \u20B912,000/year",
    ],
  },
  {
    id: "meta-enterprise",
    name: "Enterprise Plan",
    title: "Tailored solutions for large-scale operations",
    popular: false,
    badge: "Enterprise",
    icon: Building2,
    iconClass: "mw-icon-ink",
    btnClass: "mw-btn-outline",
    btnLabel: "Contact Us",
    yearly: null,
    monthly: null,
    features: [
      "Everything in Advanced Plan",
      "Custom integrations & workflows",
      "Dedicated support & onboarding",
      "Volume pricing on request",
    ],
  },
];

export const metaWhatsAppCompare: CompareGroup[] = [
  {
    group: "Core Platform Access",
    rows: [
      {
        label: "WhatsApp Business Dashboard Access",
        values: [true, true, true],
      },
      { label: "Basic Chatbot", values: [true, true, true] },
      {
        label: "Template Message Creation",
        values: ["Unlimited", "Unlimited", "Unlimited"],
      },
      {
        label: "Bulk Messaging System",
        values: ["Up to 10,000/month", "Up to 50,000/month", "Unlimited"],
      },
      {
        label: "API & Webhook Integration",
        values: ["Full API Access", "Full API Access", "Full API Access"],
      },
    ],
  },
  {
    group: "Messaging & Communication",
    rows: [
      {
        label: "Single Message Sending",
        values: ["All Types", "All Types", "All Types"],
      },
      {
        label: "Interactive Message Types",
        values: ["All Formats", "All Formats", "All Formats"],
      },
      {
        label: "Media & Document Sharing",
        values: ["Unlimited", "Unlimited", "Unlimited"],
      },
      { label: "Message Scheduling", values: [true, true, true] },
      {
        label: "Broadcast Lists",
        values: ["Up to 10 Lists", "Unlimited Lists", "Unlimited Lists"],
      },
    ],
  },
  {
    group: "Contact & Customer Management",
    rows: [
      {
        label: "Contact Database",
        values: ["Up to 10,000", "Up to 50,000", "Unlimited"],
      },
      { label: "Contact Labels & Tags", values: [true, true, true] },
      { label: "Contact Filtering", values: [true, true, true] },
      {
        label: "Conversation History",
        values: ["90 Days", "1 Year", "Unlimited"],
      },
      {
        label: "Customer Analytics",
        values: ["Basic Reports", "Basic Reports", "Detailed Analytics"],
      },
    ],
  },
  {
    group: "Automation & Workflows",
    rows: [
      { label: "Flow Builder", values: [true, true, true] },
      {
        label: "Chatbot Automations",
        values: ["Unlimited", "Max 5", "Max 10"],
      },
      {
        label: "OpenAI Node (add-on)",
        values: [
          false,
          "\u20B912,000/yr or \u20B91,250/mo",
          "\u20B912,000/yr or \u20B91,250/mo",
        ],
      },
    ],
  },
  {
    group: "Analytics & Reporting",
    rows: [
      { label: "Message Reports", values: [true, true, true] },
      { label: "Campaign Analytics", values: [true, true, true] },
      { label: "Real-time Dashboard", values: [true, true, true] },
      { label: "Export Capabilities", values: ["CSV", "CSV", "CSV"] },
    ],
  },
  {
    group: "Integrations & Extensions",
    rows: [
      { label: "Google Sheets Integration", values: [true, true, true] },
      { label: "Business Software Integration", values: [true, true, true] },
      {
        label: "Zapier & Automation",
        values: ["Basic Zapier", "Full Zapier Access", "Full Zapier Access"],
      },
      { label: "Custom API Access", values: [false, true, true] },
    ],
  },
  {
    group: "Team & Collaboration",
    rows: [
      { label: "Multi-User Access", values: ["1 User", "2 Users", "10 Users"] },
    ],
  },
  {
    group: "Advanced Features",
    rows: [
      { label: "Advanced Chatbot", values: [false, false, true] },
      { label: "Custom Webhooks", values: [false, false, true] },
      {
        label: "Priority Support",
        values: ["Email Support", "Chat + Email", "Priority Support"],
      },
    ],
  },
];

export const metaWhatsAppIncludes = [
  "GST extra",
  "No setup fees",
  "Cancel anytime",
  "ChatGPT add-on available",
];

// ── About Data ────────────────────────────────────────────────────────────────
export const coreValues = [
  {
    title: "Client Focus",
    icon: UsersRound,
    iconClass: "ab-vi-green",
    desc: "We prioritize understanding your unique business needs and delivering solutions that drive real, measurable value.",
  },
  {
    title: "Innovation",
    icon: Star,
    iconClass: "ab-vi-red",
    desc: "We continuously explore new ways to automate processes and improve workflows using the latest technologies.",
  },
  {
    title: "Quality",
    icon: LaptopMinimalCheck,
    iconClass: "ab-vi-gold",
    desc: "We're committed to delivering robust, reliable solutions with attention to detail and excellent ongoing support.",
  },
];

export const techStack = [
  "Google Apps Script",
  "Google Sheets",
  "AppSheet",
  "WhatsApp API",
  "Google Drive",
  "Gmail Automation",
  "Google Forms",
  "Looker Studio",
  "Google Sites",
  "Web Applications",
  "REST APIs",
  "Data Pipelines",
];

export const aboutStats = [
  { num: "50+", label: "Clients served" },
  { num: "6+", label: "Industries" },
  { num: "100%", label: "Custom built" },
  { num: "5\u2605", label: "Avg. rating" },
];

export const teamMembers = [
  {
    name: "Amit Kumar",
    role: "Founder & Lead Developer",
    initials: "AK",
    image: "/team/amit.png",
    expertise: [
      "React JS",
      "TypeScript",
      "Apps Script",
      "System Design",
      "REST APIs",
    ],
  },
  {
    name: "Vansh Prajapati",
    role: "Video Editor & Content Creator",
    initials: "VP",
    image: "/team/vansh.jpeg",
    expertise: [
      "Video Editing",
      "Content Creation",
      "Social Media Management",
      "Adobe Premiere Pro",
      "Capcut",
    ],
  },
];

// ── Contact Data ──────────────────────────────────────────────────────────────
export const companySizes = [
  "1-20",
  "21-50",
  "51-100",
  "101-200",
  "201-500",
  "501-1000",
  ">1000",
];
export const interestedOptions = [
  "Custom Software Development",
  "Google Workspace Automation",
  "Google Workspace Training",
  "FMS & PMS Services",
  "WhatsApp Automation",
  "HRMS",
  "Website",
];
export const contactItems = [
  {
    label: "Call Us",
    value: "+91 9625598603",
    icon: "/logo/Call.svg",
    href: "tel:+919625598603",
  },
  {
    label: "WhatsApp",
    value: "+91 9625598603",
    icon: "/logo/whatsapp.svg",
    href: "https://wa.me/919625598603?text=I%27m%20interested%20in%20your%20services",
  },
  {
    label: "Email Us",
    value: "automation@automateideas.in",
    icon: "/logo/gmail.svg",
    href: "mailto:automation@automateideas.in",
  },
];

// ── Testimonials Data ─────────────────────────────────────────────────────────
export const testimonials = [
  {
    quote:
      "Stockouts and order mistakes were draining us. With Automate Ideas' system, everything is now tracked live on one dashboard. Our error rate has dropped massively.",
    name: "Nitin Verma",
    title: "Vercha Jewels",
    image: "/testimonial/Vercha.jpeg",
  },
  {
    quote:
      "Automate Ideas helped us cut through the chaos of handling leads, tasks, and payments manually. The Google Workspace + WhatsApp integration alone saves us several hours a week.",
    name: "Narendra Vaid",
    title: "Copier World",
    image: "/testimonial/copier-world.jpg",
  },
  {
    quote:
      "Payroll, leave tracking, compliance \u2014 all of it used to eat up time we didn't have. Automate Ideas built a system that runs these processes automatically.",
    name: "Chaitanya Agrawal",
    title: "Cranex Limited",
    image: "/testimonial/cranex.webp",
  },
  {
    quote:
      "Month-end used to be chaos with invoicing and GST. Now, everything flows seamlessly with Automate Ideas' automation. Reports are ready on time.",
    name: "Saurabh Khandelwal",
    title: "Dhanvi Diamonds",
    image: "/testimonial/dhanvi.png",
  },
  {
    quote:
      "Our sales process finally feels modern. From order forms to receipts, every step is automated and linked with WhatsApp and Google Workspace.",
    name: "Rahul Bhagat",
    title: "Bhagat Halwai",
    image: "/testimonial/Bhagat_Halwai.webp",
  },
  {
    quote:
      "Invoicing was a nightmare before \u2014 slow, error-prone, and manual. Now PDFs are generated and emailed instantly. We save hours every week.",
    name: "Raghbir Singh",
    title: "RAGHBIR ERECTORS & FABRICATORS",
    image: "/testimonial/raghbir.png",
  },
  {
    quote:
      "Design a KRA and KPI system for our employees, and Automate Ideas built a Google Workspace system that tracks everything automatically. It's a game-changer.",
    name: "Aishwarya Maheshwari",
    title: "Convenience Tour & Travels",
    image: "/testimonial/CTT.png",
  },
  {
    quote:
      "Automate Ideas helped us streamline our placement services. From lead management to candidate tracking, everything is now automated and efficient.",
    name: "Dipak Kumar Singh",
    title: "Samriddhi Mantra Placement Services",
    image: "/testimonial/SMPS.png",
  },
];

export const marqueeItems = [
  "Workflow Automation",
  "Google Workspace",
  "WhatsApp Integration",
  "Invoice Generation",
  "Live Dashboards",
  "GST Compliance",
  "Payroll Automation",
  "Lead Management",
  "Process Design",
];

export const homeStats = [
  { num: "50+", label: "Businesses automated" },
  { num: "6+", label: "Industries served" },
  { num: "10\u00D7", label: "Faster workflows" },
];

export const wsFeatures = [
  "Automated Google Sheets reporting",
  "Drive-based document management",
  "Gmail workflow triggers & auto-replies",
  "Google Forms,  live dashboards",
];

// ── FAQ Data ──────────────────────────────────────────────────────────────────
// Edit these questions/answers — the FAQ section on the page and the
// FAQPage JSON-LD schema (for search engines & AI answers) both read
// straight from this array, so they stay in sync automatically.
export interface FaqItem {
  q: string;
  a: string;
}

export const faqItems: FaqItem[] = [
  {
    q: "What services does Automate Ideas offer?",
    a: "We build custom software, automate Google Workspace and connect the WhatsApp Business API. That covers internal tools, dashboards and portals, Apps Script and Google Sheets automation, CRM and lead management, invoice and payroll automation, and business websites. If a task is repetitive and manual, chances are we can automate it.",
  },
  {
    q: "Do I need technical knowledge to use the automations?",
    a: "Not at all. We build everything with your team in mind — the automations run in the background using tools you already know like Google Sheets, Gmail, and WhatsApp. We also provide simple documentation and a handover so your team can use everything with confidence.",
  },
  {
    q: "How long does an automation project take?",
    a: "It depends on scope, but most projects are delivered within 1–3 weeks. Simple automations can be up and running in a few days, while larger multi-step workflows are scoped and agreed with you before we start. You'll always get a clear timeline upfront.",
  },
  {
    q: "How much do your services cost?",
    a: "Every project is different, which is why we start with a free consultation to understand your needs. We then share a clear, fixed quote before any work begins — so you know exactly what you're paying for, with no hidden charges.",
  },
  {
    q: "Can you work with our existing tools and software?",
    a: "Yes. We work with the tools you already use — Google Workspace, WhatsApp, CRMs, accounting software, and more. In most cases we connect the systems you have so they work together, instead of forcing you to adopt new software.",
  },
  {
    q: "Is my business data safe and secure?",
    a: "Absolutely. We follow data security best practices, use least-privilege permissions, and never access or store your data beyond what's needed to run your automation. The Google Workspace and WhatsApp API platforms come with enterprise-grade security that we build on top of.",
  },
  {
    q: "Do I need the WhatsApp Business API to automate WhatsApp?",
    a: "For sending and receiving automated messages at scale, yes — the official WhatsApp Business API is required. We handle the entire setup for you, including Meta verification and approval, so you don't have to deal with the technicalities.",
  },
  {
    q: "Do you offer support after delivery?",
    a: "Yes. Every project includes a warranty and support period after delivery, and we offer ongoing maintenance packages for businesses that want continued updates and refinements as they grow.",
  },
  {
    q: "Do I need to sign a long-term contract?",
    a: "No. We charge per project, not per month. There are no lock-in contracts — you own everything we build, and we're happy to keep supporting you whenever you need help.",
  },
];
