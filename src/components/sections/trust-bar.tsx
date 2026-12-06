"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { trustBar } from "@/content/home";
import { Container } from "@/components/ui/container";

const format = (n: number) => new Intl.NumberFormat("es-ES").format(Math.round(n));

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(format(value));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setDisplay(format(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular">
      {display}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function TrustBar() {
  return (
    <section aria-label="Cifras" className="relative border-y border-white/[0.06] bg-bg-deep/60">
      <Container className="py-10 sm:py-12">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {trustBar.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse text-center lg:border-l lg:border-white/[0.06] lg:first:border-l-0">
              <dt className="mt-1.5 text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
        {trustBar.provisional && (
          <p className="mt-6 text-center font-mono text-[11px] tracking-wide text-subtle uppercase">
            * {trustBar.provisionalNote}
          </p>
        )}
      </Container>
    </section>
  );
}
