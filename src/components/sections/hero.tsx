import { Check, Sparkles } from "lucide-react";
import { hero } from "@/content/home";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroChat } from "./hero-chat";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      {/* Fondo: rejilla con desvanecido + resplandores */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.16),transparent)]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_200_87/0.08),transparent)]" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p
            className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/[0.04] py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
          >
            <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent">
              <Sparkles size={13} aria-hidden="true" />
            </span>
            {hero.badge}
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-fade-up text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.028em] [animation-delay:60ms] sm:text-6xl lg:text-[4.1rem]"
          >
            {hero.titleStart} <span className="text-gradient">{hero.titleHighlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:120ms] sm:text-lg lg:mx-0">
            {hero.description}
          </p>

          <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:180ms] sm:flex-row lg:justify-start">
            <ButtonLink href={hero.primaryCta.href} size="lg" className="w-full sm:w-auto">
              {hero.primaryCta.label}
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary" className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:240ms] lg:justify-start">
            {hero.reassurance.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check size={15} className="text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:200ms]">
          <HeroChat />
        </div>
      </Container>
    </section>
  );
}
