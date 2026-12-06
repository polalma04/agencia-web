import { Quote } from "lucide-react";
import { testimonialsSection as t } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/*
 * ⚠️ CONTENIDO PROVISIONAL: los testimonios están en src/content/home.ts
 * (testimonialsSection). Sustitúyelos por opiniones reales y pon
 * `placeholder: false` para quitar la etiqueta "Ejemplo".
 */
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function Testimonials() {
  return (
    <section id="testimonios" aria-labelledby="testimonios-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading id="testimonios-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {t.testimonials.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 0.07}>
              <figure className="relative flex h-full flex-col rounded-3xl card-surface p-7">
                {t.placeholder && (
                  <span className="absolute top-5 right-5 rounded-full bg-amber/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-amber uppercase">
                    {t.placeholderLabel}
                  </span>
                )}
                <Quote size={28} className="text-accent" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 leading-relaxed text-fg/90">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-accent/80 to-amber/80 font-display text-sm font-bold text-bg"
                  >
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-muted">
                      {item.role} · {item.city}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
