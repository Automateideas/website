"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { toolIcon } from "@/lib/tool-icon";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type StepId = "pdf" | "mail" | "calendar" | "whatsapp";

type Start = {
  id: string;
  label: string;
  icon: string;
  /** The first lines of the script, which set name and email. */
  code: string;
  results: Record<StepId, string>;
};

const starts: Start[] = [
  {
    id: "order",
    label: "someone fills the order form",
    icon: "googleforms",
    code: `function onOrder(e) {\n  const [time, name, email] = e.values;`,
    results: {
      pdf: "Invoice 318 is saved in Drive as a PDF.",
      mail: "The customer has the order confirmation.",
      calendar: "The delivery day is in the team calendar.",
      whatsapp: "The customer has a WhatsApp update.",
    },
  },
  {
    id: "monday",
    label: "it is Monday, 9:00",
    icon: "googlecalendar",
    code: `function mondayReport() {\n  const name = "Weekly sales report";\n  const email = "team@example.com";`,
    results: {
      pdf: "The weekly sales report is saved in Drive as a PDF.",
      mail: "The report is in every manager’s inbox.",
      calendar: "A review of the numbers is in the calendar.",
      whatsapp: "The owner has the totals on WhatsApp.",
    },
  },
  {
    id: "leave",
    label: "an employee asks for leave",
    icon: "googleforms",
    code: `function onLeaveRequest(e) {\n  const [time, name, email] = e.values;`,
    results: {
      pdf: "The leave letter is saved in Drive as a PDF.",
      mail: "The employee has an answer by email.",
      calendar: "The days off are in the team calendar.",
      whatsapp: "The manager has a WhatsApp message.",
    },
  },
];

const steps: { id: StepId; label: string; icon: string }[] = [
  { id: "pdf", label: "make a PDF", icon: "googledrive" },
  { id: "mail", label: "send an email", icon: "gmail" },
  { id: "calendar", label: "add it to the calendar", icon: "googlecalendar" },
  { id: "whatsapp", label: "send a WhatsApp", icon: "whatsapp" },
];

function scriptFor(start: Start, chosen: StepId[]) {
  const has = (id: StepId) => chosen.includes(id);
  const lines = [start.code];
  if (has("pdf"))
    lines.push(`  const copy = DriveApp.getFileById(TEMPLATE_ID).makeCopy(name);\n  const pdf = copy.getAs(MimeType.PDF);`);
  if (has("mail"))
    lines.push(
      has("pdf")
        ? `  MailApp.sendEmail(email, name, "The PDF is attached.", {\n    attachments: [pdf],\n  });`
        : `  MailApp.sendEmail(email, name, "We have received this.");`,
    );
  if (has("calendar"))
    lines.push(`  CalendarApp.getDefaultCalendar()\n    .createAllDayEvent(name, new Date());`);
  if (has("whatsapp"))
    lines.push(`  UrlFetchApp.fetch(WHATSAPP_URL, {\n    method: "post",\n    contentType: "application/json",\n    payload: JSON.stringify({ text: name }),\n  });`);
  return lines.join("\n\n") + "\n}";
}

function Icon({ file }: { file: string }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-white">
      <Image src={toolIcon(file)} alt="" width={20} height={20} className="size-5" unoptimized />
    </span>
  );
}

const choice =
  "focus-ring border-field hover:border-ink aria-pressed:bg-ink aria-pressed:border-ink aria-pressed:text-paper flex min-h-13 cursor-pointer items-center gap-3 rounded-sm border px-3 py-2 text-left text-lg leading-snug font-medium";

/** Build an automation from a sentence, then watch it run. Sample data only. */
export default function AutomationBuilder() {
  const [start, setStart] = useState(starts[0]);
  const [chosen, setChosen] = useState<StepId[]>(["pdf", "mail"]);
  const [done, setDone] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const running = done !== null && done < chosen.length;

  const reset = () => {
    window.clearTimeout(timer.current);
    setDone(null);
  };

  const toggle = (id: StepId) => {
    reset();
    setChosen((old) =>
      steps.map((s) => s.id).filter((s) => (s === id ? !old.includes(s) : old.includes(s))),
    );
  };

  const run = () => {
    const tick = (n: number) => {
      setDone(n);
      if (n < chosen.length) timer.current = window.setTimeout(() => tick(n + 1), 700);
    };
    window.clearTimeout(timer.current);
    tick(0);
  };

  return (
    <div className="border-rule bg-paper-2 mt-12 grid rounded-sm border lg:grid-cols-2">
      <div className="p-5 sm:p-8">
        <h3 className="text-item font-semibold">When</h3>
        <div className="mt-4 grid gap-2">
          {starts.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === start.id}
              onClick={() => {
                reset();
                setStart(s);
              }}
              className={choice}
            >
              <Icon file={s.icon} />
              {s.label}
            </button>
          ))}
        </div>

        <h3 className="text-item mt-8 font-semibold">then</h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {steps.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={chosen.includes(s.id)}
              onClick={() => toggle(s.id)}
              className={choice}
            >
              <Icon file={s.icon} />
              {s.label}
            </button>
          ))}
        </div>

        <Button size="xl" className="mt-8" disabled={chosen.length === 0 || running} onClick={run}>
          {done === chosen.length ? "Run it again" : "Run it"}
        </Button>
      </div>

      <div className="border-rule bg-paper flex min-w-0 flex-col border-t p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <h3 className="text-item font-semibold">What happens</h3>
        {chosen.length === 0 ? (
          <p className="text-ink-2 mt-4 text-lg">Choose at least one step on the left.</p>
        ) : (
          <ol aria-live="polite" className="mt-4">
            {chosen.map((id, i) => {
              const finished = done !== null && i < done;
              return (
                <li key={id} className="border-rule flex min-h-15 items-center gap-4 border-b py-3 text-lg leading-snug">
                  <span
                    aria-hidden="true"
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      finished ? "border-green bg-green text-paper" : "border-field"
                    }`}
                  >
                    {finished && <Check className="size-4" />}
                  </span>
                  <span className={finished ? "font-medium" : "text-soft"}>
                    {finished ? start.results[id] : `Waiting: ${steps.find((s) => s.id === id)?.label}`}
                  </span>
                </li>
              );
            })}
          </ol>
        )}

        <details className="mt-8">
          <summary className="focus-ring min-h-11 cursor-pointer py-2 text-lg font-semibold">
            See the script behind it
          </summary>
          <p className="text-soft mt-1 text-sm">A simple version. Real scripts also check for errors.</p>
          <pre
            tabIndex={0}
            className="focus-ring border-rule bg-paper-2 mt-3 overflow-x-auto rounded-sm border p-4 font-mono text-sm leading-relaxed"
          >
            <code>{scriptFor(start, chosen)}</code>
          </pre>
        </details>
      </div>
    </div>
  );
}
