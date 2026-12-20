"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/** No 3D here: this page must work when something else did not. */
export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="stage stage-ember font-ui text-ink antialiased">
      <div className="shell flex min-h-svh flex-col justify-center pt-28 pb-16">
        <h1 className="head text-hero max-w-[14ch]">Something broke on our side</h1>
        <p className="text-lead text-ink-2 mt-6 max-w-[42ch]">
          Try again. If it still does not work, write to us and we will fix it.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button size="xl" onClick={() => retry()}>Try again</Button>
          <Button asChild size="xl" variant="quiet" className="bg-glass">
            <Link href="/#contact">Contact us</Link>
          </Button>
        </div>
        {error.digest && (
          <p className="text-ink-2 mt-8">Error code for our team: {error.digest}</p>
        )}
      </div>
    </main>
  );
}
