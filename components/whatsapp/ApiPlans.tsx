"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { metaWhatsAppCompare, metaWhatsAppPlans } from "@/lib/site-data";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const suits: Record<string, string> = {
  "meta-basic": "You are starting with WhatsApp.",
  "meta-standard": "Your team needs an inbox and chatbots.",
  "meta-advanced": "Many people answer, with AI to help.",
  "meta-enterprise": "You need your own integrations.",
};

/** Left out until corrected: the row gives Basic more chatbots than Advanced. */
const unclear = ["Chatbot Automations"];

const groups = metaWhatsAppCompare.map((g) => ({
  ...g,
  rows: g.rows.filter((r) => !unclear.includes(r.label)),
}));

export default function ApiPlans() {
  const [yearly, setYearly] = useState(true);
  const toggle =
    "focus-ring aria-pressed:bg-ink aria-pressed:text-paper min-h-11 cursor-pointer rounded-sm px-5 font-semibold";

  return (
    <section id="plans" className="stage-green text-ink scroll-mt-20 py-20 lg:py-30">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="head text-scene max-w-[14ch]">Choose a plan for your team</h2>
          <div role="group" aria-label="Billing period" className="border-ink flex rounded-sm border p-1">
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)} className={toggle}>
              Yearly, 20% less
            </button>
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)} className={toggle}>
              Monthly
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {metaWhatsAppPlans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            const name = p.name.replace(" Plan", "");
            return (
              <article
                key={p.id}
                className={`flex flex-col p-6 ${p.popular ? "bg-ink text-[#eafff7]" : "border-rule max-xl:border-t"}`}
              >
                <h3 className="text-item font-semibold">{name}</h3>
                <p className="mt-1 min-h-[3em] leading-normal">{suits[p.id]}</p>
                <p className="head mt-5 text-[2.5rem] leading-none whitespace-nowrap">
                  {price ? inr(price) : "Custom"}
                </p>
                <p className="mt-2 min-h-[1.5em]">
                  {price ? (yearly ? "per year" : "per month") : "quoted for you"}
                </p>
                <Button asChild size="xl" variant={p.popular ? "default" : "quiet"} className="mt-6">
                  <Link href="/#contact">{price ? `Start with ${name}` : "Talk to us"}</Link>
                </Button>
                <ul className="mt-7 space-y-2.5 leading-snug">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-10">
          Prices do not include GST or Meta&rsquo;s message fees. There is no
          setup fee, and you can cancel anytime.
        </p>

        <details className="border-rule mt-10 border-y">
          <summary className="focus-ring text-item cursor-pointer py-5 font-semibold">
            Compare every feature
          </summary>
          <div tabIndex={0} role="region" aria-label="Plan comparison" className="focus-ring relative overflow-x-auto pb-6">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr>
                  <td />
                  {metaWhatsAppPlans.slice(0, 3).map((p) => (
                    <th key={p.id} scope="col" className="w-[22%] px-4 py-3 text-lg">
                      {p.name.replace(" Plan", "")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <Fragment key={g.group}>
                    <tr>
                      <th colSpan={4} scope="colgroup" className="pt-7 pb-2 text-lg">{g.group}</th>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.label} className="border-rule border-t">
                        <th scope="row" className="py-3 pr-4 font-medium">{r.label}</th>
                        {r.values.map((v, i) => (
                          <td key={i} className="px-4 py-3">
                            {v === true ? (
                              <>
                                <Check aria-hidden="true" className="size-5" />
                                <span className="sr-only">Included</span>
                              </>
                            ) : v === false ? (
                              <>
                                <Minus aria-hidden="true" className="size-5" />
                                <span className="sr-only">Not included</span>
                              </>
                            ) : (
                              v
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
