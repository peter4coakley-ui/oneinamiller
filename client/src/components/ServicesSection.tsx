/**
 * Services Section — One in a Miller Events
 * Design: Cream background, three service cards with gold accents
 * Elegant icons, hover lift effect
 */

import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="17" stroke="#B8833A" strokeWidth="1" />
        <path d="M18 8 L18 28 M8 18 L28 18" stroke="#B8833A" strokeWidth="1" strokeLinecap="round" />
        <circle cx="18" cy="18" r="4" fill="#B8833A" opacity="0.2" />
        <path d="M12 12 L24 24 M24 12 L12 24" stroke="#B8833A" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    title: "Full-Service Planning",
    subtitle: "From vision to vows",
    description:
      "Complete end-to-end wedding coordination from the first consultation through your final dance. We handle every vendor, timeline, and detail — so you can be fully present on your day.",
    features: ["Vendor sourcing & management", "Budget planning", "Design & styling", "Day-of coordination"],
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="8" width="28" height="22" rx="1" stroke="#B8833A" strokeWidth="1" />
        <path d="M4 14 L32 14" stroke="#B8833A" strokeWidth="1" />
        <path d="M12 4 L12 12 M24 4 L24 12" stroke="#B8833A" strokeWidth="1" strokeLinecap="round" />
        <circle cx="12" cy="21" r="1.5" fill="#B8833A" />
        <circle cx="18" cy="21" r="1.5" fill="#B8833A" />
        <circle cx="24" cy="21" r="1.5" fill="#B8833A" />
      </svg>
    ),
    title: "Day-of Coordination",
    subtitle: "Peace of mind, perfected",
    description:
      "You've planned the perfect day — now let us execute it flawlessly. We step in to manage your timeline, vendors, and logistics so you can relax and enjoy every moment.",
    features: ["Rehearsal management", "Vendor communication", "Timeline execution", "Emergency troubleshooting"],
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M18 4 C18 4 6 12 6 20 C6 26.627 11.373 32 18 32 C24.627 32 30 26.627 30 20 C30 12 18 4 18 4Z" stroke="#B8833A" strokeWidth="1" />
        <path d="M18 14 C18 14 12 18 12 22 C12 25.314 14.686 28 18 28 C21.314 28 24 25.314 24 22 C24 18 18 14 18 14Z" fill="#B8833A" opacity="0.15" />
        <path d="M14 20 L17 23 L22 17" stroke="#B8833A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Partial Planning",
    subtitle: "The best of both worlds",
    description:
      "You've started the journey — we'll help you finish it beautifully. Perfect for couples who want professional guidance for specific aspects of their planning process.",
    features: ["Vendor recommendations", "Design consultation", "Budget review", "Final month management"],
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
      id="services"
      ref={sectionRef}
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "#F2EBE0" }}
    >
      {/* Decorative background texture */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.3), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.3), transparent)" }}
      />

      {/* Watercolor accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(184, 131, 58, 0.04) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
        }}
      />

      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="reveal flex items-center justify-center gap-4 mb-4">
            <span className="sunburst-line" />
            <p className="section-label">What We Offer</p>
            <span className="sunburst-line" />
          </div>
          <h2
            className="reveal font-display leading-tight mb-4"
            style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
          >
            Services Crafted{" "}
            <span style={{ fontStyle: "italic", color: "#B8833A" }}>for Every Couple</span>
          </h2>
          <p
            className="reveal font-body max-w-xl mx-auto leading-relaxed"
            style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
          >
            Whether you need a guiding hand from the very beginning or someone to
            bring your vision to life on the big day, we have a service tailored for you.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="reveal group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className="h-full p-10 bg-white transition-all duration-400"
                style={{
                  border: "1px solid rgba(184, 131, 58, 0.15)",
                  boxShadow: "0 2px 20px rgba(44, 36, 22, 0.04)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(44, 36, 22, 0.12)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184, 131, 58, 0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 20px rgba(44, 36, 22, 0.04)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184, 131, 58, 0.15)";
                }}
              >
                {/* Icon */}
                <div className="mb-6">{service.icon}</div>

                {/* Title */}
                <p className="section-label mb-2">{service.subtitle}</p>
                <h3
                  className="font-display text-2xl font-medium mb-4"
                  style={{ color: "#2C2416" }}
                >
                  {service.title}
                </h3>

                {/* Gold rule */}
                <div
                  className="w-10 h-px mb-6"
                  style={{ background: "#B8833A" }}
                />

                {/* Description */}
                <p
                  className="font-body leading-relaxed mb-6"
                  style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 font-body text-sm"
                      style={{ color: "#7A6A55" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: "#B8833A" }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-16">
          <p
            className="font-display text-xl italic mb-6"
            style={{ color: "#5C4A30" }}
          >
            Not sure which package is right for you?
          </p>
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline-gold"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
}
