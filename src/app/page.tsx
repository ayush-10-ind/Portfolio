import { Container } from "@/components/shared/container";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background text-foreground justify-center items-center">
      <SectionWrapper padding="xl">
        <Container className="text-center max-w-xl space-y-6">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Sprint 1 Architecture: Active & Verified
          </div>
          <h1 className="text-4xl font-bold tracking-tight font-display sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            {siteConfig.description}
          </p>
          <div className="relative h-[1px] w-full bg-border">
            <div className="absolute left-1/2 top-0 h-[1px] w-1/4 -translate-x-1/2 bg-primary" />
          </div>
          <div className="text-xs text-muted-foreground space-y-1 font-mono">
            <p>Environment: Next.js 15 (App Router)</p>
            <p>Styling: Tailwind CSS v4</p>
            <p>Design System: Active</p>
          </div>
        </Container>
      </SectionWrapper>
    </div>
  );
}
