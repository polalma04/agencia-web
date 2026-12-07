import { getWhatsAppUrl } from "@/config/site";
import { whatsappButton } from "@/content/ui";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

/** Botón flotante que abre WhatsApp con un mensaje predefinido. */
export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${whatsappButton.label} (se abre en una pestaña nueva)`}
      className="wa-float group fixed right-4 bottom-4 z-[60] flex items-center gap-3 rounded-pill transition-transform duration-[var(--dur-long)] ease-[var(--ease-out)] sm:right-6 sm:bottom-6"
    >
      <span
        aria-hidden="true"
        className="pill pointer-events-none hidden px-4 py-2 text-sm font-medium whitespace-nowrap text-ink opacity-0 transition-opacity duration-[var(--dur-short)] group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
      >
        {whatsappButton.tooltip}
      </span>
      <span className="press grid size-14 place-items-center rounded-pill bg-whatsapp text-accent-ink shadow-[0_8px_18px_-8px_var(--shade-3),inset_0_1px_0_var(--hi)]">
        <WhatsAppIcon size={26} />
      </span>
    </a>
  );
}
