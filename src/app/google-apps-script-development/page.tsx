import type { Metadata } from "next";
import Image from "next/image";
import { toolIcon } from "@/lib/tool-icon";
import Link from "next/link";
import Faq from "@/components/home/Faq";
import Stage from "@/components/home/Stage";
import AutomationBuilder from "@/components/script/AutomationBuilder";
import {
  PointList,
  RelatedLinks,
  ServiceHero,
  ServiceScene,
  StepsAndKeep,
  textLink,
} from "@/components/service/ServiceParts";
import { appsScriptPage } from "@/lib/content/services/apps-script";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/google-apps-script-development";
const TITLE = "Google Apps Script Development Services";

export const metadata: Metadata = {
  title: TITLE,
  description: appsScriptPage.subtitle,
  keywords: appsScriptPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: appsScriptPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: appsScriptPage,
  path: PATH,
  image: "/automate-ideas-card.png",
});

const reasons = [
  ["At a set time", "The sales report is ready every Monday at 9:00, before anyone asks for it."],
  ["The moment something happens", "A form is filled or a row changes, and the next step starts by itself."],
  ["Inside the Google account you have", "No new app to learn, no extra server, and no new monthly subscription."],
];

const builds: [string[], string, string][] = [
  [["googlesheets"], "Sheets that update themselves", "Invoices, attendance, stock and dashboards, without manual typing."],
  [["gmail"], "Gmail that sorts and replies", "Labels, alerts, daily summaries and replies that follow your rules."],
  [["googledrive"], "Documents in the right folder", "Files are created, named, filed and shared with the right people."],
  [["googleforms"], "Forms that start the work", "Each answer becomes a record, and the right person is told."],
  [["googleappsscript"], "Small web apps", "Approval screens, internal tools and client portals, with a login."],
  [["googlesheets", "gmail"], "A light CRM", "Every lead and deal in one sheet, with reminders to follow up."],
  [["looker", "whatsapp"], "Links to other systems", "WhatsApp, payment gateways, CRMs and any service with an API."],
];

const fits = [
  "Your team already works in Google Workspace",
  "The same task is repeated every day or week",
  "Data moves between Sheets, Gmail, Drive and Forms",
  "A team or a department uses it",
];

const outgrown = [
  "Thousands of people use it at the same time",
  "One job runs for more than 6 minutes, which is Google’s limit",
  "You send more than 1,500 emails a day to people outside the company",
  "You need a mobile app or a large database",
];

const steps = [
  ["We map your process", "We find where time is lost, and agree on exactly what to automate."],
  ["We build it safely", "The script is built on a copy, not on your live files."],
  ["We test with your real data", "Unusual cases are fixed, and only the right people get access."],
  ["We hand it over", "Your team is trained, and gets a simple guide."],
  ["We stay available", "A warranty period is included. Ongoing support is your choice."],
];

const keep = [
  "Clean code that you own",
  "Email alerts when something needs attention",
  "A guide written for your team, not for developers",
  "A fixed quote, with no surprise charges",
];

export default function AppsScriptDevelopmentPage() {
  return (
    <main className="tone-blue page-script font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="script" />
        <ServiceHero
          title="Google Apps Script that does the routine work"
          lead="We connect Sheets, Gmail, Drive, Docs and Calendar, so the same task is never done by hand again."
          action={{ label: "Build one now", href: "#try" }}
        />
        <ServiceScene title="It works when nobody is at the desk">
          <PointList items={reasons} />
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">Build your first automation</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[52ch]">
            Finish the sentence and press Run. This is a sample, so nothing is
            really sent.
          </p>
          <AutomationBuilder />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">What we build with Apps Script</h2>
          <ul className="mt-12">
            {builds.map(([icons, title, body]) => (
              <li
                key={title}
                className="border-rule grid gap-x-8 gap-y-3 border-t py-6 last:border-b md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.1fr)] md:items-center"
              >
                <span className="flex gap-2">
                  {icons.map((file) => (
                    <span key={file} className="border-rule flex size-11 items-center justify-center rounded-sm border bg-white">
                      <Image src={toolIcon(file)} alt="" width={26} height={26} className="size-6.5" unoptimized />
                    </span>
                  ))}
                </span>
                <h3 className="head text-2xl">{title}</h3>
                <p className="text-ink-2 max-w-[52ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stage-blue text-ink py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">Is Apps Script the right choice for you?</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Fit title="A good choice when" items={fits} />
            <Fit title="Too small when" items={outgrown} />
          </div>
          <p className="mt-12 max-w-[56ch] text-xl leading-relaxed">
            If the second list sounds like you, look at{" "}
            <Link href="/custom-software-development" className={textLink}>custom software</Link>.
            We build both, so we will tell you which one you need.
          </p>
        </div>
      </section>

      <StepsAndKeep title="Live in 1 to 3 weeks" steps={steps} keep={keep} />
      <Faq items={appsScriptPage.faq} title="Questions about Apps Script" />
      <RelatedLinks links={appsScriptPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}

function Fit({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="head text-[2rem] leading-tight">{title}</h3>
      <ul className="border-rule mt-6 border-t">
        {items.map((item) => (
          <li key={item} className="border-rule border-b py-4 text-lg font-medium">{item}</li>
        ))}
      </ul>
    </div>
  );
}
