import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import AboutView from "@/components/about/AboutView";
import { BookingCTA } from "@/components/home/Closing";

export const metadata: Metadata = {
  title: "About Us",
  description: "The philosophy behind Events by Dunia — a Sydney studio creating dreamy, beautifully styled celebrations.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        lines={["Dreamy", <><em>celebrations,</em></>, "beautifully styled."]}
        intro="Behind every installation is a simple idea: a celebration should feel as beautiful as it looks."
      />
      <AboutView />
      <BookingCTA />
    </>
  );
}
