import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

// Variable font: all weights included. Exposed as --font-inter for Tailwind's font-sans.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "T.A.R.S.",
  description: "Tenant Aware Retrieval System",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Rendered dark by default; the inline script switches to the saved theme before first paint.
    // suppressHydrationWarning: that script changes class/style on <html> before React hydrates.
    // colorScheme makes scrollbars and native controls follow the theme.
    <html lang="en" className={`dark ${inter.variable}`} style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white font-mono text-neutral-900 antialiased dark:bg-black dark:text-neutral-100">
        {children}
      </body>
    </html>
  );
}
