"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const fixes = [
  { id: "fast", name: "Make it fast", note: "Smaller pictures, and pages prepared in advance." },
  { id: "found", name: "Help Google read it", note: "A clear title, address and description." },
  { id: "action", name: "Give visitors a next step", note: "One button that is easy to see." },
] as const;

type Fix = (typeof fixes)[number]["id"];

const results = {
  before: {
    title: "Home",
    address: "sample-tiles.example/page?id=17",
    text: "Welcome to our website. Home. About. Gallery. Welcome to our",
  },
  after: {
    title: "Handmade floor tiles in Jaipur",
    address: "sample-tiles.example/floor-tiles",
    text: "Clay floor tiles, made by hand in 40 patterns. Ask for a price.",
  },
};

/** The sample shop sells patterned tiles, so its picture is a tiled floor. */
function Floor() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" className="block h-40 w-full sm:h-52">
      <defs>
        <pattern id="floor-tile" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#fff4ea" />
          <path d="M0 0h40A40 40 0 0 1 0 40zM80 80H40A40 40 0 0 1 80 40z" fill="#b52a06" />
          <path d="M40 0h40v40A40 40 0 0 1 40 0zM40 80H0V40A40 40 0 0 1 40 80z" fill="#00795a" />
          <path d="M40 24l16 16-16 16-16-16z" fill="#f3ab2b" />
        </pattern>
      </defs>
      <rect width="320" height="160" fill="url(#floor-tile)" />
    </svg>
  );
}

/** A weak sample website. The visitor repairs it, one switch at a time. */
export default function FixTheSite() {
  const [on, setOn] = useState<Record<Fix, boolean>>({ fast: false, found: false, action: false });
  const [ready, setReady] = useState(true);
  const [asked, setAsked] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = (fast: boolean) => {
    window.clearTimeout(timer.current);
    setReady(false);
    setAsked(false);
    timer.current = window.setTimeout(() => setReady(true), fast ? 200 : 4000);
  };

  const flip = (id: Fix) => {
    const next = { ...on, [id]: !on[id] };
    setOn(next);
    if (id === "fast") open(next.fast);
    if (id === "action") setAsked(false);
  };

  const result = on.found ? results.after : results.before;

  return (
    <div className="border-rule bg-paper-2 mt-12 grid rounded-sm border lg:grid-cols-12">
      <div className="p-5 sm:p-8 lg:col-span-5">
        <ul>
          {fixes.map((f) => (
            <li key={f.id} className="border-rule border-b first:border-t">
              <button
                type="button"
                role="switch"
                aria-checked={on[f.id]}
                onClick={() => flip(f.id)}
                className="focus-ring group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left"
              >
                <span>
                  <span className="text-item block font-semibold">{f.name}</span>
                  <span className="text-ink-2 mt-1 block">{f.note}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="border-field group-aria-checked:bg-page group-aria-checked:border-page flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-200"
                >
                  <span className="bg-ink group-aria-checked:bg-paper size-5.5 rounded-full transition-transform duration-200 group-aria-checked:translate-x-6 motion-reduce:transition-none" />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Button size="xl" variant="quiet" className="mt-8" onClick={() => open(on.fast)}>
          Open the page again
        </Button>
      </div>

      <div className="border-rule bg-paper border-t p-5 sm:p-8 lg:col-span-7 lg:border-t-0 lg:border-l">
        <h3 className="text-soft text-base">In the search results</h3>
        <div className="mt-2 min-h-25">
          <p className="text-item font-semibold">{result.title}</p>
          <p className="text-soft text-sm break-words">{result.address}</p>
          <p className="text-ink-2 mt-1">{result.text}</p>
        </div>

        <h3 className="text-soft mt-7 text-base">On the page</h3>
        <div aria-live="polite" className="mt-2 min-h-[25rem] border-rule overflow-hidden rounded-sm border bg-white text-ink">
          {ready ? (
            <>
              <Floor />
              <div className="p-5 sm:p-6">
                <p className="head text-[1.75rem] leading-tight">Handmade floor tiles</p>
                <p className="mt-2 text-lg leading-snug">
                  Forty patterns, made from clay in our Jaipur workshop.
                </p>
                {!on.action ? (
                  <p className="mt-6 text-sm text-soft">
                    For enquiries write to our office address.
                  </p>
                ) : asked ? (
                  <p className="mt-5 max-w-[44ch] text-lg leading-snug font-semibold">
                    The owner now has a new row in a Google Sheet and a message
                    on WhatsApp.
                  </p>
                ) : (
                  <Button size="xl" className="mt-5" onClick={() => setAsked(true)}>
                    Ask for a price
                  </Button>
                )}
              </div>
            </>
          ) : (
            <p className="grid min-h-[25rem] place-items-center p-6 text-center text-lg">
              {on.fast ? "" : "Still loading. Would you wait?"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
