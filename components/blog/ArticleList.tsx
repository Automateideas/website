"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export interface ArticleRow {
  href: string;
  title: string;
  description: string;
  topic: string;
  date: string;
  iso: string;
}

/** All articles, newest first. Choosing a topic hides the rest. */
export default function ArticleList({ rows }: { rows: ArticleRow[] }) {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(rows.map((r) => r.topic))];

  return (
    <>
      <div role="group" aria-label="Choose a topic" className="flex flex-wrap gap-2.5">
        {topics.map((t) => (
          <Button
            key={t}
            size="xl"
            variant={t === topic ? "default" : "quiet"}
            aria-pressed={t === topic}
            onClick={() => setTopic(t)}
          >
            {t === "All" ? "All topics" : t}
          </Button>
        ))}
      </div>
      <ul className="border-rule mt-12 border-t">
        {rows.map((r) => (
          <li key={r.href} hidden={topic !== "All" && r.topic !== topic} className="border-rule border-b">
            <Link
              href={r.href}
              className="focus-ring group grid gap-x-8 gap-y-3 py-8 lg:grid-cols-12 lg:items-baseline"
            >
              <span className="text-ink-2 flex flex-wrap gap-x-5 text-base lg:col-span-3 lg:block">
                <time dateTime={r.iso} className="block">{r.date}</time>
                <span className="block">{r.topic}</span>
              </span>
              <span className="lg:col-span-9">
                <h3 className="head decoration-page text-[1.75rem] leading-tight decoration-4 underline-offset-[7px] group-hover:underline lg:text-[2.5rem]">
                  {r.title}
                </h3>
                <span className="text-ink-2 mt-3 block max-w-[58ch] text-lg leading-relaxed">{r.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
