import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Stage from "@/components/home/Stage";
import {
  RelatedLinks,
  ServiceHero,
  ServiceScene,
  textLink,
} from "@/components/service/ServiceParts";
import { aboutPage } from "@/lib/content/about";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/about";
const TITLE = "About Automate Ideas, a Custom Software Team in India";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: aboutPage.subtitle,
  keywords: aboutPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: TITLE,
    description: aboutPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "AboutPage",
  data: aboutPage,
  path: PATH,
  image: "/team/amit.png",
});

const promises = [
  ["You own everything", "The code, the sheets and the documents are yours."],
  ["The price is fixed", "You know it before we start. There is no lock-in contract."],
  ["It is easy to use", "Made for the people who will use it every day."],
  ["We stay after launch", "Support matters as much as the build."],
];

const clients = [
  ["Vercha Jewels", "Jewellery and retail", "Live stock and order tracking", "/testimonial/Vercha.jpeg", "/case-studies/vercha-jewels"],
  ["Copier World", "Office equipment", "Leads, tasks and payments in one place", "/testimonial/copier-world.jpg", "/case-studies/copier-world"],
  ["Cranex Limited", "Engineering and manufacturing", "Payroll, leave and compliance", "/testimonial/cranex.webp", "/case-studies/cranex-limited"],
  ["Dhanvi Diamonds", "Diamond trading", "Invoices, GST and month-end reports", "/testimonial/dhanvi.png", "/case-studies/dhanvi-diamonds"],
];

export default function AboutPage() {
  return (
    <main className="tone-blue page-about font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="about" />
        <ServiceHero
          here="About"
          title="You talk to the person who builds it"
          lead="Automate Ideas is a small software team in Ghaziabad, India. We have worked for 50+ businesses."
          action={{ label: "Meet the team", href: "#team" }}
        />
        <ServiceScene title="Why we started">
          <div className="text-ink-2 mt-10 max-w-[46ch] space-y-6 text-xl leading-relaxed">
            <p>
              Good people were spending their best hours on work a machine can
              finish in seconds. Copying data between sheets. Typing the same
              invoice. Sending the same reminder.
            </p>
            <p>
              We started with the tools those businesses already had: Google
              Sheets, Gmail, Drive and WhatsApp. When a company needs more than
              that, we write custom software.
            </p>
            <p className="text-ink font-semibold">
              The aim has not changed. Your team should get its time back.
            </p>
          </div>
        </ServiceScene>
      </div>

      <section id="team" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene">Who you will meet</h2>
          <div className="mt-12 grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <Image
              src="/team/amit.png"
              alt="Amit Kumar, founder of Automate Ideas"
              width={1159}
              height={1356}
              sizes="(min-width: 1024px) 42vw, 92vw"
              className="h-auto w-full rounded-sm lg:col-span-5"
            />
            <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
              <h3 className="head text-scene">Amit Kumar</h3>
              <p className="text-page mt-2 text-xl font-semibold">Founder and lead developer</p>
              <p className="mt-7 max-w-[44ch] text-xl leading-relaxed">
                Amit leads every project, from the first call to the handover.
                You explain your work once, to the person who will build for it.
              </p>
              <p className="text-ink-2 mt-5 max-w-[50ch] text-lg leading-relaxed">
                The work so far includes live stock dashboards, GST invoicing,
                CRM systems, payroll and WhatsApp integrations.
              </p>
            </div>
          </div>

          <div className="border-rule mt-16 grid items-center gap-6 border-t pt-12 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10">
            <Image
              src="/team/vansh.jpeg"
              alt="Vansh Prajapati of Automate Ideas"
              width={1874}
              height={1975}
              sizes="12rem"
              className="h-auto w-48 rounded-sm"
            />
            <div>
              <h3 className="head text-section">Vansh Prajapati</h3>
              <p className="text-page mt-1 text-lg font-semibold">Video and content</p>
              <p className="text-ink-2 mt-3 max-w-[50ch] text-lg leading-relaxed">
                Vansh makes our videos and looks after our social media.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stage-blue text-ink py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-section">What we promise every client</h2>
          <ul className="mt-10">
            {promises.map(([title, body]) => (
              <li key={title} className="border-rule grid gap-x-8 gap-y-2 border-t py-7 lg:grid-cols-12 lg:items-baseline">
                <h3 className="head text-scene lg:col-span-8">{title}</h3>
                <p className="max-w-[36ch] text-lg leading-snug font-medium lg:col-span-4">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">Some of the companies we work for</h2>
          <ul className="border-rule mt-12 border-t">
            {clients.map(([name, industry, work, logo, href]) => (
              <li key={name} className="border-rule grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-6 border-b py-6 lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-10">
                <span className="flex h-20 items-center justify-center border-rule rounded-sm border bg-white p-3">
                  <Image src={logo} alt="" width={240} height={96} className="max-h-full w-full object-contain" />
                </span>
                <div>
                  <h3 className="text-item font-semibold">
                    <Link href={href} className={textLink}>{name}</Link>
                  </h3>
                  <p className="text-ink-2 mt-1 text-lg">{industry}</p>
                </div>
                <p className="text-lg max-lg:col-start-2 max-lg:mt-2">{work}</p>
              </li>
            ))}
          </ul>
          <p className="text-ink-2 mt-8 max-w-[60ch] text-lg leading-relaxed">
            We also work for companies in travel, food and recruitment.{" "}
            <Link href="/case-studies" className={textLink}>See all case studies</Link>
          </p>
        </div>
      </section>

      <RelatedLinks title="What we can do for you" links={aboutPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
