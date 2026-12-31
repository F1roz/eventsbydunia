import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/config/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingCTA from "@/components/FloatingCTA";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Luxury Event Styling, Sydney`,
    template: `%s — ${site.name}`,
  },
  description:
    "Dreamy celebrations, beautifully styled. Statement backdrops, premium balloon installations, real-touch florals and elegant draping for life's special moments across Sydney.",
  keywords: ["event styling Sydney", "balloon installations Sydney", "event backdrops", "real-touch florals", "event draping", "birthday styling", "baby shower styling", "engagement styling"],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    title: `${site.name} — Luxury Event Styling, Sydney`,
    description: site.tagline,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Events by Dunia — event styling, Sydney" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Luxury Event Styling, Sydney`,
    description: site.tagline,
    images: ["/og-image.jpg"],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#f4ece1",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.tagline,
  areaServed: "Sydney, Australia",
  priceRange: `From ${site.pricing.startingFrom} AUD`,
  address: { "@type": "PostalAddress", addressLocality: "Sydney", addressRegion: "NSW", addressCountry: "AU" },
  email: site.contact.email,
  sameAs: [site.social.instagramUrl],
  url: site.url,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body className="grain bg-cream text-espresso">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <FloatingCTA />
        <Footer />
      </body>
    </html>
  );
}
