import { useEffect } from "react";
import Lenis from "lenis";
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

  // Lenis smooth momentum scrolling is desktop-only; native touch scrolling is
  // lighter and lets Android/iOS prioritize image decoding and lazy loading.
  useEffect(() => {
    const supportsFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!supportsFinePointer || prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Intercept in-page anchor clicks for smooth scroll
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (id && id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el, { offset: -80 });
        }
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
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
