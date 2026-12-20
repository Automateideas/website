"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  image: string;
}

/** Client quotes: drag, swipe or use the buttons. It never moves by itself. */
export default function TestimonialCarousel({
  items,
}: {
  items: Testimonial[];
}) {
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Client stories">
      <div className="tc-viewport" ref={viewportRef}>
        <ul className="tc-track">
          {items.map((item) => (
            <li key={item.name} className="tc-slide">
              <figure className="tc-card">
                <Image
                  src={item.image}
                  alt=""
                  width={300}
                  height={88}
                  className="tc-logo"
                />
                <blockquote className="tc-quote">"{item.quote}"</blockquote>
                <figcaption className="tc-author">
                  <span className="tc-name">{item.name}</span>
                  <span className="tc-company">{item.title}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <div className="tc-nav">
        <button
          type="button"
          className="tc-btn"
          aria-label="Previous client story"
          onClick={() => carousel?.scrollPrev()}
        >
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        <button
          type="button"
          className="tc-btn"
          aria-label="Next client story"
          onClick={() => carousel?.scrollNext()}
        >
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  );
}
