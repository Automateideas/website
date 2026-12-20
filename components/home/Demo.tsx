import Image from "next/image";
import LiveDemo from "@/components/home/LiveDemo";
import { toolIcon } from "@/lib/tool-icon";

const tools = [
  ["googlesheets", "Sheets"],
  ["googleappsscript", "Apps Script"],
  ["gmail", "Gmail"],
  ["googledrive", "Drive"],
  ["googleforms", "Forms"],
  ["googlecalendar", "Calendar"],
  ["looker", "Looker Studio"],
  ["whatsapp", "WhatsApp"],
];

export default function Demo() {
  return (
    <section className="py-20 lg:py-30">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="head text-scene text-ink">Now the same work runs by itself</h2>
          <p className="text-lead text-ink-2 mt-5 max-w-[38ch]">
            Your sheet, your software and WhatsApp pass the job along. Nobody
            types it twice.
          </p>
          <ul
            aria-label="Tools we work with"
            className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-4"
          >
            {tools.map(([file, name]) => (
              <li key={file} className="text-ink flex items-center gap-3 text-lg font-medium">
                <span className="flex size-9 items-center justify-center rounded-sm bg-white">
                  <Image src={toolIcon(file)} alt="" width={26} height={26} className="size-6.5" unoptimized />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <LiveDemo />
      </div>
    </section>
  );
}
