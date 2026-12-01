"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { works, img } from "@/data/portfolio";
import { Button, Eyebrow, Lines, Photo } from "@/components/ui";

const PICK = ["noir-room", "sage-bow", "blush-bow", "ivory-drape", "noir-centrepiece", "noir-yellow"];

export default function PortfolioPreview() {
  const items = PICK.map((id) => works.find((w) => w.id === id)!);
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 20 });
  const sy = useSpring(y, { stiffness: 140, damping: 20 });

  return (
    <section className="relative bg-cream py-28 md:py-40" aria-labelledby="pp-title">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <Lines as="h2" className="display mt-6 text-[clamp(2.8rem,6vw,5.8rem)]" lines={["Recent", <><em>celebrations.</em></>]} />
            <span id="pp-title" className="sr-only">Recent celebrations</span>
          </div>
          <Button href="/portfolio" variant="ghost" cursor="Gallery">View the gallery</Button>
        </div>

        {/* Desktop: hover list with floating preview */}
        <div
          className="relative hidden md:block"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
          onPointerLeave={() => setHover(null)}
        >
          <ul>
            {items.map((w, i) => (
              <li key={w.id}>
                <Link
                  href="/portfolio"
                  data-cursor="View"
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className={`group grid grid-cols-[4rem_1fr_auto] items-baseline gap-6 border-t border-espresso/12 py-7 transition-[opacity,padding] duration-500 ${hover !== null && hover !== i ? "opacity-30" : ""}`}
                >
                  <span className="eyebrow text-gold">0{i + 1}</span>
                  <span className="display text-[clamp(2rem,3.6vw,3.6rem)] leading-none transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-5">
                    {w.title}
                  </span>
                  <span className="eyebrow text-taupe">{w.palette}</span>
                </Link>
              </li>
            ))}
          </ul>
          <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-10">
            <AnimatePresence>
              {hover !== null && (
                <motion.div
                  key={hover}
                  initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="arch-mask absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-2xl"
                  style={{ width: 300, height: 380, left: 160, top: -40 }}
                >
                  <img src={img(items[hover].file, "sm")} alt="" className="h-full w-full object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile: swipeable cards */}
        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 md:hidden">
          {items.map((w) => (
            <Link key={w.id} href="/portfolio" className="w-[72vw] shrink-0 snap-center">
              <Photo src={img(w.file)} alt={w.alt} className="arch-mask aspect-[3/4]" sizes="72vw" />
              <p className="display mt-4 text-2xl">{w.title}</p>
              <p className="eyebrow mt-1 !text-[0.58rem] text-taupe">{w.palette}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
