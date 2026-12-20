import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/home/Faq";
import Stage from "@/components/home/Stage";
import { ServiceHero, ServiceScene, textLink } from "@/components/service/ServiceParts";
import { caseStudies } from "@/lib/content/case-studies";
import { pageJsonLd } from "@/lib/schema";
import { testimonials } from "@/lib/site-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.subtitle,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      type: "article",
      url: `/case-studies/${study.slug}`,
      title: `${study.title} | Automate Ideas`,
      description: study.subtitle,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const client = testimonials.find((t) => t.title === study.client);

  const jsonLd = pageJsonLd({
    type: "Article",
    data: study,
    path: `/case-studies/${study.slug}`,
    image: "/automate-ideas-card.png",
  });

  return (
    <main className={`tone-blue page-${study.colour} font-ui bg-paper text-ink antialiased`}>
      <div className="stage bg-paper text-ink relative">
        <Stage page={study.slug} />
        <ServiceHero
          parent={{ label: "Case studies", href: "/case-studies" }}
          title={study.title}
          lead={study.summary}
          action={{ label: "The result", href: "#changes" }}
        />
        <ServiceScene title="The problem">
          <div className="mt-8 max-w-[44ch] space-y-5 text-xl leading-relaxed">
            {study.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </ServiceScene>
      </div>

      <section className="py-20 lg:py-30">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="head text-scene">What we built</h2>
            <p className="text-ink-2 mt-6 text-lg">Made with</p>
            <ul className="mt-1">
              {study.tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className={`${textLink} inline-flex min-h-11 items-center text-lg`}>{t.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <ul className="lg:col-span-7">
            {study.built.map(([title, body]) => (
              <li key={title} className="border-rule border-t py-7 last:border-b">
                <h3 className="head text-2xl lg:text-[2rem] lg:leading-tight">{title}</h3>
                <p className="text-ink-2 mt-2 max-w-[56ch] text-lg leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="changes" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene">What changed</h2>
          <table className="mt-10 w-full table-fixed border-collapse text-left max-sm:block">
            <thead className="max-sm:sr-only">
              <tr className="text-ink-2 text-lg">
                <th scope="col" className="pr-6 pb-4 font-medium">Before</th>
                <th scope="col" className="pb-4 font-medium">Now</th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {study.changes.map(([before, now]) => (
                <tr key={before} className="border-rule border-t max-sm:block max-sm:py-5">
                  <td className="text-soft py-6 pr-6 align-top text-lg leading-snug max-sm:block max-sm:py-0 lg:text-2xl">
                    <span aria-hidden="true" className="block text-base sm:hidden">Before</span>
                    {before}
                  </td>
                  <td className="py-6 align-top text-xl leading-snug font-semibold max-sm:mt-3 max-sm:block max-sm:py-0 lg:text-2xl">
                    <span aria-hidden="true" className="text-page block text-base sm:hidden">Now</span>
                    {now}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {client && (
        <section className={`stage-${study.colour} text-ink py-20 lg:py-30`}>
          <figure className="shell">
            <blockquote className="head max-w-[26ch] text-[1.75rem] leading-[1.2] lg:text-[3.25rem] lg:leading-[1.12]">
              “{client.quote}”
            </blockquote>
            <figcaption className="mt-12 flex items-center gap-6">
              <span className="flex h-22 w-32 shrink-0 items-center justify-center rounded-sm bg-white p-4">
                <Image src={client.image} alt="" width={240} height={96} className="max-h-full w-full object-contain" />
              </span>
              <span className="text-lg leading-snug">
                <span className="block text-xl font-semibold">{client.name}</span>
                {study.client}
              </span>
            </figcaption>
          </figure>
        </section>
      )}

      <Faq items={study.faq} title="Could this work for you?" />

      <section className="pb-20 lg:pb-30">
        <div className="shell">
          <p className="text-ink-2 text-lg">Next story</p>
          <Link href={`/case-studies/${next.slug}`} className={`${textLink} head text-scene mt-2 inline-block`}>
            {next.client}
          </Link>
          <p className="text-ink-2 mt-4 text-xl">{next.summary}</p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
