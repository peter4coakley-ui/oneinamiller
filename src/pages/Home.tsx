import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSeo } from "@/hooks/useSeo";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import CertificationBanner from "@/components/CertificationBanner";
import AboutSection from "@/components/AboutSection";
import StatsBanner from "@/components/StatsBanner";
import AssistantsSection from "@/components/AssistantsSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const location = useLocation();

  useSeo({
    title: "Wedding Planner North Country NY | One in a Miller Events",
    description:
      "One in a Miller Events — Certified Wedding Planning company in the North Country. We craft celebrations that are unmistakably, irreplaceably yours.",
    path: "/",
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen" style={{ background: "#FAF6F0" }}>
      <Navigation />
      <HeroSection />
      <CertificationBanner />
      <AboutSection />
      <StatsBanner />
      <AssistantsSection />
      <ServicesSection />
      <GallerySection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}