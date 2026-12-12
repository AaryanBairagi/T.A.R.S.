import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FormSpotlight } from "@/components/form-spotlight";

/** Shared frame for the login and sign-up pages: plain page, no navbar or background effect. */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  switchPrompt,
  switchLabel,
  switchHref,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Link to the other auth page, e.g. "Don't have an account?" → "Sign Up". */
  switchPrompt: string;
  switchLabel: string;
  switchHref: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-white px-4 py-12 font-mono text-neutral-900 dark:bg-black dark:text-neutral-100">
      <div className="flex w-full max-w-100 flex-col items-center">
        <p className="mb-3 text-xs tracking-[0.3em] text-neutral-500 uppercase dark:text-neutral-400">
          {"// "}
          {eyebrow}
        </p>
        <h1 className="text-center text-[clamp(24px,2.6vw,30px)] font-medium tracking-[0.03em] text-neutral-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-2 mb-8 text-center text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>

        <FormSpotlight>{children}</FormSpotlight>

        <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
          {switchPrompt}{" "}
          <Link
            href={switchHref}
            className="font-semibold text-neutral-900 underline-offset-4 hover:underline dark:text-white"
          >
            {switchLabel}
          </Link>
        </p>

        <Link
          href="/"
          className="mt-3 flex items-center gap-1.5 text-sm text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-white"
        >
          {/* <ArrowLeft className="size-3.5" /> */}
          Go Back Home
        </Link>
      </div>
    </main>
  );
}
