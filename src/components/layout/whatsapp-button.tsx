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
      className="wa-float group fixed right-4 bottom-4 z-[60] flex items-center gap-3 transition-transform duration-300 ease-out sm:right-6 sm:bottom-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none hidden translate-x-2 rounded-full bg-surface-2/95 px-4 py-2 text-sm font-medium whitespace-nowrap text-fg opacity-0 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_10px_30px_-10px_rgb(0_0_0/0.7)] backdrop-blur transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        {whatsappButton.tooltip}
      </span>
      <span className="press relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_rgb(37_211_102/0.55),inset_0_1px_0_rgb(255_255_255/0.3)] group-hover:scale-105 group-active:scale-95">
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.6s] [animation-iteration-count:3] motion-reduce:hidden" aria-hidden="true" />
        <WhatsAppIcon size={28} className="relative" />
      </span>
    </a>
  );
}
