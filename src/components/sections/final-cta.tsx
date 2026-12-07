import { Mail, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { finalCta } from "@/content/home";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { ContactForm } from "./contact-form";

export function ContactChannels() {
  const channels = [
    { href: getWhatsAppUrl(), label: finalCta.whatsappLabel, value: siteConfig.contact.phone, icon: <WhatsAppIcon size={18} />, external: true },
    { href: `mailto:${siteConfig.contact.email}`, label: finalCta.emailLabel, value: siteConfig.contact.email, icon: <Mail size={18} aria-hidden="true" /> },
    { href: `tel:${siteConfig.contact.phoneHref}`, label: finalCta.phoneLabel, value: siteConfig.contact.phone, icon: <Phone size={18} aria-hidden="true" /> },
  ];
  return (
    <ul className="grid border-t border-rule">
      {channels.map((c) => (
        <li key={c.label} className="border-b border-rule">
          <a
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-16 items-center gap-4 rounded-inner px-1 py-3 transition-colors duration-[var(--dur-short)] hover:bg-paper-2"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-pill bg-paper-2 text-ink-2 transition-colors duration-[var(--dur-short)] group-hover:text-accent">
              {c.icon}
            </span>
            <span className="min-w-0">
              <span className="block font-medium text-ink">{c.label}</span>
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
    <section id="contacto" aria-labelledby="contacto-title" className="py-[var(--section-gap)]">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <h2 id="contacto-title">{finalCta.title}</h2>
          <p className="lead text-ink-2">{finalCta.description}</p>
          <ul className="grid gap-2 text-ink">
            {finalCta.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="mt-6">
            <p className="mb-3 text-sm text-muted">{finalCta.contactTitle}</p>
            <ContactChannels />
          </div>
        </div>
        <ContactForm className="lg:col-span-7" />
      </Container>
    </section>
  );
}
