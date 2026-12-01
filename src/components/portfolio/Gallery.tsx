"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { categories, img, works, type Category, type Work } from "@/data/portfolio";
import { Eyebrow, Photo, Reveal } from "@/components/ui";

type Filter = "All" | Category;

/* ───────── Lightbox ───────── */
function Lightbox({ list, index, onClose, onIndex }: { list: Work[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const w = list[index];
  const [film, setFilm] = useState(false);
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);

  const go = useCallback((d: number) => { setDir(d); setFilm(false); onIndex((index + d + list.length) % list.length); }, [index, list.length, onIndex]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [go, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${w.title} — image ${index + 1} of ${list.length}`}
      className="fixed inset-0 z-[120] flex flex-col bg-noir/97 text-cream backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <p className="eyebrow text-champagne">{String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</p>
        <button ref={closeRef} onClick={onClose} className="grid h-12 w-12 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-ink" aria-label="Close gallery">
          <X size={18} strokeWidth={1.4} />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-24"
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => { if (start.current !== null) { const dx = e.clientX - start.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); } start.current = null; }}
      >
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={w.id + (film ? "-film" : "")}
            custom={dir}
            initial={{ opacity: 0, x: dir * 80, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -80, scale: 0.97 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full max-h-[calc(100svh-12rem)] w-full items-center justify-center"
          >
            {film && w.video ? (
              <video src={w.video} poster={w.poster} className="h-full max-h-full w-auto max-w-full rounded-[2px] object-contain" controls autoPlay muted loop playsInline />
            ) : (
              <img src={img(w.file)} alt={w.alt} className="h-full max-h-full w-auto max-w-full select-none object-contain" draggable={false} />
            )}
          </motion.div>
        </AnimatePresence>
        <button onClick={() => go(-1)} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-noir/40 transition-colors hover:bg-cream hover:text-ink md:left-8" aria-label="Previous image">
          <ChevronLeft size={20} strokeWidth={1.4} />
        </button>
        <button onClick={() => go(1)} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-noir/40 transition-colors hover:bg-cream hover:text-ink md:right-8" aria-label="Next image">
          <ChevronRight size={20} strokeWidth={1.4} />
        </button>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 px-5 py-5 md:flex-row md:items-end md:px-10 md:py-7">
        <div>
          <h2 className="display text-3xl md:text-4xl">{w.title}</h2>
          <p className="eyebrow mt-2 !text-[0.6rem] text-cream/50">{w.palette} · {w.categories.join(" · ")}{w.placeholder ? " · Placeholder image" : ""}</p>
        </div>
        {w.video && (
          <button onClick={() => setFilm((f) => !f)} className="btn btn-ghost on-dark !py-3">
            <Play size={13} aria-hidden /> {film ? "View photo" : "Watch the film"}
          </button>
        )}
      </div>
    </motion.div>
  );
}

/* ───────── Gallery ───────── */
export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (filter === "All" ? works : works.filter((w) => w.categories.includes(filter))), [filter]);
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c, works.filter((w) => w.categories.includes(c)).length])), []);
  const feature = works.find((w) => w.id === "noir-room")!;

  const featRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: featRef, offset: ["start end", "end start"] });
  const fy = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <>
      {/* Featured full-width editorial */}
      <section className="bg-cream px-4 pb-6 md:px-8">
        <div ref={featRef} className="group relative h-[70svh] min-h-[420px] overflow-hidden rounded-[2px]" data-cursor="View">
          <motion.div style={{ y: fy }} className="absolute inset-[-12%]">
            <Photo src={img(feature.file)} alt={feature.alt} className="h-full w-full" priority sizes="100vw" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <button onClick={() => setOpen(works.indexOf(feature))} className="absolute inset-0" aria-label={`Open ${feature.title}`} />
          <div className="pointer-events-none absolute bottom-0 left-0 p-6 text-cream md:p-12">
            <p className="eyebrow text-champagne">Featured celebration</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,6vw,5.6rem)]">The <em>Noir</em> Disco</h2>
            <p className="mt-3 max-w-md text-sm text-cream/75">A birthday celebration in onyx, chrome and mirror — sequin shimmer wall, ribbed arches, organic garlands and a disco-ball tablescape.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-28 pt-16 md:pb-40" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-[1500px] px-4 md:px-8">
          <div className="mb-12 flex flex-col gap-8 px-2 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>The gallery</Eyebrow>
              <h2 id="gallery-title" className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]">Explore by <em>style.</em></h2>
            </div>
            <div role="tablist" aria-label="Filter portfolio" className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2 pb-1">
              {(["All", ...categories] as Filter[]).map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`relative shrink-0 rounded-full border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${filter === c ? "border-espresso text-cream" : "border-espresso/20 text-cocoa hover:border-espresso/50"}`}
                >
                  {filter === c && <motion.span layoutId="chip" className="absolute inset-0 -z-0 rounded-full bg-espresso" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <span className="relative">{c} <sup className="opacity-60">{c === "All" ? works.length : counts[c]}</sup></span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            <AnimatePresence mode="popLayout">
              {list.map((w, i) => (
                <motion.figure
                  layout
                  key={w.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative break-inside-avoid overflow-hidden"
                >
                  <button onClick={() => setOpen(i)} className="block w-full text-left" data-cursor="View" aria-label={`Open ${w.title}`}>
                    <div className="relative overflow-hidden bg-parchment" style={{ aspectRatio: `${w.w}/${w.h}` }}>
                      <img src={img(w.file, "sm")} srcSet={`${img(w.file, "sm")} 900w, ${img(w.file)} 1800w`} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" alt={w.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-md:opacity-100" />
                      {w.video && (
                        <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-noir/60 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur">
                          <Play size={10} aria-hidden /> Film
                        </span>
                      )}
                      {w.placeholder && <span className="absolute left-4 top-4 rounded-full bg-cream/80 px-3 py-1 text-[0.6rem] uppercase tracking-widest">Placeholder</span>}
                      <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-cream opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                        <span className="display block text-2xl">{w.title}</span>
                        <span className="eyebrow mt-1 block !text-[0.56rem] text-cream/70">{w.palette}</span>
                      </figcaption>
                    </div>
                  </button>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal className="mt-16 text-center">
            <p className="font-display text-xl italic text-cocoa">More celebrations are shared regularly on Instagram.</p>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && <Lightbox list={list} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
      </AnimatePresence>
    </>
  );
}
