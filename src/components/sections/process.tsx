import { processSection } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Process() {
  return (
    <section id="proceso" aria-labelledby="proceso-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="proceso-title"
          eyebrow={processSection.eyebrow}
          title={processSection.title}
          description={processSection.description}
        />

        <ol className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Línea que une los pasos (escritorio) */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block"
          />
          {processSection.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="relative">
              <div className="relative z-10 mx-auto grid size-14 place-items-center rounded-2xl bg-surface-2 text-accent shadow-[inset_0_0_0_1px_rgb(255_107_74/0.3),0_0_0_6px_var(--color-bg)] lg:mx-0">
                <Icon name={step.icon} size={22} />
              </div>
              <div className="mt-5 h-[calc(100%-4.75rem)] rounded-3xl card-surface p-6 text-center lg:text-left">
                <p className="flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.12em] text-subtle uppercase lg:justify-start">
                  <span className="text-accent">0{i + 1}</span>
                  <span aria-hidden="true">·</span>
                  {step.duration}
                </p>
                <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
