"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { byId, img } from "@/data/portfolio";
import { Button, Eyebrow } from "@/components/ui";

export const PALETTES = [
  { name: "Onyx & Chrome", mood: "Glamorous · After dark · Disco", swatches: ["#121011", "#2b2a2c", "#bfbcb8", "#eceae6"], bg: "#151213", fg: "#f1ece6", work: "noir-backdrop",
    text: "Matte black and mirror-bright chrome, shimmer walls and disco balls. A palette for milestone birthdays and evenings that run late." },
  { name: "Sage & Gold", mood: "Fresh · Calm · Timeless", swatches: ["#7f8f7b", "#a9b6a2", "#d4b77f", "#f7f4ee"], bg: "#dfe3d6", fg: "#26301f", work: "sage-garland",
    text: "Soft botanical sage lifted with warm chrome gold and crisp white. Gentle enough for a baby celebration, elegant enough for an engagement." },
  { name: "Blush & Rose Gold", mood: "Romantic · Soft · Feminine", swatches: ["#f1cfc6", "#e7b6a7", "#c48b6d", "#fbf2ee"], bg: "#f4e1da", fg: "#4b2a24", work: "blush-bow",
    text: "Powdery blush and rose-gold chrome with velvet bows and dusty roses — dreamy, romantic and endlessly photogenic." },
  { name: "Ivory & Cocoa", mood: "Earthy · Refined · Warm", swatches: ["#f4ede3", "#d8c3a5", "#7a5236", "#4a2b22"], bg: "#efe5d7", fg: "#3a2519", work: "ivory-drape",
    text: "Ivory drape against cocoa, caramel and burgundy blooms with pampas and palm. Quietly luxurious, beautifully grounded." },
  { name: "Sunbeam & Onyx", mood: "Bold · Playful · Graphic", swatches: ["#f5d531", "#ffe979", "#141414", "#ffffff"], bg: "#f6efcf", fg: "#1a1708", work: "noir-yellow",
    text: "High-contrast sunshine yellow and onyx with a braided white garland — confident, joyful and made for a themed birthday." },
];

export default function ColourStory() {
  const [i, setI] = useState(0);
  const p = PALETTES[i];
  const w = byId(p.work);
  return (
    <motion.section
      animate={{ backgroundColor: p.bg, color: p.fg }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-28 md:py-40"
      aria-labelledby="colour-title"
    >
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-6 md:px-12 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <div>
          <Eyebrow light={i === 0}>The colour story</Eyebrow>
          <h2 id="colour-title" className="display mt-6 text-[clamp(2.6rem,5.5vw,5.4rem)]">
            Find your <em>palette.</em>
          </h2>
          <p className="mt-6 max-w-md text-[0.95rem] leading-[1.8] opacity-75">
            Every celebration starts with colour. Explore palettes from the studio&apos;s own work — or bring one of your own.
          </p>

          <div role="tablist" aria-label="Colour palettes" className="mt-12 flex flex-col">
            {PALETTES.map((pal, idx) => (
              <button
                key={pal.name}
                role="tab"
                aria-selected={idx === i}
                aria-controls="palette-panel"
                onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setI(idx)}
                onFocus={() => setI(idx)}
                onClick={() => setI(idx)}
                data-cursor="Explore"
                className={`group flex items-center gap-5 border-t py-4 text-left transition-opacity duration-500 ${idx === i ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
                style={{ borderColor: "color-mix(in oklab, currentColor 18%, transparent)" }}
              >
                <span className="flex -space-x-2">
                  {pal.swatches.map((c) => (
                    <span key={c} className="h-7 w-7 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)] transition-transform duration-500 group-hover:-translate-y-1" style={{ background: c }} />
                  ))}
                </span>
                <span className="display text-[1.75rem] leading-none">{pal.name}</span>
                <span className="eyebrow ml-auto hidden !text-[0.58rem] opacity-70 md:block">{pal.mood}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="palette-panel" role="tabpanel" aria-live="polite" className="relative">
          <div className="relative aspect-[4/5] w-full">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={p.name}
                className="arch-mask absolute inset-0 overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,.45)]"
                initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.04 }}
                animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
              >
                <img src={img(w.file)} alt={w.alt} className="h-full w-full object-cover" loading="lazy" />
              </motion.div>
            </AnimatePresence>
            {/* floating swatch chips */}
            <div className="absolute -left-4 bottom-10 flex flex-col gap-3 md:-left-10">
              {p.swatches.map((c, k) => (
                <motion.span
                  key={p.name + c}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + k * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 rounded-full bg-white/80 py-1.5 pl-1.5 pr-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink shadow-lg backdrop-blur"
                >
                  <span className="h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.1)]" style={{ background: c }} />
                  {c}
                </motion.span>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={p.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6 }} className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-sm font-display text-xl italic leading-snug">{p.text}</p>
              <Button href={`/book?palette=${encodeURIComponent(p.name)}`} variant="ghost" dark={i === 0} cursor="Begin" className="shrink-0">Use this palette</Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
