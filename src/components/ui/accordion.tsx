"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type Item = { question: string; answer: string };

/**
 * Acordeón accesible (botones con aria-expanded + regiones).
 * Las respuestas están siempre en el HTML; se muestran u ocultan sin animar la altura.
 */
export function Accordion({ items, className }: { items: Item[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={cn("border-t border-rule", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-b-${i}`;
        const panelId = `${baseId}-p-${i}`;
        return (
          <div key={item.question} className="border-b border-rule">
            <h3 className="text-[length:var(--text-lg)] leading-snug tracking-[-0.01em]">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-12 w-full items-center justify-between gap-6 py-2 text-left font-medium text-ink transition-colors duration-[var(--dur-short)] hover:text-accent"
              >
                <span>{item.question}</span>
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-pill bg-paper-2 text-ink-2 transition-transform duration-[var(--dur-short)] ease-[var(--ease-in-out)]",
                    isOpen && "rotate-45",
                  )}
                  aria-hidden="true"
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="max-w-[62ch] pr-12 pb-7 text-ink-2">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
