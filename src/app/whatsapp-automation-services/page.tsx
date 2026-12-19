import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { whatsappAutoPage } from "@/lib/content/services/whatsapp-auto";
import { pageJsonLd } from "@/lib/schema";
import WhatsAppApiPlans from "@/components/sections/WhatsAppApiPlans";
import RevealProvider from "@/components/sections/RevealProvider";
// RevealProvider must WRAP anything carrying .reveal, never sit beside it or
// above it in the layout. Its observer adds .visible to nodes React owns, and
// React runs child effects before parent effects, so wrapping is what
// guarantees the observer starts only after those nodes have hydrated.

export const metadata: Metadata = {
  title: whatsappAutoPage.title,
  description: whatsappAutoPage.subtitle,
  keywords: whatsappAutoPage.keywords,
  alternates: { canonical: "/whatsapp-automation-services" },
  openGraph: {
    type: "website",
    url: "/whatsapp-automation-services",
    title: `${whatsappAutoPage.title} | Automate Ideas`,
    description: whatsappAutoPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: whatsappAutoPage,
  path: "/whatsapp-automation-services",
  image: "/automate-ideas-card.png",
  offersPrice: "2499",
});

export default function WhatsAppAutomationPage() {
  return (
    <>
      <RevealProvider>
        <ContentPage data={whatsappAutoPage} />
        <WhatsAppApiPlans />
      </RevealProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}