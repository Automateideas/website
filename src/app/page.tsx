import type { Metadata } from "next";
import Demo from "@/components/home/Demo";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Pricing from "@/components/home/Pricing";
import Process from "@/components/home/Process";
import Services from "@/components/home/Services";
import Stage from "@/components/home/Stage";
import Story from "@/components/home/Story";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/sections/ContactSection";
import { faqItems } from "@/lib/site-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://automateideas.in";

const TITLE = "Custom Software & Business Automation | Automate Ideas";
const DESCRIPTION =
  "We build custom software, automate Google Workspace and connect the WhatsApp Business API for companies in India and abroad. Book a free call.";
const CARD = {
  url: "/automate-ideas-card.png",
  width: 1200,
  height: 630,
  alt: "Automate Ideas: custom software and business automation",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Automate Ideas",
    title: TITLE,
    description: DESCRIPTION,
    images: [CARD],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [CARD.url],
  },
};

/**
 * Home-page-only structured data.
 *
 * These two nodes used to sit in the root layout, which meant every URL on the
 * site claimed the home page's FAQ and declared a WebPage whose url was "/".
 * The FAQ section only renders here, so the markup belongs here.
 *
 * On FAQPage: Google retired FAQ rich results on 7 May 2026, so this earns no
 * rich result. It stays because the answer engines we care about (AI Overviews,
 * Perplexity, ChatGPT) still read it, and it describes a real, visible FAQ
 * section on this page.
 */
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      // Speakable: which passages suit a voice / AI assistant readout.
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".hero-lead"],
      },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Page() {
  return (
    <main className="tone-blue font-ui bg-paper text-ink antialiased">
      {/* The 3D opening is dark and its backdrop stays pinned behind these
          sections only. Everything after it is on white. */}
      <div className="stage bg-paper text-ink relative">
        <Stage />
        <Hero />
        <Story />
        <Services />
        <Process />
      </div>
      <Demo />
      <Testimonials />
      <Pricing />
      <Faq />
      <ContactSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
    </main>
  );
}
