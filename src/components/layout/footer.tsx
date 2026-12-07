import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getActiveSocials, getWhatsAppUrl, siteConfig } from "@/config/site";
import { footer, navigation } from "@/content/ui";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { socialIcons, WhatsAppIcon } from "@/components/ui/brand-icons";
import { CookieSettingsButton } from "./cookie-banner";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const socials = getActiveSocials();

  return (
    <footer className="relative border-t border-white/[0.06] bg-bg-deep">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.6fr] lg:gap-16">
          <div className="max-w-sm">
            <Link href="/" className="inline-block rounded-xl">
              <Logo id="logo-footer" />
              <span className="sr-only">, {navigation.homeLabel}</span>
            </Link>
            <p className="mt-5 font-display text-lg leading-snug font-semibold text-fg">{siteConfig.slogan}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{footer.description}</p>

            <ul className="mt-6 space-y-1 text-sm" aria-label={footer.contactTitle}>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2.5 py-1.5 text-muted transition-colors hover:text-fg">
                  <Mail size={15} aria-hidden="true" className="shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="inline-flex items-center gap-2.5 py-1.5 whitespace-nowrap text-muted transition-colors hover:text-fg">
                  <Phone size={15} aria-hidden="true" className="shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 py-1.5 text-muted">
                <MapPin size={15} aria-hidden="true" className="shrink-0" />
                {siteConfig.contact.city} · {siteConfig.contact.hours}
              </li>
            </ul>

            <div className="mt-6">
                <p className="sr-only">{footer.socialTitle}</p>
                <ul className="flex gap-2">
                  {socials.map(({ network, url }) => {
                    const { Icon, label } = socialIcons[network];
                    return (
                      <li key={network}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${label} (se abre en una pestaña nueva)`}
                          className="press grid size-10 place-items-center rounded-full bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] hover:bg-white/[0.08] hover:text-fg"
                        >
                          <Icon size={17} />
                        </a>
                      </li>
                    );
                  })}
                  <li>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp (se abre en una pestaña nueva)"
                      className="press grid size-10 place-items-center rounded-full bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] hover:bg-white/[0.08] hover:text-fg"
                    >
                      <WhatsAppIcon size={17} />
                    </a>
                  </li>
                </ul>
              </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-subtle uppercase">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-sm text-muted transition-colors duration-150 hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === "Legal" && (
                    <li>
                      <CookieSettingsButton className="inline-block py-1.5 text-left text-sm text-muted transition-colors duration-150 hover:text-fg">
                        {footer.cookieSettings}
                      </CookieSettingsButton>
                    </li>
                  )}
                </ul>
              </nav>
            ))}

          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {footer.rights}
          </p>
          <p>{footer.madeWith}</p>
        </div>
      </Container>

      {/* Marca gigante decorativa: el SVG ajusta el nombre al ancho, sea cual sea su longitud */}
      <div aria-hidden="true" className="pointer-events-none mx-auto max-w-[90rem] px-4 select-none">
        <svg viewBox="0 0 1000 130" className="block w-full" preserveAspectRatio="xMidYMax meet">
          <text
            x="500"
            y="128"
            textAnchor="middle"
            textLength="990"
            lengthAdjust="spacingAndGlyphs"
            fontSize="150"
            fontWeight="800"
            fill="rgb(255 255 255 / 0.03)"
            style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif", letterSpacing: "-0.04em" }}
          >
            {siteConfig.name}
          </text>
        </svg>
      </div>
    </footer>
  );
}
