import type { Metadata } from "next";

const SITE_NAME = "Automate Ideas";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** A picture in public/cards, shown when the link is shared. */
  card?: string;
  openGraph?: Metadata["openGraph"];
}

/** Search results cut long descriptions, so keep only the whole sentences that fit. */
function fit(text: string) {
  if (text.length <= 160) return text;
  let out = "";
  for (const sentence of text.match(/[^.!?]+[.!?]+(?=\s|$)\s*/g) ?? []) {
    if ((out + sentence).trimEnd().length > 160) break;
    out += sentence;
  }
  return out.trimEnd() || text;
}

/**
 * Title, description and share card for one page.
 *
 * Next.js replaces a parent's openGraph as a whole, so a page that sets only a
 * title there loses the picture. Every page goes through here to keep both.
 */
export function pageMetadata({ title, description, path, keywords, card = "home", openGraph }: PageMeta): Metadata {
  const branded = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  // Google shows about 60 characters. A long title keeps its own words instead.
  const full = branded.length > 62 ? title : branded;
  const text = fit(description);
  const image = { url: `/cards/${card}.jpg`, width: 1200, height: 630, alt: title };

  return {
    title: { absolute: full },
    description: text,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title: full,
      description: text,
      images: [image],
      ...openGraph,
    },
    twitter: { card: "summary_large_image", title: full, description: text, images: [image.url] },
  };
}
