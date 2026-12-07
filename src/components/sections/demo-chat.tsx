"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { RotateCcw, SendHorizontal } from "lucide-react";
import { demoScripts, demoUi, type DemoScript } from "@/content/demo";
import { siteConfig } from "@/config/site";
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
export function DemoChat({ points = [] }: { points?: string[] }) {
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

  const lanes = ["var(--lane-2)", "var(--lane-3)", "var(--lane-4)", "var(--lane-1)"];

  return (
    <div className="sheet-lift grid overflow-hidden rounded-card lg:grid-cols-12">
      {/* Sectores: una pila de estuches; el elegido sale de la pila */}
      <div className="flex flex-col gap-8 border-b border-rule bg-paper-2 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
        <div role="group" aria-label={demoUi.sectorLabel} className="flex flex-col gap-2">
          <p className="mb-1 text-sm text-muted">{demoUi.sectorLabel}</p>
          {demoScripts.map((s, i) => {
            const active = s.id === scriptId;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => changeSector(s.id)}
                className={cn(
                  "group flex min-h-12 items-center gap-4 rounded-inner py-1 pr-4 text-left transition-[transform,background-color] duration-[var(--dur-short)] ease-[var(--ease-out)]",
                  active ? "translate-x-2 bg-sheet" : "hover:bg-paper-3",
                )}
              >
                <span
                  aria-hidden="true"
                  className="clip h-8 w-2 shrink-0"
                  style={{ "--c": lanes[i % lanes.length] } as React.CSSProperties}
                />
                <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                  <span className="font-medium text-ink">{s.label}</span>
                  <span className="truncate text-sm text-muted">{s.businessName}</span>
                </span>
              </button>
            );
          })}
        </div>
        {points.length > 0 && (
          <ul className="mt-auto grid gap-3 border-t border-rule pt-6 text-ink-2">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Conversación */}
      <div className="flex min-w-0 flex-col lg:col-span-8">
        <div className="flex items-center gap-3 border-b border-rule px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-ink">{script.businessName}</p>
            <p className="truncate text-sm text-muted">{demoUi.online}</p>
          </div>
          <button
            type="button"
            onClick={() => start(script)}
            aria-label={demoUi.restart}
            title={demoUi.restart}
            className="press grid size-11 place-items-center rounded-pill text-muted hover:bg-paper-2 hover:text-ink"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label={`Conversación con ${script.businessName}`}
          className="timegrid flex h-[26rem] flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-5 [--row:48px] sm:h-[30rem] sm:px-6"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <m.div
                key={msg.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "clip max-w-[85%] px-3.5 py-2.5 leading-relaxed whitespace-pre-line text-ink sm:max-w-[70%]",
                  msg.from === "bot" ? "mr-auto" : "ml-auto",
                )}
                style={{ "--c": msg.from === "bot" ? "var(--lane-2)" : "var(--lane-1)" } as React.CSSProperties}
              >
                <span className="sr-only">{msg.from === "bot" ? "Asistente: " : "Tú: "}</span>
                {msg.text}
              </m.div>
            ))}
          </AnimatePresence>

          {typing && (
            <div className="clip mr-auto flex gap-1 px-4 py-3.5" role="status" style={{ "--c": "var(--lane-2)" } as React.CSSProperties}>
              <span className="sr-only">{demoUi.typing}</span>
              {[0, 1, 2].map((d) => (
                <span key={d} aria-hidden="true" className="size-1.5 rounded-full bg-muted" style={{ opacity: 0.4 + d * 0.25 }} />
              ))}
            </div>
          )}

          {options.length > 0 && (
            <m.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 flex flex-wrap justify-end gap-2"
            >
              {options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => send(opt.label, opt.next)}
                  className="press pill min-h-11 px-4 text-[0.9375rem] font-medium text-accent hover:bg-paper-2"
                >
                  {opt.label}
                </button>
              ))}
            </m.div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-rule p-3 sm:p-4"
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
            className="h-12 min-w-0 flex-1 rounded-pill border border-muted bg-paper px-5 text-base text-ink outline-2 -outline-offset-3 outline-transparent placeholder:text-muted focus-visible:outline-focus"
          />
          <button
            type="submit"
            aria-label={demoUi.send}
            disabled={!input.trim() || typing}
            className="group rec size-12 disabled:cursor-not-allowed disabled:opacity-55"
          >
            <span className="rec__cap size-10">
              <SendHorizontal size={17} aria-hidden="true" />
            </span>
          </button>
        </form>
        <p className="border-t border-rule px-5 py-3 text-sm text-muted sm:px-6">
          {demoUi.poweredBy} <span className="font-medium text-ink-2">{siteConfig.name}</span>
        </p>
      </div>
    </div>
  );
}
