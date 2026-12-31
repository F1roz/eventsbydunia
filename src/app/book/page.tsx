import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/booking/BookingForm";
import { Eyebrow } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Book Your Celebration",
  description: "Start planning your celebration with Events by Dunia — share your date, venue, styling wishes and vision in a few simple steps.",
};

export default function BookPage() {
  return (
    <section className="parchment-wash relative min-h-screen overflow-hidden pb-28 pt-36 md:pb-40 md:pt-44">
      <div aria-hidden className="arch-lines pointer-events-none absolute -right-[25%] top-0 h-[90vh] w-[70%] rounded-t-full text-sand opacity-40 max-md:hidden" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-12">
        <div className="mb-14 max-w-3xl md:mb-20">
          <Eyebrow>Book your celebration</Eyebrow>
          <h1 className="display mt-7 text-[clamp(3rem,7.5vw,7rem)]">
            Let&apos;s plan something <em className="text-cocoa">beautiful.</em>
          </h1>
          <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.85] text-cocoa">
            A few gentle questions about your celebration — it takes about three minutes. Prices start from {site.pricing.startingFrom}, and no payment is needed now: Dunia will call you to confirm, then send an invoice. Prefer email? Write to{" "}
            <a href={`mailto:${site.contact.email}`} className="link-line text-espresso">{site.contact.email}</a>.
          </p>
        </div>
        <Suspense fallback={<div className="h-[60vh] animate-pulse rounded-[28px] bg-linen/70" />}>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
