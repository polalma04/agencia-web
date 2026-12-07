import Link from "next/link";
import { services, servicesSection } from "@/content/services";
import { Container } from "@/components/ui/container";

/** Índice de servicios: una fila por servicio, toda la fila es el enlace. */
export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="py-[var(--section-gap)]">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 id="servicios-title">{servicesSection.title}</h2>
          <p className="text-ink-2">{servicesSection.description}</p>
        </div>
        <ul className="border-t border-rule lg:col-span-7">
          {services.map((service, i) => (
            <li key={service.slug} className="border-b border-rule">
              <Link
                href={`/servicios/${service.slug}`}
                className="group grid gap-x-8 gap-y-2 rounded-inner px-2 py-7 transition-colors duration-[var(--dur-short)] hover:bg-paper-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.2fr)] sm:px-4"
              >
                <span className="text-sm leading-7 text-muted tabular">{i + 1}</span>
                <span className="flex flex-col gap-1">
                  <h3 className="text-[length:var(--text-title)] group-hover:text-accent">{service.title}</h3>
                  <span className="text-sm text-muted">{service.name}</span>
                </span>
                <span className="flex flex-col gap-2">
                  <span className="text-ink-2">{service.benefit}</span>
                  <span className="text-sm text-muted">{service.tags.join(", ")}</span>
                </span>
                <span className="sr-only">, {servicesSection.linkLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
