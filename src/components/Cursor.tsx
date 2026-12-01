"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Elegant two-part cursor: a precise dot and a lagging ring that
 * expands with a label over elements carrying data-cursor="Label".
 * Disabled entirely on touch / coarse pointers.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [state, setState] = useState<"idle" | "link" | "label" | "hidden">("hidden");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setState((s) => (s === "hidden" ? "idle" : s));
      const el = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor], a, button, [role=button], label, summary");
      if (!el) { setState("idle"); setLabel(""); return; }
      const l = el.dataset.cursor;
      if (l) { setLabel(l); setState("label"); } else { setLabel(""); setState("link"); }
    };
    const leave = () => setState("hidden");
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const ringSize = state === "label" ? 92 : state === "link" ? 54 : 34;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <div ref={dot} className="absolute left-0 top-0">
        <div className={`-ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-[#f4ece1] transition-opacity duration-300 ${state === "hidden" || state === "label" ? "opacity-0" : "opacity-100"}`} />
      </div>
      <div ref={ring} className="absolute left-0 top-0">
        <div
          className="flex items-center justify-center rounded-full border border-[#f4ece1]/80 transition-[width,height,margin,background-color,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{
            width: ringSize, height: ringSize, marginLeft: -ringSize / 2, marginTop: -ringSize / 2,
            backgroundColor: state === "label" ? "#f4ece1" : "transparent",
            opacity: state === "hidden" ? 0 : 1,
          }}
        >
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-[#0e0b09]" style={{ opacity: state === "label" ? 1 : 0 }}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
