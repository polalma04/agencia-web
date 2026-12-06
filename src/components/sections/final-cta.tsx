import { Check, Mail, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { finalCta } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { ContactForm } from "./contact-form";

export function ContactChannels() {
  const channels = [
    { href: getWhatsAppUrl(), label: finalCta.whatsappLabel, value: siteConfig.contact.phone, icon: <WhatsAppIcon size={18} />, external: true },
    { href: `mailto:${siteConfig.contact.email}`, label: finalCta.emailLabel, value: siteConfig.contact.email, icon: <Mail size={18} aria-hidden="true" /> },
    { href: `tel:${siteConfig.contact.phoneHref}`, label: finalCta.phoneLabel, value: siteConfig.contact.phone, icon: <Phone size={18} aria-hidden="true" /> },
  ];
  return (
    <ul className="grid gap-2">
      {channels.map((c) => (
        <li key={c.label}>
          <a
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="press group flex items-center gap-3 rounded-2xl p-3 hover:bg-white/[0.04]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] transition-colors group-hover:text-accent">
              {c.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{c.label}</span>
              <span className="block truncate text-sm text-muted">{c.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function FinalCta() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_30%_40%,black,transparent)]" />
        <div className="absolute top-0 left-0 h-[40rem] w-[40rem] -translate-x-1/3 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.18),transparent)]" />
      </div>
      <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="lg:pt-6">
          <Reveal>
            <Eyebrow>{finalCta.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contacto-title" className="mt-4 text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
              {finalCta.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{finalCta.description}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 grid gap-3">
              {finalCta.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-accent text-bg">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 max-w-sm">
            <p className="mb-2 px-3 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">{finalCta.contactTitle}</p>
            <ContactChannels />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
