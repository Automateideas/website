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
import LiveSheet from "@/components/sheets/LiveSheet";
import { sheetsPage } from "@/lib/content/services/sheets";
import { pageJsonLd } from "@/lib/schema";
import { testimonials } from "@/lib/site-data";

const PATH = "/google-sheets-automation";
const TITLE = "Google Sheets Automation Services";

export const metadata: Metadata = {
  title: TITLE,
  description: sheetsPage.subtitle,
  keywords: sheetsPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: sheetsPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: sheetsPage,
  path: PATH,
  image: "/automate-ideas-card.png",
});

const chain = [
  ["The record is saved", "A form, an email or an order goes to the right sheet, without copy and paste."],
  ["The numbers change", "Totals, stock and dashboards are correct at the same moment."],
  ["The right people know", "The customer, the manager or the supplier gets an email or a WhatsApp message."],
];

const builds = [
  ["Live dashboards", "Charts and key numbers that refresh from your own data."],
  ["Invoices", "GST-ready invoices, created and emailed when an order is confirmed."],
  ["Stock", "Current quantities, with a warning before something runs out."],
  ["Attendance, leave and payroll", "Totals are calculated for you, and problems are marked."],
  ["Orders and sales", "From the order form to the payment, on one screen."],
  ["Reports by email", "Sent every day, week or month, without anyone preparing them."],
  ["One master sheet", "Files from every team or branch, joined into one clean sheet."],
];

const changes = [
  ["Typing from forms and emails", "Records are created for you"],
  ["Building the same report every week", "The report arrives by email"],
  ["Mistakes in invoices and GST", "Invoices are made and checked by the sheet"],
  ["Finding out too late that stock is gone", "A warning arrives before it runs out"],
  ["A stressful month end", "The numbers already match"],
];

const steps = [
  ["We look at your files", "We see how the work is done today, and where time is lost."],
  ["We design the sheet", "The structure, the formulas, the scripts and the dashboard."],
  ["We connect your tools", "Forms, Gmail, Drive and WhatsApp send data in and out."],
  ["We test and train", "Tested with your real data, then explained to your team."],
];

const keep = [
  "Sheets and scripts in your own Google account",
  "Documents that explain how it works",
  "Recorded training for new team members",
  "Error alerts on every automation",
  "A warranty period, with support if you want it",
];

const vercha = testimonials.find((t) => t.title === "Vercha Jewels");

export default function SheetsAutomationPage() {
  return (
    <main className="tone-blue page-sheets font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="sheets" />
        <ServiceHero
          title="Google Sheets automation that ends manual typing"
          lead="Invoices, stock, attendance and reports that update themselves, in the spreadsheet your team already knows."
          action={{ label: "Try a live sheet", href: "#try" }}
        />
        <ServiceScene title="One entry, and everything else follows">
          <PointList items={chain} />
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">Change a number and watch</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[54ch]">
            This sheet really works. Type in the green cells, or add an order.
            The data is a sample, and no email is sent.
          </p>
          <LiveSheet />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">What we automate in Sheets</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {builds.map(([title, body]) => (
              <li key={title} className="border-rule border-t py-7">
                <h3 className="text-item font-semibold">{title}</h3>
                <p className="text-ink-2 mt-2 max-w-[48ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stage-blue text-ink py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">How your week changes</h2>
          <table className="mt-12 w-full border-collapse text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr>
                <th scope="col" className="text-item w-1/2 pb-4 font-semibold">Today</th>
                <th scope="col" className="text-item pb-4 font-semibold">With an automated sheet</th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {changes.map(([before, after]) => (
                <tr key={before} className="border-rule border-t max-md:block max-md:py-5">
                  <td className="py-5 pr-8 text-xl max-md:block max-md:py-0">{before}</td>
                  <td className="head py-5 text-2xl max-md:mt-1 max-md:block max-md:py-0">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {vercha && (
        <section className="pt-20 lg:pt-30">
          <figure className="shell">
            <blockquote className="head text-section max-w-[30ch] text-pretty">“{vercha.quote}”</blockquote>
            <figcaption className="mt-8 text-lg">
              <span className="block font-semibold">{vercha.name}</span>
              <span className="text-soft block">{vercha.title}</span>
              <Link
                href="/case-studies/vercha-jewels"
                className={`${textLink} mt-3 inline-flex min-h-11 items-center`}
              >
                Read the Vercha Jewels story
              </Link>
            </figcaption>
          </figure>
        </section>
      )}

      <StepsAndKeep title="How we do it" steps={steps} keep={keep} />
      <Faq items={sheetsPage.faq} title="Questions about Sheets automation" />
      <RelatedLinks links={sheetsPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
