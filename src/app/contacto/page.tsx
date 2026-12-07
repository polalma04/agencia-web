import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { contactPage as t } from "@/content/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactChannels } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: "/contacto" },
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contacto-page-title" className="pt-32 pb-[var(--section-gap-s)] sm:pt-40">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: t.seo.title, path: "/contacto" }])} />
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <h1 id="contacto-page-title" className="max-w-[14ch] text-[length:var(--text-display-s)]">
            {t.title}
          </h1>
          <p className="lead text-ink-2">{t.description}</p>

          <div className="mt-6">
            <h2 className="mb-3 text-sm font-medium tracking-normal text-muted">{t.channelsTitle}</h2>
            <ContactChannels />
            <dl className="mt-6 grid gap-3 text-sm">
              <div>
                <dt className="text-muted">Horario</dt>
                <dd className="m-0 text-ink-2">{t.channels.phone.description}</dd>
              </div>
              <div>
                <dt className="text-muted">Dónde estamos</dt>
                <dd className="m-0 text-ink-2">
                  {siteConfig.contact.city}, {t.channels.location.description}
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <ContactForm className="lg:col-span-7" />
      </Container>
    </section>
  );
}
