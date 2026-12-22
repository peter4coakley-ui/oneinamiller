/**
 * Hero Section — One in a Miller Events
 * Design: Split layout. Left: solid warm background with clean text.
 * Right: beautiful wedding image. Bright, readable, logo-friendly.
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
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#FAF6F0" }}
    >
      <div className="container w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-24 lg:py-0">
          {/* Left: Text Content */}
          <div className="relative z-10 text-center lg:text-left order-2 lg:order-1">
            {/* Pre-title */}
            <div
              className="flex items-center justify-center lg:justify-start gap-4 mb-6"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
              }}
            >
              <span
                className="hidden lg:inline-block h-px w-12"
                style={{ background: "#B8833A" }}
              />
              <span
                className="section-label"
                style={{ color: "#B8833A", letterSpacing: "0.3em" }}
              >
                Certified Wedding Planning
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display leading-none mb-8"
              style={{
                fontSize: "clamp(42px, 6vw, 80px)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "#2C2416",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.9s cubic-bezier(0.23, 1, 0.32, 1) 0.4s",
              }}
            >
              Your Story Deserves
              <br />
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>
                an Extraordinary Celebration
              </span>
            </h1>

            {/* Subtext */}
            <p
              className="font-body max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed"
              style={{
                fontSize: "clamp(15px, 1.4vw, 17px)",
                fontWeight: 300,
                letterSpacing: "0.02em",
                color: "#5C4A30",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.7s",
              }}
            >
              One in a Miller Events — crafting celebrations that are
              unmistakably, irreplaceably yours. Serving the North Country with
              heart, intention, and meticulous care.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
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
              >
                View Our Work
              </button>
            </div>
          </div>

          {/* Right: Image */}
          <div
            className="relative order-1 lg:order-2 flex items-center justify-center"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.3s",
            }}
          >
            <div
              className="relative w-full aspect-[4/5] lg:aspect-[3/4] max-h-[70vh] overflow-hidden"
              style={{
                borderRadius: "4px",
                boxShadow: "0 24px 80px rgba(44, 36, 22, 0.12)",
              }}
            >
              <img
                src="https://readdy.ai/api/search-image?query=Elegant%20outdoor%20wedding%20ceremony%20detail%20close-up%20of%20white%20roses%20and%20soft%20cream%20fabric%20draping%20with%20golden%20sunlight%20and%20warm%20neutral%20earth%20tones%2C%20shallow%20depth%20of%20field%2C%20soft%20romantic%20editorial%20photography%20with%20dreamy%20bokeh&width=800&height=1000&seq=hero-split-01&orientation=portrait"
                alt="Elegant wedding flowers and draping"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative floating accent */}
            <div
              className="absolute -bottom-6 -left-6 w-32 h-32 hidden lg:block"
              style={{
                background: "rgba(184, 131, 58, 0.08)",
                borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
              }}
            />
            <div
              className="absolute -top-4 -right-4 w-20 h-20 hidden lg:block"
              style={{
                background: "rgba(184, 131, 58, 0.06)",
                borderRadius: "40% 60% 30% 70% / 60% 40% 70% 30%",
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors duration-300 hover:opacity-80"
        style={{
          color: "#B8833A",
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