# Events by Dunia — website

A multi-page, 3D event styling website for **Events by Dunia**, Sydney.
Built with Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP ScrollTrigger · Framer Motion · Lenis · React Hook Form + Zod.

Pages: **Home · Services · Portfolio · About · Book your celebration** (+ a styled 404).

---

## 1. Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # creates the static site in /out
```

## 2. Connect the booking form (one-time, 2 minutes)

Enquiries are emailed by **Web3Forms** (free plan: 250 enquiries a month).

1. Go to https://web3forms.com, enter the inbox that should receive enquiries (Eventsbydunia@gmail.com) and click **Create Access Key**.
2. The key arrives in that inbox. Paste it into `forms.web3formsKey` in `src/config/site.ts`, then commit and push. Vercel redeploys automatically.
3. Send one test enquiry from the live site and check it arrives (look in spam the first time).

The key is public by design, so it is safe to keep in the code. Until a key is set, the form shows a friendly message with a one-click "email your details directly" fallback, so no enquiry is lost.

Photo uploads on the form need the Web3Forms Pro plan. On the free plan, `forms.allowImageUploads` stays `false` and clients add inspiration links instead; set it to `true` after upgrading.

No payment is taken on the website: Dunia calls each client to confirm, then sends an invoice payable by bank transfer.

## 3. Editing content

| What | Where |
| --- | --- |
| Email, phone, Instagram, starting price, form settings, testimonials | `src/config/site.ts` |
| Portfolio photos (titles, categories, alt text) | `src/data/portfolio.ts` + `/public/images/work/` |
| Services copy and the photos each one uses | `src/data/services.ts` |
| Founder name, story, portrait, quote (About page) | `src/content/about.ts` |
| Logo files | `/public/brand/` |
| Videos | `/public/video/` |
| Colours & fonts (design tokens) | `src/app/globals.css` → `@theme` |

**Adding a portfolio photo:** export a ~1800px `.webp` and a ~900px `-sm.webp`
(e.g. `garden-engagement.webp` + `garden-engagement-sm.webp`) into `/public/images/work/`,
then add an entry to `works` in `src/data/portfolio.ts`. Mark temporary images with `placeholder: true`.

**Testimonials** only appear on the homepage once real ones are added to `site.testimonials`.

## 4. Deploy

It is a fully static site, so it can go anywhere:

- **Vercel (recommended):** import the folder/repo at vercel.com → Deploy. No settings needed.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **Any hosting / cPanel:** run `npm run build` and upload the contents of `/out`.

If you add a custom domain later, update `src/config/site.ts` → `url` so link previews use it. The preview image shown when the link is shared is `/public/og-image.jpg` (1200×630).

## 5. Brand system (from the logo)

- **Palette:** Espresso `#2F2119` · Cocoa `#5B4334` · Champagne `#C4A57C` · Gold `#A5845A` · Cream `#F4ECE1` · Linen `#FBF7F1` · Noir `#110C0A`, plus Chrome `#CFCBC6` from the studio's signature black-and-chrome work.
- **Type:** Cormorant Garamond (high-contrast editorial serif, echoing the ED monogram) + Manrope (clean sans), with widely tracked capitals echoing the "EVENTS BY DUNIA" wordmark.
- **Motifs:** the concentric ribbed arch (the studio's signature backdrop) and the sweeping curve of the monogram.

## 6. Performance & accessibility notes

- The 3D hero loads on demand, pauses when off-screen, drops quality on phones and low-power devices, and falls back to a photograph if WebGL is unavailable.
- `prefers-reduced-motion` disables smooth scrolling, the intro and ambient motion.
- The custom cursor is enabled only on mouse/trackpad devices.
- All images are lazy-loaded, responsive WebP; fonts are self-hosted.
