"use client";

import { useEffect, useRef } from "react";
import type { StagePage } from "@/components/home/stage-scene";

/** The pinned 3D backdrop. three.js loads after the page, so text comes first. */
export default function Stage({ page = "home" }: { page?: StagePage }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = ref.current;
    if (!holder) return;
    let end: (() => void) | undefined;
    let gone = false;
    // A new canvas each time: a disposed WebGL canvas cannot be used again.
    const canvas = document.createElement("canvas");
    canvas.className = "animate-light block size-full";
    import("@/components/home/stage-scene")
      .then(({ startStage }) => {
        if (gone) return;
        holder.append(canvas);
        end = startStage(canvas, matchMedia("(prefers-reduced-motion: reduce)").matches, page);
      })
      // No WebGL: the still backdrop from the stylesheet stays.
      .catch(() => canvas.remove());
    return () => {
      gone = true;
      end?.();
      canvas.remove();
    };
  }, [page]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div ref={ref} className={`stage-still stage-still-${page} sticky top-0 h-svh w-full overflow-hidden`} />
    </div>
  );
}
