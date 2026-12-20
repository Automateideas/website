"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Result = "waiting" | "sent" | "replied" | "stopped" | "skipped";

/** Sample people. Nobody here is real, and nothing is sent. */
const people: { name: string; detail: string; agreed: boolean; then: Result }[] = [
  { name: "Asha", detail: "order 1042", agreed: true, then: "replied" },
  { name: "Daniel", detail: "order 1043", agreed: true, then: "sent" },
  { name: "Meera", detail: "order 1044", agreed: false, then: "skipped" },
  { name: "Omar", detail: "order 1045", agreed: true, then: "stopped" },
  { name: "Sofia", detail: "order 1046", agreed: true, then: "sent" },
];

const opening = "Hello {name}, your {order} is packed. It leaves today. Reply STOP to end these messages.";

const label: Record<Result, string> = {
  waiting: "Waiting",
  sent: "Delivered",
  replied: "Answered: “Thank you!”",
  stopped: "Answered STOP, so removed from the list",
  skipped: "Not sent, because she has not agreed",
};

const fill = (text: string, i: number) =>
  text.replaceAll("{name}", people[i].name).replaceAll("{order}", people[i].detail);

export default function CampaignDemo() {
  const [text, setText] = useState(opening);
  const [results, setResults] = useState<Result[]>(people.map(() => "waiting"));
  const [removed, setRemoved] = useState<number[]>([]);
  const [running, setRunning] = useState(false);
  const [shown, setShown] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const list = people.map((_, i) => i).filter((i) => !removed.includes(i));
  const finished = !running && results.some((r) => r !== "waiting");

  const send = () => {
    const stillOn = people
      .map((_, i) => i)
      .filter((i) => !removed.includes(i) && results[i] !== "stopped");
    setRemoved(people.map((_, i) => i).filter((i) => !stillOn.includes(i)));
    setResults(people.map(() => "waiting"));
    setRunning(true);

    const step = (n: number) => {
      if (n === stillOn.length) {
        setRunning(false);
        return;
      }
      const i = stillOn[n];
      if (people[i].agreed) setShown(i);
      setResults((old) => old.map((r, j) => (j === i ? people[i].then : r)));
      timer.current = window.setTimeout(() => step(n + 1), 800);
    };
    timer.current = window.setTimeout(() => step(0), 300);
  };

  return (
    <div className="border-rule bg-paper-2 mt-12 grid rounded-sm border lg:grid-cols-2">
      <div className="p-5 sm:p-8">
        <label htmlFor="wa-message" className="text-item font-semibold">Your message</label>
        <p className="text-ink-2 mt-1">
          Keep {"{name}"} and {"{order}"}. They change for each person.
        </p>
        <Textarea
          id="wa-message"
          value={text}
          maxLength={240}
          disabled={running}
          onChange={(e) => setText(e.target.value)}
          className="bg-paper mt-4 min-h-32 rounded-sm text-lg leading-snug shadow-none md:text-lg"
        />
        <p className="text-soft mt-6 text-sm">What {people[shown].name} sees</p>
        <p className="mt-2 w-fit max-w-full rounded-lg rounded-tl-none bg-white px-4 py-3 text-lg leading-snug break-words text-ink">
          {fill(text, shown) || "Write a message first."}
        </p>
        <Button size="xl" className="mt-8" disabled={running || text.trim() === ""} onClick={send}>
          {running ? "Sending" : finished ? "Send the next message" : "Send to the list"}
        </Button>
      </div>

      <div className="border-rule bg-paper border-t p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <h3 className="text-item font-semibold">Your list</h3>
        <p className="text-ink-2 mt-1">It comes from your Google Sheet.</p>
        <ul aria-live="polite" className="border-rule mt-4 border-t">
          {list.map((i) => {
            const r = results[i];
            return (
              <li key={people[i].name} className="border-rule min-h-18 border-b py-3">
                <span className="flex items-baseline justify-between gap-4 text-lg font-medium">
                  {people[i].name}
                  <span className="text-soft text-base font-normal">{people[i].detail}</span>
                </span>
                <span
                  className={
                    r === "waiting" ? "text-soft" : r === "sent" || r === "replied" ? "text-green" : "text-brand"
                  }
                >
                  {label[r]}
                </span>
              </li>
            );
          })}
        </ul>
        {removed.length > 0 && (
          <p className="text-ink-2 mt-4">
            {removed.map((i) => people[i].name).join(", ")} asked to stop, and
            will not get this message.
          </p>
        )}
      </div>
    </div>
  );
}
