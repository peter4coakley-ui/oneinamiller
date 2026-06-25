/**
 * About Section — One in a Miller Events
 * Design: Asymmetric layout — portrait left, text right
 * Watercolor blob decorative elements in background
 */

import { useEffect, useRef } from "react";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Certified Wedding Planner",
  "North Country specialist",
  "Full-service & day-of coordination",
  "Personalized, detail-driven approach",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("visible");
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-28 lg:py-36"
      style={{ background: "#FAF6F0" }}
    >
      {/* Watercolor blob decorations */}
      <div
        className="absolute -top-20 -left-20 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(196, 175, 160, 0.18) 0%, transparent 70%)",
          transform: "rotate(-15deg)",
        }}
      />
      <div
        className="absolute -bottom-10 right-0 w-80 h-80 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(184, 131, 58, 0.08) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
        }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Portrait Image */}
          <div className="reveal relative">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "2px" }}
            >
              <img
                src="/manus-storage/planner_portrait_a3b9a430.jpg"
                alt="Chelsea — Lead Wedding Planner at One in a Miller Events"
                className="w-full object-cover"
                style={{ height: "580px", objectPosition: "top" }}
              />
              {/* Gold frame accent */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full border pointer-events-none"
                style={{ borderColor: "rgba(184, 131, 58, 0.3)" }}
              />
            </div>

            {/* Floating credential badge */}
            <div
              className="absolute -bottom-6 left-8 bg-white py-4 px-6 shadow-lg"
              style={{ borderLeft: "3px solid #B8833A" }}
            >
              <p className="font-body text-xs tracking-widest uppercase text-gold mb-1">
                Certified
              </p>
              <p className="font-display text-xl font-medium" style={{ color: "#2C2416" }}>
                Wedding Planner
              </p>
              <p className="font-body text-xs text-gray-500 mt-1">North Country, NY</p>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="lg:pl-8">
            <div className="reveal">
              <p className="section-label mb-4">About Chelsea</p>
              <hr className="gold-rule w-16 mb-8" style={{ marginLeft: 0, background: "#B8833A", height: "1px", border: "none" }} />
            </div>

            <h2
              className="reveal font-display leading-tight mb-6"
              style={{
                fontSize: "clamp(36px, 4vw, 54px)",
                fontWeight: 400,
                color: "#2C2416",
                lineHeight: 1.15,
              }}
            >
              Planning Celebrations{" "}
              <em style={{ fontStyle: "italic", color: "#B8833A" }}>
                as Unique as You
              </em>
            </h2>

            <p
              className="reveal font-body leading-relaxed mb-6"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Welcome to One in a Miller Events — a Certified Wedding Planning company
              rooted in the beauty of the North Country. I'm Chelsea, and I believe
              that every couple deserves a celebration that feels entirely, authentically
              theirs.
            </p>

            <p
              className="reveal font-body leading-relaxed mb-8"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              From intimate gatherings under the stars to grand tented receptions,
              I bring meticulous attention to detail, genuine warmth, and years of
              expertise to every event I touch. Your vision is my blueprint — and
              your joy is my measure of success.
            </p>

            {/* Highlights */}
            <ul className="reveal space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle
                    size={16}
                    style={{ color: "#B8833A", flexShrink: 0 }}
                  />
                  <span
                    className="font-body text-sm"
                    style={{ color: "#2C2416", letterSpacing: "0.02em" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="reveal">
              <button
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-gold"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
