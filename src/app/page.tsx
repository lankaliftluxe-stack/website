import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import HowItWorks from "@/components/home/HowItWorks";
import TopExperiences from "@/components/home/TopExperiences";
import TourPackages from "@/components/home/TourPackages";
import AirportTransfers from "@/components/home/AirportTransfers";
import Fleet from "@/components/home/Fleet";
import GallerySection from "@/components/home/GallerySection";
import AboutSriLanka from "@/components/home/AboutSriLanka";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import Banner from "@/components/home/Banner";
import Cta from "@/components/home/Cta";
import IconStrip from "@/components/ui/IconStrip";

export const metadata: Metadata = {
  title: "Luxury Sri Lanka Tours & Airport Transfers",
  description: "Private tours, airport transfers and comfortable vehicles across Sri Lanka.",
};

const experienceIdeas = [
  { icon: "vacations", label: "Beaches" },
  { icon: "camera", label: "Wildlife Safaris" },
  { icon: "tea-leaf", label: "Tea Country" },
  { icon: "wat-phra-kaew", label: "Culture and Heritage" },
  { icon: "lotus", label: "Wellness" },
  { icon: "hiking", label: "Adventure" },
];
const services = [
  { icon: "airplane", label: "Airport Transfers" },
  { icon: "online-chat", label: "24/7 Support" },
  { icon: "price-tag", label: "Fixed Prices" },
  { icon: "identity-card", label: "Licensed Drivers" },
  { icon: "shield-badge", label: "Insured Rides" },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <HowItWorks />
      <TopExperiences />
      <IconStrip items={experienceIdeas} />
      <TourPackages />
      <AirportTransfers />
      <Fleet />
      <GallerySection />
      <IconStrip items={services} />
      <AboutSriLanka />
      <Testimonials />
      <Faq />
      <Banner />
      <Cta />
    </main>
  );
}
