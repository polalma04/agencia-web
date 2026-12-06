"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { CalendarCheck, CheckCheck, ChevronLeft, EllipsisVertical, Phone, Video, Zap } from "lucide-react";
import { heroChat } from "@/content/home";

/**
 * Móvil con una conversación de WhatsApp que se escribe sola.
 * - Se pausa cuando no está en pantalla.
 * - Con `prefers-reduced-motion` muestra la conversación completa, sin animar.
 */
export function HeroChat() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  /*
   * Secuencia de pasos: antes de cada mensaje del bot hay un paso "escribiendo…".
   * El estado es solo el índice del paso; lo demás se deriva.
   */
  const steps = useMemo(
    () =>
      heroChat.messages.flatMap((msg, i) =>
        msg.from === "bot"
          ? [{ count: i, typing: true }, { count: i + 1, typing: false }]
          : [{ count: i + 1, typing: false }],
      ),
    [],
  );
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (reduce || !inView) return;
    const isLast = step >= steps.length - 1;
    const current = steps[step];
    const delay = step === -1 ? 700 : isLast ? 4200 : current.typing ? 1500 : 1300;
    const timer = window.setTimeout(() => setStep(isLast ? -1 : step + 1), delay);
    return () => window.clearTimeout(timer);
  }, [step, inView, reduce, steps]);

  const total = heroChat.messages.length;
  const count = step === -1 ? 0 : steps[step].count;
  const typing = step === -1 ? false : steps[step].typing;

  const visible = reduce ? heroChat.messages : heroChat.messages.slice(0, count);
  const showSecondCard = reduce || count >= total;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[22rem] lg:max-w-[23.5rem]">
      {/* Halo de color detrás del móvil */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.35),transparent)] blur-2xl"
      />

      {/* Móvil */}
      <div
        role="img"
        aria-label="Ejemplo: un cliente pide cita por WhatsApp a las 22:47 y el asistente con IA la confirma al instante."
        className="relative rounded-[2.75rem] bg-[#1a1d2b] p-2.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_40px_80px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(0_0_0/0.6)]"
      >
        <div className="overflow-hidden rounded-[2.25rem] bg-[#0b141a]">
          {/* Barra de estado */}
          <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-white/80" aria-hidden="true">
            <span className="tabular">22:48</span>
            <span className="h-5 w-20 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <span className="h-2 w-3.5 rounded-sm border border-white/70" />
            </span>
          </div>

          {/* Cabecera del chat */}
          <div className="flex items-center gap-2.5 bg-[#1f2c34] px-3 py-2.5" aria-hidden="true">
            <ChevronLeft size={20} className="text-white/70" />
            <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#5fd3c6] to-[#2a8c82] text-xs font-bold text-white">
              CS
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{heroChat.contactName}</p>
              <p className="truncate text-[11px] text-[#8fd9a8]">{typing ? "escribiendo…" : heroChat.contactStatus}</p>
            </div>
            <Video size={18} className="text-white/70" />
            <Phone size={16} className="text-white/70" />
            <EllipsisVertical size={18} className="text-white/70" />
          </div>

          {/* Mensajes */}
          <div
            aria-hidden="true"
            className="flex h-[25rem] flex-col justify-end gap-2 bg-[#0b141a] bg-[radial-gradient(rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:14px_14px] px-3 py-4"
          >
            <div className="mx-auto mb-auto rounded-md bg-[#182229] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/60 uppercase">
              Hoy
            </div>
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((msg, i) => (
                <m.div
                  key={`${i}-${msg.text}`}
                  layout={!reduce}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  style={{ transformOrigin: msg.from === "bot" ? "bottom right" : "bottom left" }}
                  className={
                    msg.from === "bot"
                      ? "ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[#005c4b] px-3 py-2 text-[13px] leading-snug text-white"
                      : "mr-auto max-w-[82%] rounded-2xl rounded-bl-md bg-[#1f2c34] px-3 py-2 text-[13px] leading-snug text-white"
                  }
                >
                  {msg.text}
                  <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-white/55">
                    <span className="tabular">{msg.time}</span>
                    {msg.from === "bot" && <CheckCheck size={13} className="text-[#53bdeb]" />}
                  </span>
                </m.div>
              ))}
              {typing && (
                <m.div
                  key="typing"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="ml-auto flex gap-1 rounded-2xl rounded-br-md bg-[#005c4b] px-3.5 py-3"
                >
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="size-1.5 animate-blink rounded-full bg-white/80"
                      style={{ animationDelay: `${d * 160}ms` }}
                    />
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* Barra de escritura */}
          <div className="flex items-center gap-2 bg-[#0b141a] px-3 pb-4" aria-hidden="true">
            <div className="h-9 flex-1 rounded-full bg-[#1f2c34] px-4 text-[13px] leading-9 text-white/40">Mensaje</div>
            <span className="grid size-9 place-items-center rounded-full bg-[#00a884]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2z" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Tarjetas flotantes */}
      <div
        aria-hidden="true"
        className="absolute top-24 -left-6 hidden animate-float items-center gap-2.5 rounded-2xl bg-surface-2/90 py-2.5 pr-4 pl-2.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_20px_40px_-12px_rgb(0_0_0/0.7)] backdrop-blur-md sm:flex lg:-left-14"
      >
        <span className="grid size-8 place-items-center rounded-xl bg-accent text-bg">
          <Zap size={16} />
        </span>
        <span>
          <span className="block text-[11px] text-muted">{heroChat.floatingCards.response.label}</span>
          <span className="block font-display text-sm font-bold">{heroChat.floatingCards.response.value}</span>
        </span>
      </div>

      <AnimatePresence>
        {showSecondCard && (
          <m.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.2 } }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="absolute -right-3 bottom-24 flex items-center gap-2.5 rounded-2xl bg-surface-2/90 py-2.5 pr-4 pl-2.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_20px_40px_-12px_rgb(0_0_0/0.7)] backdrop-blur-md lg:-right-12"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-whatsapp text-bg">
              <CalendarCheck size={16} />
            </span>
            <span>
              <span className="block font-display text-sm font-bold">{heroChat.floatingCards.lead.label}</span>
              <span className="block text-[11px] text-muted">{heroChat.floatingCards.lead.value}</span>
            </span>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
