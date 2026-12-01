import Hero from "@/components/hero/Hero";
import Manifesto from "@/components/home/Manifesto";
import FeaturedServices from "@/components/home/FeaturedServices";
import Signature from "@/components/home/Signature";
import ArtOfStyling from "@/components/home/ArtOfStyling";
import ColourStory from "@/components/home/ColourStory";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import Reel from "@/components/home/Reel";
import { BookingCTA, InstagramStrip, Testimonials, WhyUs } from "@/components/home/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedServices />
      <Signature />
      <ArtOfStyling />
      <ColourStory />
      <PortfolioPreview />
      <Reel />
      <WhyUs />
      <Testimonials />
      <InstagramStrip />
      <BookingCTA />
    </>
  );
}
