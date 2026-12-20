"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import Image from "next/image";
import "./ExpandableCard.css";


// ── Feature content renderer ──────────────────────────────────────────────────
type ContentItem = { label: string; body: string };

function FeatureList({ items }: { items: ContentItem[] }) {
  return (
    <ul className="ec-feature-list">
      {items.map((item, i) => (
        <li key={i}>
          <span className="ec-feature-icon">✓</span>
          <span className="ec-feature-text">
            <strong>{item.label}</strong>
            {item.body}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ── Card data ─────────────────────────────────────────────────────────────────
const cards = [
  {
    tag: "Communication",
    title: "Boost Communication with WhatsApp-Email Integration",
    src: "./C1.svg",
    items: [
      {
        label: "Faster Responses:",
        body: " Get instant mobile alerts for quicker replies.",
      },
      {
        label: "Better Team Collaboration:",
        body: " Share files, images, and links for real-time teamwork.",
      },
      {
        label: "All-in-One Communication:",
        body: " Track key messages in one place — no more lost info.",
      },
      {
        label: "Higher Engagement:",
        body: " WhatsApp's casual style boosts open and inclusive chats.",
      },
    ],
  },
  {
    tag: "CRM",
    title: "Custom CRM Solutions Built Around Your Business",
    src: "./C2.svg",
    items: [
      {
        label: "Tailored to Fit:",
        body: " CRM features designed to match your unique workflows.",
      },
      {
        label: "Scalable Growth:",
        body: " Adaptable systems that grow alongside your business.",
      },
      {
        label: "Better Customer Insights:",
        body: " Track interactions, sales, and support in one place.",
      },
      {
        label: "Boost Productivity:",
        body: " Automate tasks and streamline daily operations.",
      },
    ],
  },
  {
    tag: "Automation",
    title: "Empower Your Business with Tailored Automation Solutions",
    src: "./C3.svg",
    items: [
      {
        label: "Cost Reduction:",
        body: " Automation minimizes labor costs and reduces human error.",
      },
      {
        label: "Improved Productivity:",
        body: " Free your team to focus on higher-value, strategic work.",
      },
      {
        label: "Data-Driven Decisions:",
        body: " Analyze data quickly and inform smarter strategies.",
      },
      {
        label: "Enhanced Compliance:",
        body: " Automated checks reduce risk of regulatory non-compliance.",
      },
    ],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function ExpandableCard() {
  const [active, setActive] = useState<(typeof cards)[number] | null>(null);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = active ? "hidden" : "auto";
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <div className="ec-root">
      {/* ── Backdrop ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="backdrop"
            className="ec-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* ── Modal ── */}
      <AnimatePresence>
        {active && (
          <div className="ec-modal-wrap">
            <motion.div
              key={`modal-${active.title}-${id}`}
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="ec-modal"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              {/* close — sits in top-right of whole modal */}
              <button
                className="ec-close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* LEFT — large image panel */}
              <motion.div
                layoutId={`img-${active.title}-${id}`}
                className="ec-modal-img"
              >
                <div className="ec-modal-img-glow" aria-hidden="true" />
                <Image
                  src={active.src}
                  alt={active.title}
                  width={640}
                  height={500}
                />
              </motion.div>

              {/* RIGHT — scrollable content */}
              <div className="ec-modal-content">
                <div className="ec-modal-tag">{active.tag}</div>
                <motion.h3
                  layoutId={`title-${active.title}-${id}`}
                  className="ec-modal-title"
                >
                  {active.title}
                </motion.h3>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <FeatureList items={active.items} />
                </motion.div>

                {/* CTA footer */}
                <div className="ec-modal-cta">
                  <p className="ec-modal-cta-body">
                    Want this for your business? Let&apos;s talk about the
                    possibilities.
                  </p>
                  <a
                    className="ec-modal-cta-btn"
                    href="https://calendar.app.google/tQGZDNw8JgBJekHeA"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a Free Call
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Card Grid ── */}
      <div className="ec-grid">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            layoutId={`card-${card.title}-${id}`}
            className="ec-tile"
            onClick={() => setActive(card)}
            whileTap={{ scale: 0.98 }}
          >
            {/* image */}
            <motion.div
              layoutId={`img-${card.title}-${id}`}
              className="ec-img-wrap"
            >
              <Image src={card.src} alt={card.title} width={320} height={220} />
            </motion.div>

            {/* body */}
            <div className="ec-body">
              <div className="ec-tag">{card.tag}</div>
              <motion.h3
                layoutId={`title-${card.title}-${id}`}
                className="ec-title"
              >
                {card.title}
              </motion.h3>
              <div className="ec-hint">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4m0 4h.01" />
                </svg>
                Click to learn more
              </div>
              {/* hover arrow */}
              <span className="ec-arrow">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}