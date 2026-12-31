"use client";

import { Sparkles, Palette, Flower2, Ruler } from "lucide-react";
import { site } from "@/config/site";
import { byId, img } from "@/data/portfolio";
import { InstagramIcon } from "@/components/icons";
import { Button, Eyebrow, Lines, Photo, Reveal } from "@/components/ui";

const PILLARS = [
  { icon: Ruler, title: "Designed around you", text: "No copy-and-paste setups. Each look is composed around your celebration, your space and your story." },
  { icon: Palette, title: "Considered palettes", text: "Colour is where the magic begins — we curate tones and finishes that feel cohesive in person and on camera." },
  { icon: Flower2, title: "Real-touch florals", text: "Lifelike blooms that stay perfect from the first guest to the final photograph, whatever the weather." },
  { icon: Sparkles, title: "Every detail styled", text: "Backdrop to tablescape, signage to cake stand — the small details are what make a room unforgettable." },
];

export function WhyUs() {
  return (
    <section className="bg-linen py-28 md:py-40" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Why the studio</Eyebrow>
            <Lines as="h2" className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]" lines={["Beautiful,", <>by <em>intention.</em></>]} />
            <span id="why-title" className="sr-only">Why choose Events by Dunia</span>
            <Reveal className="mt-10 hidden lg:block">
              <Photo src={img("sage-arch-bow")} alt={byId("sage-arch").alt} className="arch-mask aspect-[4/5] w-[70%]" sizes="25vw" />
            </Reveal>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[2px] bg-espresso/10 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="group relative bg-linen p-9 transition-colors duration-700 hover:bg-cream md:p-12">
                <p.icon size={26} strokeWidth={1.1} className="text-gold transition-transform duration-700 group-hover:-translate-y-1 group-hover:rotate-6" aria-hidden />
                <span className="display absolute right-8 top-6 text-6xl italic text-espresso/[0.06]">0{i + 1}</span>
                <h3 className="display mt-10 text-[2.1rem] leading-none">{p.title}</h3>
                <p className="mt-5 text-[0.93rem] leading-[1.8] text-cocoa">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const IG = ["noir-centrepiece", "sage-bow", "blush-bow", "noir-afterdark", "ivory-drape", "sage-garland"];

export function InstagramStrip() {
  return (
    <section className="bg-cream py-28 md:py-36" aria-labelledby="ig-title">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Follow along</Eyebrow>
            <h2 id="ig-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.6rem)]">
              <em>@</em>{site.social.instagramHandle}
            </h2>
          </div>
          <Button href={site.social.instagramUrl} variant="ghost" cursor="Follow">
            <span className="inline-flex items-center gap-3"><InstagramIcon size={15} /> Follow on Instagram</span>
          </Button>
        </div>
        {/* Configurable slots — replace ids above, or embed a feed widget here */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {IG.map((id, i) => {
            const w = byId(id);
            return (
              <Reveal key={id} delay={i * 0.05}>
                <a href={site.social.instagramUrl} target="_blank" rel="noopener noreferrer" data-cursor="Follow" className="group relative block aspect-square overflow-hidden" aria-label={`${w.title} — see more on Instagram`}>
                  <img src={img(w.file, "sm")} alt={w.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
                  <span className="absolute inset-0 grid place-items-center bg-espresso/0 text-cream opacity-0 transition-all duration-500 group-hover:bg-espresso/45 group-hover:opacity-100">
                    <InstagramIcon size={22} />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!site.testimonials.length) return null;
  return (
    <section className="bg-parchment py-28" aria-labelledby="t-title">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Eyebrow className="justify-center">Kind words</Eyebrow>
        <h2 id="t-title" className="sr-only">Testimonials</h2>
        <div className="mt-12 space-y-16">
          {site.testimonials.map((t) => (
            <Reveal key={t.name}>
              <blockquote className="display text-[clamp(1.8rem,3.4vw,3rem)] !leading-[1.15]"><em>&ldquo;{t.quote}&rdquo;</em></blockquote>
              <p className="eyebrow mt-6 text-gold">{t.name}{t.event ? ` · ${t.event}` : ""}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookingCTA({ title, sub }: { title?: React.ReactNode; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-espresso py-32 text-cream md:py-44" aria-labelledby="cta-title">
      <div aria-hidden className="arch-lines pointer-events-none absolute -bottom-[55%] left-1/2 h-[150%] w-[110%] -translate-x-1/2 rounded-t-full text-champagne opacity-35" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(196,165,124,.25),transparent)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Eyebrow light className="justify-center">Begin your celebration</Eyebrow>
        <h2 id="cta-title" className="display mt-8 text-[clamp(3rem,8vw,7.6rem)]">
          {title ?? <>Let&apos;s style <em className="text-champagne">your</em> moment.</>}
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-[0.98rem] leading-[1.8] text-cream/70">
          {sub ?? "Share a few details about your celebration and we'll be in touch to start designing something beautiful."}
        </p>
        <p className="eyebrow mt-6 text-champagne">Prices start from {site.pricing.startingFrom}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/book" variant="champagne" cursor="Begin">Start planning your celebration</Button>
          <Button href={`mailto:${site.contact.email}`} variant="ghost" dark cursor="Email">Email the studio</Button>
        </div>
      </div>
    </section>
  );
}
