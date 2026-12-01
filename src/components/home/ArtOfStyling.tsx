"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui";

const STEPS = [
  { k: "01", name: "Backdrop", title: "Set the frame.", text: "Every design begins with structure — a ribbed arch, a shimmer wall, a panel — the frame that every photograph will hold." },
  { k: "02", name: "Balloons", title: "Add volume & movement.", text: "Organic garlands in varied sizes climb the frame, giving it depth, rhythm and a sense of celebration." },
  { k: "03", name: "Florals", title: "Bring it to life.", text: "Real-touch blooms add softness and texture, anchoring the composition at the base and the crown." },
  { k: "04", name: "Draping", title: "Soften the scene.", text: "Flowing fabric is the final gesture — it connects every element and turns a setting into a scene." },
];

const CX = 300, BASE = 540;
function archPath(r: number, h = 150) {
  return `M ${CX - r} ${BASE} L ${CX - r} ${BASE - h} A ${r} ${r} 0 0 1 ${CX + r} ${BASE - h} L ${CX + r} ${BASE}`;
}

function rng(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

function Ring({ r, i, p }: { r: number; i: number; p: MotionValue<number> }) {
  const len = useTransform(p, [0.02 + i * 0.012, 0.16 + i * 0.012], [0, 1]);
  return <motion.path d={archPath(r)} fill="none" stroke="#e3d6c4" strokeWidth={5} strokeLinecap="round" style={{ pathLength: len }} />;
}

function Balloon({ b, p }: { b: { x: number; y: number; r: number; f: string; t: number }; p: MotionValue<number> }) {
  const s = useTransform(p, [b.t, b.t + 0.06], [0, 1]);
  const y = useTransform(p, [b.t, b.t + 0.06], [60, 0]);
  return <motion.circle cx={b.x} cy={b.y} r={b.r} fill={`url(#g-${b.f})`} style={{ scale: s, y, transformBox: "fill-box", transformOrigin: "center" }} />;
}

function Bloom({ x, y, r, c, t, p }: { x: number; y: number; r: number; c: string; t: number; p: MotionValue<number> }) {
  const s = useTransform(p, [t, t + 0.07], [0, 1]);
  const rot = useTransform(p, [t, t + 0.1], [-60, 0]);
  return (
    <motion.g style={{ scale: s, rotate: rot, transformBox: "fill-box", transformOrigin: "center" }}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={x + Math.cos((a * Math.PI) / 180) * r * 0.45} cy={y + Math.sin((a * Math.PI) / 180) * r * 0.45} rx={r * 0.62} ry={r * 0.5} fill={c} opacity={0.92} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r={r * 0.42} fill={c} stroke="#00000010" />
      <path d={`M ${x - r * 0.2} ${y} q ${r * 0.2} ${-r * 0.3} ${r * 0.4} 0`} stroke="#00000018" fill="none" />
    </motion.g>
  );
}

export default function ArtOfStyling() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(p, "change", (v) => setStep(v < 0.22 ? 0 : v < 0.46 ? 1 : v < 0.7 ? 2 : v < 0.9 ? 3 : 4));

  const rings = useMemo(() => Array.from({ length: 11 }, (_, i) => 190 - i * 15), []);
  const balloons = useMemo(() => {
    const rand = rng(11);
    const out: { x: number; y: number; r: number; f: string; t: number }[] = [];
    const fin = ["espresso", "espresso", "champagne", "chrome", "ivory"];
    for (let i = 0; i < 74; i++) {
      const t = i / 74;
      // up the left leg and over the crown
      const ang = Math.PI - t * Math.PI * 0.72;
      const onLeg = t < 0.35;
      const x = onLeg ? CX - 200 + (rand() - 0.5) * 44 : CX + Math.cos(ang) * 205 + (rand() - 0.5) * 46;
      const y = onLeg ? BASE - 20 - (t / 0.35) * 150 + (rand() - 0.5) * 40 : BASE - 150 - Math.sin(ang) * 205 + (rand() - 0.5) * 40;
      out.push({ x, y, r: rand() < 0.22 ? 30 + rand() * 12 : 13 + rand() * 13, f: fin[Math.floor(rand() * fin.length)], t: 0.24 + t * 0.18 });
    }
    return out.sort((a, b) => a.r - b.r);
  }, []);
  const blooms = useMemo(() => {
    const rand = rng(5);
    const pts: { x: number; y: number; r: number; c: string; t: number }[] = [];
    const cols = ["#f6efe6", "#ecd3c8", "#d9bf98", "#f1e4d4", "#c9928a"];
    for (let i = 0; i < 14; i++) pts.push({ x: 92 + rand() * 70, y: 500 + rand() * 40, r: 14 + rand() * 9, c: cols[Math.floor(rand() * 5)], t: 0.48 + i * 0.012 });
    for (let i = 0; i < 9; i++) pts.push({ x: 405 + rand() * 60, y: 150 + rand() * 50, r: 11 + rand() * 8, c: cols[Math.floor(rand() * 5)], t: 0.56 + i * 0.012 });
    return pts;
  }, []);

  const drape = useTransform(p, [0.72, 0.9], [0, 1]);
  const drapeW = useTransform(drape, [0, 1], [0, 600]);
  const drapeOpacity = useTransform(p, [0.72, 0.76], [0, 1]);
  const glow = useTransform(p, [0.88, 1], [0, 1]);
  const panel = useTransform(p, [0, 0.12], [0, 1]);

  return (
    <section ref={ref} className="relative h-[420vh] bg-linen" aria-labelledby="art-title">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1500px] items-center gap-6 px-6 md:px-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="relative z-10 order-2 lg:order-1">
            <Eyebrow>The art of styling</Eyebrow>
            <h2 id="art-title" className="display mt-5 text-[clamp(2.4rem,4.8vw,4.8rem)]">
              How a moment <em className="text-cocoa">comes together.</em>
            </h2>
            <ol className="mt-8 space-y-1" aria-label="Styling steps">
              {STEPS.map((s, i) => {
                const on = step === i || (step === 4);
                return (
                  <li key={s.k} className={`border-t border-espresso/10 py-3 transition-all duration-700 ${step === i ? "opacity-100" : step === 4 ? "opacity-80" : "opacity-35"}`}>
                    <div className="flex items-baseline gap-5">
                      <span className="eyebrow text-gold">{s.k}</span>
                      <span className="display text-[1.7rem]">{s.name}</span>
                      {on && step !== 4 && <span className="font-display text-lg italic text-cocoa max-sm:hidden">— {s.title}</span>}
                    </div>
                    <div className={`grid transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${step === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <p className="overflow-hidden pl-11 text-[0.92rem] leading-[1.75] text-cocoa">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className={`mt-6 font-display text-2xl italic text-gold transition-opacity duration-700 ${step === 4 ? "opacity-100" : "opacity-0"}`} aria-live="polite">
              {step === 4 ? "— and together, an atmosphere." : ""}
            </p>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[min(560px,46vh)] lg:order-2 lg:max-w-[600px]">
            <motion.div style={{ opacity: glow }} aria-hidden className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,#f3dfc0_0%,transparent_70%)]" />
            <svg viewBox="0 0 600 600" className="relative w-full drop-shadow-[0_30px_40px_rgba(47,33,25,.12)]" role="img" aria-label="Illustration of a backdrop, balloons, florals and drape assembling into a styled installation">
              <defs>
                <radialGradient id="g-espresso" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#6a4c3b" /><stop offset=".45" stopColor="#2c1e17" /><stop offset="1" stopColor="#140d0a" /></radialGradient>
                <radialGradient id="g-champagne" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff2da" /><stop offset=".5" stopColor="#cfae80" /><stop offset="1" stopColor="#8a6a43" /></radialGradient>
                <radialGradient id="g-chrome" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#bdb9b4" /><stop offset="1" stopColor="#6d6a67" /></radialGradient>
                <radialGradient id="g-ivory" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f1e8dc" /><stop offset="1" stopColor="#cbbba6" /></radialGradient>
                <linearGradient id="silk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e6d3" /><stop offset=".5" stopColor="#dcc6a8" /><stop offset="1" stopColor="#efe0cb" /></linearGradient>
                <clipPath id="drape-clip"><motion.rect x="0" y="0" height="600" style={{ width: drapeW }} /></clipPath>
              </defs>

              <ellipse cx="300" cy="548" rx="250" ry="22" fill="#e6d9c7" />
              <motion.path d={archPath(198)} fill="#f4ede3" style={{ opacity: panel }} />
              {rings.map((r, i) => <Ring key={r} r={r} i={i} p={p} />)}

              {blooms.slice(0, 14).map((b, i) => <Bloom key={`a${i}`} {...b} p={p} />)}
              {balloons.map((b, i) => <Balloon key={i} b={b} p={p} />)}
              {blooms.slice(14).map((b, i) => <Bloom key={`b${i}`} {...b} p={p} />)}

              <motion.g clipPath="url(#drape-clip)" style={{ opacity: drapeOpacity }}>
                <path d="M 150 165 C 230 210, 330 250, 420 300 C 470 330, 500 400, 492 540 L 470 540 C 470 420, 440 350, 395 322 C 310 272, 220 235, 150 200 Z" fill="url(#silk)" />
                <path d="M 160 175 C 250 220, 340 262, 425 312 C 465 340, 488 410, 482 538" fill="none" stroke="#c8ad89" strokeWidth="1.2" opacity=".6" />
                <path d="M 170 190 C 260 232, 335 270, 410 318" fill="none" stroke="#fff8ee" strokeWidth="2" opacity=".7" />
              </motion.g>
            </svg>
          </div>
        </div>
        {/* progress rail */}
        <motion.div aria-hidden className="absolute bottom-0 left-0 h-[2px] origin-left bg-gold" style={{ scaleX: p, width: "100%" }} />
      </div>
    </section>
  );
}
