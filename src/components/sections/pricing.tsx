import { Check, Sparkles } from "lucide-react";
import { pricingSection as p } from "@/content/home";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section id="precios" aria-labelledby="precios-title" className="relative py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 h-[30rem] bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgb(255_107_74/0.08),transparent)]" />
      <Container>
        <SectionHeading id="precios-title" eyebrow={p.eyebrow} title={p.title} description={p.description} />

        <ul className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {p.plans.map((plan, i) => (
            <Reveal as="li" key={plan.name} delay={i * 0.07} className={cn(plan.featured && "lg:-my-3")}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[1.75rem] p-7 sm:p-8",
                  plan.featured
                    ? "bg-gradient-to-b from-[#2a1c22] to-surface shadow-[inset_0_0_0_1px_rgb(255_107_74/0.45),0_30px_60px_-20px_rgb(255_107_74/0.25)]"
                    : "card-surface",
                )}
              >
                {plan.featured && "badge" in plan && (
                  <p className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-bg">
                    <Sparkles size={12} aria-hidden="true" />
                    {plan.badge}
                  </p>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">{plan.description}</p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-sm text-muted">{p.fromLabel}</span>
                  <span className="font-display text-5xl font-extrabold tracking-tight tabular">
                    {plan.price}
                    <span className="text-3xl">{p.currency}</span>
                  </span>
                </div>
                <p className="mt-1 h-5 text-sm text-muted">
                  {plan.monthly ? (
                    <>
                      {p.setupLabel} + <span className="font-semibold text-fg">{plan.monthly} {p.currency}{p.monthlyLabel}</span>
                    </>
                  ) : (
                    "pago único"
                  )}
                </p>

                <ul className="mt-7 mb-8 grid gap-3 text-[0.95rem]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={17} className={cn("mt-0.5 shrink-0", plan.featured ? "text-accent" : "text-muted")} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <ButtonLink
                  href="/#contacto"
                  variant={plan.featured ? "primary" : "secondary"}
                  className="mt-auto w-full"
                  aria-label={`${plan.cta} (plan ${plan.name})`}
                >
                  {plan.cta}
                  <ButtonArrow />
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-4">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] card-surface p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold">{p.custom.name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.custom.description}</p>
            </div>
            <ButtonLink href="/#contacto" variant="secondary" className="shrink-0">
              {p.custom.cta}
              <ButtonArrow />
            </ButtonLink>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-sm text-subtle">{p.taxNote}</p>
      </Container>
    </section>
  );
}
