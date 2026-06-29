import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Gallery from "@/components/landing/Gallery";
import ExplodedCar from "@/components/landing/ExplodedCar";
import Reviews from "@/components/landing/Reviews";
import InsuranceTimeline from "@/components/landing/InsuranceTimeline";
import WorkshopShowcase from "@/components/landing/WorkshopShowcase";
import BrandsMarquee from "@/components/landing/BrandsMarquee";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";
import { BUSINESS } from "@/lib/constants";

export default function Landing() {
  useEffect(() => {
    document.title = `${BUSINESS.fullName} — ${BUSINESS.tagline}`;
    // basic meta description
    const desc =
      "Pooja Car AC & Multi Car Service Station, Ahilyanagar — Car AC repair, gas filling, Hyundai & Kia black-oil AC specialists, engine, suspension, brake, electrical, diagnostics, dent paint, accidental repairs and cashless insurance claim assistance.";
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
    }
    m.setAttribute("content", desc);
  }, []);

  return (
    <main data-testid="landing-page" className="relative bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <BrandsMarquee />
      <WhyChooseUs />
      <Gallery />
      <ExplodedCar />
      <InsuranceTimeline />
      <WorkshopShowcase />
      <Reviews />
      <Contact />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
