import Link from "next/link";

const options = [
  {
    name: "Software and automation",
    price: "Fixed quote",
    unit: "per project",
    detail: "You know the full price before any work starts, and you own everything we build.",
    href: "#contact",
    action: "Ask for a quote",
  },
  {
    name: "WhatsApp Business API, official Meta platform",
    price: "₹12,000",
    unit: "per year, starting price",
    detail: "Verified business account and approved templates. Meta bills its message fees separately.",
    href: "/whatsapp-business-api",
    action: "Compare API plans",
  },
  {
    name: "WhatsApp automation, our custom API",
    price: "₹2,499",
    unit: "per year, starting price",
    detail: "Faster to start, with no Meta approval. Billed by message credits.",
    href: "/whatsapp-automation-services",
    action: "Compare automation plans",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="stage-amber scroll-mt-20 py-20 lg:py-30">
      <div className="shell">
        <h2 className="head text-section text-ink">
          Know the price before we start
        </h2>
        <div className="mt-12 grid lg:grid-cols-3">
          {options.map((o) => (
            <div
              key={o.name}
              className="border-rule flex flex-col border-t py-8 lg:border-t-0 lg:border-l lg:px-8 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="text-ink-2 max-w-[26ch] text-lg leading-snug font-medium lg:min-h-[2.75em]">
                {o.name}
              </h3>
              <p className="head text-section text-ink mt-6 whitespace-nowrap">
                {o.price}
              </p>
              <p className="text-soft mt-1">{o.unit}</p>
              <p className="text-ink-2 mt-6 mb-5 max-w-[40ch] leading-relaxed">
                {o.detail}
              </p>
              <Link
                href={o.href}
                className="focus-ring text-brand decoration-brand/40 hover:decoration-brand mt-auto inline-flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
              >
                {o.action}
              </Link>
            </div>
          ))}
        </div>
        <p className="text-soft mt-10">
          Prices do not include GST. There are no long contracts.
        </p>
      </div>
    </section>
  );
}
