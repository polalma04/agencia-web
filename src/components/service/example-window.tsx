import type { Service } from "@/content/services";
import { cn } from "@/lib/cn";

const channelLabel: Record<Service["example"]["channel"], string> = {
  web: "Chat de la web",
  browser: "Web",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  voice: "Llamada",
};

/**
 * Ejemplo de conversación del servicio, sobre la rejilla: cada intervención es
 * un clip en su carril (negocio / cliente). No imita ninguna ventana de sistema.
 */
export function ExampleWindow({ example }: { example: Service["example"] }) {
  const { channel, context, lines } = example;
  const isVoice = channel === "voice";

  return (
    <figure className="sheet-lift m-0 overflow-hidden rounded-card">
      <figcaption className="flex items-center justify-between gap-4 border-b border-rule px-5 py-4 sm:px-6">
        <span className="min-w-0 truncate font-medium text-ink">{context}</span>
        <span className="shrink-0 rounded-pill bg-paper-2 px-3 py-1 text-sm text-ink-2">{channelLabel[channel]}</span>
      </figcaption>
      <div className="timegrid flex flex-col gap-3 px-4 py-6 [--row:48px] sm:px-6">
        {lines.map((line, i) => {
          const fromBusiness = line.from === "bot";
          return (
            <p
              key={i}
              className={cn(
                "clip max-w-[85%] px-3.5 py-2.5 leading-relaxed text-ink sm:max-w-[75%]",
                fromBusiness ? "mr-auto" : "ml-auto",
              )}
              style={{ "--c": fromBusiness ? "var(--lane-2)" : "var(--lane-1)" } as React.CSSProperties}
            >
              <span className="mb-0.5 block text-xs font-medium text-ink-2">
                {fromBusiness ? (isVoice ? "Agente de voz" : "Asistente") : "Cliente"}
              </span>
              {line.text}
            </p>
          );
        })}
      </div>
    </figure>
  );
}
