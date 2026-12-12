"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Shows only a 1px ring: the content box is cut out of the full box.
const RING_MASK = {
  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  maskComposite: "exclude",
  WebkitMaskComposite: "xor",
} as const;

/**
 * Hover effect for the auth form: a soft glow and a lit border that follow the cursor,
 * plus a halo around the card. `--glow` is black in light mode and white in dark mode.
 */
export function FormSpotlight({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Written straight to CSS variables, so moving the mouse doesn't re-render the form.
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group relative w-full rounded-2xl [--glow:0_0_0] [--x:50%] [--y:0%] dark:[--glow:255_255_255]",
        "transition-shadow duration-500",
        "hover:shadow-[0_0_80px_-12px_rgb(var(--glow)/0.25)] dark:hover:shadow-[0_0_80px_-12px_rgb(var(--glow)/0.18)]",
        className,
      )}
    >
      {children}

      {/* Inner glow under the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--x) var(--y), rgb(var(--glow) / 0.06), transparent 45%)",
        }}
      />

      {/* Border that lights up near the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          ...RING_MASK,
          background: "radial-gradient(260px circle at var(--x) var(--y), rgb(var(--glow) / 0.55), transparent 60%)",
        }}
      />
    </div>
  );
}
