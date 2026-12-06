import type { Metadata } from "next";
import { House } from "lucide-react";
import { notFoundPage as t } from "@/content/ui";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[85dvh] items-center overflow-hidden pt-28 pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute top-1/4 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.18),transparent)]" />
      </div>
      <Container className="text-center">
        <p aria-hidden="true" className="text-gradient font-display text-[7rem] leading-none font-extrabold tracking-[-0.06em] sm:text-[11rem]">
          404
        </p>
        <h1 className="mx-auto mt-4 max-w-xl text-3xl font-extrabold sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">{t.description}</p>

        <div className="mx-auto mt-10 flex max-w-md items-end gap-3 text-left">
          <LogoMark size={36} id="logo-404" />
          <p className="animate-fade-up rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3 text-sm leading-relaxed shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)] [animation-delay:300ms]">
            {t.botMessage}
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            <House size={18} aria-hidden="true" />
            {t.home}
          </ButtonLink>
          <ButtonLink href="/contacto" size="lg" variant="secondary">
            {t.contact}
            <ButtonArrow />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
