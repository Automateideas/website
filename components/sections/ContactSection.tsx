"use client";

import Image from "next/image";
import { iconSize } from "@/lib/icon-size";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  BOOK_CALL_URL,
  companySizes,
  contactItems,
  interestedOptions,
} from "@/lib/site-data";

type AlertType = "success" | "error" | "warning" | "info";
interface AlertItem {
  id: number;
  type: AlertType;
  message: string;
  duration?: number;
}

const EMPTY_FORM = {
  name: "",
  contactNo: "",
  email: "",
  designation: "",
  companyName: "",
  companySize: "",
  interestedIn: "",
  message: "",
  // Honeypot — stays empty for real people. See the API route.
  website: "",
};

type FieldErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

/** Fields that can fail, in the order they appear on screen. */
const FIELD_IDS = [
  ["name", "ct-name"],
  ["contactNo", "ct-contact"],
  ["email", "ct-email"],
  ["message", "ct-message"],
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/;

export default function ContactSection() {
  const [isPending, setIsPending] = useState(false);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });

  const [errors, setErrors] = useState<FieldErrors>({});

  const addAlert = (type: AlertType, message: string, duration = 4000) => {
    const id = Date.now() + Math.random();
    setAlerts((prev) => [...prev, { id, type, message, duration }]);
  };
  const removeAlert = (id: number) =>
    setAlerts((prev) => prev.filter((a) => a.id !== id));

  const set =
    (field: keyof typeof EMPTY_FORM) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = (data: typeof EMPTY_FORM): FieldErrors => {
    const found: FieldErrors = {};
    if (!data.name) found.name = "Please enter your name.";
    if (data.contactNo && !PHONE_RE.test(data.contactNo))
      found.contactNo = "Please enter a valid phone number.";
    if (!data.email) found.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(data.email))
      found.email = "Please enter a valid email address.";
    if (!data.message)
      found.message =
        "Please tell us a little about your project or challenge.";
    return found;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, v.trim()]),
    ) as typeof EMPTY_FORM;

    const found = validate(cleaned);
    setErrors(found);
    const firstInvalid = FIELD_IDS.find(([field]) => found[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid[1])?.focus();
      return;
    }

    // Clear the last attempt's message, so an old failure never sits beside
    // a new result.
    setAlerts([]);
    setIsPending(true);
    try {
      addAlert("info", "Sending your message\u2026", 2500);
      await axios.post("/api/contact-us", cleaned, {
        headers: { "Content-Type": "application/json" },
      });
      addAlert("success", "Message sent. We'll reply within one business day.");
      setFormData({ ...EMPTY_FORM });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          addAlert(
            "error",
            "Network error. Check your connection and try again.",
            0,
          );
        } else if (err.response.status === 429) {
          addAlert(
            "warning",
            "Too many requests. Please wait a moment and try again.",
            0,
          );
        } else if (err.response.status === 400 && err.response.data?.error) {
          addAlert("error", err.response.data.error, 0);
        } else {
          addAlert("error", "Failed to send. Please try again later.", 0);
        }
      } else {
        addAlert("error", "Failed to send. Please try again later.", 0);
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <section id="contact" className="stage-ember scroll-mt-20 py-20 lg:py-30">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-5 lg:pr-8">
            <h2 className="head text-section text-ink">
              Tell us what slows your team down
            </h2>
            <p className="text-lead text-ink-2 mt-5 max-w-[38ch]">
              The first consultation is free. We reply within one business day.
            </p>
            <Button asChild size="xl" variant="quiet" className="mt-8">
              <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </Button>
            <ul className="border-rule mt-10 border-t">
              {contactItems.map((item) => (
                <li key={item.label} className="border-rule border-b">
                  <Link
                    href={item.href}
                    className="focus-ring text-ink hover:text-brand flex min-h-16 items-center gap-4 transition-colors duration-200"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      {...iconSize(item.icon)}
                      className="size-6 object-contain"
                      unoptimized
                    />
                    <span className="text-soft w-18 shrink-0 text-sm">{item.label}</span>
                    <span className="min-w-0 text-[0.9375rem] font-semibold sm:text-base [overflow-wrap:anywhere]">
                      {item.value}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate>
              {/*
                Honeypot. Positioned off-screen rather than display:none,
                because plenty of form bots skip hidden inputs but will happily
                fill a visible-to-the-DOM text field. Submissions that carry a
                value here are dropped server-side.
              */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="ct-website">Website</label>
                <input
                  id="ct-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={set("website")}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-name">
                    Name <span>*</span>
                  </label>
                  <Input
                    id="ct-name"
                    className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                    type="text"
                    placeholder="Your full name"
                    required
                    value={formData.name}
                    onChange={set("name")}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "ct-name-error" : undefined}
                  />
                  <FieldError id="ct-name-error" message={errors.name} />
                </div>
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-contact">
                    Contact No.
                  </label>
                  <Input
                    id="ct-contact"
                    className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.contactNo}
                    onChange={set("contactNo")}
                    aria-invalid={errors.contactNo ? true : undefined}
                    aria-describedby={errors.contactNo ? "ct-contact-error" : undefined}
                  />
                  <FieldError id="ct-contact-error" message={errors.contactNo} />
                </div>
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-email">
                    Email <span>*</span>
                  </label>
                  <Input
                    id="ct-email"
                    className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                    type="email"
                    placeholder="you@company.com"
                    required
                    value={formData.email}
                    onChange={set("email")}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "ct-email-error" : undefined}
                    suppressHydrationWarning
                  />
                  <FieldError id="ct-email-error" message={errors.email} />
                </div>
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-designation">
                    Designation
                  </label>
                  <Input
                    id="ct-designation"
                    className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                    type="text"
                    placeholder="e.g. CEO, Manager"
                    value={formData.designation}
                    onChange={set("designation")}
                  />
                </div>
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-company">
                    Company Name
                  </label>
                  <Input
                    id="ct-company"
                    className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                    type="text"
                    placeholder="Your company"
                    value={formData.companyName}
                    onChange={set("companyName")}
                  />
                </div>
                <div className="min-w-0">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-size">
                    Company Size
                  </label>
                  <NativeSelect
                      id="ct-size"
                      className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                      value={formData.companySize}
                      onChange={set("companySize")}
                    >
                      <option value="" disabled>
                        Select size
                      </option>
                      {companySizes.map((s) => (
                        <option key={s} value={s}>
                          {s} employees
                        </option>
                      ))}
                    </NativeSelect>
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-interest">
                    Interested In
                  </label>
                  <NativeSelect
                      id="ct-interest"
                      className="mt-2 h-12 rounded-sm bg-paper text-base shadow-none md:text-base"
                      value={formData.interestedIn}
                      onChange={set("interestedIn")}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {interestedOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </NativeSelect>
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <label className="text-ink text-sm font-medium" htmlFor="ct-message">
                    Message <span>*</span>
                  </label>
                  <Textarea
                    id="ct-message"
                    className="mt-2 min-h-36 rounded-sm bg-paper text-base shadow-none md:text-base"
                    placeholder="Tell us about your project or challenge…"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={set("message")}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "ct-message-error" : undefined}
                  />
                  <FieldError id="ct-message-error" message={errors.message} />
                </div>
              </div>
              <p className="text-ink-2 mt-6 max-w-[52ch] leading-relaxed">
                We use these details only to answer you. Our{" "}
                <Link href="/privacy-policy" className="focus-ring text-ink underline underline-offset-4">Privacy Policy</Link>{" "}
                explains how to see, correct or delete them.
              </p>
              <Button type="submit" size="xl" className="mt-7 w-full sm:w-auto" disabled={isPending} aria-busy={isPending}>
                {isPending ? (
                  <>
                    Sending{"\u2026"}
                  </>
                ) : (
                  <>Send message</>
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
      <ToastStack alerts={alerts} onClose={removeAlert} />
    </>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-error mt-2 text-sm">
      {message}
    </p>
  );
}

function ToastStack({
  alerts,
  onClose,
}: {
  alerts: AlertItem[];
  onClose: (id: number) => void;
}) {
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    alerts.forEach((a) => {
      if (a.duration) {
        const t = setTimeout(() => onClose(a.id), a.duration);
        timers.push(t);
      }
    });
    return () => timers.forEach(clearTimeout);
  }, [alerts, onClose]);

  return (
    <div className="ct-toast-stack">
      {alerts.map((a) => (
        <div
          key={a.id}
          className={`ct-toast ct-toast-${a.type}`}
          role={a.type === "error" || a.type === "warning" ? "alert" : "status"}
        >
          <div className={`ct-toast-dot ct-toast-dot-${a.type}`} />
          <span className="ct-toast-msg">{a.message}</span>
          <button
            className="ct-toast-close"
            onClick={() => onClose(a.id)}
            aria-label="Dismiss"
          >
            {"\u2715"}
          </button>
        </div>
      ))}
    </div>
  );
}
