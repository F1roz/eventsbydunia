import Link from "next/link";
import { nav, site } from "@/config/site";
import { services } from "@/data/services";
import { Mail } from "lucide-react";
import { InstagramIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="noir-wash relative overflow-hidden text-cream">
      {/* concentric arch motif */}
      <div aria-hidden className="arch-lines pointer-events-none absolute -bottom-[40%] left-1/2 h-[120%] w-[140%] -translate-x-1/2 rounded-t-full text-champagne opacity-30" />
      <div className="relative mx-auto max-w-[1500px] px-6 pb-10 pt-24 md:px-12">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src="/brand/logo-cream.png" alt={site.name} width={220} height={152} className="h-24 w-auto" loading="lazy" />
            <p className="lede mt-8 max-w-sm text-cream/80"><em>{site.tagline}</em></p>
            <p className="eyebrow mt-6 text-champagne">{site.location}</p>
          </div>
          <div>
            <h2 className="eyebrow mb-6 text-champagne">Explore</h2>
            <ul className="space-y-3">
              {[...nav, { href: "/book", label: "Book your celebration" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="link-line text-cream/80 hover:text-cream">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-6 text-champagne">Services</h2>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`} className="link-line text-cream/80 hover:text-cream">{s.short}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-6 text-champagne">Say hello</h2>
            <ul className="space-y-4 text-cream/80">
              <li>
                <a href={`mailto:${site.contact.email}`} className="link-line inline-flex items-center gap-3 break-all hover:text-cream">
                  <Mail size={15} strokeWidth={1.5} aria-hidden /> {site.contact.email}
                </a>
              </li>
              {site.contact.phone && (
                <li><a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="link-line hover:text-cream">{site.contact.phone}</a></li>
              )}
              <li>
                <a href={site.social.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-3 hover:text-cream">
                  <InstagramIcon size={15} /> @{site.social.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="display mt-24 select-none whitespace-nowrap text-center text-[clamp(3rem,13vw,13rem)] leading-none text-cream/[0.07]">
          Events <em>by</em> Dunia
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="eyebrow !text-[0.6rem] text-cream/40">Dreamy celebrations, beautifully styled</p>
        </div>
      </div>
    </footer>
  );
}
