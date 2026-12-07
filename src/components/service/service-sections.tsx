import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { services, type Service } from "@/content/services";
import { servicePage as t } from "@/content/ui";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { ExampleWindow } from "./example-window";

const waMessage = (s: Service) => `¡Hola! Me interesa el servicio de ${s.name}. ¿Podemos hablar?`;

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section aria-labelledby="service-title" className="pt-32 pb-16 sm:pt-40">
      <Container className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <nav aria-label="Migas de pan">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">
                  {t.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#servicios" className="underline-offset-4 hover:text-ink hover:underline">
                  {t.breadcrumbServices}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink-2">
                {service.name}
              </li>
            </ol>
          </nav>
          <h1 id="service-title" className="max-w-[16ch] text-[length:var(--text-display-s)]">
            {service.hero.title}
          </h1>
          <p className="lead text-ink-2">{service.hero.description}</p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={`/contacto?servicio=${service.slug}`} size="lg">
              {t.ctaPrimary}
            </ButtonLink>
            <ButtonLink href={getWhatsAppUrl(waMessage(service))} external size="lg" variant="ghost">
              <WhatsAppIcon size={18} />
              {t.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <div className="sheet rounded-card p-6 sm:p-8 lg:col-span-5">
          <p className="text-sm text-muted">{t.solutionEyebrow}</p>
          <ul className="mt-3">
            {service.solution.points.map((point, i) => (
              <li
                key={point}
                className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 border-b border-rule py-4 font-medium text-ink last:border-b-0"
              >
                <span className="text-sm leading-6 font-normal text-muted tabular">{i + 1}</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function ServiceProblemSolution({ service }: { service: Service }) {
  return (
    <section aria-labelledby="problema-title" className="pt-16 pb-[var(--section-gap-s)]">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="problema-title" className="text-[length:var(--text-2xl)] leading-[1.1]">
            {service.problem.title}
          </h2>
          <ul className="mt-8 border-t border-rule">
            {service.problem.points.map((p) => (
              <li key={p} className="border-b border-rule py-4 text-ink-2">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <h2 className="text-[length:var(--text-2xl)] leading-[1.1]">{service.solution.title}</h2>
          <p className="text-[length:var(--text-xl)] leading-[1.45] text-ink">{service.solution.description}</p>
        </div>
      </Container>
    </section>
  );
}

export function ServiceFeatures({ service }: { service: Service }) {
  return (
    <section aria-labelledby="funcionalidades-title" className="bg-paper-2 py-[var(--section-gap-s)]">
      <Container>
        <h2 id="funcionalidades-title">{t.featuresTitle}</h2>
        <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((f) => (
            <li key={f.title} className="flex flex-col gap-3 border-t border-rule pt-6">
              <h3>{f.title}</h3>
              <p className="text-ink-2">{f.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ServiceExample({ service }: { service: Service }) {
  return (
    <section aria-labelledby="ejemplo-title" className="py-[var(--section-gap)]">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 id="ejemplo-title">{service.example.title}</h2>
          <p className="lead text-ink-2">{service.example.description}</p>
        </div>
        <div className="lg:col-span-7">
          <ExampleWindow example={service.example} />
        </div>
      </Container>
    </section>
  );
}

export function ServiceCta({ service }: { service: Service }) {
  return (
    <section aria-labelledby="cta-title" className="pb-[var(--section-gap-s)]">
      <Container>
        <div className="grid items-end gap-8 rounded-card bg-paper-2 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 id="cta-title">{service.cta.title}</h2>
            <p className="lead text-ink-2">{service.cta.description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href={`/contacto?servicio=${service.slug}`} size="lg">
              {t.ctaPrimary}
            </ButtonLink>
            <ButtonLink href={getWhatsAppUrl(waMessage(service))} external size="lg" variant="ghost">
              <WhatsAppIcon size={18} />
              {t.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <nav aria-labelledby="otros-servicios" className="mt-20">
          <h2 id="otros-servicios" className="text-[length:var(--text-title)]">
            {t.otherServices}
          </h2>
          <ul className="mt-6 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link
                    href={`/servicios/${s.slug}`}
                    className="flex min-h-16 flex-col justify-center rounded-inner px-2 py-4 transition-colors duration-[var(--dur-short)] hover:bg-paper-2"
                  >
                    <span className="font-medium text-ink">{s.name}</span>
                    <span className="text-sm text-muted">{s.tags[0]}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
