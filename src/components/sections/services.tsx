import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, servicesSection } from "@/content/services";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

// Distribución tipo "bento": 2 tarjetas grandes arriba y 3 abajo
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="servicios-title"
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          description={servicesSection.description}
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.slug}
              delay={i * 0.06}
              className={cn(spans[i], i === 4 && "sm:col-span-2 lg:col-span-2")}
            >
              <Link
                href={`/servicios/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl card-surface p-6 transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-7"
              >
                {/* Resplandor al pasar el ratón */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.22),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent shadow-[inset_0_0_0_1px_rgb(255_107_74/0.25)]">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-full text-subtle transition-[color,background-color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/[0.06] group-hover:text-fg"
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold sm:text-[1.4rem]">{service.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{service.benefit}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Incluye">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <span className="sr-only">
                  {servicesSection.linkLabel}: {service.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
