import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { RelatedLink } from "@/lib/content/types";
import { BOOK_CALL_URL } from "@/lib/site-data";

/** Pieces every service page shares. The underline takes the page's own colour. */
export const textLink =
  "focus-ring text-ink decoration-page font-semibold underline decoration-2 underline-offset-[5px] hover:decoration-4";

export function ServiceHero({
  title,
  lead,
  action,
  here,
  parent = { label: "Services", href: "/#services" },
}: {
  title: string;
  lead: string;
  action: { label: string; href: string };
  /** The page's own name, when it is not one of the services. */
  here?: string;
  parent?: { label: string; href: string };
}) {
  return (
    <section data-scene className="relative">
      <div className="shell flex min-h-svh flex-col justify-end pt-28 pb-12 lg:justify-center lg:pb-16">
        <div className="lg:w-[54%]">
          <nav aria-label="Breadcrumb" className="text-ink-2 mb-5">
            <ol className="flex flex-wrap gap-x-2">
              <li><Link href="/" className="focus-ring hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              {here ? (
                <li aria-current="page">{here}</li>
              ) : (
                <li><Link href={parent.href} className="focus-ring hover:underline">{parent.label}</Link></li>
              )}
            </ol>
          </nav>
          <h1 className="head text-hero">{title}</h1>
          <p className="text-lead text-ink-2 mt-6 max-w-[38ch] text-pretty">{lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="xl">
              <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </Button>
            <Button asChild size="xl" variant="quiet" className="bg-glass">
              <a href={action.href}>{action.label}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The second 3D scene: blocks on the left, text on the right. */
export function ServiceScene({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-scene className="relative">
      <div aria-hidden="true" className="to-paper absolute inset-x-0 bottom-0 h-[40svh] bg-linear-to-b from-transparent" />
      <div className="shell relative flex min-h-[150svh] flex-col justify-end pt-[52svh] pb-20 lg:justify-center lg:py-24">
        <div className="lg:ml-auto lg:w-[46%]">
          <h2 className="head text-scene">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export function PointList({ items }: { items: string[][] }) {
  return (
    <ul className="mt-10 space-y-8">
      {items.map(([title, body]) => (
        <li key={title}>
          <h3 className="text-item font-semibold">{title}</h3>
          <p className="text-ink-2 mt-2 max-w-[44ch] text-lg leading-relaxed">{body}</p>
        </li>
      ))}
    </ul>
  );
}

/** The steps of a project, beside what the client keeps at the end. */
export function StepsAndKeep({
  title,
  steps,
  keep,
}: {
  title: string;
  steps: string[][];
  keep: string[];
}) {
  return (
    <section className="py-20 lg:py-30">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="head text-scene">{title}</h2>
          <ol className="mt-10 space-y-8">
            {steps.map(([name, body], i) => (
              <li key={name} className="grid grid-cols-[2.5rem_minmax(0,1fr)]">
                <span className="text-item text-page font-semibold">{i + 1}</span>
                <div>
                  <h3 className="text-item font-semibold">{name}</h3>
                  <p className="text-ink-2 mt-2 max-w-[50ch] text-lg leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="head text-section">What you keep</h2>
          <ul className="border-rule mt-8 border-t">
            {keep.map((item) => (
              <li key={item} className="border-rule border-b py-4 text-lg font-medium">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({
  links = [],
  title = "Other ways we can help",
}: {
  links?: RelatedLink[];
  title?: string;
}) {
  return (
    <section className="pb-20 lg:pb-30">
      <div className="shell">
        <h2 className="head text-section">{title}</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`${textLink} inline-flex min-h-11 items-center text-lg`}>{l.title}</Link>
              <p className="text-ink-2 mt-1 max-w-[40ch] leading-relaxed">{l.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
