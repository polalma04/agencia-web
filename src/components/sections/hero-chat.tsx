"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { heroChat } from "@/content/home";
import { cn } from "@/lib/cn";

/**
 * La firma de la página: una conversación de WhatsApp colocada sobre una rejilla
 * de tiempo. Cada mensaje es un clip en su carril (cliente / asistente) y la
 * conversación termina como una cita reservada en el carril de la agenda.
 *
 * - Se muestra completa sin JavaScript y con `prefers-reduced-motion`.
 * - Se reproduce una sola vez al entrar en pantalla (sin bucle).
 */
export function HeroChat() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  /* Antes de cada mensaje del asistente hay un paso "escribiendo…". */
  const steps = useMemo(
    () =>
      heroChat.messages.flatMap((msg, i) =>
        msg.from === "bot"
          ? [{ count: i, typing: true }, { count: i + 1, typing: false }]
          : [{ count: i + 1, typing: false }],
      ),
    [],
  );
  const last = steps.length - 1;
  /* null = conversación completa (render del servidor y movimiento reducido). */
  const [step, setStep] = useState<number | null>(null);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (reduce || !inView) return;
    if (step === null) {
      if (played) return;
      const t = window.setTimeout(() => {
        setPlayed(true);
        setStep(-1);
      }, 0);
      return () => window.clearTimeout(t);
    }
    if (step >= last) return;
    const current = step === -1 ? null : steps[step];
    const delay = step === -1 ? 500 : current?.typing ? 1300 : 1100;
    const t = window.setTimeout(() => setStep(step + 1), delay);
    return () => window.clearTimeout(t);
  }, [step, inView, reduce, steps, last, played]);

  const total = heroChat.messages.length;
  const count = step === null ? total : step === -1 ? 0 : steps[step].count;
  const typing = step !== null && step >= 0 && steps[step].typing;
  const booked = count >= total;
  const { agenda } = heroChat;

  return (
    <div ref={ref} className="relative">
      <figure
        className="sheet-lift m-0 overflow-hidden rounded-card"
        aria-label="Ejemplo: una clienta pide cita por WhatsApp a las 22:47 y el asistente con IA se la confirma y la apunta en la agenda."
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-medium text-ink">{heroChat.contactName}</p>
            <p className="truncate text-sm text-muted" aria-live="polite">
              {typing ? "escribiendo…" : heroChat.contactStatus}
            </p>
          </div>
          <span className="rounded-pill bg-paper-2 px-3 py-1 text-sm text-ink-2">{heroChat.channel}</span>
        </div>

        {/* Conversación sobre la rejilla de tiempo */}
        <div className="timegrid grid grid-cols-[3.25rem_minmax(0,1fr)] [--row:44px] sm:grid-cols-[4rem_minmax(0,1fr)]">
          <ol className="contents" aria-label="Conversación">
            {heroChat.messages.map((msg, i) => {
              const shown = i < count;
              return (
                <li key={i} className="contents">
                  <span
                    className={cn(
                      "border-r border-rule pt-4 pl-3 font-code text-xs text-muted tabular transition-opacity duration-[var(--dur-short)] sm:pl-4",
                      !shown && "opacity-0",
                    )}
                  >
                    {msg.time}
                  </span>
                  <div className={cn("flex px-3 py-2 sm:px-5", msg.from === "bot" ? "justify-end" : "justify-start", i === 0 && "pt-4")}>
                    <m.p
                      initial={false}
                      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="clip max-w-[86%] px-3.5 py-2.5 text-[0.9375rem] leading-snug text-ink sm:max-w-[78%]"
                      style={{ "--c": msg.from === "bot" ? "var(--lane-2)" : "var(--lane-1)" } as React.CSSProperties}
                    >
                      <span className="mb-0.5 block text-xs font-medium text-ink-2">
                        {msg.from === "bot" ? "Asistente" : "Marta"}
                      </span>
                      {msg.text}
                    </m.p>
                  </div>
                </li>
              );
            })}
          </ol>
          <span className="border-r border-rule" />
          <div className="flex h-9 items-center justify-end px-5">
            <span
              className={cn(
                "flex gap-1 transition-opacity duration-[var(--dur-short)]",
                typing ? "opacity-100" : "opacity-0",
              )}
              aria-hidden="true"
            >
              {[0, 1, 2].map((d) => (
                <span key={d} className="size-1.5 rounded-full bg-muted" />
              ))}
            </span>
          </div>
        </div>

        {/* Carril de la agenda: el resultado de la conversación */}
        <div className="border-t border-rule px-5 pt-4 pb-5 sm:px-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-medium text-ink">{agenda.label}</p>
            <p
              className={cn(
                "text-sm text-accent transition-opacity duration-[var(--dur-long)]",
                booked ? "opacity-100" : "opacity-0",
              )}
            >
              {agenda.booked.note}
            </p>
          </div>
          <ol className="mt-3 grid grid-cols-9 gap-1" aria-label={agenda.label}>
            {agenda.hours.map((h, i) => {
              const isBooked = i === agenda.booked.index && booked;
              const isBusy = agenda.busy.includes(i);
              const isOffered = agenda.offered.includes(i);
              return (
                <li key={h} className="flex flex-col gap-1.5">
                  <span
                    className={cn(
                      "flex h-9 items-center justify-center rounded-[var(--radius-clip)] transition-[opacity,background-color] duration-[var(--dur-long)]",
                      isBooked || isBusy ? "clip" : "border border-dashed border-muted/50",
                      isOffered && !isBooked && "border-accent/60",
                    )}
                    style={
                      isBooked || isBusy
                        ? ({ "--c": isBooked ? "var(--lane-2)" : "var(--lane-1)" } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <span className="sr-only">
                      {isBooked ? agenda.booked.title : isBusy ? "Ocupado" : isOffered ? "Hueco ofrecido" : "Libre"}
                    </span>
                  </span>
                  <span className="font-code text-[0.6875rem] text-muted tabular">{h}:00</span>
                </li>
              );
            })}
          </ol>
          <p className={cn("mt-2 text-sm text-ink-2 transition-opacity duration-[var(--dur-long)]", booked ? "opacity-100" : "opacity-0")}>
            {agenda.booked.title}, {agenda.hours[agenda.booked.index]}:00
          </p>
        </div>
      </figure>
    </div>
  );
}
