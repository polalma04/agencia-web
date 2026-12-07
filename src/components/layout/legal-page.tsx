import type { LegalDoc } from "@/content/legal";
import { legalNotice } from "@/content/legal";
import { Container } from "@/components/ui/container";

/** Plantilla de las páginas legales: un documento largo, medida de lectura. */
export function LegalPage({ doc, children }: { doc: LegalDoc; children?: React.ReactNode }) {
  return (
    <article className="pt-36 pb-[var(--section-gap-s)] sm:pt-44">
      <Container>
        <div className="mx-auto max-w-[68ch]">
          <h1 className="text-[length:var(--text-display-s)]">{doc.title}</h1>
          <p className="mt-4 text-sm text-muted">Última actualización: {doc.updated}</p>

          <p role="note" className="mt-10 rounded-inner bg-paper-2 p-5 text-ink-2">
            {legalNotice}
          </p>

          <div className="mt-14 flex flex-col gap-12">
            {doc.sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-4">
                <h2 className="text-[length:var(--text-xl)] leading-snug">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="leading-[1.7] text-ink-2">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="list-disc space-y-2.5 pl-5 leading-[1.7] text-ink-2 marker:text-accent">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          {children}
        </div>
      </Container>
    </article>
  );
}
