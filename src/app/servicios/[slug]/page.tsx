import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { servicePage } from "@/content/ui";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Faq } from "@/components/sections/faq";
import {
  ServiceCta,
  ServiceExample,
  ServiceFeatures,
  ServiceHero,
  ServiceProblemSolution,
} from "@/components/service/service-sections";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  const url = `/servicios/${service.slug}`;
  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: url },
    openGraph: { title: service.seo.title, description: service.seo.description, url, type: "website" },
    twitter: { title: service.seo.title, description: service.seo.description },
  };
}

/**
 * Toda la página depende del slug, así que no hay un "esqueleto" común que
 * merezca la pena precargar: se renderiza completa (HTML estático en el build).
 * Ver https://nextjs.org/docs/messages/instant-shell-url-data
 */
export const instant = false;

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          faqSchema(service.faq),
          breadcrumbSchema([
            { name: servicePage.breadcrumbHome, path: "/" },
            { name: service.name, path: `/servicios/${service.slug}` },
          ]),
        ]}
      />
      <ServiceHero service={service} />
      <ServiceProblemSolution service={service} />
      <ServiceFeatures service={service} />
      <ServiceExample service={service} />
      <Faq id="faq-servicio" eyebrow={servicePage.faqEyebrow} title={servicePage.faqTitle} items={service.faq} />
      <ServiceCta service={service} />
    </>
  );
}
