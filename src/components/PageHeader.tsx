"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Eyebrow, Flourish, Lines } from "./ui";

export default function PageHeader({
  eyebrow, lines, intro, aside, dark,
}: { eyebrow: string; lines: ReactNode[]; intro?: ReactNode; aside?: ReactNode; dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <section className={`relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52 ${dark ? "noir-wash text-cream" : "parchment-wash"}`}>
      <div aria-hidden className={`arch-lines pointer-events-none absolute -right-[20%] top-[10%] h-[140%] w-[70%] rounded-t-full opacity-40 max-md:hidden ${dark ? "text-champagne" : "text-sand"}`} />
      <div className="relative mx-auto grid max-w-[1500px] items-end gap-12 px-6 md:px-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <motion.div initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            <Eyebrow light={dark}>{eyebrow}</Eyebrow>
          </motion.div>
          <Lines as="h1" animateNow className="display mt-8 text-[clamp(3.2rem,9vw,9rem)]" lines={lines} />
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:pb-4"
        >
          {intro && <div className={`max-w-md text-[0.98rem] leading-[1.85] ${dark ? "text-cream/70" : "text-cocoa"}`}>{intro}</div>}
          {aside}
        </motion.div>
      </div>
      <Flourish className={`absolute -bottom-12 left-0 opacity-60 w-[70vw] max-w-[900px] ${dark ? "text-champagne/50" : "text-champagne"}`} />
    </section>
  );
}
