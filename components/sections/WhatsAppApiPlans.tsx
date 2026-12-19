"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { whatsappPlans } from "@/lib/site-data";

/**
 * Pricing ladder for the custom WhatsApp API.
 *
 * This used to sit on the home page directly below the Meta plans, where two
 * unrelated ladders both offered a ₹12,000 tier and nothing told a first-time
 * reader which was which. It now lives on the page for this route only.
 */
export default function WhatsAppApiPlans() {
  return (
    <section className="pr-plans">
      <div className="pr-plans-header">
        <div className="reveal">
          <div
            className="pr-section-eyebrow pr-gold"
            style={{ marginBottom: "1rem" }}
          >
            <span className="pr-section-eyebrow-bar pr-bar-gold" />
            WhatsApp API platform
          </div>
          <h2 className="pr-plans-h2">Plans for the custom API</h2>
        </div>
        <p className="pr-plans-sub reveal">
          Fixed yearly pricing, billed by message credits. No Meta approval
          queue and no per-conversation fee.
        </p>
      </div>
      <div className="pr-plans-grid">
        {whatsappPlans.map((plan, i) => {
          const Icon = plan.icon;
          const delayClass = ["reveal-d1", "reveal-d2", "reveal-d3"][i];
          return (
            <div
              key={plan.id}
              className={`pr-plan-card reveal ${delayClass} ${plan.popular ? "pr-popular" : ""}`}
            >
              {plan.badge && (
                <div className={`pr-badge ${plan.badgeClass}`}>
                  {plan.badge}
                </div>
              )}
              <div className={`pr-plan-icon ${plan.iconClass}`}>
                <Icon aria-hidden="true" />
              </div>
              <div className="pr-plan-name">{plan.name}</div>
              <div className="pr-plan-title">{plan.title}</div>
              <div className="pr-plan-price">
                <span className="pr-price-amount">{plan.price}</span>
                <span
                  className="pr-price-period"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {plan.period}
                </span>
              </div>
              <div className="pr-credits">
                <div>
                  <div className="pr-credits-num">{plan.credits}</div>
                  <div className="pr-credits-label">Credits / year</div>
                </div>
              </div>
              <ul className="pr-features">
                {plan.features.map((feat, j) => (
                  <li key={j} className="pr-feature">
                    <span className="pr-check">
                      <Check aria-hidden="true" />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
              <Link href="/#contact" className={`pr-plan-btn ${plan.btnClass}`}>
                {plan.btnLabel}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
