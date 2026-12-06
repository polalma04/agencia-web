"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { sectorsSection } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

/** Pestañas accesibles (flechas izquierda/derecha, Inicio, Fin). */
export function Sectors() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const list = sectorsSection.sectors;
  const sector = list[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % list.length;
    else if (e.key === "ArrowLeft") next = (active - 1 + list.length) % list.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = list.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="sectores" aria-labelledby="sectores-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="sectores-title"
          eyebrow={sectorsSection.eyebrow}
          title={sectorsSection.title}
          description={sectorsSection.description}
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Sectores"
            onKeyDown={onKeyDown}
            className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-3xl bg-white/[0.04] p-1.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] sm:flex sm:w-fit sm:max-w-full sm:rounded-full"
          >
            {list.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                id={`tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`panel-${s.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "relative flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-200 sm:px-5",
                  i === active ? "text-bg" : "text-muted hover:text-fg",
                )}
              >
                {i === active && (
                  <m.span
                    layoutId="sector-pill"
                    transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0.15 }}
                    className="absolute inset-0 rounded-full bg-fg"
                    aria-hidden="true"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon name={s.icon} size={16} />
                  {s.label}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={sector.id}
                id={`panel-${sector.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${sector.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="grid gap-4 rounded-[2rem] card-surface p-4 sm:p-5 lg:grid-cols-[1fr_1.2fr]"
              >
                <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-accent/[0.14] via-surface-2 to-surface-2 p-6 sm:p-8">
                  <div aria-hidden="true" className="absolute -right-6 -bottom-6 text-accent/10">
                    <Icon name={sector.icon} size={180} strokeWidth={1.2} />
                  </div>
                  <div className="relative">
                    <h3 className="text-2xl font-bold sm:text-3xl">{sector.title}</h3>
                    <p className="mt-4 text-lg leading-snug text-fg/85 italic">{sector.quote}</p>
                  </div>
                  <div className="relative mt-10">
                    <p className="font-display text-5xl font-extrabold tracking-tight text-accent">{sector.metric.value}</p>
                    <p className="mt-1 text-sm text-muted">
                      {sector.metric.label}
                      <span className="text-subtle"> · {sectorsSection.metricNote}</span>
                    </p>
                  </div>
                </div>
                <div className="p-2 sm:p-4">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">Tu asistente se encarga de</p>
                  <ul className="mt-5 grid gap-3">
                    {sector.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-3 rounded-2xl bg-white/[0.025] p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-bg">
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{task}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted">Canales:</span>
                    {sector.channels.map((c) => (
                      <span key={c} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs font-medium text-fg">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
