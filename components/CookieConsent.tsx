"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { XIcon } from "lucide-react";
import { Dialog, Switch } from "radix-ui";
import { Button } from "@/components/ui/button";
import {
  COOKIE_SETTINGS_EVENT,
  applyConsentMode,
  getConsent,
  onConsentChange,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/consent";

/** Google Analytics 4. Public by design: every visitor's browser sends it. */
const GA_ID = "G-9HEQETZC6E";

type Mode = "hidden" | "banner" | "settings";

const link =
  "focus-ring text-ink underline decoration-1 underline-offset-4 hover:decoration-2";

export default function CookieConsent() {
  const [mode, setMode] = useState<Mode>("hidden");

  useEffect(() => {
    const onRequest = () => setMode("settings");
    window.addEventListener(COOKIE_SETTINGS_EVENT, onRequest);

    const stored = getConsent();
    // Consent Mode starts as "denied" on every page load (see layout.tsx), so
    // a returning visitor's answer has to be sent again.
    if (stored) applyConsentMode(stored);
    // Small delay so the page paints first.
    const t = stored
      ? undefined
      : setTimeout(() => setMode((m) => (m === "hidden" ? "banner" : m)), 800);

    return () => {
      clearTimeout(t);
      window.removeEventListener(COOKIE_SETTINGS_EVENT, onRequest);
    };
  }, []);

  const decide = (consent: Consent) => {
    saveConsent(consent);
    setMode("hidden");
  };

  return (
    <>
      <MeasuringTags />
      {mode === "banner" && (
        <section
          aria-label="Cookie consent"
          className="cc-root stage animate-arrive font-ui bg-night text-ink border-rule fixed inset-x-3 bottom-3 z-60 rounded-sm border p-5 antialiased motion-reduce:animate-none sm:right-28 sm:bottom-8 sm:left-auto sm:w-116 sm:p-7"
        >
          <h2 className="head text-2xl leading-tight">Can we use cookies?</h2>
          <p className="text-ink-2 mt-3 leading-relaxed">
            They show us how people use this site and, if you agree, help with
            our marketing. Read our{" "}
            <Link href="/privacy-policy" className={link}>
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <Button
              size="xl"
              onClick={() => decide({ analytics: true, marketing: true })}
            >
              Accept all
            </Button>
            <Button
              size="xl"
              variant="quiet"
              onClick={() => decide({ analytics: false, marketing: false })}
            >
              Decline
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMode("settings")}
            className={`${link} mt-2 -mb-2 min-h-11 cursor-pointer`}
          >
            Choose for yourself
          </button>
        </section>
      )}

      {/* Closing without an answer brings the question back. */}
      <Dialog.Root
        open={mode === "settings"}
        onOpenChange={(open) =>
          !open && setMode(getConsent() ? "hidden" : "banner")
        }
      >
        <Dialog.Portal>
          <Dialog.Overlay className="animate-light fixed inset-0 z-60 bg-black/60" />
          <Dialog.Content className="stage font-ui bg-night text-ink border-rule fixed top-1/2 left-1/2 z-60 max-h-[calc(100svh-1.5rem)] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm border p-5 antialiased sm:p-8">
            <Dialog.Title className="head pr-12 text-[1.75rem] leading-tight">
              Cookie settings
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              className="focus-ring hover:text-brand absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center sm:top-6 sm:right-6"
            >
              <XIcon className="size-5" />
            </Dialog.Close>
            <Dialog.Description className="text-ink-2 mt-3 leading-relaxed">
              You decide what we may use. We follow India&apos;s DPDP Act, 2023
              and, where it applies, the EU GDPR.
            </Dialog.Description>
            <Choices initial={getConsent()} onSave={decide} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

/** Nothing that measures visitors is requested until they say yes. */
function MeasuringTags() {
  const raw = useSyncExternalStore(onConsentChange, readConsent, () => null);
  const consent = useMemo(() => (raw ? getConsent() : null), [raw]);
  if (!consent?.analytics) return null;
  return (
    <>
      {/* gtag() itself is defined in layout.tsx, with the consent defaults.
          Page changes inside the site are counted by GA4's own history setting. */}
      <Script id="ga4-config" strategy="afterInteractive">
        {`gtag('js', new Date()); gtag('config', '${GA_ID}');`}
      </Script>
      <Script
        id="ga4"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

function Choices({
  initial,
  onSave,
}: {
  initial: Consent | null;
  onSave: (consent: Consent) => void;
}) {
  const [consent, setConsent] = useState<Consent>(
    initial ?? { analytics: false, marketing: false },
  );

  return (
    <>
      <div className="mt-6">
        <div className="border-rule flex items-center justify-between gap-6 border-t py-5">
          <div>
            <p className="text-lg font-semibold">Essential</p>
            <p className="text-ink-2 mt-1 leading-snug">
              Keeps the site working and secure.
            </p>
          </div>
          <span className="text-ink-2 shrink-0">Always on</span>
        </div>
        <Row
          label="Analytics"
          description="Shows us how people use the site, so we can improve it."
          checked={consent.analytics}
          onChange={(analytics) => setConsent({ ...consent, analytics })}
        />
        <Row
          label="Marketing"
          description="Lets Google and Meta show you our ads and measure them."
          checked={consent.marketing}
          onChange={(marketing) => setConsent({ ...consent, marketing })}
        />
      </div>
      <div className="border-rule flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6">
        <Button size="xl" onClick={() => onSave(consent)}>
          Save my choice
        </Button>
        <Link
          href="/privacy-policy"
          className={`${link} inline-flex min-h-11 items-center`}
        >
          Privacy Policy
        </Link>
      </div>
    </>
  );
}

function Row({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const id = `cookie-${label.toLowerCase()}`;
  return (
    <div className="border-rule flex items-center justify-between gap-6 border-t py-5">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block text-lg font-semibold">{label}</span>
        <span id={`${id}-text`} className="text-ink-2 mt-1 block leading-snug">
          {description}
        </span>
      </label>
      <Switch.Root
        id={id}
        aria-label={label}
        aria-describedby={`${id}-text`}
        checked={checked}
        onCheckedChange={onChange}
        className="focus-ring border-field data-[state=checked]:border-green data-[state=checked]:bg-green relative h-8 w-14 shrink-0 cursor-pointer rounded-full border transition-colors duration-200 after:absolute after:-inset-2"
      >
        <Switch.Thumb className="bg-ink data-[state=checked]:bg-night block size-6 translate-x-0.75 rounded-full transition-transform duration-200 data-[state=checked]:translate-x-6.75 motion-reduce:transition-none" />
      </Switch.Root>
    </div>
  );
}
