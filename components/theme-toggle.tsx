"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={theme ? `Switch to ${next} theme` : "Toggle theme"}
      title={theme ? `Switch to ${next} theme` : undefined}
      className={cn(
        "flex size-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors",
        "border-black/10 bg-white/60 text-neutral-600 hover:border-black/20 hover:text-neutral-900",
        "dark:border-white/10 dark:bg-black/40 dark:text-neutral-300 dark:hover:border-white/20 dark:hover:text-white",
        className,
      )}
    >
      {/* Icon shows the theme you'd switch to. Empty until the theme is known, to avoid a mismatch. */}
      {theme === "dark" && <Sun className="size-[18px]" />}
      {theme === "light" && <Moon className="size-[18px]" />}
    </button>
  );
}
