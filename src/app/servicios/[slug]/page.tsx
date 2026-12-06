import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { servicePage } from "@/content/ui";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Container } from "@/components/ui/container";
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
 * La página lee `params` dentro de <Suspense> para que la navegación sea
 * instantánea (Partial Prefetching de Next 16). En la carga inicial el HTML
 * ya llega completo porque las 5 páginas se generan en el build.
 */
export default function ServicePage(props: PageProps<"/servicios/[slug]">) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceContent params={props.params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/servicios/[slug]">["params"] }) {
  const { slug } = await params;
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

/** Esqueleto con la forma de la cabecera del servicio (evita saltos de diseño). */
function ServiceSkeleton() {
  return (
    <div aria-hidden="true" className="pt-28 pb-24 sm:pt-36">
      <Container className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-48 rounded-full bg-white/[0.06]" />
          <div className="h-11 w-56 rounded-2xl bg-white/[0.06]" />
          <div className="space-y-3">
            <div className="h-12 w-full rounded-2xl bg-white/[0.06]" />
            <div className="h-12 w-4/5 rounded-2xl bg-white/[0.06]" />
          </div>
          <div className="h-20 w-full max-w-xl rounded-2xl bg-white/[0.04]" />
        </div>
        <div className="h-80 animate-pulse rounded-[1.75rem] bg-white/[0.04]" />
      </Container>
    </div>
  );
}
