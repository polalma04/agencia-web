import { TriangleAlert } from "lucide-react";
import type { LegalDoc } from "@/content/legal";
import { legalNotice } from "@/content/legal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";

/** Plantilla de las páginas legales. */
export function LegalPage({ doc, children }: { doc: LegalDoc; children?: React.ReactNode }) {
  return (
    <article className="relative pt-32 pb-24 sm:pt-40">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-96 bg-grid [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]" />
      <Container className="max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-subtle">Última actualización: {doc.updated}</p>

        <p role="note" className="mt-8 flex gap-3 rounded-2xl bg-amber/10 p-4 text-sm leading-relaxed text-amber shadow-[inset_0_0_0_1px_rgb(255_200_87/0.25)]">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          {legalNotice}
        </p>

        <div className="mt-12 space-y-10">
          {doc.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold sm:text-2xl">{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2.5">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        {children}
      </Container>
    </article>
  );
}
