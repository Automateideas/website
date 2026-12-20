const lines = [
  "An order comes in on WhatsApp.",
  "Someone types it into a sheet.",
  "Someone else makes the invoice.",
  "The customer asks for an update. Nobody knows.",
  "Tomorrow, the same work starts again.",
];

/** The problem, one line at a time, while the blocks lie scattered behind it. */
export default function Story() {
  return (
    <section data-scene className="relative py-[30svh]">
      <div className="shell">
        <h2 className="sr-only">What manual work looks like</h2>
        <div className="space-y-[34svh]">
          {lines.map((line) => (
            <p
              key={line}
              className="head text-story text-ink read-line mx-auto max-w-[16ch] text-center"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
