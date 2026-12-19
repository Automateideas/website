import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { whatsappApiPage } from "@/lib/content/services/whatsapp-api";
import { pageJsonLd } from "@/lib/schema";
import MetaWhatsAppPricing from "@/components/sections/MetaWhatsAppPricing";
import RevealProvider from "@/components/sections/RevealProvider";
// RevealProvider must WRAP anything carrying .reveal, never sit beside it or
// above it in the layout. Its observer adds .visible to nodes React owns, and
// React runs child effects before parent effects, so wrapping is what
// guarantees the observer starts only after those nodes have hydrated.

export const metadata: Metadata = {
  title: whatsappApiPage.title,
  description: whatsappApiPage.subtitle,
  keywords: whatsappApiPage.keywords,
  alternates: { canonical: "/whatsapp-business-api" },
  openGraph: {
    type: "website",
    url: "/whatsapp-business-api",
    title: `${whatsappApiPage.title} | Automate Ideas`,
    description: whatsappApiPage.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "Service",
  data: whatsappApiPage,
  path: "/whatsapp-business-api",
  image: "/automate-ideas-card.png",
  offersPrice: "12000",
});

export default function WhatsAppBusinessApiPage() {
  return (
    <>
      <RevealProvider>
        <ContentPage data={whatsappApiPage} />
        <MetaWhatsAppPricing />
      </RevealProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}