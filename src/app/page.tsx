import { AnimatedHero } from "@/components/shared/animated-hero";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedHero />
      <section id="projects" className="sr-only" aria-label="Projects section anchor" />
    </main>
  );
}
