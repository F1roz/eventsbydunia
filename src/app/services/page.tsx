import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesView from "@/components/services/ServicesView";
import { BookingCTA } from "@/components/home/Closing";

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
      />
      <ServicesView />
      <BookingCTA title={<>Have something <em className="text-champagne">in mind?</em></>} sub="Tell us about your celebration — whether it's one statement backdrop or a fully styled room — and we'll take it from there." />
    </>
  );
}
