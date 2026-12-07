import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroChat } from "./hero-chat";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[max(40rem,100svh)] items-center pt-28 pb-16 lg:pt-24 lg:pb-12"
    >
      <Container className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h1 id="hero-title" className="max-w-[15ch] animate-settle text-[length:clamp(2.75rem,4vw+1rem,4.5rem)]">
            {hero.title}
          </h1>
          <p className="lead max-w-[34ch] text-ink-2">{hero.description}</p>
          <div className="mt-4 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <ButtonLink href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} size="lg" variant="ghost">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <HeroChat />
      </Container>
    </section>
  );
}
