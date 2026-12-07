import type { Metadata } from "next";
import { notFoundPage as t } from "@/content/ui";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[85dvh] items-center pt-32 pb-20">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <h1 className="max-w-[16ch]">{t.title}</h1>
          <p className="lead text-ink-2">{t.description}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg">
              {t.home}
            </ButtonLink>
            <ButtonLink href="/contacto" size="lg" variant="ghost">
              {t.contact}
            </ButtonLink>
          </div>
        </div>
        <div className="timegrid rounded-card p-8 shadow-card lg:col-span-6 [--row:44px]">
          <p className="text-sm text-muted">Error 404</p>
          <p
            className="clip mt-6 max-w-[34ch] px-4 py-3 leading-relaxed text-ink"
            style={{ "--c": "var(--lane-2)" } as React.CSSProperties}
          >
            <span className="mb-0.5 block text-xs font-medium text-ink-2">Asistente</span>
            {t.botMessage}
          </p>
        </div>
      </Container>
    </section>
  );
}
