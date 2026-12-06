import { demoSection } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoChat } from "./demo-chat";

export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="relative overflow-hidden border-y border-white/[0.06] bg-bg-deep/50 py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_70%_50%,black,transparent)]" />
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="text-center lg:text-left">
          <SectionHeading
            id="demo-title"
            align="left"
            className="mx-auto text-center lg:mx-0 lg:text-left"
            eyebrow={demoSection.eyebrow}
            title={demoSection.title}
            description={demoSection.description}
          />
          <ul className="mx-auto mt-8 grid max-w-md gap-3 text-left lg:mx-0">
            {demoSection.points.map((p, i) => (
              <Reveal as="li" key={p.text} delay={0.1 + i * 0.06} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={p.icon} size={17} />
                </span>
                <span className="text-fg">{p.text}</span>
              </Reveal>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-md text-sm text-subtle lg:mx-0">{demoSection.note}</p>
        </div>
        <Reveal delay={0.1}>
          <DemoChat />
        </Reveal>
      </Container>
    </section>
  );
}
