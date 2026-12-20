import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Stage from "@/components/home/Stage";
import { ServiceHero, textLink } from "@/components/service/ServiceParts";
import { caseStudies, caseStudiesIndexSection } from "@/lib/content/case-studies";
import { pageJsonLd } from "@/lib/schema";
import { testimonials } from "@/lib/site-data";

const PATH = "/case-studies";
const TITLE = "Business Automation Case Studies";

export const metadata: Metadata = {
  title: TITLE,
  description: caseStudiesIndexSection.subtitle,
  keywords: caseStudiesIndexSection.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: caseStudiesIndexSection.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "CollectionPage",
  data: {
    eyebrow: caseStudiesIndexSection.eyebrow,
    title: caseStudiesIndexSection.title,
    subtitle: caseStudiesIndexSection.subtitle,
    breadcrumbs: [],
    sections: [],
  },
  path: PATH,
});

const others = testimonials.filter((t) => !caseStudies.some((c) => c.client === t.title));

export default function CaseStudiesPage() {
  return (
    <main className="tone-blue page-blue font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="cases" />
        <ServiceHero
          here="Case studies"
          title="What changed for our clients"
          lead="Four companies, four problems, and the systems that solved them."
          action={{ label: "See the first one", href: `#${caseStudies[0].slug}` }}
        />

        {/* The blocks become something from each client's own trade. */}
        {caseStudies.map((c, i) => {
          const client = testimonials.find((t) => t.title === c.client);
          return (
            <section key={c.slug} id={c.slug} data-scene className="relative">
              {i === caseStudies.length - 1 && (
                <div aria-hidden="true" className="to-paper absolute inset-x-0 bottom-0 h-[40svh] bg-linear-to-b from-transparent" />
              )}
              <div className="shell relative flex min-h-[125svh] flex-col justify-end pt-[50svh] pb-16 lg:justify-center lg:py-24">
                <article className={`page-${c.colour} max-lg:bg-glass max-lg:-mx-2 max-lg:rounded-sm max-lg:p-5 max-lg:backdrop-blur-md lg:w-[46%] ${i % 2 ? "" : "lg:ml-auto"}`}>
                  <p className="text-ink-2 text-lg">{c.industry}</p>
                  <h2 className="head text-scene mt-1">{c.client}</h2>
                  <p className="text-item mt-5 max-w-[26ch] font-semibold">{c.summary}</p>
                  {client && (
                    <blockquote className="mt-7 max-w-[44ch] text-xl leading-relaxed text-pretty">
                      “{client.quote}”
                      <footer className="text-ink-2 mt-3 text-lg">{client.name}</footer>
                    </blockquote>
                  )}
                  <Link href={`${PATH}/${c.slug}`} className={`${textLink} mt-7 inline-flex min-h-11 items-center text-xl`}>
                    Read the {c.client} story
                  </Link>
                </article>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene max-w-[18ch]">More clients, in their own words</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {others.map((t) => (
              <li key={t.name} className="border-rule border-t py-9">
                <figure className="flex h-full flex-col">
                  <blockquote className="max-w-[44ch] text-xl leading-relaxed font-medium text-pretty">“{t.quote}”</blockquote>
                  <figcaption className="mt-auto flex items-center gap-5 pt-7">
                    <span className="flex h-18 w-26 shrink-0 items-center justify-center border-rule rounded-sm border bg-white p-3">
                      <Image src={t.image} alt="" width={240} height={96} className="max-h-full w-full object-contain" />
                    </span>
                    <span className="min-w-0 leading-snug">
                      <span className="block text-lg font-semibold">{t.name}</span>
                      {t.title.startsWith("RAGHBIR") ? "Raghbir Erectors & Fabricators" : t.title}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
