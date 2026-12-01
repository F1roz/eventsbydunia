import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/portfolio/Gallery";
import { BookingCTA, InstagramStrip } from "@/components/home/Closing";

export const metadata: Metadata = {
  title: "Our Portfolio",
  description: "Balloon styling, event backdrops, real-touch florals, draping and complete celebrations styled by Events by Dunia in Sydney.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our portfolio"
        lines={["Celebrations,", <><em>beautifully</em> kept.</>]}
        intro="A gallery of real celebrations designed and styled by the studio. Filter by style, then open any image to explore it full-screen."
      />
      <Gallery />
      <InstagramStrip />
      <BookingCTA />
    </>
  );
}
