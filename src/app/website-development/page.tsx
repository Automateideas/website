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
import FixTheSite from "@/components/website/FixTheSite";
import { webDevelopmentPage } from "@/lib/content/services/web-development";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/website-development";
const TITLE = "Website Development Company in India";

export const metadata: Metadata = {
  title: TITLE,
  description: webDevelopmentPage.subtitle,
  keywords: webDevelopmentPage.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: webDevelopmentPage.subtitle,
  },
};

// Quoted per scope, so no numeric price and therefore no Offer node.
const jsonLd = pageJsonLd({
  type: "Service",
  data: webDevelopmentPage,
  path: PATH,
  image: "/automate-ideas-card.png",
});

const reasons = [
  ["It is slow", "People on a phone leave before the first picture appears."],
  ["Google cannot read it", "The titles are unclear, so the right searches never find you."],
  ["There is no next step", "A visitor is interested, but cannot see how to ask for a price."],
];

const builds = [
  ["Business websites", "What you do, who you do it for, and why someone should call."],
  ["Landing pages", "One page for one advert or one service, with one action."],
  ["Service and location pages", "Pages that match the words your customers search for."],
  ["Catalogues", "Your products with an enquiry form, when you do not need a checkout."],
  ["Blogs and guides", "A structure that stays tidy as you publish more."],
  ["Redesigns", "For websites that are slow, or that nobody can edit any more."],
];

const included = [
  ["Speed", "Pages prepared on the server and small pictures, checked with Google’s own speed test."],
  ["Search", "Clear addresses, a title and description for every page, and a sitemap."],
  ["AI assistants", "Structured data that tells Google and AI tools who you are and what you offer."],
  ["Phones", "Designed for a small screen first, then tested on real phones."],
  ["Enquiries", "Forms that send to Google Sheets, email or WhatsApp, with spam protection."],
  ["Visitor numbers", "Analytics that starts only after the visitor agrees."],
  ["Security", "Browser protections switched on at the server."],
];

const choice = [
  {
    title: "Fix the one you have",
    signs: [
      "Your team can still edit it",
      "The design is fine, but pages load slowly",
      "People visit, but few of them contact you",
    ],
  },
  {
    title: "Build a new one",
    signs: [
      "Nobody dares to change anything",
      "It does not work well on a phone",
      "Your business has changed, and the website has not",
    ],
  },
];

const steps = [
  ["We agree on the goal", "Which visitors you want, what they should do, and what they search for."],
  ["We plan the pages", "The structure and the addresses come before any design."],
  ["We design and build", "You get a preview link and can follow the work from the first day."],
  ["We connect and test", "Forms, analytics and search tools, checked on real phones."],
  ["We launch", "We send the website to Google and hand over every account."],
];

const keep = [
  "The code, in your own repository",
  "The domain, in your name",
  "The hosting account, in your name",
  "A recorded lesson on how to edit",
  "No monthly fee to us",
];

export default function WebsiteDevelopmentPage() {
  return (
    <main className="tone-blue page-website font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="website" />
        <ServiceHero
          title="Website development, built to bring enquiries"
          lead="Business websites and landing pages that load fast and are easy to find. You own all of it."
          action={{ label: "Try a repair", href: "#try" }}
        />
        <ServiceScene title="Why a nice website stays quiet">
          <PointList items={reasons} />
        </ServiceScene>
      </div>

      <section id="try" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">Fix this website yourself</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[52ch]">
            A sample tile shop has all three problems. Turn on each repair and
            watch what a visitor sees.
          </p>
          <FixTheSite />
        </div>
      </section>

      <section className="py-20 lg:py-30">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="head text-scene">What we build</h2>
            <p className="text-ink-2 mt-6 max-w-[38ch] text-lg leading-relaxed">
              Need a login, a booking system or a customer portal? That is{" "}
              <Link href="/custom-software-development" className={textLink}>custom software</Link>,
              and we build that too.
            </p>
          </div>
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
          <h2 className="head text-scene max-w-[18ch]">Part of every website, not an extra</h2>
          <dl className="mt-12">
            {included.map(([name, body]) => (
              <div key={name} className="border-rule grid gap-x-8 gap-y-1 border-t py-5 md:grid-cols-12">
                <dt className="text-item font-semibold md:col-span-4">{name}</dt>
                <dd className="max-w-[58ch] text-lg leading-relaxed md:col-span-8">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pt-20 lg:pt-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[16ch]">Do you need a new website?</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[52ch]">
            Maybe not. Send us the one you have, and we will tell you which
            side it is on.
          </p>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            {choice.map((side) => (
              <div key={side.title}>
                <h3 className="head text-section">{side.title}</h3>
                <ul className="border-rule mt-6 border-t">
                  {side.signs.map((s) => (
                    <li key={s} className="border-rule border-b py-4 text-lg">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StepsAndKeep title="How we build it" steps={steps} keep={keep} />
      <Faq items={webDevelopmentPage.faq} title="Before you ask for a quote" />
      <RelatedLinks links={webDevelopmentPage.relatedLinks} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
