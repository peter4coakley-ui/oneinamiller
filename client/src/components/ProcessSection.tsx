/**
 * Process Section — One in a Miller Events
 * Design: Sage green background, numbered steps with connecting line
 * Warm, editorial feel
 */

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We start with a relaxed conversation — getting to know you, your vision, and what makes your love story uniquely yours. No pressure, just connection.",
  },
  {
    number: "02",
    title: "Proposal & Planning",
    description:
      "I craft a personalized proposal outlining services, investment, and a preliminary vision for your day. Once we're aligned, the real planning begins.",
  },
  {
    number: "03",
    title: "Design & Curation",
    description:
      "Together we develop your aesthetic — mood boards, color palettes, vendor recommendations, and a detailed timeline that brings your vision to life.",
  },
  {
    number: "04",
    title: "Your Perfect Day",
    description:
      "On the day itself, I'm there from first light to last dance — managing every detail so you can be fully present and completely at ease.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "#5C6B4A" }}
    >
      {/* Decorative elements */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(212, 168, 85, 0.4), transparent)" }}
      />
      <div
        className="absolute -top-32 -right-32 w-96 h-96 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(212, 168, 85, 0.08) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
        }}
      />

      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="reveal flex items-center justify-center gap-4 mb-4">
            <span className="sunburst-line" style={{ background: "rgba(212, 168, 85, 0.6)" }} />
            <p className="section-label" style={{ color: "#D4A855" }}>How It Works</p>
            <span className="sunburst-line" style={{ background: "rgba(212, 168, 85, 0.6)" }} />
          </div>
          <h2
            className="reveal font-display leading-tight mb-4"
            style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "#FAF6F0" }}
          >
            The Journey to{" "}
            <span style={{ fontStyle: "italic", color: "#D4A855" }}>Your Perfect Day</span>
          </h2>
          <p
            className="reveal font-body max-w-lg mx-auto leading-relaxed"
            style={{ color: "rgba(250, 246, 240, 0.7)", fontSize: "16px", fontWeight: 300 }}
          >
            Our process is designed to be as joyful as the celebration itself — clear,
            collaborative, and completely centered on you.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-8 left-0 right-0 h-px hidden lg:block"
            style={{
              background: "linear-gradient(to right, transparent, rgba(212, 168, 85, 0.3), rgba(212, 168, 85, 0.3), transparent)",
              top: "28px",
              left: "12.5%",
              right: "12.5%",
            }}
          />

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="reveal text-center lg:text-left"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              {/* Step number */}
              <div className="relative inline-block mb-6">
                <div
                  className="w-14 h-14 flex items-center justify-center mx-auto lg:mx-0"
                  style={{
                    border: "1px solid rgba(212, 168, 85, 0.5)",
                    background: "rgba(212, 168, 85, 0.08)",
                  }}
                >
                  <span
                    className="font-display font-light"
                    style={{ color: "#D4A855", fontSize: "22px" }}
                  >
                    {step.number}
                  </span>
                </div>
              </div>

              <h3
                className="font-display text-2xl font-medium mb-3"
                style={{ color: "#FAF6F0" }}
              >
                {step.title}
              </h3>

              <div
                className="w-8 h-px mb-4 mx-auto lg:mx-0"
                style={{ background: "rgba(212, 168, 85, 0.5)" }}
              />

              <p
                className="font-body leading-relaxed"
                style={{ color: "rgba(250, 246, 240, 0.7)", fontSize: "15px", fontWeight: 300 }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="reveal text-center mt-20 max-w-2xl mx-auto">
          <p
            className="font-display text-2xl lg:text-3xl italic leading-relaxed"
            style={{ color: "rgba(250, 246, 240, 0.9)", fontWeight: 300 }}
          >
            "Every detail, every moment, every memory — crafted with intention and love."
          </p>
          <p className="section-label mt-4" style={{ color: "#D4A855" }}>
            — Chelsea, One in a Miller Events
          </p>
        </div>
      </div>
    </section>
  );
}
