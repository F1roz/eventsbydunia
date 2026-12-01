"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/config/site";
import { Magnetic } from "./ui";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-cream">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          className={`mx-auto mt-3 flex max-w-[1500px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-700 md:mx-6 md:px-6 ${
            scrolled && !open ? "mx-3 bg-linen/75 shadow-[0_10px_40px_-20px_rgba(47,33,25,.35)] backdrop-blur-xl" : "mx-1 bg-transparent"
          }`}
        >
          <Link href="/" aria-label={`${site.name} — home`} className="relative z-10 flex items-center" data-cursor="Home">
            <img src="/brand/logo-espresso.png" alt={site.name} width={120} height={83} className="h-11 w-auto md:h-14" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className="link-line eyebrow pb-1 !tracking-[0.28em] text-espresso"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Magnetic>
                <Link href="/book" className="btn btn-solid !px-6 !py-3.5" data-cursor="Book">
                  <span>Book your celebration</span>
                </Link>
              </Magnetic>
            </div>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-espresso/20 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-5 bg-espresso transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-5 bg-espresso transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="parchment-wash fixed inset-0 z-40 flex flex-col justify-between px-7 pb-10 pt-28"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {[...nav, { href: "/book", label: "Book" }].map((n, i) => (
                <motion.div key={n.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={n.href} className="display flex items-baseline gap-4 text-[3.4rem] text-espresso">
                    <span className="eyebrow text-gold">0{i + 1}</span>
                    {n.label === "Book" ? <em>Book now</em> : n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="space-y-2 text-sm text-cocoa">
              <p className="eyebrow text-gold">{site.location}</p>
              <a href={`mailto:${site.contact.email}`} className="block">{site.contact.email}</a>
              <a href={site.social.instagramUrl} target="_blank" rel="noopener noreferrer" className="block">@{site.social.instagramHandle}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
