import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, formatDate } from "@/lib/content/blog";
import type { ContentBlock } from "@/lib/content/types";
import renderInline from "@/lib/renderInline";
import { pageJsonLd } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Each topic has its own colour at the top of the page. */
const fields: Record<string, string> = {
  WhatsApp: "stage-green",
  "Google Sheets": "stage-blue",
  "Apps Script": "stage-amber",
  Business: "stage-amber",
};

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.subtitle,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${article.slug}`,
      title: `${article.title} | Automate Ideas`,
      description: article.subtitle,
      publishedTime: article.publishedDate,
      authors: [article.author?.name ?? "Automate Ideas"],
      tags: article.tags,
    },
  };
}

const anchor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** "Name — explanation" becomes a bold name and a sentence below it. */
function Item({ text }: { text: string }) {
  const at = text.indexOf(" — ");
  if (at < 0) return renderInline(text);
  const body = text.slice(at + 3);
  return (
    <>
      <strong className="text-ink block font-semibold">{renderInline(text.slice(0, at))}</strong>
      {renderInline(body[0].toUpperCase() + body.slice(1))}
    </>
  );
}

function Block({ section }: { section: ContentBlock }) {
  const { heading, paragraphs, list, table } = section;
  const List = list?.ordered ? "ol" : "ul";
  return (
    <section id={anchor(heading)} className="scroll-mt-28 [&:not(:first-child)]:mt-14">
      <h2 className="head text-ink text-[1.75rem] leading-tight lg:text-[2.125rem]">{heading}</h2>
      {paragraphs?.map((p) => (
        <p key={p} className="mt-5">{renderInline(p)}</p>
      ))}
      {list && (
        <List className={`marker:text-ink marker:font-semibold mt-6 space-y-4 pl-6 ${list.ordered ? "list-decimal" : "list-disc"}`}>
          {list.items.map((item) => (
            <li key={item} className="pl-1.5"><Item text={item} /></li>
          ))}
        </List>
      )}
      {table && (
        <div className="focus-ring relative mt-7 overflow-x-auto" tabIndex={0} role="region" aria-label={heading}>
          <table className="w-full border-collapse text-left text-lg leading-snug">
            <thead>
              <tr>
                {table.headers.map((h, i) =>
                  h ? (
                    <th key={h} scope="col" className="text-ink min-w-32 py-3 pr-5 align-bottom font-semibold">{h}</th>
                  ) : (
                    <td key={i} />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]} className="border-rule border-t">
                  {row.map((cell, i) => (
                    <td key={i} className={`min-w-32 py-3.5 pr-5 align-top ${i ? "" : "text-ink font-medium"}`}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = pageJsonLd({
    type: "BlogPosting",
    data: article,
    path: `/blog/${article.slug}`,
    image: "/automate-ideas-card.png",
  });

  return (
    <main className="tone-blue font-ui bg-paper text-ink-2 antialiased">
      <article>
        <header className={`${fields[article.cluster]} text-ink pt-32 pb-14 lg:pt-40 lg:pb-20`}>
          <div className="shell">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-x-2">
                <li><Link href="/" className="focus-ring hover:underline">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/blog" className="focus-ring hover:underline">Blog</Link></li>
              </ol>
            </nav>
            <h1 className="head mt-5 max-w-[20ch] text-[2.5rem] leading-[1.05] lg:text-[4.5rem] lg:leading-none">
              {article.title}
            </h1>
            <p className="cp-sub-container text-lead mt-6 max-w-[54ch] text-pretty">{article.subtitle}</p>
            <div className="mt-9 flex items-center gap-4">
              <Image src="/team/amit.png" alt="" width={112} height={131} sizes="56px" className="size-14 rounded-full object-cover object-[50%_25%]" />
              <p className="leading-snug">
                <Link href="/about" className="focus-ring block font-semibold hover:underline">{article.author?.name}</Link>
                <time dateTime={article.publishedDate}>{formatDate(article.publishedDate)}</time>
              </p>
            </div>
          </div>
        </header>

        <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <nav aria-label="In this guide" className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <p className="text-ink text-lg font-semibold">In this guide</p>
            <ul className="mt-3">
              {article.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${anchor(s.heading)}`} className="focus-ring hover:text-ink block py-1.5 leading-snug hover:underline">{s.heading}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="[&_a]:text-ink [&_a]:focus-visible:outline-brand max-w-[66ch] min-w-0 text-[1.1875rem] leading-[1.65] lg:col-span-8 lg:col-start-5 [&_a]:font-medium [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4">
            {article.sections.map((s) => (
              <Block key={s.heading} section={s} />
            ))}

            {article.faq && (
              <section className="border-rule mt-16 border-t pt-12">
                <h2 className="head text-ink text-[1.75rem] leading-tight lg:text-[2.125rem]">Common questions</h2>
                {article.faq.map((f) => (
                  <div key={f.q} className="mt-8">
                    <h3 className="text-ink text-xl leading-snug font-semibold">{f.q}</h3>
                    <p className="mt-2">{renderInline(f.a)}</p>
                  </div>
                ))}
              </section>
            )}
          </div>
        </div>
      </article>

      <section className="bg-paper-2 text-ink py-16 lg:py-24">
        <div className="shell">
          <h2 className="head text-section">Read next</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {article.relatedLinks?.map((l) => (
              <li key={l.href} className="border-rule border-t pt-5">
                <Link href={l.href} className="focus-ring text-item font-semibold underline-offset-[5px] hover:underline">{l.title}</Link>
                <p className="text-ink-2 mt-2 text-lg leading-relaxed">{l.description}</p>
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
