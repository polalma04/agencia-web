"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Carga solo las funciones de animación necesarias (bundle más ligero). */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
