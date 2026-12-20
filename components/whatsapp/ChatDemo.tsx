"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type Job = {
  id: string;
  event: string;
  type: "Utility" | "Authentication";
  message: string;
  replies: [string, string][];
};

/** Sample events and messages. Nothing is sent to a real number. */
const jobs: Job[] = [
  {
    id: "order",
    event: "Order 1042 leaves the warehouse",
    type: "Utility",
    message: "Your order 1042 has left our warehouse. It arrives tomorrow before noon.",
    replies: [
      ["Where is it now?", "It is at our Delhi hub and goes out for delivery at 8:00 tomorrow."],
      ["Change address", "Sure. Please send the new address here."],
    ],
  },
  {
    id: "visit",
    event: "An appointment is one day away",
    type: "Utility",
    message: "You have an appointment tomorrow at 11:00. Can you come?",
    replies: [
      ["Yes, I will come", "Thank you. See you tomorrow at 11:00."],
      ["Change the time", "No problem. We have 15:00 or 17:00 free. Which one is better?"],
    ],
  },
  {
    id: "invoice",
    event: "Invoice 318 is due on Friday",
    type: "Utility",
    message: "Invoice 318 for USD 240 is due on Friday.",
    replies: [
      ["Pay now", "Here is your payment link: pay.example.com/318"],
      ["Send me a copy", "Here it is: invoice-318.pdf"],
    ],
  },
  {
    id: "code",
    event: "A customer signs in to your portal",
    type: "Authentication",
    message: "482 913 is your sign-in code. It works for 5 minutes.",
    replies: [],
  },
];

type Line = { from: "you" | "customer"; text: string };

export default function ChatDemo() {
  const [job, setJob] = useState(jobs[0]);
  const [lines, setLines] = useState<Line[]>([{ from: "you", text: jobs[0].message }]);
  const [replied, setReplied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = (next: Job) => {
    window.clearTimeout(timer.current);
    setJob(next);
    setReplied(false);
    setLines([{ from: "you", text: next.message }]);
  };

  const reply = ([text, answer]: [string, string]) => {
    setReplied(true);
    setLines((old) => [...old, { from: "customer", text }]);
    timer.current = window.setTimeout(
      () => setLines((old) => [...old, { from: "you", text: answer }]),
      900,
    );
  };

  return (
    <div className="border-rule bg-paper mt-12 grid rounded-sm border lg:grid-cols-[20rem_minmax(0,1fr)_18rem]">
      <div className="p-5 sm:p-7">
        <h3 className="text-lg font-semibold">1. Something happens in your system</h3>
        <div className="mt-5 space-y-2">
          {jobs.map((j) => (
            <button
              key={j.id}
              type="button"
              aria-pressed={j.id === job.id}
              onClick={() => start(j)}
              className="focus-ring border-field hover:border-ink aria-pressed:bg-ink aria-pressed:border-ink aria-pressed:text-paper min-h-13 w-full cursor-pointer rounded-sm border px-4 py-2.5 text-left leading-snug font-medium"
            >
              {j.event}
            </button>
          ))}
        </div>
      </div>

      <div className="border-rule bg-paper-2 flex min-h-[30rem] flex-col border-y p-5 sm:p-7 lg:border-x lg:border-y-0">
        <h3 className="text-lg font-semibold">2. Your customer gets a message</h3>
        <ul aria-live="polite" className="mt-5 flex flex-1 flex-col gap-3 text-lg leading-snug">
          {lines.map((line, i) => (
            <li
              key={`${job.id}-${i}`}
              className={`animate-arrive w-fit max-w-[30ch] px-4 py-3 ${
                line.from === "you"
                  ? "rounded-lg rounded-tl-none text-ink bg-white"
                  : "ml-auto rounded-lg rounded-tr-none bg-[#0b6b50] text-white"
              }`}
            >
              {line.text}
              {line.from === "customer" && (
                <CheckCheck aria-hidden="true" className="ml-2 inline size-4 text-[#8fe3ff]" />
              )}
            </li>
          ))}
        </ul>
        {job.replies.length > 0 && (
          <div className="mt-6">
            <p className="text-soft text-sm">Answer as the customer</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {job.replies.map((r) => (
                <Button key={r[0]} variant="quiet" size="xl" className="h-11 px-4" disabled={replied} onClick={() => reply(r)}>
                  {r[0]}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-7">
        <h3 className="text-lg font-semibold">3. Your team sees the rest</h3>
        <dl className="mt-5 space-y-5">
          <div>
            <dt className="text-soft text-sm">Type of message</dt>
            <dd className="mt-1 font-medium">{job.type} template, approved by Meta</dd>
          </div>
          <div>
            <dt className="text-soft text-sm">Can your team write freely?</dt>
            <dd className="mt-1 font-medium" aria-live="polite">
              {replied
                ? "Yes, for 24 hours from this reply."
                : "Not yet. The customer has to write first."}
            </dd>
          </div>
          <div>
            <dt className="text-soft text-sm">Saved for you</dt>
            <dd className="mt-1 font-medium">
              {replied ? "The chat and the answer, in your sheet." : "Delivery status, in your sheet."}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
