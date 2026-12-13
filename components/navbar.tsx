"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Boxes, CreditCard, House, Info, Menu, UserRound, X, ArrowRight } from "lucide-react";
import { FloatingDock } from "@/components/ui/floating-dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const BRAND = "T.A.R.S."; // Tenant Aware Retrieval System
const CREDITS = { remaining: 100, total: 100 }; // Hard-coded for now.

const NAV_LINKS = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: Info },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/artifacts", label: "Artifacts", icon: Boxes },
  { href: "/account", label: "Account", icon: UserRound },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoaded, isSignedIn, user } = useUser();
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/sign-up");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // The name the user registered with on Clerk, falling back to username / email handle.
  const userName =
    user?.firstName ||
    user?.fullName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress.split("@")[0] ||
    "there";

  return (
    <header className="relative z-20 w-full bg-white/60 backdrop-blur-md dark:bg-black/40">
      {/* 3 columns: [brand + credits | dock | theme + login]. The 1fr columns on both sides keep the dock truly centred. */}
      <nav className="mx-auto grid h-25 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        {/* Left — brand, then credits centred in the space between the brand and the dock. */}
        <div className="flex items-center">
          <Link
            href="https://www.google.com/search?q=tars+interstellar"
            aria-label="Search TARS from Interstellar on Google"
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">{BRAND}</span>
            <LogoMark className="size-12 text-neutral-900 dark:text-white" />
          </Link>

          {/* Placeholder until credits come from the account. */}
          <div className="hidden flex-1 justify-center px-4 lg:flex">
            <p className="flex items-baseline gap-1 text-sm whitespace-nowrap">
              <span className="font-bold text-neutral-500 dark:text-neutral-400">Credits :</span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {CREDITS.remaining} / {CREDITS.total}
              </span>
            </p>
          </div>
        </div>

        {/* Middle — floating dock with the pages and account (desktop). Mobile uses the menu button instead. */}
        <FloatingDock
          items={NAV_LINKS.map(({ href, label, icon: Icon }) => ({
            href,
            title: label,
            icon: <Icon />,
            active: isActive(href),
          }))}
          mobileClassName="hidden"
        />

        {/* Right — theme toggle just after the dock, Getting Started centred in the gap, greeting/login (+ menu toggle on mobile) at the far right. */}
        <div className="flex items-center gap-3">
          <ThemeToggle className="ml-6 shrink-0" />

          {/* flex-1 fills the space between the toggle and the greeting, so the link sits in its middle. */}
          <div className="flex flex-1 justify-center">
            {/* Plain text link with a small arrow that nudges right on hover. */}
            <Link
              href="/getting-started"
              className="group hidden items-center gap-1 text-sm whitespace-nowrap text-neutral-700 transition-colors hover:text-neutral-950 md:flex dark:text-neutral-200 dark:hover:text-white"
            >
              Getting Started
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Signed in → a plain greeting with their Clerk name. Otherwise the Login button (hidden on the auth pages themselves). */}
          {isSignedIn ? (
            <p className="text-sm font-semibold whitespace-nowrap text-neutral-500 dark:text-neutral-400">
              Hi, {userName} !
            </p>
          ) : (
            !isAuthPage && (
              <Link
                href="/login"
                className={cn(
                  "flex h-10 items-center rounded-full border border-neutral-900 bg-neutral-900 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-700 dark:border-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",
                  // Keep the slot reserved until Clerk knows the auth state, so the bar doesn't jump.
                  !isLoaded && "invisible",
                )}
              >
                Login
              </Link>
            )
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white/60 text-neutral-600 backdrop-blur-md transition-colors hover:text-neutral-900 md:hidden dark:border-white/10 dark:bg-black/40 dark:text-neutral-300 dark:hover:text-white"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>

        </div>
      </nav>

      <hr className="border-black/10 dark:border-white/10" />

      {/* Mobile dropdown (sits just below the h-20 bar) */}
      {menuOpen && (
        <ul className="absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-2xl border border-black/10 bg-white/90 p-2 backdrop-blur-md md:hidden dark:border-white/10 dark:bg-black/85">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  isActive(href)
                    ? "bg-black/5 text-neutral-900 dark:bg-white/10 dark:text-white"
                    : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white",
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block bg-current mask-[url(/logo.svg)] mask-contain mask-center mask-no-repeat",
        className,
      )}
    />
  );
}
