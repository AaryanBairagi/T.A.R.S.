import { CubesBackground } from "@/components/cubes-background";
import { Navbar } from "@/components/navbar";
import { Composer } from "@/components/composer";
import { HeroHeading } from "@/components/hero-heading";

export default function HomePage() {
  return (
    // `relative` lets the background fill this box; `isolate` keeps its -z-10 inside this page.
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-white font-mono text-neutral-900 dark:bg-black dark:text-neutral-100">
      <CubesBackground />
      <Navbar />

      <section className="flex flex-1 flex-col items-center justify-center px-4 pb-[12vh]">
        <HeroHeading />
        <Composer />
      </section>
    </main>
  );
}
