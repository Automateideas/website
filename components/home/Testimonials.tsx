"use client";

import Image from "next/image";
import Link from "next/link";
import { Tabs } from "radix-ui";
import { testimonials } from "@/lib/site-data";

/** Clients whose full story is on the site. */
const stories: Record<string, string> = {
  "Vercha Jewels": "/case-studies/vercha-jewels",
  "Copier World": "/case-studies/copier-world",
  "Cranex Limited": "/case-studies/cranex-limited",
  "Dhanvi Diamonds": "/case-studies/dhanvi-diamonds",
};

/** Pick a client, read what they said. Every quote stays in the HTML. */
export default function Testimonials() {
  return (
    <section className="relative py-20 lg:py-30">
      <Tabs.Root
        defaultValue={testimonials[0].name}
        orientation="vertical"
        className="shell grid gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <div>
          <h2 className="head text-section text-ink">Ask the people who use it</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[40ch]">
            We have automated work for 50+ businesses. Choose one to hear from
            them.
          </p>
          <Tabs.List aria-label="Clients" className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {testimonials.map((t) => (
              <Tabs.Trigger
                key={t.name}
                value={t.name}
                aria-label={t.title}
                className="focus-ring border-rule bg-white opacity-75 hover:opacity-100 data-[state=active]:opacity-100 data-[state=active]:border-green data-[state=active]:ring-green flex h-22 cursor-pointer items-center justify-center rounded-sm border p-4 data-[state=active]:ring-2"
              >
                <Image
                  src={t.image}
                  alt=""
                  width={240}
                  height={96}
                  className="max-h-full w-full object-contain"
                />
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <Link
            href="/case-studies"
            className="focus-ring text-ink mt-8 inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4"
          >
            See all case studies
          </Link>
        </div>

        {testimonials.map((t) => (
          <Tabs.Content
            key={t.name}
            value={t.name}
            forceMount
            className="focus-ring data-[state=active]:animate-arrive self-center data-[state=inactive]:hidden"
          >
            <figure>
              <blockquote className="text-ink text-2xl leading-snug font-medium text-pretty lg:text-[2.25rem] lg:leading-[1.3]">
                “{t.quote}”
              </blockquote>
              <figcaption className="text-ink mt-8 text-lg">
                <span className="block font-semibold">{t.name}</span>
                <span className="text-soft block">{t.title}</span>
              </figcaption>
              {stories[t.title] && (
                <Link
                  href={stories[t.title]}
                  className="focus-ring text-brand mt-3 inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4"
                >
                  Read the {t.title} story
                </Link>
              )}
            </figure>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}
