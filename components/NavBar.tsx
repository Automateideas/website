"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// ── Data ──────────────────────────────────────────────────────────────────────
const BOOK_CALL_URL = "https://calendar.app.google/tQGZDNw8JgBJekHeA";

const navMenu = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/#pricing", sectionId: "pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

// ── Component ─────────────────────────────────────────────────────────────────
function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Scrollspy — highlight the nav item for the section currently in view.
  // A probe line sits at 45% of the viewport height; the *smallest* section
  // containing it wins, so a nested section (e.g. #meta-wa-pricing inside
  // #pricing) is preferred over its parent.
  const [activeId, setActiveId] = useState("hero");
  const lastUrlRef = useRef<string>("");

  // Fixed header height + breathing room; matches HashScroll/CSS scroll-margin.
  const HEADER_OFFSET = 84;

  // True when this item is the "current" page/section.
  const isActive = (item: (typeof navMenu)[number]) =>
    item.sectionId
      ? pathname === "/" && activeId === item.sectionId
      : pathname === item.href;

  // Scroll to a home-page section manually. When we're already on "/", Next
  // Link's hash navigation is unreliable, so we take over and smooth-scroll.
  // The mobile menu passes a delay: the page stays locked until it has closed.
  const scrollToSection = (e: React.MouseEvent, sectionId: string, delay = 0) => {
    setActiveId(sectionId);
    if (pathname === "/") {
      e.preventDefault();
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (!el) return;
        const top =
          el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      }, delay);
    }
  };
  useEffect(() => {
    let ticking = false;

    // Keep the URL hash in sync with the section currently in view (scrollspy).
    // replaceState avoids polluting history / causing scroll jumps on every tick.
    const updateUrl = (id: string) => {
      const target =
        id === "hero"
          ? `${window.location.pathname}${window.location.search}`
          : `#${id}`;
      if (lastUrlRef.current !== target) {
        lastUrlRef.current = target;
        window.history.replaceState(null, "", target);
      }
    };

    const probe = () => {
      ticking = false;
      const line = window.innerHeight * 0.45;
      let best: string | null = null;
      let bestHeight = Infinity;
      for (const m of navMenu) {
        if (!m.sectionId) continue;
        const el = document.getElementById(m.sectionId);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom >= line && r.height < bestHeight) {
          bestHeight = r.height;
          best = m.sectionId;
        }
      }
      if (best) {
        setActiveId(best);
        updateUrl(best);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(probe);
      }
    };

    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close drawer on route change
  const prevPathnameRef = useRef(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  const linkProps = (item: (typeof navMenu)[number]) => ({
    href: item.href,
    "aria-current": isActive(item) ? ("true" as const) : undefined,
  });

  return (
    <header
      className="stage font-ui pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 antialiased"
    >
      <div
        className="bg-glass border-rule pointer-events-auto mx-auto flex h-15 max-w-[1312px] items-center justify-between gap-6 rounded-full border pr-2 pl-5 backdrop-blur-lg"
      >
        <Link href="/" className="focus-ring flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo/Logo.png"
            alt=""
            width={36}
            height={36}
            priority
            className="size-9 object-contain"
          />
          <span className="head text-ink text-lg">
            Automate Ideas
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navMenu.slice(1).map((item) => (
            <Link
              key={item.label}
              {...linkProps(item)}
              prefetch={false}
              onClick={(e) =>
                item.sectionId && scrollToSection(e, item.sectionId)
              }
              className="focus-ring text-ink-2 hover:text-ink aria-[current]:text-brand text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="xl" className="hidden h-11 rounded-full px-5 lg:inline-flex">
          <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
            Book a Free Call
          </a>
        </Button>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="quiet"
              size="round"
              className="size-11 lg:hidden"
              aria-label="Open menu"
            >
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className={`stage font-ui bg-paper text-ink w-[min(22rem,88vw)] gap-0 p-6`}
          >
            <SheetTitle className="text-ink text-lg">Menu</SheetTitle>
            <nav className="mt-4 flex flex-col" aria-label="Mobile navigation">
              {navMenu.map((item) => (
                <Link
                  key={item.label}
                  {...linkProps(item)}
                  onClick={(e) => {
                    setOpen(false);
                    if (item.sectionId) scrollToSection(e, item.sectionId, 400);
                  }}
                  className="focus-ring border-rule aria-[current]:text-brand flex min-h-13 items-center border-b text-lg font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button asChild size="xl" className="mt-8">
              <a
                href={BOOK_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Book a Free Call
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default NavBar;
