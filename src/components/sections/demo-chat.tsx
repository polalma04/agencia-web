"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { RotateCcw, SendHorizontal } from "lucide-react";
import { demoScripts, demoUi, type DemoScript } from "@/content/demo";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

type Msg = { id: number; from: "bot" | "user"; text: string };

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function matchNode(script: DemoScript, text: string) {
  const t = normalize(text);
  const hit = script.keywords.find((k) => k.words.some((w) => t.includes(normalize(w))));
  return hit?.next ?? script.fallback;
}

/** Widget de chat simulado con respuestas predefinidas (sin IA real). */
export function DemoChat() {
  const reduce = useReducedMotion();
  const [scriptId, setScriptId] = useState(demoScripts[0].id);
  const script = demoScripts.find((s) => s.id === scriptId)!;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [options, setOptions] = useState<{ label: string; next: string }[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  /** El bot escribe los mensajes de un nodo uno a uno. */
  const playNode = useCallback(
    (s: DemoScript, nodeId: string) => {
      const node = s.nodes[nodeId] ?? s.nodes[s.fallback];
      let delay = 0;
      node.messages.forEach((text, i) => {
        const typingTime = reduce ? 0 : Math.min(450 + text.length * 12, 1300);
        timers.current.push(window.setTimeout(() => setTyping(true), delay));
        delay += typingTime;
        timers.current.push(
          window.setTimeout(() => {
            setTyping(false);
            setMessages((prev) => [...prev, { id: ++idRef.current, from: "bot", text }]);
            if (i === node.messages.length - 1) setOptions(node.options ?? []);
          }, delay),
        );
        delay += reduce ? 0 : 250;
      });
    },
    [reduce],
  );

  const start = useCallback(
    (s: DemoScript) => {
      clearTimers();
      setMessages([]);
      setOptions([]);
      setTyping(false);
      playNode(s, s.start);
    },
    [playNode],
  );

  // Primer saludo al montar
  useEffect(() => {
    playNode(demoScripts[0], demoScripts[0].start);
    return clearTimers;
  }, [playNode]);

  const changeSector = (id: string) => {
    if (id === scriptId) return;
    setScriptId(id);
    start(demoScripts.find((s) => s.id === id)!);
  };

  // Mantener el scroll del chat abajo (sin mover la página)
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, options, reduce]);

  const send = (text: string, next?: string) => {
    if (!text.trim() || typing) return;
    setMessages((prev) => [...prev, { id: ++idRef.current, from: "user", text: text.trim() }]);
    setOptions([]);
    const target = next ?? matchNode(script, text);
    timers.current.push(window.setTimeout(() => playNode(script, target), reduce ? 0 : 350));
  };

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_74/0.18),transparent)] blur-2xl"
      />

      {/* Selector de sector */}
      <div role="group" aria-label={demoUi.sectorLabel} className="mb-4 flex flex-wrap justify-center gap-2 lg:justify-start">
        {demoScripts.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === scriptId}
            onClick={() => changeSector(s.id)}
            className={cn(
              "press flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium",
              s.id === scriptId
                ? "bg-fg text-bg"
                : "bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] hover:text-fg",
            )}
          >
            <Icon name={s.icon} size={16} />
            {s.label}
          </button>
        ))}
      </div>

      {/* Ventana de chat */}
      <div className="overflow-hidden rounded-[1.75rem] bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_30px_70px_-20px_rgb(0_0_0/0.8)]">
        {/* Cabecera */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] bg-surface-2/70 px-4 py-3.5 sm:px-5">
          <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent to-amber text-bg">
            <Icon name={script.icon} size={18} />
            <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-whatsapp ring-2 ring-surface-2" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{script.businessName}</p>
            <p className="truncate text-xs text-muted">{demoUi.online}</p>
          </div>
          <button
            type="button"
            onClick={() => start(script)}
            aria-label={demoUi.restart}
            title={demoUi.restart}
            className="press grid size-10 place-items-center rounded-full text-muted hover:bg-white/[0.06] hover:text-fg"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>
        </div>

        {/* Mensajes */}
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label={`Conversación con ${script.businessName}`}
          className="flex h-[23rem] flex-col gap-2.5 overflow-y-auto overscroll-contain px-4 py-5 sm:h-[25rem] sm:px-5"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <m.div
                key={msg.id}
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
                style={{ transformOrigin: msg.from === "bot" ? "bottom left" : "bottom right" }}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                  msg.from === "bot"
                    ? "mr-auto rounded-bl-md bg-surface-2 text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]"
                    : "ml-auto rounded-br-md bg-accent font-medium text-bg",
                )}
              >
                <span className="sr-only">{msg.from === "bot" ? "Asistente: " : "Tú: "}</span>
                {msg.text}
              </m.div>
            ))}
          </AnimatePresence>

          {typing && (
            <div className="mr-auto flex gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3.5" role="status">
              <span className="sr-only">{demoUi.typing}</span>
              {[0, 1, 2].map((d) => (
                <span key={d} aria-hidden="true" className="size-1.5 animate-blink rounded-full bg-muted" style={{ animationDelay: `${d * 160}ms` }} />
              ))}
            </div>
          )}

          {options.length > 0 && (
            <m.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="mt-1 flex flex-wrap justify-end gap-2"
            >
              {options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => send(opt.label, opt.next)}
                  className="press rounded-full bg-accent-soft px-3.5 py-2 text-sm font-medium text-accent shadow-[inset_0_0_0_1px_rgb(255_107_74/0.35)] hover:bg-accent hover:text-bg"
                >
                  {opt.label}
                </button>
              ))}
            </m.div>
          )}
        </div>

        {/* Entrada de texto */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-white/[0.06] p-3"
        >
          <label htmlFor="demo-input" className="sr-only">
            {demoUi.inputPlaceholder}
          </label>
          <input
            id="demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={demoUi.inputPlaceholder}
            autoComplete="off"
            maxLength={200}
            className="h-11 min-w-0 flex-1 rounded-full bg-white/[0.04] px-4 text-[16px] text-fg placeholder:text-subtle focus:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:text-sm"
          />
          <button
            type="submit"
            aria-label={demoUi.send}
            disabled={!input.trim() || typing}
            className="press grid size-11 shrink-0 place-items-center rounded-full bg-accent text-bg hover:bg-accent-hover disabled:opacity-40"
          >
            <SendHorizontal size={18} aria-hidden="true" />
          </button>
        </form>
      </div>
      <p className="mt-3 text-center text-xs text-subtle lg:text-left">
        {demoUi.poweredBy} <span className="font-semibold text-muted">{siteConfig.name}</span>
      </p>
    </div>
  );
}
