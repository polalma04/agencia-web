import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Faq({
  eyebrow,
  title,
  description,
  items,
  id = "faq",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  items: { question: string; answer: string }[];
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          id={`${id}-title`}
          align="left"
          className="text-center lg:sticky lg:top-28 lg:self-start lg:text-left mx-auto lg:mx-0"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Reveal delay={0.1}>
          <Accordion items={items} />
        </Reveal>
      </Container>
    </section>
  );
}
