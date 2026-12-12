import type { ComponentProps } from "react";
import type { SignIn } from "@clerk/nextjs";

type Appearance = NonNullable<ComponentProps<typeof SignIn>["appearance"]>;

/**
 * Monochrome theme for Clerk's <SignIn /> and <SignUp />.
 *
 * Colours come from the CSS variables in globals.css, so the forms follow the
 * light/dark toggle without re-rendering. Clerk's styles live in the `clerk`
 * CSS layer (set on ClerkProvider, ordered in globals.css), so the Tailwind classes below win.
 */
export const authAppearance: Appearance = {
  options: {
    logoPlacement: "none",
    socialButtonsVariant: "blockButton",
    socialButtonsPlacement: "top",
  },
  variables: {
    colorPrimary: "var(--primary)",
    colorPrimaryForeground: "var(--primary-foreground)",
    colorBackground: "var(--background)",
    colorForeground: "var(--foreground)",
    colorMutedForeground: "var(--muted-foreground)",
    colorNeutral: "var(--foreground)",
    colorInput: "var(--background)",
    colorInputForeground: "var(--foreground)",
    colorRing: "var(--ring)",
    colorDanger: "var(--destructive)",
    fontFamily: "inherit",
    fontFamilyButtons: "inherit",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: "w-full",
    cardBox:
      "w-full rounded-2xl border border-black/10 bg-white/60 shadow-2xl shadow-black/5 backdrop-blur-md dark:border-white/10 dark:bg-black/50 dark:shadow-black/60",
    card: "bg-transparent shadow-none",
    footer: "bg-transparent bg-none",
    header: "items-start text-left",
    headerTitle: "text-lg font-semibold tracking-tight text-neutral-900 dark:text-white",
    headerSubtitle: "text-neutral-500 dark:text-neutral-400",
    socialButtonsBlockButton:
      "rounded-full border border-black/10 bg-white/60 shadow-none transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/5",
    dividerLine: "bg-black/10 dark:bg-white/10",
    dividerText: "text-neutral-500 dark:text-neutral-500",
    formFieldLabel: "text-neutral-700 dark:text-neutral-300",
    formFieldInput:
      "rounded-xl border border-black/10 bg-white/70 shadow-none transition-colors focus:border-neutral-900 dark:border-white/10 dark:bg-black/40 dark:focus:border-white",
    formButtonPrimary:
      "h-10 rounded-full bg-neutral-900 text-white shadow-none transition-colors after:hidden hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",
    // Clerk's own "Don't have an account?" row is replaced by the links in AuthShell.
    footerAction: "hidden",
    identityPreviewEditButton: "text-neutral-900 dark:text-white",
    formResendCodeLink: "text-neutral-900 dark:text-white",
    otpCodeFieldInput: "border-black/20 dark:border-white/20",
  },
};
