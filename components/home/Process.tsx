const steps = [
  ["We learn how you work", "A free call about your goals, your tools and the tasks that waste time. You get a fixed quote."],
  ["We design the solution", "A plan made for your business. The scope and the timeline are agreed before we build."],
  ["We build and connect it", "It goes live inside the tools you already use, with documents, a handover and support."],
];

/** The blocks come back together as the logo while the steps are read. */
export default function Process() {
  return (
    <section data-scene className="relative">
      <div aria-hidden="true" className="to-paper absolute inset-x-0 bottom-0 h-[40svh] bg-linear-to-b from-transparent" />
      <div className="shell relative flex min-h-[130svh] flex-col justify-end pt-[52svh] pb-20 lg:justify-center lg:py-24">
        <div className="lg:w-[48%]">
          <h2 className="head text-scene text-ink">
            Most projects go live in 1&nbsp;to&nbsp;3&nbsp;weeks
          </h2>
          <ol className="mt-10 space-y-8">
            {steps.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)]">
                <span className="text-item text-brand font-semibold">{i + 1}</span>
                <div>
                  <h3 className="text-item text-ink font-semibold">{title}</h3>
                  <p className="text-ink-2 mt-2 max-w-[44ch] text-lg leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
