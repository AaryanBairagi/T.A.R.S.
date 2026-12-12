import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { themeInitScript } from "@/lib/theme-script";
import { ClerkProvider } from "@clerk/nextjs";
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
    <html lang="en" className={`dark ${inter.variable}`} style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white font-mono text-neutral-900 antialiased dark:bg-black dark:text-neutral-100">
        <ClerkProvider signInUrl="/login" signUpUrl="/sign-up" appearance={{ cssLayerName: "clerk" }}>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
