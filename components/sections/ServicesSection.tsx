"use client";

import Link from "next/link";
import {
  C,
  servicesData,
  svcCategories,
  svcStats,
  type ColorKey,
} from "@/lib/site-data";

export default function ServicesSection() {
  return (
    <section id="services">
      <div className="svc-hero">
        <div className="svc-hero-inner reveal">
          <div className="svc-eyebrow">
            <span className="svc-eyebrow-bar" />
            What We Do
          </div>
          <h2 className="svc-hero-h1">
            Our <em>Services</em>
          </h2>
          <p className="svc-hero-sub">
            From Google Workspace automation and WhatsApp integration to digital
            marketing and security {"\u2014"} we build tools, systems, and
            campaigns that help your business grow.
          </p>
          <div className="svc-hero-stats">
            {svcStats.map((s) => (
              <div key={s.num} className="svc-stat-pill">
                <span className="svc-stat-dot" />
                <span className="svc-stat-num">{s.num}</span>
                <span className="svc-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav className="svc-cat-nav" aria-label="Service categories">
        {svcCategories.map((cat) => {
          const c = C[cat.color as ColorKey];
          const count = servicesData.filter(
            (s) =>
              s.category === cat.label ||
              (cat.id === "support" && s.category === "Support"),
          ).length;
          return (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={`svc-cat-tab ${c.tab}`}
            >
              {cat.label}
              <span className={`svc-cat-count ${c.count}`}>{count}</span>
            </a>
          );
        })}
      </nav>

      {svcCategories.map((cat) => {
        const catServices = servicesData.filter((s) =>
          cat.id === "support"
            ? s.category === "Support"
            : s.category === cat.label,
        );
        return (
          <section key={cat.id} id={cat.id} className="svc-cat-section">
            <div className="svc-cat-header reveal">
              <h3 className="svc-cat-h2">{cat.label}</h3>
              <p className="svc-cat-desc">{cat.desc}</p>
            </div>
            <div className="svc-rows">
              {catServices.map((svc) => (
                <article key={svc.name} className="svc-row reveal">
                  <div>
                    <h4 className="svc-title">{svc.name}</h4>
                    <p className="svc-desc">{svc.description}</p>
                    {svc.page && (
                      <Link
                        href={svc.page}
                        className="svc-row-link"
                        aria-label={`Learn more about ${svc.name}`}
                      >
                        Learn more
                      </Link>
                    )}
                  </div>
                  <ul className="svc-highlights">
                    {svc.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
