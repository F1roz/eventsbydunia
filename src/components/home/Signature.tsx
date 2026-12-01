"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { byId, img } from "@/data/portfolio";
import { Eyebrow, Photo } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger);

const SETS = [
  { id: "noir-backdrop", name: "The Noir Disco", note: "Onyx & chrome balloons, a shimmer wall and mirror balls — glamour after dark." },
  { id: "sage-arch", name: "Sage & Ivory", note: "Concentric ribbed arches, an oversized sage bow and soft cascading drape." },
  { id: "blush-bow", name: "Blush Bow", note: "Blush and rose-gold garlands with velvet bows and a cascade of dusty roses." },
  { id: "ivory-drape", name: "Ivory & Cocoa", note: "Swagged ivory fabric with cocoa, blush and burgundy real-touch florals." },
  { id: "noir-yellow", name: "Sunbeam & Onyx", note: "A bold birthday palette — black ribbed arch, sunshine panel and braided garland." },
];

export default function Signature() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${dist()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      el.querySelectorAll<HTMLElement>("[data-par]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    // GSAP pins (re-parents) the inner div, never the <section> React owns —
    // pinning the React-owned node crashed client-side navigation away from Home.
    <section className="noir-wash relative overflow-hidden text-cream" aria-labelledby="sig-title">
      <div ref={wrap} className="flex min-h-[100svh] flex-col justify-center py-24">
        <div
          ref={track}
          className="no-scrollbar flex w-full snap-x snap-mandatory items-center gap-8 overflow-x-auto px-6 will-change-transform md:gap-12 md:px-12 min-[900px]:w-max min-[900px]:overflow-visible"
        >
          <div className="w-[85vw] shrink-0 snap-start md:w-[34vw]">
            <Eyebrow light>Signature installations</Eyebrow>
            <h2 id="sig-title" className="display mt-8 text-[clamp(3rem,6vw,6.4rem)]">
              Styled <em className="text-champagne">sets</em>,<br /> real moments.
            </h2>
            <p className="mt-8 max-w-sm text-[0.95rem] leading-[1.8] text-cream/65">
              A selection of celebrations designed and styled by the studio. Scroll to wander through them.
            </p>
            <Link href="/portfolio" className="link-line eyebrow mt-10 inline-block pb-1 text-champagne">View full portfolio</Link>
          </div>

          {SETS.map((s, i) => {
            const w = byId(s.id);
            const tall = i % 2 === 0;
            return (
              <Link
                href="/portfolio"
                key={s.id}
                data-cursor="View"
                className={`group relative shrink-0 snap-center ${tall ? "w-[78vw] md:w-[30vw]" : "w-[82vw] md:w-[38vw] md:translate-y-16"}`}
              >
                <div className={`relative overflow-hidden ${tall ? "arch-mask aspect-[3/4]" : "aspect-[4/3.2] rounded-[2px]"}`}>
                  <div data-par className="absolute inset-[-6%]">
                    <Photo src={img(w.file)} alt={w.alt} className="h-full w-full !bg-ink" imgClassName="transition-transform duration-[1.8s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" sizes="(max-width:900px) 80vw, 38vw" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                </div>
                <div className="mt-6 flex items-baseline gap-5">
                  <span className="display text-3xl italic text-champagne">0{i + 1}</span>
                  <div>
                    <h3 className="display text-[2rem] leading-none">{s.name}</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/60">{s.note}</p>
                  </div>
                </div>
              </Link>
            );
          })}
          <div className="w-[10vw] shrink-0" aria-hidden />
        </div>
      </div>
    </section>
  );
}
