"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Boxes, CreditCard, House, Info, Menu, UserRound, X } from "lucide-react";
import { FloatingDock } from "@/components/ui/floating-dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const BRAND = "T.A.R.S."; // Tenant Aware Retrieval System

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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="relative z-20 w-full bg-white/60 backdrop-blur-md dark:bg-black/40">
      {/* 3 columns: [brand | dock | theme]. The 1fr columns on both sides keep the dock truly centred. */}
      <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        {/* Left — brand */}
        <Link href="/" aria-label={`${BRAND} home`} className="flex items-center gap-2.5 justify-self-start">
          <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">{BRAND}</span>
          <LogoMark className="size-9 text-neutral-900 dark:text-white" />
        </Link>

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

        {/* Right — theme toggle, login (+ menu toggle on mobile) */}
        <div className="col-start-3 flex items-center gap-3 justify-end">
          <ThemeToggle />

          <Link
            href="/login"
            className="flex h-10 items-center rounded-full border border-black/10 bg-white px-5 text-sm font-medium text-neutral-900 shadow-sm transition-colors hover:bg-neutral-100 dark:border-white dark:hover:bg-neutral-200"
          >
            Login
          </Link>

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
