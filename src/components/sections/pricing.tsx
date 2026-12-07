import { pricingSection as p } from "@/content/home";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section id="precios" aria-labelledby="precios-title" className="py-[var(--section-gap)]">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="precios-title" className="lg:col-span-6">
            {p.title}
          </h2>
          <p className="lead text-ink-2 lg:col-span-5 lg:col-start-8">{p.description}</p>
        </div>

        <ul className="mt-16 grid gap-8 lg:grid-cols-3">
          {p.plans.map((plan) => (
            <li
              key={plan.name}
              className={cn("flex flex-col rounded-card p-8", plan.featured ? "sheet-lift" : "sheet")}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3>{plan.name}</h3>
                {plan.featured && "badge" in plan && <p className="text-sm font-medium text-accent">{plan.badge}</p>}
              </div>
              <p className="mt-2 min-h-12 text-ink-2">{plan.description}</p>

              <p className="mt-8 flex items-baseline gap-2">
                <span className="text-sm text-muted">{p.fromLabel}</span>
                <span className="text-[length:var(--text-display-s)] leading-none font-semibold tracking-[-0.03em] text-ink tabular">
                  {plan.price}&nbsp;{p.currency}
                </span>
              </p>
              <p className="mt-2 min-h-6 text-sm text-muted">
                {plan.monthly ? (
                  <>
                    {p.setupLabel} + <span className="font-medium text-ink">{plan.monthly}&nbsp;{p.currency}{p.monthlyLabel}</span>
                  </>
                ) : (
                  "pago único"
                )}
              </p>

              <ul className="mt-8 mb-10 grid gap-3 border-t border-rule pt-6 text-ink-2">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <ButtonLink
                href="/#contacto"
                variant={plan.featured ? "primary" : "secondary"}
                className="mt-auto w-full"
                aria-label={`${plan.cta} (plan ${plan.name})`}
              >
                {plan.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid items-center gap-6 border-y border-rule py-8 lg:grid-cols-12 lg:gap-8">
          <h3 className="lg:col-span-3">{p.custom.name}</h3>
          <p className="text-ink-2 lg:col-span-6">{p.custom.description}</p>
          <div className="lg:col-span-3 lg:justify-self-end">
            <ButtonLink href="/#contacto" variant="secondary">
              {p.custom.cta}
            </ButtonLink>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">{p.taxNote}</p>
      </Container>
    </section>
  );
}
