"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Eyebrow, Flourish, Photo } from "@/components/ui";
import { img } from "@/data/portfolio";

const TEXT =
  "We believe a celebration is felt before it is seen. So we compose every setting like a still life — colour, texture, light and the soft movement of fabric — until the room holds the feeling of the moment you want to remember.";

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start - 0.08, start + 0.04], [0.14, 1]);
  const italic = ["felt", "still", "life", "feeling", "remember."].includes(word);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.24em] inline-block ${italic ? "italic text-cocoa" : ""}`}>
      {word}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const words = TEXT.split(" ");
  const yA = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const yB = useTransform(scrollYProgress, [0, 1], [-40, 90]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-linen py-32 md:py-48" aria-labelledby="manifesto-title">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-6 md:px-12 lg:grid-cols-[1fr_3fr]">
        <div className="lg:pt-4">
          <Eyebrow>Our philosophy</Eyebrow>
          <h2 id="manifesto-title" className="sr-only">Our philosophy</h2>
          <Flourish className="mt-10 hidden w-48 text-champagne lg:block" />
        </div>
        <p className="display max-w-[58rem] text-[clamp(2rem,4vw,3.9rem)] !leading-[1.08] text-espresso">
          {words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
        </p>
      </div>

      <motion.div style={{ y: yA }} className="pointer-events-none absolute -right-8 top-16 hidden w-[12vw] 2xl:block" aria-hidden>
        <Photo src={img("sage-bow-florals")} alt="" className="arch-mask aspect-[3/4] opacity-90 shadow-xl" sizes="15vw" />
      </motion.div>
      <motion.div style={{ y: yB }} className="pointer-events-none absolute -left-12 bottom-6 hidden w-[9vw] 2xl:block" aria-hidden>
        <Photo src={img("noir-disco-cake")} alt="" className="aspect-square rounded-full opacity-90 shadow-xl" sizes="11vw" />
      </motion.div>
    </section>
  );
}
