"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { services, type Service } from "@/data/services";
import { byId, img } from "@/data/portfolio";
import { Button, Eyebrow, Photo, Reveal } from "@/components/ui";

/* ───────── Shared bits ───────── */
function Includes({ s, dark }: { s: Service; dark?: boolean }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {s.includes.map((x) => (
        <li key={x} className={`flex items-start gap-3 text-[0.92rem] ${dark ? "text-cream/75" : "text-cocoa"}`}>
          <Check size={15} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden /> {x}
        </li>
      ))}
    </ul>
  );
}
function Head({ s, dark }: { s: Service; dark?: boolean }) {
  return (
    <>
      <div className="flex items-baseline gap-5">
        <span className={`display text-6xl italic ${dark ? "text-champagne" : "text-gold"}`}>{s.no}</span>
        <Eyebrow light={dark}>Service</Eyebrow>
      </div>
      <h2 className="display mt-6 text-[clamp(2.8rem,5.6vw,5.4rem)]">{s.name}</h2>
      <p className={`mt-5 font-display text-2xl italic ${dark ? "text-champagne" : "text-cocoa"}`}>{s.lede}</p>
      <p className={`mt-6 max-w-lg text-[0.98rem] leading-[1.85] ${dark ? "text-cream/70" : "text-cocoa"}`}>{s.body}</p>
    </>
  );
}
function Cta({ s, dark }: { s: Service; dark?: boolean }) {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Button href={`/book?service=${encodeURIComponent(s.formValue)}`} variant={dark ? "champagne" : "solid"} cursor="Enquire">
        Enquire about {s.short.toLowerCase()}
      </Button>
      <Button href="/portfolio" variant="ghost" dark={dark} cursor="Gallery">See the work</Button>
    </div>
  );
}

