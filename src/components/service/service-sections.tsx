import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, X } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { services, type Service } from "@/content/services";
import { servicePage as t } from "@/content/ui";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { ExampleWindow } from "./example-window";

const waMessage = (s: Service) => `¡Hola! Me interesa el servicio de ${s.name}. ¿Podemos hablar?`;

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section aria-labelledby="service-title" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.16),transparent)]" />
      </div>
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <nav aria-label="Migas de pan" className="animate-fade-up">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-fg">{t.breadcrumbHome}</Link>
              </li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li>
                <Link href="/#servicios" className="hover:text-fg">{t.breadcrumbServices}</Link>
              </li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li aria-current="page" className="text-fg">{service.name}</li>
            </ol>
          </nav>
          <div className="mt-8 flex animate-fade-up items-center gap-3 [animation-delay:60ms]">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent shadow-[inset_0_0_0_1px_rgb(255_107_74/0.25)]">
              <Icon name={service.icon} size={21} />
            </span>
            <Eyebrow>{service.hero.eyebrow}</Eyebrow>
          </div>
          <h1
            id="service-title"
            className="mt-6 animate-fade-up text-4xl leading-[1.04] font-extrabold tracking-[-0.03em] [animation-delay:100ms] sm:text-5xl lg:text-[3.6rem]"
          >
            {service.hero.title}
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:140ms]">
            {service.hero.description}
          </p>
          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:180ms] sm:flex-row">
            <ButtonLink href={`/contacto?servicio=${service.slug}`} size="lg">
              {t.ctaPrimary}
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink href={getWhatsAppUrl(waMessage(service))} external size="lg" variant="secondary">
              <WhatsAppIcon size={18} />
              {t.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:220ms]">
          <div className="rounded-[1.75rem] card-surface p-6 sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">{t.solutionEyebrow}</p>
            <ul className="mt-5 grid gap-3">
              {service.solution.points.map((point) => (
                <li key={point} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-bg">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServiceProblemSolution({ service }: { service: Service }) {
  return (
    <section aria-labelledby="problema-title" className="relative py-20 sm:py-28">
      <Container className="grid gap-4 lg:grid-cols-2">
        <Reveal className="rounded-[1.75rem] bg-white/[0.02] p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)] sm:p-9">
          <Eyebrow className="text-subtle [&>span]:bg-subtle/60">{t.problemEyebrow}</Eyebrow>
          <h2 id="problema-title" className="mt-4 text-2xl font-bold sm:text-3xl">{service.problem.title}</h2>
          <ul className="mt-7 grid gap-4">
            {service.problem.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-muted">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-subtle">
                  <X size={13} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-accent/[0.12] via-surface to-surface p-7 shadow-[inset_0_0_0_1px_rgb(255_107_74/0.25)] sm:p-9">
          <Eyebrow>{t.solutionEyebrow}</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{service.solution.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/85">{service.solution.description}</p>
        </Reveal>
      </Container>
    </section>
  );
}

export function ServiceFeatures({ service }: { service: Service }) {
  return (
    <section aria-labelledby="funcionalidades-title" className="relative border-y border-white/[0.06] bg-bg-deep/50 py-20 sm:py-28">
      <Container>
        <SectionHeading id="funcionalidades-title" eyebrow={t.featuresEyebrow} title={t.featuresTitle} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.05} className="rounded-3xl card-surface p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent">
                <Icon name={f.icon} size={20} />
              </span>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{f.description}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ServiceExample({ service }: { service: Service }) {
  return (
    <section aria-labelledby="ejemplo-title" className="relative py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="ejemplo-title"
            align="left"
            eyebrow={t.exampleEyebrow}
            title={service.example.title}
            description={service.example.description}
          />
        </div>
        <Reveal delay={0.1}>
          <ExampleWindow example={service.example} />
        </Reveal>
      </Container>
    </section>
  );
}

export function ServiceCta({ service }: { service: Service }) {
  return (
    <section aria-labelledby="cta-title" className="relative pb-20 sm:pb-28">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2b1a1f] via-surface to-surface px-6 py-14 text-center shadow-[inset_0_0_0_1px_rgb(255_107_74/0.3)] sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.3),transparent)]" />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">{service.cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{service.cta.description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={`/contacto?servicio=${service.slug}`} size="lg">
              {t.ctaPrimary}
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink href={getWhatsAppUrl(waMessage(service))} external size="lg" variant="secondary">
              <WhatsAppIcon size={18} />
              {t.ctaSecondary}
            </ButtonLink>
          </div>
        </Reveal>

        <nav aria-labelledby="otros-servicios" className="mt-16">
          <h2 id="otros-servicios" className="font-mono text-[11px] font-medium tracking-[0.14em] text-subtle uppercase">
            {t.otherServices}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/servicios/${s.slug}`}
                    className="group flex items-center gap-3 rounded-2xl card-surface p-4 transition-transform duration-200 ease-out hover:-translate-y-0.5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon name={s.icon} size={17} />
                    </span>
                    <span className="flex-1 text-sm font-semibold">{s.name}</span>
                    <ArrowUpRight size={16} aria-hidden="true" className="text-subtle transition-colors group-hover:text-fg" />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
