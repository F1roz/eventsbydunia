"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FloatingCTA() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  if (pathname?.startsWith("/book")) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-5 right-5 z-40 md:bottom-8 md:right-8"
          initial={{ y: 30, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/book"
            data-cursor="Begin"
            className="group sheen-border flex items-center gap-3 rounded-full bg-espresso/95 py-2 pl-2 pr-5 text-cream shadow-[0_20px_50px_-15px_rgba(28,20,16,.6)] backdrop-blur"
          >
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#e2cba7] to-gold">
              <span className="absolute inset-0 animate-ping rounded-full bg-champagne/40 [animation-duration:2.6s]" aria-hidden />
              <svg viewBox="0 0 24 24" className="relative h-4 w-4 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M4 20V11a8 8 0 0 1 16 0v9" /><path d="M8 20v-8a4 4 0 0 1 8 0v8" />
              </svg>
            </span>
            <span className="eyebrow !text-[0.62rem] !tracking-[0.22em]">Plan your celebration</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
