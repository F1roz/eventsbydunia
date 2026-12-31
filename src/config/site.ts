/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit business details here.
 *  Everything the website shows about the business comes from
 *  this file, so nothing needs changing inside the components.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Events by Dunia",
  shortName: "ED",
  tagline: "Dreamy celebrations, beautifully styled.",
  location: "Sydney, Australia",
  /** Public URL of the live site (used for SEO and link previews). Change when a custom domain is added. */
  url: "https://eventsbydunia.vercel.app",

  contact: {
    /** Where booking enquiries are delivered. */
    email: "Dunia.wannous1995@gmail.com",
    /** Leave empty ("") to hide the phone number everywhere. */
    phone: "" as string,
  },

  /**
   * Starting price shown across the site (Home, Services, Book).
   * Prices are in Australian dollars. Change the amount here only.
   */
  pricing: {
    startingFrom: "$600",
  },

  social: {
    instagramHandle: "eventsbydunia",
    instagramUrl: "https://www.instagram.com/eventsbydunia/",
  },

  /**
   * Booking form delivery.
   * FormSubmit (free) emails every enquiry to `contact.email`.
   * IMPORTANT: the very first submission triggers an activation
   * email from FormSubmit to that inbox — click "Activate Form"
   * once, and every later enquiry arrives automatically.
   * After activation FormSubmit also gives you a random alias
   * (e.g. "a1b2c3d4...") — paste it into `formsubmitAlias` to keep
   * the email address out of the page source.
   */
  forms: {
    provider: "formsubmit" as const,
    formsubmitAlias: "" as string,
    subject: "New celebration enquiry — Events by Dunia website",
    /** Max inspiration images a visitor can attach. */
    maxImages: 3,
  },

  /**
   * Testimonials render on the homepage ONLY when real ones are
   * added here. Example:
   * { quote: "…", name: "Sarah", event: "Engagement, Parramatta" }
   */
  testimonials: [] as { quote: string; name: string; event?: string }[],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
] as const;

export function formEndpoint() {
  const target = site.forms.formsubmitAlias || site.contact.email;
  return `https://formsubmit.co/ajax/${target}`;
}
