"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { customChips } from "@/lib/site-data";

/**
 * Two WhatsApp routes, summarised.
 *
 * The full ladders used to run here: seven plan cards and a thirty-row feature
 * table, half the words on the home page. Both now sit on the page for their
 * own route, where a reader comparing tiers has already decided they want
 * WhatsApp. What stays here is the one thing a first-time visitor needs — that
 * there are two routes, what separates them, and where each one starts.
 */
const waRoutes = [
  {
    name: "Official Meta platform",
    detail:
      "Green-tick account and approved message templates. Meta bills its own per-conversation fee on top.",
    from: "₹12,000",
    href: "/whatsapp-business-api",
  },
  {
    name: "Our custom API",
    detail:
      "No Meta approval queue and no per-conversation fee. Billed by message credits instead.",
    from: "₹2,499",
    href: "/whatsapp-automation-services",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing">
      <div className="pr-hero">
        <div className="pr-hero-inner reveal">
          <div className="pr-eyebrow">
            <span className="pr-eyebrow-bar" />
            Transparent &amp; flexible
          </div>
          <h2 className="pr-hero-h1">
            Simple, Honest <em>Pricing</em>
          </h2>
          <p className="pr-hero-sub">
            Most work is quoted per project, because scope decides the price.
            WhatsApp runs on fixed yearly plans.
          </p>
        </div>
      </div>

      <section className="pr-custom">
        <div className="pr-section-eyebrow pr-blue reveal">
          <span className="pr-section-eyebrow-bar pr-bar-blue" />
          Project-based pricing
        </div>
        <div className="pr-custom-card reveal">
          <div>
            <h2 className="pr-custom-h2">Custom project pricing</h2>
            <p className="pr-custom-body">
              Automation, software and websites are quoted after a short call
              about scope. You get a fixed figure before any work starts, so
              there is nothing to reconcile at the end.
            </p>
            <div className="pr-chips">
              {customChips.map((chip) => (
                <span key={chip} className="pr-chip">
                  {chip}
                </span>
              ))}
            </div>
            <a href="#contact" className="btn-primary">
              <MessageCircle />
              Get a custom quote
            </a>
          </div>
          <div className="pr-orb" aria-hidden="true">
            <div className="pr-orb-symbol">{"∞"}</div>
            <div className="pr-orb-label">Unlimited</div>
            <div className="pr-orb-sub">Possibilities</div>
          </div>
        </div>
      </section>

      <section className="pr-wa">
        <div className="pr-section-eyebrow pr-gold reveal">
          <span className="pr-section-eyebrow-bar pr-bar-gold" />
          WhatsApp plans
        </div>
        <h2 className="pr-wa-h2 reveal">Two routes, priced differently</h2>
        <div className="pr-wa-routes reveal">
          {waRoutes.map((route) => (
            <Link key={route.href} href={route.href} className="pr-wa-route">
              <div className="pr-wa-route-main">
                <div className="pr-wa-route-name">{route.name}</div>
                <p className="pr-wa-route-detail">{route.detail}</p>
              </div>
              <div className="pr-wa-route-price">
                <span className="pr-wa-route-from">from</span>
                <span className="pr-wa-route-amount">{route.from}</span>
                <span className="pr-wa-route-period">/ year</span>
              </div>
              <span className="pr-wa-route-go" aria-hidden="true">
                {"→"}
              </span>
            </Link>
          ))}
        </div>
        <p className="pr-wa-note reveal">
          Both exclude GST. Full plan ladders and the feature comparison sit on
          each route&rsquo;s own page.
        </p>
      </section>
    </section>
  );
}
