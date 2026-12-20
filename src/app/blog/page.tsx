import type { Metadata } from "next";
import ArticleList from "@/components/blog/ArticleList";
import Stage from "@/components/home/Stage";
import { ServiceHero } from "@/components/service/ServiceParts";
import { blogArticles, blogIndexData, formatDate } from "@/lib/content/blog";
import { pageJsonLd } from "@/lib/schema";

const PATH = "/blog";
const TITLE = "Automation Guides for Google Workspace and WhatsApp";

export const metadata: Metadata = {
  title: TITLE,
  description: blogIndexData.subtitle,
  keywords: blogIndexData.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${TITLE} | Automate Ideas`,
    description: blogIndexData.subtitle,
  },
};

const jsonLd = pageJsonLd({
  type: "CollectionPage",
  data: {
    eyebrow: blogIndexData.eyebrow,
    title: blogIndexData.title,
    subtitle: blogIndexData.subtitle,
    breadcrumbs: [],
    sections: [],
  },
  path: PATH,
});

export default function BlogIndexPage() {
  return (
    <main className="tone-blue page-blue font-ui bg-paper text-ink antialiased">
      <div className="stage bg-paper text-ink relative">
        <Stage page="blog" />
        <div aria-hidden="true" className="to-paper absolute inset-x-0 bottom-0 h-[25svh] bg-linear-to-b from-transparent" />
        <ServiceHero
          here="Blog"
          title="Automation guides you can use today"
          lead="Guides to Google Sheets, Apps Script and WhatsApp, from the people who build with them."
          action={{ label: "Read the guides", href: "#articles" }}
        />
      </div>

      <section id="articles" className="scroll-mt-20 py-20 lg:py-30">
        <div className="shell">
          <h2 className="head text-scene mb-10">All guides</h2>
          <ArticleList
            rows={blogArticles.map((a) => ({
              href: `${PATH}/${a.slug}`,
              title: a.cardTitle,
              description: a.cardDesc,
              topic: a.cluster,
              iso: a.publishedDate ?? "",
              date: formatDate(a.publishedDate),
            }))}
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
