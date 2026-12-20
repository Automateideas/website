import Link from "next/link";

const services = [
  {
    title: "Custom software and websites",
    body: "Internal tools, dashboards, customer portals and APIs, for when a spreadsheet is no longer enough.",
    links: [
      ["Custom software development", "/custom-software-development"],
      ["Website development", "/website-development"],
    ],
    mark: "decoration-react",
  },
  {
    title: "Google Workspace automation",
    body: "Reports, approvals and documents that run inside the Google tools your team already uses.",
    links: [
      ["Apps Script development", "/google-apps-script-development"],
      ["Google Sheets automation", "/google-sheets-automation"],
    ],
    mark: "decoration-google",
    right: true,
  },
  {
    title: "WhatsApp Business API",
    body: "Order updates, OTPs and chatbots on Meta’s official platform, linked to your own systems.",
    links: [
      ["WhatsApp Business API", "/whatsapp-business-api"],
      ["WhatsApp automation", "/whatsapp-automation-services"],
    ],
    mark: "decoration-green",
  },
];

/** The text holds still while the blocks behind it build each service. */
export default function Services() {
  return (
    <section id="services" className="relative">
      {services.map((s) => (
        <article key={s.title} data-scene className="h-[170svh]">
          <div className="shell sticky top-0 flex h-svh flex-col justify-end pt-24 pb-12 lg:justify-center lg:pb-16">
            <div className={`lg:w-[44%] ${s.right ? "lg:ml-auto" : ""}`}>
              <h2 className="head text-scene text-ink">{s.title}</h2>
              <p className="text-lead text-ink-2 mt-5 max-w-[38ch]">{s.body}</p>
              <ul className="mt-5 lg:mt-8">
                {s.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`focus-ring text-ink inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4 ${s.mark}`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
