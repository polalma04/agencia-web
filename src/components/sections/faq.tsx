import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";

export function Faq({
  title,
  description,
  items,
  id = "faq",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: { question: string; answer: string }[];
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-[var(--section-gap)]">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 id={`${id}-title`}>{title}</h2>
          {description && <p className="text-ink-2">{description}</p>}
        </div>
        <Accordion items={items} className="lg:col-span-8" />
      </Container>
    </section>
  );
}
