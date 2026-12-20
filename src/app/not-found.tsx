import type { Metadata } from "next";
import Link from "next/link";
import Stage from "@/components/home/Stage";
import { textLink } from "@/components/service/ServiceParts";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved.",
  // Without this, the missing page would claim to be the home page.
  alternates: { canonical: null },
};

const places = [
  ["Custom software", "/custom-software-development"],
  ["Google Sheets automation", "/google-sheets-automation"],
  ["WhatsApp Business API", "/whatsapp-business-api"],
  ["Case studies", "/case-studies"],
  ["Blog", "/blog"],
];

export default function NotFound() {
  return (
    <main className="tone-blue page-blue font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="lost" />
        <section data-scene className="relative">
          <div className="shell flex min-h-svh flex-col justify-end pt-28 pb-12 lg:justify-center lg:pb-16">
            <div className="lg:w-[46%]">
              <h1 className="head text-hero">This page is not here</h1>
              <p className="text-lead text-ink-2 mt-6 max-w-[38ch]">
                The link may be old, or the address may have a typing mistake.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="xl">
                  <Link href="/">Go to the home page</Link>
                </Button>
                <Button asChild size="xl" variant="quiet" className="bg-glass">
                  <Link href="/#contact">Contact us</Link>
                </Button>
              </div>
              <nav aria-label="Popular pages" className="mt-9">
                <ul className="flex flex-wrap gap-x-6">
                  {places.map(([name, href]) => (
                    <li key={href}>
                      <Link href={href} className={`${textLink} inline-flex min-h-11 items-center`}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
