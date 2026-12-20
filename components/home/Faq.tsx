import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/site-data";

export default function Faq({
  items = faqItems,
  title = "Questions clients ask us first",
}: {
  items?: { q: string; a: string }[];
  title?: string;
}) {
  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-30">
      <div className="shell grid gap-8 lg:grid-cols-12">
        <h2 className="head text-section text-ink lg:col-span-4">
          {title}
        </h2>
        <Accordion
          type="single"
          collapsible
          defaultValue="q0"
          className="border-rule border-t lg:col-span-8"
        >
          {items.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`q${i}`}
              className="border-rule last:border-b"
            >
              <AccordionTrigger className="text-ink py-5 text-lg font-semibold">
                {item.q}
              </AccordionTrigger>
              {/* forceMount keeps every answer in the HTML for search engines. */}
              <AccordionContent
                forceMount
                className="text-ink-2 max-w-[68ch] pb-6 text-base leading-relaxed"
              >
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