/* ───────── 01 Backdrops — the arch frame ───────── */
function Backdrops({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const [a, b, c] = s.images.map(byId);
  return (
    <section ref={ref} id={s.slug} className="scroll-mt-24 bg-linen py-24 md:py-36">
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <Reveal className="relative">
          <div className="arch-mask relative aspect-[4/5] overflow-hidden shadow-[0_50px_90px_-40px_rgba(47,33,25,.55)]">
            <motion.div style={{ y }} className="absolute inset-[-9%]">
              <Photo src={img(a.file)} alt={a.alt} className="h-full w-full" sizes="(max-width:1024px) 90vw, 50vw" />
            </motion.div>
          </div>
          <Photo src={img(b.file)} alt={b.alt} className="absolute -bottom-10 -right-4 aspect-square w-[38%] rounded-full border-[6px] border-linen shadow-xl md:-right-10" sizes="20vw" />
          <span className="eyebrow absolute -left-2 top-1/2 hidden origin-left -rotate-90 text-taupe md:block">The frame · Backdrops</span>
        </Reveal>
        <div>
          <Head s={s} />
          <Includes s={s} />
          <div className="mt-10 flex items-center gap-5">
            <Photo src={img(c.file, "sm")} alt={c.alt} className="arch-mask aspect-[3/4] w-24 shrink-0" sizes="100px" />
            <p className="font-display text-lg italic text-cocoa">Ribbed arches, shimmer walls and plinths — layered into a frame that is entirely yours.</p>
          </div>
          <Cta s={s} />
        </div>
      </div>
    </section>
  );
}

/* ───────── 02 Balloons — interactive finish explorer ───────── */
const FINISHES = [
  { name: "Onyx & Chrome", stops: [["#5d5450", "#151112", "#050404"], ["#ffffff", "#b9b5b0", "#5f5b58"]] },
  { name: "Sage & Gold", stops: [["#c9d3c3", "#8c9b86", "#4f5d4b"], ["#fff2d2", "#d1b178", "#7f6236"]] },
  { name: "Blush & Rose", stops: [["#ffece6", "#efbfb2", "#c28c7d"], ["#ffe1cc", "#cf8f69", "#7f4a2f"]] },
  { name: "Ivory & Champagne", stops: [["#ffffff", "#f1e8dc", "#c8b8a2"], ["#fff3dc", "#d6b98f", "#8a6a43"]] },
];
const DOTS = [
  { x: 4, y: 10, r: 70, f: 0 }, { x: 15, y: 2, r: 44, f: 1 }, { x: 0, y: 30, r: 40, f: 1 }, { x: 10, y: 24, r: 28, f: 0 },
  { x: 84, y: 64, r: 80, f: 0 }, { x: 93, y: 52, r: 38, f: 1 }, { x: 78, y: 84, r: 46, f: 1 }, { x: 96, y: 80, r: 30, f: 0 },
  { x: 88, y: 6, r: 26, f: 1 }, { x: 22, y: 90, r: 34, f: 0 },
];
function Balloons({ s }: { s: Service }) {
  const [f, setF] = useState(0);
  const [m, setM] = useState({ x: 0, y: 0 });
  const [a, b] = s.images.map(byId);
  return (
    <section id={s.slug} className="parchment-wash scroll-mt-24 overflow-hidden py-24 md:py-36">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="order-2 lg:order-1">
          <Head s={s} />
          <div className="mt-10">
            <p className="eyebrow text-gold">Try a finish</p>
            <div role="radiogroup" aria-label="Balloon finish preview" className="mt-4 flex flex-wrap gap-2">
              {FINISHES.map((x, i) => (
                <button
                  key={x.name}
                  role="radio"
                  aria-checked={f === i}
                  onClick={() => setF(i)}
                  className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-xs font-semibold tracking-wide transition-all duration-500 ${f === i ? "border-espresso bg-espresso text-cream" : "border-espresso/20 hover:border-espresso/60"}`}
                >
                  <span className="flex -space-x-1.5">
                    {x.stops.map((st, k) => <span key={k} className="h-5 w-5 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, ${st[0]}, ${st[1]} 55%, ${st[2]})` }} />)}
                  </span>
                  {x.name}
                </button>
              ))}
            </div>
          </div>
          <Includes s={s} />
          <Cta s={s} />
        </div>
        <div
          className="relative order-1 lg:order-2"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }); }}
          onPointerLeave={() => setM({ x: 0, y: 0 })}
        >
          <Reveal>
            <Photo src={img(a.file)} alt={a.alt} className="mx-auto aspect-[4/4.4] w-[78%] rounded-[2px] shadow-[0_50px_90px_-40px_rgba(47,33,25,.55)]" sizes="(max-width:1024px) 80vw, 40vw" />
          </Reveal>
          <Photo src={img(b.file, "sm")} alt={b.alt} className="arch-mask absolute -bottom-8 left-0 aspect-[3/4] w-[30%] border-[5px] border-cream shadow-xl" sizes="15vw" />
          {DOTS.map((d, i) => {
            const st = FINISHES[f].stops[d.f];
            const depth = d.r / 40;
            return (
              <span
                key={i}
                aria-hidden
                className="pointer-events-none absolute rounded-full transition-[background] duration-700"
                style={{
                  left: `${d.x}%`, top: `${d.y}%`, width: d.r, height: d.r * 1.06,
                  background: `radial-gradient(circle at 34% 28%, ${st[0]} 0%, ${st[1]} 48%, ${st[2]} 100%)`,
                  boxShadow: "0 18px 30px -12px rgba(47,33,25,.45), inset -6px -8px 16px rgba(0,0,0,.18)",
                  transform: `translate(${m.x * depth * 30}px, ${m.y * depth * 30}px)`,
                  transition: "transform .9s cubic-bezier(.22,1,.36,1), background .7s",
                  animation: `bob ${5 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`,
                }}
              />
            );
          })}
          <style>{`@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -10px}}`}</style>
        </div>
      </div>
    </section>
  );
}

