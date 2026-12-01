"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, Lines } from "@/components/ui";

function AutoVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}

export default function Reel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const b = useTransform(scrollYProgress, [0, 1], [-30, 120]);

  return (
    <section ref={ref} className="noir-wash relative overflow-hidden py-28 text-cream md:py-40" aria-labelledby="reel-title">
      <div aria-hidden className="arch-lines pointer-events-none absolute left-1/2 top-[30%] h-[110%] w-[120%] -translate-x-1/2 rounded-t-full text-champagne opacity-20" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow light>In motion</Eyebrow>
          <Lines as="h2" className="display mt-6 text-[clamp(2.8rem,6vw,5.6rem)]" lines={["Step inside", <>the <em className="text-champagne">celebration.</em></>]} />
          <span id="reel-title" className="sr-only">In motion</span>
          <p className="mt-8 max-w-md text-[0.95rem] leading-[1.8] text-cream/65">
            Photos capture the details; film captures the feeling. Two recent celebrations from the studio — the Noir Disco after dark, and a dreamy Blush Bow setting.
          </p>
        </div>
        <div className="relative flex justify-center gap-5 md:gap-8">
          <motion.div style={{ y: a }} className="arch-mask relative aspect-[9/16] w-[46%] max-w-[300px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,.7)]">
            <AutoVideo src="/video/noir-disco.mp4" poster="/video/noir-disco-poster.jpg" label="Video walkthrough of the Noir Disco birthday installation" />
            <span className="eyebrow absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap !text-[0.58rem] text-cream/90">Noir Disco</span>
          </motion.div>
          <motion.div style={{ y: b }} className="arch-mask relative mt-24 aspect-[9/16] w-[46%] max-w-[300px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,.7)]">
            <AutoVideo src="/video/blush-bow.mp4" poster="/video/blush-bow-poster.jpg" label="Video of the Blush Bow celebration setting" />
            <span className="eyebrow absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap !text-[0.58rem] text-cream/90">Blush Bow</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
