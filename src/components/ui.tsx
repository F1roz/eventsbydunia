"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useRef, type ReactNode, type CSSProperties, type ElementType } from "react";
import { ArrowUpRight } from "lucide-react";

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = "translate3d(0,0,0)"; };
  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`inline-block transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${className}`}
    >
      {children}
    </span>
  );
}

/* ───────── Buttons ───────── */
type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "champagne";
  dark?: boolean;
  cursor?: string;
  className?: string;
  icon?: boolean;
};
export function Button({ href, children, variant = "solid", dark, cursor, className = "", icon = true }: BtnProps) {
  const cls = `btn btn-${variant} ${dark ? "on-dark" : ""} ${className}`;
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      {icon && <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden />}
    </>
  );
  const external = /^(https?:|mailto:|tel:)/.test(href);
  return (
    <Magnetic>
      {external ? (
        <a href={href} data-cursor={cursor} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {inner}
        </a>
      ) : (
        <Link href={href} data-cursor={cursor} className={cls}>{inner}</Link>
      )}
    </Magnetic>
  );
}

/* ───────── Reveal on scroll ───────── */
const tagCache = new Map<ElementType, ElementType>();
function motionTag(as: ElementType): ElementType {
  if (!tagCache.has(as)) tagCache.set(as, motion.create(as as never) as ElementType);
  return tagCache.get(as)!;
}
export function Reveal({
  children, delay = 0, y = 34, className = "", as = "div", style,
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: ElementType; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  const MotionTag = motionTag(as);
  return (
    <MotionTag
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ───────── Line-by-line masked headline ───────── */
const lineV: Variants = {
  hidden: { y: "110%", rotate: 2 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 1.25, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] } }),
};
export function Lines({
  lines, className = "", as = "h2", delay = 0, animateNow = false,
}: { lines: ReactNode[]; className?: string; as?: "h1" | "h2" | "h3" | "p"; delay?: number; animateNow?: boolean }) {
  const reduce = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            variants={lineV}
            custom={i + delay * 10}
            initial={reduce ? false : "hidden"}
            {...(animateNow ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-8% 0px" } })}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ───────── Eyebrow with rule ───────── */
export function Eyebrow({ children, className = "", light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${light ? "text-champagne" : "text-gold"} ${className}`}>
      <span className="h-px w-10 bg-current opacity-70" aria-hidden />
      {children}
    </p>
  );
}

/* ───────── Logo flourish (the sweeping curve of the monogram) ───────── */
export function Flourish({ className = "", draw = true }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 600 120" fill="none" className={className} aria-hidden>
      <motion.path
        d="M4 96 C 120 20, 260 8, 330 46 S 470 118, 596 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={draw ? { pathLength: 0, opacity: 0 } : false}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

/* ───────── Image with lazy loading & arch option ───────── */
export function Photo({
  src, alt, className = "", imgClassName = "", priority, sizes, style,
}: { src: string; alt: string; className?: string; imgClassName?: string; priority?: boolean; sizes?: string; style?: CSSProperties }) {
  const sm = src.replace(/\.webp$/, "-sm.webp");
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-parchment ${className}`} style={style}>
      <img
        src={src}
        srcSet={src.endsWith(".webp") && !src.endsWith("-sm.webp") ? `${sm} 900w, ${src} 1800w` : undefined}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
