/**
 * Hero Section — One in a Miller Events
 * Design: Full-bleed wedding reception image, warm overlay
 * Large Cormorant Garamond display headline, staggered entrance
 */

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#2C2416" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/manus-storage/hero_bg_2037f04d.jpg"
          alt="Elegant wedding reception in North Country"
          className="w-full h-full object-cover"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        />
        {/* Multi-layer overlay for depth and text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(44,36,22,0.45) 0%, rgba(44,36,22,0.25) 40%, rgba(44,36,22,0.55) 100%)",
          }}
        />
        {/* Subtle warm vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(44,36,22,0.4) 100%)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-5 sm:px-8 max-w-5xl mx-auto w-full">
        {/* Pre-title label */}
        <div
          className="flex items-center justify-center gap-4 mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
          }}
        >
          <span className="sunburst-line" />
          <span
            className="section-label"
            style={{ color: "#D4A855", letterSpacing: "0.3em" }}
          >
            Certified Wedding Planning
          </span>
          <span className="sunburst-line" />
        </div>

        {/* Main Headline */}
        <h1
          className="font-display text-white leading-none mb-4"
          style={{
            fontSize: "clamp(52px, 8vw, 110px)",
            fontWeight: 300,
            letterSpacing: "-0.01em",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s cubic-bezier(0.23, 1, 0.32, 1) 0.4s",
          }}
        >
          Your Story Deserves
        </h1>

        <h1
          className="font-display leading-none mb-8"
          style={{
            fontSize: "clamp(52px, 8vw, 110px)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "#D4A855",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s cubic-bezier(0.23, 1, 0.32, 1) 0.55s",
          }}
        >
          an Extraordinary Celebration
        </h1>

        {/* Subtext */}
        <p
          className="font-body text-white/80 max-w-xl mx-auto mb-10 leading-relaxed"
          style={{
            fontSize: "clamp(15px, 1.5vw, 17px)",
            fontWeight: 300,
            letterSpacing: "0.02em",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.7s",
          }}
        >
          One in a Miller Events — crafting celebrations that are unmistakably,
          irreplaceably yours. Serving the North Country with heart, intention,
          and meticulous care.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.85s",
          }}
        >
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-gold"
          >
            Start Planning Your Day
          </button>
          <button
            onClick={() => {
              const el = document.querySelector("#gallery");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline-gold"
            style={{ color: "#FAF6F0", borderColor: "rgba(250,246,240,0.6)" }}
          >
            View Our Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors duration-300"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.8s ease 1.2s",
        }}
        aria-label="Scroll down"
      >
        <span className="font-body text-xs tracking-widest uppercase">Discover</span>
        <ChevronDown
          size={18}
          className="animate-bounce"
          style={{ animationDuration: "2s" }}
        />
      </button>
    </section>
  );
}
