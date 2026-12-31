"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { services } from "@/data/services";
import { byId, img } from "@/data/portfolio";
import { Eyebrow, Lines, Photo, Reveal } from "@/components/ui";
import { site } from "@/config/site";

function FlipCard({ i }: { i: number }) {
  const s = services[i];
  const w = byId(s.images[0]);
  const [flipped, setFlipped] = useState(false);
  return (
    <Reveal delay={i * 0.08} className="h-[30rem] md:h-[34rem]">
      <div className={`flip h-full ${flipped ? "is-flipped" : ""}`} data-cursor="Discover">
        <div className="flip-inner relative h-full">
          {/* FRONT */}
          <div className="flip-face absolute inset-0 overflow-hidden rounded-[2px] bg-parchment">
            <Photo src={img(w.file)} alt={w.alt} className="absolute inset-0" sizes="(max-width:768px) 90vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 text-cream">
              <span className="display text-5xl italic opacity-90">{s.no}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <h3 className="display text-[2.4rem] leading-none">{s.short}</h3>
              <p className="mt-3 font-display text-lg italic text-cream/80">{s.lede}</p>
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="eyebrow mt-5 inline-flex items-center gap-2 text-champagne md:hidden"
                aria-label={`Show details for ${s.short}`}
              >
                <RotateCw size={13} aria-hidden /> Tap for details
              </button>
            </div>
          </div>
          {/* BACK */}
          <div className="flip-face flip-back noir-wash absolute inset-0 flex flex-col justify-between overflow-hidden p-8 text-cream">
            <div aria-hidden className="arch-lines absolute -bottom-1/3 left-1/2 h-full w-[160%] -translate-x-1/2 rounded-t-full text-champagne opacity-25" />
            <div className="relative">
              <p className="eyebrow text-champagne">{s.no} — Service</p>
              <h3 className="display mt-5 text-[2.3rem] leading-none">{s.short}</h3>
              <p className="mt-5 text-[0.92rem] leading-[1.75] text-cream/75">{s.body}</p>
            </div>
            <div className="relative">
              <ul className="mb-7 space-y-1.5 text-sm text-cream/70">
                {s.includes.slice(0, 3).map((x) => <li key={x} className="flex gap-3"><span className="text-champagne">—</span>{x}</li>)}
              </ul>
              <div className="flex items-center justify-between">
                <Link href={`/services#${s.slug}`} className="btn btn-champagne !px-5 !py-3" tabIndex={flipped ? 0 : undefined}>
                  Explore more <ArrowUpRight size={14} aria-hidden />
                </Link>
                <button type="button" onClick={() => setFlipped(false)} className="eyebrow text-cream/60 md:hidden" aria-label="Flip card back">
                  Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function FeaturedServices() {
  return (
    <section className="parchment-wash relative py-28 md:py-40" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>What we create</Eyebrow>
            <Lines as="h2" className="display mt-6 text-[clamp(2.8rem,6vw,5.8rem)]" lines={["Four elements,", <><em>one</em> atmosphere.</>]} />
            <span id="services-title" className="sr-only">What we create</span>
          </div>
          <Reveal className="max-w-sm text-[0.95rem] leading-[1.8] text-cocoa">
            Backdrops, balloons, florals and draping — each beautiful on its own, unforgettable together. Hover or tap a card to discover more.
            <span className="mt-5 flex items-baseline gap-3">
              <span className="eyebrow text-gold">Prices start from</span>
              <span className="display text-3xl text-espresso">{site.pricing.startingFrom}</span>
            </span>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <FlipCard key={i} i={i} />)}
        </div>
      </div>
    </section>
  );
}
