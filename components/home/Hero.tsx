import { Button } from "@/components/ui/button";
import { BOOK_CALL_URL } from "@/lib/site-data";

export default function Hero() {
  return (
    <section id="hero" data-scene className="relative">
      <div className="shell flex min-h-svh flex-col justify-end pt-28 pb-12 lg:justify-center lg:pb-16">
        <div className="lg:w-[56%]">
          <h1 className="head text-hero text-ink">
            Custom software that automates your daily work
          </h1>
          <p className="hero-lead text-lead text-ink-2 mt-6 max-w-[36ch]">
            We build it, connect it to Google Workspace and WhatsApp, and hand
            it over to you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="xl">
              <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </Button>
            <Button asChild size="xl" variant="quiet" className="bg-glass">
              <a href="#services">Explore services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
