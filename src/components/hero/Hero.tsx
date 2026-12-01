"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button, Lines } from "@/components/ui";
import { site } from "@/config/site";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!hasWebGL()) { setMode("static"); return; }
    const low = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
    setQuality(low ? "low" : "high");
    setMode("3d");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="parchment-wash relative overflow-hidden md:h-[100svh] md:min-h-[640px]" aria-label="Introduction">
      {/* soft spotlight behind the installation */}
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[5%] h-[90%] w-[70%] rounded-full bg-[radial-gradient(closest-side,#fffaf3,transparent)] opacity-90 max-md:left-[-20%] max-md:top-[-10%] max-md:w-[140%]" />

      <motion.div style={{ opacity: fade }} className="relative mt-16 h-[44svh] min-h-[300px] md:absolute md:inset-0 md:mt-0 md:h-full">
        {mode === "3d" && <HeroScene quality={quality} reduced={reduce} active={active} />}
        {mode === "static" && (
          <img src="/images/work/ivory-drape-florals.webp" alt="" className="arch-mask absolute right-[8%] top-[14%] h-[72%] w-auto object-cover shadow-2xl max-md:right-1/2 max-md:translate-x-1/2" />
        )}
      </motion.div>


      <motion.div style={{ y: textY }} className="relative z-10 mx-auto flex max-w-[1500px] flex-col px-6 pb-16 md:absolute md:inset-0 md:h-full md:justify-center md:px-12 md:pb-0 md:pt-20">
        <div className="max-w-[600px]">
          <motion.p
            className="eyebrow mb-7 flex items-center gap-4 text-gold"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="h-px w-10 bg-current" aria-hidden /> Event styling · {site.location}
          </motion.p>

          <Lines
            as="h1"
            animateNow
            delay={0.05}
            className="display text-[clamp(2.7rem,7vw,7rem)] text-espresso"
            lines={["Where", <>beautiful <em className="text-cocoa">moments</em></>, <><em>take</em> shape.</>]}
          />

          <motion.p
            className="mt-6 max-w-[30rem] text-[0.92rem] leading-[1.75] text-cocoa md:mt-8 md:text-[0.98rem] md:leading-[1.8]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-display text-xl italic text-espresso">Dreamy celebrations, beautifully styled.</span>{" "}
            From statement backdrops and premium balloon installations to real-touch florals and elegant draping, we create unforgettable settings for life&apos;s special moments.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3 md:mt-10 md:gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button href="/book" cursor="Begin">Start planning your celebration</Button>
            <Button href="/portfolio" variant="ghost" cursor="Explore">Explore our creations</Button>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <div aria-hidden className="absolute bottom-7 right-12 z-10 hidden flex-col items-center gap-3 md:flex">
        <span className="eyebrow !text-[0.58rem] text-taupe">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-espresso/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_cubic-bezier(.65,0,.35,1)_infinite] bg-espresso" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
