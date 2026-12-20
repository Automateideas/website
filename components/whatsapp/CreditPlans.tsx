"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { whatsappPlans } from "@/lib/site-data";

/** Messages a year in each plan, in the order of whatsappPlans. */
const limits = [10_000, 48_000, Infinity];

const includes = [
  ["API access", "Message reports"],
  ["Priority API access", "Priority support"],
  ["Full API access", "Live reports", "Custom integrations"],
];

/** Say how much you send, and the right plan lights up. */
export default function CreditPlans() {
  const [monthly, setMonthly] = useState(2000);
  const yearly = monthly * 12;
  const fit = limits.findIndex((max) => yearly <= max);

  return (
    <section id="plans" className="stage-green text-ink scroll-mt-20 py-20 lg:py-30">
      <div className="shell">
        <h2 className="head text-scene max-w-[16ch]">How much do you send?</h2>
        <div className="mt-8 max-w-2xl">
          <label htmlFor="wa-volume" className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl">
            Messages each month
            <output htmlFor="wa-volume" className="head text-[2.5rem] leading-tight tabular-nums">
              {monthly.toLocaleString("en-IN")}
            </output>
          </label>
          <input
            id="wa-volume"
            type="range"
            min={100}
            max={10000}
            step={100}
            value={monthly}
            onChange={(e) => setMonthly(e.target.valueAsNumber)}
            className="focus-ring mt-4 h-11 w-full cursor-pointer accent-[#03231a]"
          />
          <p aria-live="polite" className="mt-2 text-lg">
            That is {yearly.toLocaleString("en-IN")} a year. The{" "}
            {whatsappPlans[fit].name} plan fits.
          </p>
        </div>

        <div className="mt-12 grid gap-y-6 md:grid-cols-3">
          {whatsappPlans.map((p, i) => {
            const on = i === fit;
            return (
              <article
                key={p.id}
                className={`flex flex-col p-6 transition-colors duration-200 lg:p-8 ${on ? "bg-ink text-[#eafff7]" : "max-md:border-rule max-md:border-t"}`}
              >
                <h3 className="text-item font-semibold">{p.name}</h3>
                <p className="head mt-4 text-[2.75rem] leading-none">{p.price}</p>
                <p className="mt-2">per year</p>
                <p className="mt-6 text-lg font-semibold">
                  {p.credits === "Unlimited" ? "No message limit" : `${p.credits} messages a year`}
                </p>
                <ul className="mt-3 mb-8 space-y-2">
                  {includes[i].map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Button asChild size="xl" variant={on ? "default" : "quiet"} className="mt-auto">
                  <Link href="/#contact">Start with {p.name}</Link>
                </Button>
              </article>
            );
          })}
        </div>
        <p className="mt-10 max-w-[70ch]">
          One credit is about one message. Prices do not include 18% GST.
        </p>
      </div>
    </section>
  );
}
