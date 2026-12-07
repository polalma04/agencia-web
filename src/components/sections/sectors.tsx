"use client";

import { useRef, useState } from "react";
import { sectorsSection } from "@/content/home";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

/*
 * Selector por sector. Las citas y los porcentajes de ejemplo de cada sector
 * siguen en src/content/home.ts, pero no se muestran: no son datos reales.
 */
export function Sectors() {
  const [active, setActive] = useState(0);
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
    <section id="sectores" aria-labelledby="sectores-title" className="bg-paper-2 py-[var(--section-gap-s)]">
      <Container>
        <div className="flex flex-col gap-4">
          <h2 id="sectores-title">{sectorsSection.title}</h2>
          <p className="lead text-ink-2">{sectorsSection.description}</p>
        </div>

        <div
          role="tablist"
          aria-label="Sectores"
          onKeyDown={onKeyDown}
          className="mt-12 grid grid-cols-2 gap-1 rounded-card bg-paper-3 p-1 sm:inline-grid sm:grid-cols-4 sm:rounded-pill"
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
                "min-h-11 rounded-pill px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-[var(--dur-short)]",
                i === active ? "pill text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          key={sector.id}
          id={`panel-${sector.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${sector.id}`}
          tabIndex={0}
          className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8"
        >
          <div className="flex flex-col gap-6 lg:col-span-5">
            <h3 className="text-[length:var(--text-2xl)] leading-[1.1]">{sector.title}</h3>
            <dl className="flex flex-col gap-2">
              <dt className="text-sm text-muted">Canales</dt>
              <dd className="m-0 flex flex-wrap gap-2">
                {sector.channels.map((c) => (
                  <span key={c} className="rounded-pill bg-sheet px-3 py-1 text-sm text-ink-2">
                    {c}
                  </span>
                ))}
              </dd>
            </dl>
          </div>
          <ul className="border-t border-rule lg:col-span-7">
            {sector.tasks.map((task, i) => (
              <li key={task} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b border-rule py-5 text-lg text-ink">
                <span className="text-sm leading-7 text-muted tabular">{i + 1}</span>
                {task}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
