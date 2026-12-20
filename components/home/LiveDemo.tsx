"use client";

import Image from "next/image";
import { Tabs } from "radix-ui";
import { toolIcon } from "@/lib/tool-icon";

/** Sample data only. Each job runs through the same three places. */
const jobs = [
  {
    id: "order",
    tab: "New order",
    sheet: "Order 1042 added. Sample Traders, 25 units.",
    software: "Invoice created. Stock reduced by 25.",
    message: "Your order 1042 is confirmed. It leaves on Friday.",
  },
  {
    id: "invoice",
    tab: "Late payment",
    sheet: "Invoice 318 is now 7 days late.",
    software: "Reminder written. Account manager informed.",
    message: "Hello, invoice 318 is due. You can pay with this link.",
  },
  {
    id: "leave",
    tab: "Leave request",
    sheet: "Sample Employee asks for 2 days.",
    software: "Leave balance checked. Manager approved.",
    message: "Your leave for 12 and 13 May is approved.",
  },
];

function Stop({
  icon,
  place,
  delay,
  children,
}: {
  icon: string;
  place: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <li
      className="animate-arrive relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="border-rule relative z-10 bg-white flex size-12 items-center justify-center rounded-sm border">
        <Image src={icon} alt="" width={26} height={26} className="size-6.5 object-contain" unoptimized />
      </span>
      <div>
        <p className="text-soft text-sm">{place}</p>
        <div className="text-ink mt-0.5 text-lg leading-snug font-semibold">{children}</div>
      </div>
    </li>
  );
}

export default function LiveDemo() {
  return (
    <Tabs.Root defaultValue="order" className="bg-paper-2 border-rule text-ink relative rounded-sm border p-5 sm:p-8">
      <p className="text-lg font-semibold">Pick a job. See it run by itself.</p>
      <Tabs.List aria-label="Sample jobs" className="mt-4 flex flex-wrap gap-2">
        {jobs.map((j) => (
          <Tabs.Trigger
            key={j.id}
            value={j.id}
            className="focus-ring border-field data-[state=active]:bg-ink data-[state=active]:border-ink data-[state=active]:text-paper hover:border-ink min-h-11 cursor-pointer rounded-sm border px-4 font-medium whitespace-nowrap"
          >
            {j.tab}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {jobs.map((j) => (
        <Tabs.Content key={j.id} value={j.id} className="focus-ring mt-7">
          <ol className="before:bg-rule relative before:absolute before:top-4 before:bottom-16 before:left-6 before:w-0.5">
            <Stop icon={toolIcon("googlesheets")} place="Google Sheets" delay={0.1}>
              {j.sheet}
            </Stop>
            <Stop icon="/logo/Logo.png" place="Your custom software" delay={0.5}>
              {j.software}
            </Stop>
            <Stop icon={toolIcon("whatsapp")} place="WhatsApp" delay={0.9}>
              <span className="bg-chat mt-1 block w-fit rounded-sm px-4 py-3">{j.message}</span>
            </Stop>
          </ol>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
