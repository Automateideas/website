import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/home/Faq";
import Stage from "@/components/home/Stage";
import {
  PointList,
  RelatedLinks,
  ServiceHero,
  ServiceScene,
  textLink,
} from "@/components/service/ServiceParts";
import ApiPlans from "@/components/whatsapp/ApiPlans";
import ChatDemo from "@/components/whatsapp/ChatDemo";
import { whatsappApiPage } from "@/lib/content/services/whatsapp-api";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/whatsapp-business-api";
const TITLE = "WhatsApp Business API Setup & Pricing";

export const metadata: Metadata = {
  title: TITLE,
  description: whatsappApiPage.subtitle,
  keywords: whatsappApiPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: whatsappApiPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: whatsappApiPage,
  path: PATH,
  image: "/automate-ideas-card.png",
  offersPrice: "12000",
});

const reasons = [
  ["You follow Meta’s rules", "Your number runs on the platform Meta made for business, with templates it has approved."],
  ["You can write first", "Approved templates can reach a customer who has not written to you today."],
  ["Your whole team can answer", "Several people reply from one inbox, and everyone sees the history."],
];

const setup = [
  ["Verification with Meta", "We prepare the documents, apply, and follow up until the account is approved."],
  ["Your business profile", "Your logo, description and working hours, ready for customers to see."],
  ["Message templates", "We write them and send them to Meta for approval."],
  ["A chatbot", "It answers common questions, collects leads, and passes the chat to a person when needed."],
  ["Your systems", "Orders, invoices and bookings start the messages. Answers are saved in Google Sheets or your own software."],
  ["A team inbox", "Set up for the people who will use it, with one shared customer history."],
];

const charges = [
  ["Marketing", "Offers, news and campaigns", "Every delivered message"],
  ["Utility", "Orders, invoices and reminders", "Every delivered message"],
  ["Authentication", "Sign-in codes", "Every delivered message"],
  ["Service", "Your replies within 24 hours of a customer’s message", "Free for the first 1,000 a month on each number, then every delivered message"],
];

export default function WhatsAppBusinessApiPage() {
  return (
    <main className="tone-blue page-whatsapp font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="whatsapp" />
        <ServiceHero
          title="WhatsApp Business API, connected to your work"
          lead="Order updates, reminders, sign-in codes and chatbots on Meta’s official platform. We set it all up."
          action={{ label: "See the plans", href: "#plans" }}
        />
        <ServiceScene title="Why use the official platform">
          <PointList items={reasons} />
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">See what your customer sees</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[52ch]">
            Pick an event, then answer as the customer. This is sample data.
            Nothing is sent.
          </p>
          <ChatDemo />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">What we set up for you</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {setup.map(([title, body]) => (
              <li key={title} className="border-rule border-t py-7">
                <h3 className="text-item font-semibold">{title}</h3>
                <p className="text-ink-2 mt-2 max-w-[48ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ApiPlans />

      <section className="py-20 lg:py-30">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="head text-section">What Meta charges for messages</h2>
            <p className="text-ink-2 mt-5 max-w-[44ch] text-lg leading-relaxed">
              Message fees are separate from our plan. The rate depends on your
              customer&rsquo;s country. These are Meta&rsquo;s rules since
              1&nbsp;October&nbsp;2026.
            </p>
            <a
              href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} mt-4 inline-flex min-h-11 items-center text-lg`}
            >
              Read Meta&rsquo;s pricing page
            </a>
          </div>
          <dl className="border-rule border-t lg:col-span-7">
            {charges.map(([name, use, cost]) => (
              <div key={name} className="border-rule grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-2">
                <dt>
                  <span className="block text-lg font-semibold">{name}</span>
                  <span className="text-soft">{use}</span>
                </dt>
                <dd className="text-lg">{cost}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="shell">
          <p className="max-w-[62ch] text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
            Want to start before Meta approves you? Our own{" "}
            <Link href="/whatsapp-automation-services" className={textLink}>WhatsApp automation</Link>{" "}
            starts at ₹2,499 a year. It is not Meta&rsquo;s official platform,
            so for large companies we suggest the official API.
          </p>
        </div>
      </section>

      <Faq items={whatsappApiPage.faq} title="Questions about the WhatsApp API" />
      <RelatedLinks links={whatsappApiPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
