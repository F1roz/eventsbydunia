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

## 2. Make the booking form deliver emails (one-time, 1 minute)

Enquiries are sent by **FormSubmit** (free) to the address in `src/config/site.ts` → `contact.email`
(currently `Dunia.wannous1995@gmail.com`).

1. Deploy the site (step 4) and submit **one test enquiry** from the live site.
2. FormSubmit emails that inbox an **"Activate Form"** message — click the button. (Check spam/promotions too.)
3. From then on every enquiry arrives as a neat table email, with any inspiration images attached. Replying to the email replies straight to the client.

Optional: after activating, FormSubmit shows a random alias string. Paste it into
`forms.formsubmitAlias` in `src/config/site.ts` to hide the email address from the page source.

> Until the form is activated, a visitor who submits sees a friendly error with a
> one-click "email your details directly" fallback, so no enquiry is lost.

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
