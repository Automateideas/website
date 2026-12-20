"use client";

import { useState } from "react";
import { Tabs } from "radix-ui";
import { Button } from "@/components/ui/button";

type Status = "draft" | "waiting" | "approved" | "ordered";
type Role = "staff" | "manager" | "customer";

const roles: [Role, string][] = [
  ["staff", "Staff"],
  ["manager", "Manager"],
  ["customer", "Customer"],
];

const statusText: Record<Status, string> = {
  draft: "Draft",
  waiting: "Waiting for approval",
  approved: "Approved",
  ordered: "Order placed",
};

const hint: Record<Status, string> = {
  draft: "Start as Staff and send the quote for approval.",
  waiting: "Now open Manager and decide.",
  approved: "Now open Customer and accept the quote.",
  ordered: "Done. One quote, three people, nothing typed twice.",
};

/** A very small order system. Sample data only, nothing is sent anywhere. */
export default function SampleApp() {
  const [status, setStatus] = useState<Status>("draft");
  const [log, setLog] = useState<string[]>(["Staff created quote 204."]);

  const move = (next: Status, entry: string) => {
    setStatus(next);
    setLog((old) => [...old, entry]);
  };

  return (
    <Tabs.Root
      defaultValue="staff"
      className="bg-paper-2 border-rule text-ink mt-12 grid rounded-sm border lg:grid-cols-[minmax(0,1fr)_22rem]"
    >
      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs.List aria-label="View as" className="flex flex-wrap gap-2">
            {roles.map(([id, label]) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="focus-ring border-field data-[state=active]:bg-ink data-[state=active]:border-ink data-[state=active]:text-paper hover:border-ink min-h-11 cursor-pointer rounded-sm border px-4 font-medium"
              >
                {label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <p className="text-soft text-sm">Sample data</p>
        </div>

        <p aria-live="polite" className="text-page mt-6 text-lg font-medium">
          {hint[status]}
        </p>

        <Tabs.Content value="staff" className="focus-ring mt-6">
          <Quote title="Quote 204 for Sample Traders" status={status} />
          <Actions>
            <Button
              size="xl"
              disabled={status !== "draft"}
              onClick={() => move("waiting", "Staff sent quote 204 for approval.")}
            >
              Send for approval
            </Button>
          </Actions>
        </Tabs.Content>

        <Tabs.Content value="manager" className="focus-ring mt-6">
          <Quote title="Quote 204, prepared by Staff" status={status} margin />
          <Actions>
            <Button
              size="xl"
              disabled={status !== "waiting"}
              onClick={() => move("approved", "Manager approved quote 204.")}
            >
              Approve
            </Button>
            <Button
              size="xl"
              variant="quiet"
              disabled={status !== "waiting"}
              onClick={() => move("draft", "Manager sent quote 204 back.")}
            >
              Send back
            </Button>
          </Actions>
        </Tabs.Content>

        <Tabs.Content value="customer" className="focus-ring mt-6">
          {status === "approved" || status === "ordered" ? (
            <>
              <Quote title="Your quote from Sample Company" status={status} />
              <Actions>
                <Button
                  size="xl"
                  disabled={status !== "approved"}
                  onClick={() => move("ordered", "Customer accepted. Order 1042 created.")}
                >
                  Accept quote
                </Button>
              </Actions>
            </>
          ) : (
            <p className="text-ink-2 border-rule border-y py-10 text-lg">
              No quotes yet. Customers only see a quote after it is approved.
            </p>
          )}
        </Tabs.Content>
      </div>

      <div className="border-rule border-t p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <h3 className="text-lg font-semibold">History</h3>
        <p className="text-soft mt-1 text-sm">Written by the system, for everyone to check.</p>
        <ol className="mt-5 space-y-4">
          {log.slice(-6).map((entry, i, shown) => (
            <li
              key={log.length - shown.length + i}
              className="animate-arrive border-page border-l-2 pl-4 leading-snug"
            >
              {entry}
            </li>
          ))}
        </ol>
        {status === "ordered" && (
          <Button
            size="xl"
            variant="quiet"
            className="mt-8"
            onClick={() => {
              setStatus("draft");
              setLog(["Staff created quote 204."]);
            }}
          >
            Start again
          </Button>
        )}
      </div>
    </Tabs.Root>
  );
}

function Quote({ title, status, margin }: { title: string; status: Status; margin?: boolean }) {
  const rows = [
    ["Items", "40 office chairs"],
    ["Amount", "USD 4,800"],
    ...(margin ? [["Margin", "22%, seen by managers only"]] : []),
    ["Status", statusText[status]],
  ];
  return (
    <>
      <h3 className="text-item font-semibold">{title}</h3>
      <dl className="border-rule mt-4 border-t">
        {rows.map(([name, value]) => (
          <div key={name} className="border-rule grid grid-cols-[7rem_minmax(0,1fr)] border-b py-3">
            <dt className="text-soft">{name}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Actions({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 flex flex-wrap gap-3">{children}</div>;
}
