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
import SampleApp from "@/components/software/SampleApp";
import { customSoftwarePage } from "@/lib/content/services/custom-software";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/custom-software-development";
const TITLE = "Custom Software Development Company in India";

export const metadata: Metadata = {
  title: TITLE,
  description: customSoftwarePage.subtitle,
  keywords: customSoftwarePage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: customSoftwarePage.subtitle,
  },
};

// No offersPrice: these projects are quoted per scope, and schema.org requires a
// numeric price, so the Offer is omitted rather than filled with a placeholder.
const jsonLd = pageJsonLd({
  type: "Service",
  data: customSoftwarePage,
  path: PATH,
  image: "/automate-ideas-card.png",
});

const signs = [
  ["The spreadsheet breaks", "Too many people, too many tabs, and nobody trusts the numbers."],
  ["The tool decides for you", "You change how you work to suit a product made for someone else."],
  ["The monthly bill keeps growing", "You pay for every user, and use half of what you pay for."],
];

const builds = [
  ["Internal tools", "The screens your team uses all day, made for your own process."],
  ["Dashboards", "Numbers from several systems in one place, so nobody exports files to answer a question."],
  ["Customer and partner portals", "A login for clients, vendors or partners. Each person sees only what they should."],
  ["APIs and integrations", "Two systems that were never made to work together now share data."],
  ["Database applications", "For companies that have outgrown spreadsheets but do not want enterprise software."],
  ["Quotes, orders and approvals", "Every step recorded, with the name of the person who took it."],
  ["Scheduled jobs", "Reports, reconciliations and syncs that run on time, without a reminder."],
];

const compare = {
  headers: ["Automated spreadsheet", "Ready-made product", "Custom software"],
  rows: [
    ["Best when", "The work is simple and stable", "Your whole industry works the same way", "Your way of working is your advantage"],
    ["Cost to start", "Lowest", "Low", "Highest"],
    ["Cost to run", "Only your Workspace plan", "Per user, every month", "Hosting, and changes you ask for"],
    ["Fits your work", "Mostly", "You fit the product", "Exactly"],
    ["Number of users", "Dozens", "What the vendor allows", "What you plan for"],
    ["You own it", "Yes", "No", "Yes, code and data"],
  ],
};

const steps = [
  ["We watch the work", "We sit with the people who do it today and map what really happens."],
  ["We fix the scope and the price", "The smallest version that is useful, quoted before any code is written."],
  ["We build in stages", "You can open and click something at the end of every stage."],
  ["We test with your data", "Your existing records are moved in, and your team is trained."],
  ["We hand it over", "The code, the database and the documents are yours."],
];

const handover = [
  "Source code in your own repository",
  "The database, ready to export at any time",
  "Written documents and a recorded walkthrough",
  "A warranty period for defects",
  "No licence fee and no fee per user",
];

export default function CustomSoftwareDevelopmentPage() {
  return (
    <main className="tone-blue page-software font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="software" />

        <ServiceHero
          title="Custom software development that fits your work"
          lead="Internal tools, dashboards, portals and APIs. You get a fixed quote, and you own the code."
          action={{ label: "Try a sample", href: "#try" }}
        />

        <ServiceScene title="Three signs you have outgrown your tools">
          <PointList items={signs} />
          <p className="text-ink-2 mt-10 max-w-[50ch] text-lg leading-relaxed">
            Not there yet?{" "}
            <Link href="/google-sheets-automation" className={textLink}>Google Sheets automation</Link>{" "}
            or an{" "}
            <Link href="/google-apps-script-development" className={textLink}>Apps Script tool</Link>{" "}
            may solve it for much less. If so, we will tell you.
          </p>
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">Try a small one yourself</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[52ch]">
            This is a tiny order system. Change who you are, and see what each
            person can see and do.
          </p>
          <SampleApp />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="head text-scene lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            What we build for companies
          </h2>
          <ul className="lg:col-span-7">
            {builds.map(([title, body]) => (
              <li key={title} className="border-rule border-t py-7 last:border-b">
                <h3 className="head text-2xl lg:text-[2rem] lg:leading-tight">{title}</h3>
                <p className="text-ink-2 mt-2 max-w-[56ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stage-amber text-ink py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">Do you need custom software at all?</h2>
          {/* On phones each row becomes a block, with the column name beside every answer. */}
          <div className="mt-12">
            <table className="w-full border-collapse text-left text-lg max-md:block">
              <thead className="max-md:sr-only">
                <tr>
                  <td className="w-[16%]" />
                  {compare.headers.map((h, i) => (
                    <th
                      key={h}
                      scope="col"
                      className={`text-item w-[28%] px-5 py-5 align-bottom font-semibold ${i === 2 ? "bg-ink text-paper" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-md:block">
                {compare.rows.map(([name, ...cells]) => (
                  <tr key={name} className="max-md:border-rule max-md:block max-md:border-t max-md:py-6">
                    <th scope="row" className="border-rule text-ink-2 align-top text-base font-medium max-md:text-ink max-md:block max-md:pb-3 max-md:text-xl max-md:font-semibold md:border-t md:py-4 md:pr-4">
                      {name}
                    </th>
                    {cells.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-rule align-top leading-snug max-md:grid max-md:grid-cols-[9rem_minmax(0,1fr)] max-md:gap-3 max-md:px-3 max-md:py-2.5 max-md:text-base md:border-t md:px-5 md:py-4 ${i === 2 ? "bg-ink text-[#fff6f0]" : ""}`}
                      >
                        <span aria-hidden="true" className="md:hidden">{compare.headers[i]}</span>
                        <span className="max-md:font-semibold">{cell}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <StepsAndKeep title="How a project runs" steps={steps} keep={handover} />

      <Faq items={customSoftwarePage.faq} title="Before you ask for a quote" />

      <RelatedLinks links={customSoftwarePage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
