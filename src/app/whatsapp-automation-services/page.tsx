import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/home/Faq";
import Stage from "@/components/home/Stage";
import {
  PointList,
  RelatedLinks,
  ServiceHero,
  ServiceScene,
  StepsAndKeep,
  textLink,
} from "@/components/service/ServiceParts";
import CampaignDemo from "@/components/whatsapp/CampaignDemo";
import CreditPlans from "@/components/whatsapp/CreditPlans";
import { whatsappAutoPage } from "@/lib/content/services/whatsapp-auto";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/whatsapp-automation-services";

export const metadata: Metadata = {
  title: whatsappAutoPage.title,
  description: whatsappAutoPage.subtitle,
  keywords: whatsappAutoPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${whatsappAutoPage.title} | Automate Ideas`,
    description: whatsappAutoPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: whatsappAutoPage,
  path: PATH,
  image: "/automate-ideas-card.png",
  offersPrice: "2499",
});

const reasons = [
  ["No approval to wait for", "You do not need Meta’s verification or approved templates to begin."],
  ["Your sheet is enough", "A new row in Google Sheets can send the message and save the answer."],
  ["One yearly price", "You pay for a number of messages, and you know the cost before you start."],
];

const includes = [
  ["Order and payment updates", "Sent when the order, the delivery or the payment changes."],
  ["Reminders and follow-ups", "Appointments, renewals and unpaid invoices, on the right day."],
  ["A chatbot", "It answers common questions by keyword and saves new leads."],
  ["Messages to groups", "News for customers who agreed to it, sorted by label."],
  ["Photos and documents", "Invoices, catalogues and tickets, inside the chat."],
  ["A dashboard", "See what was delivered, who answered, and who asked to stop."],
];

const choose = {
  headers: ["This service, our own API", "WhatsApp Business API"],
  rows: [
    ["Platform", "Our own. It is not official.", "Meta’s official platform"],
    ["Approval", "None", "Verification and templates"],
    ["Time to start", "A few days", "A few days to two weeks, then setup"],
    ["Price", "From ₹2,499 a year", "From ₹12,000 a year, plus Meta’s message fees"],
    ["Risk to your number", "Higher. WhatsApp can block it.", "Low, if you follow Meta’s rules"],
    ["Best for", "Small teams, reminders, messages to your own staff", "Large companies, sign-in codes, many customers"],
  ],
};

const steps = [
  ["You tell us who and what", "What you want to send, and to which people."],
  ["We set it up", "Your number, the dashboard, and the link to your sheet."],
  ["We test with a small list", "You see real messages on real phones before customers do."],
  ["We train your team", "They learn to send, answer and remove contacts."],
];

const keep = [
  "Your number and your contacts",
  "Every reply, saved in your sheet",
  "A dashboard for your team",
  "Written instructions",
];

export default function WhatsAppAutomationPage() {
  return (
    <main className="tone-blue page-messages font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="messages" />
        <ServiceHero
          title="WhatsApp automation, ready in a few days"
          lead="Order updates, reminders and chatbots for your own customers. Connected to your sheet, from ₹2,499 a year."
          action={{ label: "See the plans", href: "#plans" }}
        />
        <ServiceScene title="The quick way to start">
          <PointList items={reasons} />
          <p className="text-ink-2 mt-10 max-w-[46ch] text-lg leading-relaxed">
            This is our own API, not Meta&rsquo;s official one.{" "}
            <a href="#compare" className={textLink}>See what that means for you</a>.
          </p>
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">One message, personal for everyone</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[54ch]">
            Change the text and send it to a sample list. Look at who does not
            get it, and why.
          </p>
          <CampaignDemo />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">What you can send and receive</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {includes.map(([title, body]) => (
              <li key={title} className="border-rule border-t py-7">
                <h3 className="text-item font-semibold">{title}</h3>
                <p className="text-ink-2 mt-2 max-w-[48ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CreditPlans />

      <section id="compare" className="scroll-mt-20 pt-20 lg:pt-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">This service, or the official API?</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[54ch]">
            We offer both, so we can be open about the difference.
          </p>
          <table className="mt-12 w-full border-collapse text-left text-lg max-md:block">
            <thead className="max-md:sr-only">
              <tr>
                <td className="w-[20%]" />
                {choose.headers.map((h) => (
                  <th key={h} scope="col" className="text-item w-[40%] px-5 pb-5 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {choose.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-rule border-t max-md:block max-md:py-6">
                  <th scope="row" className="text-ink-2 py-5 pr-4 align-top font-medium max-md:text-ink max-md:block max-md:py-0 max-md:pb-3 max-md:text-xl max-md:font-semibold">
                    {name}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={i} className="px-5 py-5 align-top leading-snug max-md:grid max-md:grid-cols-[8rem_minmax(0,1fr)] max-md:gap-3 max-md:px-0 max-md:py-1.5">
                      <span aria-hidden="true" className="text-soft text-base md:hidden">
                        {i === 0 ? "Our own API" : "Official API"}
                      </span>
                      <span className="font-medium">{cell}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/whatsapp-business-api" className={`${textLink} mt-8 inline-flex min-h-11 items-center text-lg`}>
            Look at the official WhatsApp Business API
          </Link>
        </div>
      </section>

      <StepsAndKeep title="From first call to first message" steps={steps} keep={keep} />
      <Faq items={whatsappAutoPage.faq} title="Good to know before you start" />
      <RelatedLinks links={whatsappAutoPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
