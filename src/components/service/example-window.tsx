import { AudioLines, CheckCheck, Globe, Phone } from "lucide-react";
import type { Service } from "@/content/services";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/cn";

/** Ventana de ejemplo que imita el canal del servicio (web, WhatsApp, llamada…). */
export function ExampleWindow({ example }: { example: Service["example"] }) {
  const { channel, context, lines } = example;
  const isVoice = channel === "voice";
  const isWa = channel === "whatsapp" || channel === "instagram";

  const header = {
    browser: { icon: <Globe size={15} aria-hidden="true" />, label: context },
    web: { icon: <Globe size={15} aria-hidden="true" />, label: context },
    whatsapp: { icon: <WhatsAppIcon size={15} />, label: context },
    instagram: { icon: <InstagramIcon size={15} />, label: context },
    voice: { icon: <Phone size={15} aria-hidden="true" />, label: context },
  }[channel];

  return (
    <figure className="overflow-hidden rounded-[1.75rem] bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_30px_70px_-20px_rgb(0_0_0/0.8)]">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-surface-2/70 px-5 py-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <figcaption className="flex min-w-0 flex-1 items-center justify-center gap-2 truncate text-xs font-medium text-muted">
          {header.icon}
          <span className="truncate">{header.label}</span>
        </figcaption>
        {isVoice && (
          <span className="flex items-center gap-1.5 rounded-full bg-whatsapp/10 px-2.5 py-1 font-mono text-[10px] text-whatsapp uppercase">
            <span className="size-1.5 animate-pulse rounded-full bg-whatsapp" aria-hidden="true" />
            En curso
          </span>
        )}
      </div>

      <div className={cn("flex flex-col gap-3 p-5 sm:p-6", isWa && "bg-[#0b141a]")}>
        {lines.map((line, i) => {
          const fromBusiness = line.from === "bot";
          if (isVoice) {
            return (
              <div key={i} className={cn("flex items-start gap-3", !fromBusiness && "flex-row-reverse text-right")}>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold",
                    fromBusiness ? "bg-accent text-bg" : "bg-white/10 text-fg",
                  )}
                  aria-hidden="true"
                >
                  {fromBusiness ? <AudioLines size={15} /> : "C"}
                </span>
                <p className="max-w-[85%] text-[0.95rem] leading-relaxed">
                  <span className="block font-mono text-[10px] tracking-wider text-subtle uppercase">
                    {fromBusiness ? "Agente IA" : "Cliente"}
                  </span>
                  <span className={fromBusiness ? "text-fg" : "text-fg/80"}>{line.text}</span>
                </p>
              </div>
            );
          }
          return (
            <p
              key={i}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                isWa
                  ? fromBusiness
                    ? "ml-auto rounded-br-md bg-[#005c4b] text-white"
                    : "mr-auto rounded-bl-md bg-[#1f2c34] text-white"
                  : fromBusiness
                    ? "mr-auto rounded-bl-md bg-surface-2 text-fg"
                    : "ml-auto rounded-br-md bg-accent font-medium text-bg",
              )}
            >
              <span className="sr-only">{fromBusiness ? "Negocio: " : "Cliente: "}</span>
              {line.text}
              {isWa && fromBusiness && (
                <CheckCheck size={13} className="ml-1.5 inline text-[#53bdeb]" aria-hidden="true" />
              )}
            </p>
          );
        })}
      </div>
    </figure>
  );
}
