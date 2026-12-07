import { demoSection } from "@/content/home";
import { Container } from "@/components/ui/container";
import { DemoChat } from "./demo-chat";

/** Vitrina: el asistente de prueba a todo lo ancho, con los sectores como estuches a un lado. */
export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="py-[var(--section-gap-s)]">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="demo-title" className="lg:col-span-5">
            {demoSection.title}
          </h2>
          <p className="lead text-ink-2 lg:col-span-6 lg:col-start-7">{demoSection.description}</p>
        </div>
        <div className="mt-16">
          <DemoChat points={demoSection.points.map((p) => p.text)} />
        </div>
        <p className="mt-4 text-sm text-muted">{demoSection.note}</p>
      </Container>
    </section>
  );
}
