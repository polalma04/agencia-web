"use client";

import { useId, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type Item = { question: string; answer: string };

/** Acordeón accesible (botones con aria-expanded + regiones). */
export function Accordion({ items, className }: { items: Item[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <div className={cn("divide-y divide-line rounded-3xl card-surface px-5 sm:px-8", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-b-${i}`;
        const panelId = `${baseId}-p-${i}`;
        return (
          <div key={item.question}>
            <h3 className="font-sans text-base tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left font-medium text-fg transition-colors duration-150 hover:text-white sm:py-6"
              >
                <span className="text-[0.975rem] sm:text-base">{item.question}</span>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.05] text-muted transition-[transform,background-color,color] duration-200 ease-out group-hover:text-fg",
                    isOpen && "rotate-45 bg-accent-soft text-accent group-hover:text-accent",
                  )}
                  aria-hidden="true"
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.645, 0.045, 0.355, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pr-10 pb-6 leading-relaxed text-muted">{item.answer}</p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
