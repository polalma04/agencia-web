import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactPage as t } from "@/content/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Eyebrow } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactChannels } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: "/contacto" },
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contacto-page-title" className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-36">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: t.seo.title, path: "/contacto" }])} />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_50%_at_30%_0%,black,transparent)]" />
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.18),transparent)]" />
      </div>
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow className="animate-fade-up">{t.eyebrow}</Eyebrow>
          <h1 id="contacto-page-title" className="mt-4 animate-fade-up text-4xl leading-[1.04] font-extrabold tracking-[-0.03em] [animation-delay:60ms] sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-lg animate-fade-up text-lg leading-relaxed text-muted [animation-delay:120ms]">{t.description}</p>

          <div className="mt-10 max-w-sm animate-fade-up [animation-delay:180ms]">
            <h2 className="mb-2 px-3 font-mono text-[11px] font-medium tracking-[0.14em] text-subtle uppercase">{t.channelsTitle}</h2>
            <ContactChannels />
            <ul className="mt-2 grid gap-2 px-3 text-sm text-muted">
              <li className="flex items-center gap-3 py-2">
                <Clock size={16} aria-hidden="true" /> {t.channels.phone.description}
              </li>
              <li className="flex items-center gap-3 py-2">
                <MapPin size={16} aria-hidden="true" /> {siteConfig.contact.city} · {t.channels.location.description}
              </li>
            </ul>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:150ms]">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
