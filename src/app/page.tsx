import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqSection } from "@/content/home";
import { services } from "@/content/services";
import { faqSchema, servicesListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Services } from "@/components/sections/services";
import { Demo } from "@/components/sections/demo";
import { Process } from "@/components/sections/process";
import { Sectors } from "@/components/sections/sectors";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} · Webs y asistentes con IA para pymes` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[servicesListSchema(services), faqSchema(faqSection.items)]} />
      <Hero />
      <TrustBar />
      <Services />
      <Demo />
      <Process />
      <Sectors />
      <Pricing />
      <Testimonials />
      <Faq
        eyebrow={faqSection.eyebrow}
        title={faqSection.title}
        description={faqSection.description}
        items={faqSection.items}
      />
      <FinalCta />
    </>
  );
}
