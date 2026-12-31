import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesView from "@/components/services/ServicesView";
import { BookingCTA } from "@/components/home/Closing";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Event backdrops, premium balloon styling, real-touch florals, elegant draping and custom celebration styling across Sydney.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        lines={["Every element,", <><em>beautifully</em> considered.</>]}
        intro="Five ways we bring a celebration to life — on their own, or composed together into one complete atmosphere. Every design is created around your occasion, palette and space."
        aside={
          <p className="mt-8 inline-flex items-baseline gap-3 rounded-full border border-gold/40 bg-linen/70 px-6 py-3">
            <span className="eyebrow text-gold">Prices start from</span>
            <span className="display text-3xl text-espresso">{site.pricing.startingFrom}</span>
          </p>
        }
      />
      <ServicesView />
      <BookingCTA title={<>Have something <em className="text-champagne">in mind?</em></>} sub="Tell us about your celebration — whether it's one statement backdrop or a fully styled room — and we'll take it from there." />
    </>
  );
}
