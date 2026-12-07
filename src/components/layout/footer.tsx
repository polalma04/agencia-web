import Link from "next/link";
import { getActiveSocials, getWhatsAppUrl, siteConfig } from "@/config/site";
import { footer, navigation } from "@/content/ui";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { socialIcons, WhatsAppIcon } from "@/components/ui/brand-icons";
import { CookieSettingsButton } from "./cookie-banner";
import { cn } from "@/lib/cn";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const socials = getActiveSocials();

  const linkClass =
    "inline-block py-1.5 whitespace-nowrap text-ink-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent hover:underline";

  return (
    <footer className="mt-[var(--section-gap-s)] bg-paper-2">
      <Container className="pt-[var(--section-gap-s)] pb-10">
        {/* La frase de cierre */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <p className="text-[length:var(--text-display-s)] leading-[1.04] font-semibold tracking-[-0.03em] text-balance text-ink lg:col-span-8">
            {siteConfig.slogan}
          </p>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:justify-end">
            <p className="text-ink-2">{footer.description}</p>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-3">
            <Link href="/" className="self-start rounded-pill">
              <Logo />
              <span className="sr-only">, {navigation.homeLabel}</span>
            </Link>
            <ul className="text-sm" aria-label={footer.contactTitle}>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className={linkClass}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneHref}`} className={cn(linkClass, "whitespace-nowrap")}>
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="py-1.5 text-muted">
                {siteConfig.contact.city}, {siteConfig.contact.hours}
              </li>
            </ul>
            <div>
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
                        className="press pill grid size-11 place-items-center text-ink-2 hover:text-accent"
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
                    className="press pill grid size-11 place-items-center text-ink-2 hover:text-accent"
                  >
                    <WhatsAppIcon size={17} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-3">
              <h2 className="text-sm font-medium text-muted">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Legal" && (
                  <li>
                    <CookieSettingsButton className={cn(linkClass, "text-left")}>{footer.cookieSettings}</CookieSettingsButton>
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-rule pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {footer.rights}
          </p>
          <p>{footer.madeWith}</p>
        </div>
      </Container>
    </footer>
  );
}
