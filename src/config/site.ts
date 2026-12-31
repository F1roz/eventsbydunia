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
    email: "Eventsbydunia@gmail.com",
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
   * Booking form delivery — Web3Forms (free: 250 enquiries/month).
   * 1. Go to https://web3forms.com, enter the inbox that should receive
   *    enquiries (Eventsbydunia@gmail.com) and click "Create Access Key".
   * 2. The key arrives by email. Paste it into `web3formsKey` below.
   * The key is public by design, so it is safe in this file.
   */
  forms: {
    provider: "web3forms" as const,
    web3formsKey: "" as string,
    subject: "New celebration enquiry — Events by Dunia website",
    /**
     * Photo uploads need the Web3Forms Pro plan. On the free plan keep
     * this false: clients add inspiration links instead.
     */
    allowImageUploads: false as boolean,
    /** Max inspiration images a visitor can attach (Pro plan only). */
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

export const formEndpoint = () => "https://api.web3forms.com/submit";
