import { testimonialsSection as t } from "@/content/home";
import { Container } from "@/components/ui/container";

/**
 * Opiniones de clientes. Mientras `testimonialsSection.placeholder` sea true
 * NO se muestran (son ejemplos). Sustitúyelas en src/content/home.ts por
 * opiniones reales, con permiso del cliente, y pon `placeholder: false`.
 */
export function Testimonials() {
  if (t.placeholder) return null;
  return (
    <section id="testimonios" aria-labelledby="testimonios-title" className="py-[var(--section-gap)]">
      <Container>
        <h2 id="testimonios-title" className="max-w-[22ch]">
          {t.title}
        </h2>
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {t.testimonials.map((item) => (
            <li key={item.name} className="flex flex-col border-t border-rule pt-6">
              <figure className="m-0 flex h-full flex-col gap-6">
                <blockquote className="m-0 flex-1 text-lg leading-relaxed text-ink">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="text-sm">
                  <span className="block font-medium text-ink">{item.name}</span>
                  <span className="block text-muted">
                    {item.role}, {item.city}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