/* ───────── 03 Florals — staggered collage ───────── */
function Florals({ s }: { s: Service }) {
  const [a, b, c] = s.images.map(byId);
  return (
    <section id={s.slug} className="scroll-mt-24 bg-cream py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Head s={s} />
            <Includes s={s} />
            <Cta s={s} />
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <Reveal className="row-span-2">
              <div className="group h-full overflow-hidden" data-cursor="Bloom">
                <Photo src={img(a.file)} alt={a.alt} className="arch-mask h-full min-h-[22rem]" imgClassName="transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" sizes="35vw" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="group overflow-hidden" >
              <Photo src={img(b.file)} alt={b.alt} className="aspect-[4/5]" imgClassName="transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" sizes="30vw" />
            </Reveal>
            <Reveal delay={0.2} className="group overflow-hidden">
              <Photo src={img(c.file)} alt={c.alt} className="aspect-square rounded-full" imgClassName="transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" sizes="30vw" />
            </Reveal>
            <Reveal delay={0.1} className="col-span-2 border-t border-espresso/10 pt-6">
              <p className="display text-[clamp(1.6rem,2.6vw,2.4rem)] !leading-tight text-cocoa"><em>Real-touch</em> means lifelike petals with natural texture and colour — no wilting, no watering, just perfect blooms from setup to the final photo.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 04 Draping — full-bleed with flowing line ───────── */
function Draping({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const draw = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);
  const [a, b] = s.images.map(byId);
  return (
    <section ref={ref} id={s.slug} className="relative scroll-mt-24 overflow-hidden bg-espresso text-cream">
      <div className="relative min-h-[100svh]">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Photo src={img(a.file)} alt={a.alt} className="h-full w-full" sizes="100vw" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
        <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <motion.path d="M -20 180 C 300 120, 520 420, 820 380 S 1240 160, 1460 300" stroke="#c4a57c" strokeWidth="1.2" fill="none" style={{ pathLength: draw }} />
          <motion.path d="M -20 220 C 320 170, 540 470, 840 430 S 1250 210, 1460 350" stroke="#c4a57c" strokeWidth="0.6" fill="none" opacity="0.6" style={{ pathLength: draw }} />
        </svg>
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] items-center px-6 py-28 md:px-12">
          <div className="max-w-xl">
            <Head s={s} dark />
            <Includes s={s} dark />
            <div className="mt-10 flex items-center gap-5">
              <Photo src={img(b.file, "sm")} alt={b.alt} className="arch-mask aspect-[3/4] w-20 shrink-0 !bg-ink" sizes="80px" />
              <p className="font-display text-lg italic text-cream/80">From a single swag to oversized sculptural bows.</p>
            </div>
            <Cta s={s} dark />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 05 Custom — the complete celebration ───────── */
const PROCESS = [
  { t: "Share your vision", d: "Tell us about your celebration — the occasion, date, venue and any ideas or inspiration." },
  { t: "We design the look", d: "We shape a palette and composition that brings every element together." },
  { t: "We style the space", d: "Your backdrop, balloons, florals and draping are installed and finessed." },
  { t: "You celebrate", d: "Step into a setting made for the moment — and the photographs." },
];
function Custom({ s }: { s: Service }) {
  return (
    <section id={s.slug} className="noir-wash scroll-mt-24 py-24 text-cream md:py-36">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <Head s={s} dark />
          <Includes s={s} dark />
          <Cta s={s} dark />
        </div>
        <Reveal className="relative mx-auto w-full max-w-[420px]">
          <div className="arch-mask relative aspect-[9/14] overflow-hidden shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]">
            <video className="h-full w-full object-cover" src="/video/noir-disco.mp4" poster="/video/noir-disco-poster.jpg" autoPlay muted loop playsInline preload="none" aria-label="Video of a complete noir disco celebration styled by the studio" />
          </div>
          <span className="eyebrow absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-champagne">Complete styling · Noir Disco</span>
        </Reveal>
      </div>
      <div className="mx-auto mt-28 max-w-[1500px] px-6 md:px-12">
        <Eyebrow light>How we work together</Eyebrow>
        <ol className="mt-10 grid gap-px overflow-hidden bg-cream/10 md:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.08} className="group bg-noir p-8 transition-colors duration-700 hover:bg-[#1c1512]">
              <span className="display text-5xl italic text-champagne/70 transition-colors group-hover:text-champagne">0{i + 1}</span>
              <h3 className="display mt-8 text-[1.9rem] leading-none">{p.t}</h3>
              <p className="mt-4 text-sm leading-[1.8] text-cream/60">{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Index rail ───────── */
function IndexRail() {
  const [active, setActive] = useState(services[0].slug);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    services.forEach((s) => { const el = document.getElementById(s.slug); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Services index" className="sticky top-0 z-30 border-y border-espresso/10 bg-linen/85 backdrop-blur-xl">
      <ul className="no-scrollbar mx-auto flex max-w-[1500px] gap-8 overflow-x-auto px-6 py-4 md:px-12">
        {services.map((s) => (
          <li key={s.slug} className="shrink-0">
            <Link href={`#${s.slug}`} aria-current={active === s.slug ? "true" : undefined} className={`eyebrow flex items-center gap-2 transition-colors duration-500 ${active === s.slug ? "text-espresso" : "text-taupe hover:text-cocoa"}`}>
              <span className="text-gold">{s.no}</span> {s.short}
              <span className={`ml-1 h-1 w-1 rounded-full bg-gold transition-opacity ${active === s.slug ? "opacity-100" : "opacity-0"}`} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function ServicesView() {
  const [b, ba, f, d, c] = services;
  return (
    <>
      <IndexRail />
      <Backdrops s={b} />
      <Balloons s={ba} />
      <Florals s={f} />
      <Draping s={d} />
      <Custom s={c} />
    </>
  );
}
