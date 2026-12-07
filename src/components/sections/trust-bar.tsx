import { trustBar } from "@/content/home";
import { Container } from "@/components/ui/container";

const format = (n: number) => new Intl.NumberFormat("es-ES").format(n);

/**
 * Cifras del negocio. Mientras `trustBar.provisional` sea true NO se muestran:
 * una web nunca debe publicar cifras inventadas. Pon tus datos reales en
 * src/content/home.ts y cambia `provisional` a false.
 */
export function TrustBar() {
  if (trustBar.provisional) return null;
  return (
    <section aria-label="Cifras" className="py-[var(--section-gap-s)]">
      <Container>
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {trustBar.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={i % 2 === 0 ? "flex flex-col-reverse gap-2 pr-6" : "flex flex-col-reverse gap-2 border-l border-rule px-6"}
            >
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="text-[length:var(--text-display-s)] leading-none font-semibold tracking-[-0.03em] text-ink tabular">
                {format(stat.value)}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
