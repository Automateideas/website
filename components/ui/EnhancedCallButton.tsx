import { Phone } from "lucide-react";

/** Always in reach, bottom right. The number shows on hover and on focus. */
export function EnhancedCallButton() {
  return (
    <a
      href="tel:+919625598603"
      aria-label="Call +91 96255 98603"
      className="fcb-wrap stage group font-ui focus-ring fixed right-4 bottom-4 z-50 flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-brand-deep sm:right-8 sm:bottom-8 sm:size-14"
    >
      <Phone className="size-5 sm:size-6" aria-hidden="true" />
      <span className="bg-night text-ink border-rule pointer-events-none absolute right-full mr-3 hidden rounded-sm border px-4 py-2.5 leading-snug whitespace-nowrap group-hover:block group-focus-visible:block">
        <span className="block font-semibold">+91 96255 98603</span>
        <span className="text-ink-2 block text-sm">Monday to Saturday, 10 am to 7 pm</span>
      </span>
    </a>
  );
}
