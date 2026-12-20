import Link from "next/link";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalPageProps {
  title: string;
  description: string;
  updatedDate: string;
  sections: LegalSection[];
  contactNote?: string;
}

const anchor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const links: Record<string, string> = {
  "+91 96255 98603": "tel:+919625598603",
  "automation@automateideas.in": "mailto:automation@automateideas.in",
};

/** The text stays as written. Only the phone number and the email become links. */
const withLinks = (text: string) =>
  text.split(/(\+91 96255 98603|automation@automateideas\.in)/).map((part) =>
    links[part] ? (
      <a key={part} href={links[part]} className="focus-ring text-ink font-medium underline decoration-2 underline-offset-4">
        {part}
      </a>
    ) : (
      part
    ),
  );

/** Privacy and terms: a dark title, then a light page that is easy to read. */
export default function LegalPage({ title, description, updatedDate, sections, contactNote }: LegalPageProps) {
  return (
    <main className="tone-blue font-ui bg-paper text-ink-2 antialiased">
      <header className="stage stage-ember text-ink pt-32 pb-14 lg:pt-40 lg:pb-20">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="text-ink-2">
            <ol className="flex flex-wrap gap-x-2">
              <li><Link href="/" className="focus-ring hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <h1 className="head text-hero mt-5">{title}</h1>
          <p className="text-lead text-ink-2 mt-6 max-w-[58ch] text-pretty">{description}</p>
          <p className="mt-8">Last updated: {updatedDate}</p>
        </div>
      </header>

      <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:col-span-4 lg:max-h-[calc(100svh-8rem)] lg:self-start lg:overflow-y-auto">
          <p className="text-ink text-lg font-semibold">On this page</p>
          <ol className="mt-3">
            {sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#${anchor(s.heading)}`} className="focus-ring hover:text-ink grid grid-cols-[2rem_minmax(0,1fr)] py-1.5 leading-snug hover:underline">
                  <span>{i + 1}</span>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[66ch] min-w-0 text-lg leading-[1.7] lg:col-span-7 lg:col-start-6">
          {sections.map((s, i) => (
            <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28 [&:not(:first-child)]:mt-12">
              <h2 className="head text-ink text-2xl leading-tight lg:text-[1.75rem]">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4">{withLinks(p)}</p>
              ))}
            </section>
          ))}
          {contactNote && (
            <p className="border-rule text-ink mt-14 border-t pt-8 font-medium">{contactNote}</p>
          )}
        </div>
      </div>
    </main>
  );
}
