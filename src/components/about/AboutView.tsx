"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { about } from "@/content/about";
import { byId, img } from "@/data/portfolio";
import { Eyebrow, Lines, Photo, Reveal } from "@/components/ui";

const BELIEFS = [
  { k: "Colour", title: "Colour sets the feeling.", text: "Before a single balloon is chosen, we decide how the room should feel — calm sage, romantic blush, dramatic onyx — and let colour carry it.", work: "sage-garland" },
  { k: "Texture", title: "Texture makes it real.", text: "Gloss against matte, velvet against ribbed timber, mirror against petal. Layered textures are what make a styled space feel luxurious in person.", work: "noir-centrepiece" },
  { k: "Movement", title: "Movement makes it breathe.", text: "Organic garlands, cascading florals and flowing fabric soften structure and draw the eye through the whole composition.", work: "ivory-drape" },
];

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-[2px] border border-dashed border-gold/60 bg-champagne/10 px-2 py-0.5 font-sans text-[0.8em] not-italic text-gold">
      {children}
    </span>
  );
}

export default function AboutView() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 80]);
  const f = about.founder;

  return (
    <>
      {/* Statement with layered photography */}
      <section ref={ref} className="relative overflow-hidden bg-linen py-28 md:py-40">
        <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div className="relative h-[34rem] md:h-[42rem]">
            <motion.div style={{ y: y1 }} className="absolute left-0 top-0 w-[62%]">
              <Photo src={img("sage-bow-florals")} alt={byId("sage-bow").alt} className="arch-mask aspect-[3/4] shadow-[0_40px_80px_-30px_rgba(47,33,25,.5)]" sizes="30vw" />
            </motion.div>
            <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[52%]">
              <Photo src={img("blush-bow-balloons")} alt={byId("blush-bow").alt} className="aspect-[4/5] border-[6px] border-linen shadow-[0_40px_80px_-30px_rgba(47,33,25,.5)]" sizes="25vw" />
            </motion.div>
            <span aria-hidden className="display absolute bottom-6 left-2 text-[7rem] italic leading-none text-espresso/[0.06]">ED</span>
          </div>
          <div>
            <Eyebrow>The studio</Eyebrow>
            <Lines as="h2" className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]" lines={["We design", <>the <em className="text-cocoa">feeling</em> first.</>]} />
            <Reveal className="prose-ed mt-8 max-w-lg space-y-5">
              <p>Events by Dunia is a Sydney event styling studio creating dreamy, beautifully styled celebrations — from statement backdrops and premium balloon installations to real-touch florals and elegant draping.</p>
              <p>We believe the best celebrations are felt the moment you walk in. That&apos;s why every setting is composed as a whole: a palette that sets the mood, textures that reward a closer look, and soft movement that ties it all together.</p>
              <p>Birthdays, engagements, baby showers, bridal showers and every special moment in between — each one deserves a setting that feels entirely its own.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Beliefs — editorial rows */}
      <section className="parchment-wash py-28 md:py-40" aria-labelledby="beliefs-title">
        <div className="mx-auto max-w-[1500px] px-6 md:px-12">
          <Eyebrow>What we believe</Eyebrow>
          <h2 id="beliefs-title" className="display mt-6 max-w-3xl text-[clamp(2.6rem,5vw,4.8rem)]">Three things every <em>beautiful</em> room has.</h2>
          <div className="mt-20 space-y-24 md:space-y-32">
            {BELIEFS.map((b, i) => {
              const w = byId(b.work);
              return (
                <div key={b.k} className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <Reveal className="group overflow-hidden">
                    <Photo src={img(w.file)} alt={w.alt} className={`${i === 1 ? "aspect-[4/3]" : "arch-mask aspect-[4/5]"} md:mx-auto md:w-[80%]`} imgClassName="transition-transform duration-[1.8s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" sizes="40vw" />
                  </Reveal>
                  <Reveal delay={0.1}>
                    <span className="eyebrow text-gold">0{i + 1} — {b.k}</span>
                    <h3 className="display mt-6 text-[clamp(2.2rem,4vw,3.8rem)]">{b.title}</h3>
                    <p className="prose-ed mt-6 max-w-md">{b.text}</p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder — editable placeholders until supplied */}
      <section className="noir-wash relative overflow-hidden py-28 text-cream md:py-40" aria-labelledby="founder-title">
        <div aria-hidden className="arch-lines pointer-events-none absolute -left-[20%] bottom-[-40%] h-[120%] w-[70%] rounded-t-full text-champagne opacity-20" />
        <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="mx-auto w-full max-w-[420px]">
            {f.portrait ? (
              <Photo src={f.portrait} alt={f.name ? `Portrait of ${f.name}` : "Founder portrait"} className="arch-mask aspect-[3/4]" sizes="30vw" />
            ) : (
              <div className="arch-mask relative grid aspect-[3/4] place-items-center overflow-hidden bg-[#1e1612]">
                <div aria-hidden className="arch-lines absolute inset-0 text-champagne opacity-30" />
                <img src="/brand/logo-cream.png" alt="" className="relative w-[62%] opacity-80" />
                <span className="absolute bottom-8 rounded-full border border-dashed border-champagne/50 px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-champagne">Founder portrait — to be added</span>
              </div>
            )}
          </Reveal>
          <div>
            <Eyebrow light>Meet the founder</Eyebrow>
            <h2 id="founder-title" className="display mt-6 text-[clamp(2.6rem,5vw,4.6rem)]">
              {f.name ?? <Placeholder>Founder name</Placeholder>}
            </h2>
            <p className="eyebrow mt-4 text-champagne">{f.role ?? <Placeholder>Role, e.g. Founder &amp; Creative Director</Placeholder>}</p>
            <div className="mt-8 max-w-lg space-y-5 text-[0.98rem] leading-[1.85] text-cream/70">
              {f.story ? f.story.map((p, i) => <p key={i}>{p}</p>) : (
                <p><Placeholder>Add the founder&apos;s story here — how Events by Dunia began, what inspires the work, and what clients can expect when working together. Edit src/content/about.ts.</Placeholder></p>
              )}
            </div>
            <blockquote className="mt-10 border-l border-champagne/40 pl-6 font-display text-2xl italic text-cream/90">
              {f.quote ? <>&ldquo;{f.quote}&rdquo;</> : <Placeholder>A short personal quote</Placeholder>}
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
