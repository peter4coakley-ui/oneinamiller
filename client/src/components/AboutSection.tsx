/**
 * About Section — One in a Miller Events
 * Design: Asymmetric layout — portrait left, text right
 * Mobile: stacked, full-width, generous spacing
 * Headshot: placeholder block until real photo provided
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-36"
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left: Headshot Placeholder */}
          <div className="reveal relative order-2 lg:order-1">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "2px" }}
            >
              {/* Headshot placeholder */}
              <div
                className="w-full flex flex-col items-center justify-center"
                style={{
                  height: "clamp(320px, 55vw, 560px)",
                  background: "linear-gradient(135deg, #F2EBE0 0%, #E8DDD0 100%)",
                  border: "1.5px dashed rgba(184, 131, 58, 0.45)",
                }}
              >
                {/* Camera icon */}
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  className="mb-4"
                  style={{ opacity: 0.45 }}
                >
                  <path
                    d="M8 16h4l4-6h16l4 6h4a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2z"
                    stroke="#B8833A"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="24" cy="28" r="7" stroke="#B8833A" strokeWidth="1.5" />
                  <circle cx="24" cy="28" r="3" fill="#B8833A" fillOpacity="0.2" />
                </svg>
                <p
                  className="font-display text-center px-8"
                  style={{ color: "#B8833A", fontSize: "18px", fontWeight: 400, fontStyle: "italic", opacity: 0.7 }}
                >
                  Headshot Image Here
                </p>
                <p
                  className="font-body text-center mt-2 px-8"
                  style={{ color: "#9A8A75", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  Chelsea · Lead Wedding Planner
                </p>
              </div>

              {/* Gold frame accent */}
              <div
                className="absolute -bottom-3 -right-3 w-full h-full border pointer-events-none hidden sm:block"
                style={{ borderColor: "rgba(184, 131, 58, 0.25)" }}
              />
            </div>

            {/* Floating credential badge */}
            <div
              className="absolute -bottom-5 left-4 sm:left-8 bg-white py-3 px-5 shadow-lg"
              style={{ borderLeft: "3px solid #B8833A" }}
            >
              <p className="font-body text-xs tracking-widest uppercase text-gold mb-0.5">
                Certified
              </p>
              <p className="font-display text-lg font-medium" style={{ color: "#2C2416" }}>
                Wedding Planner
              </p>
              <p className="font-body text-xs text-gray-500 mt-0.5">North Country, NY</p>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="order-1 lg:order-2 lg:pl-8 pt-2 lg:pt-0">
            <div className="reveal">
              <p className="section-label mb-4">About Chelsea</p>
              <hr
                className="w-16 mb-8"
                style={{ marginLeft: 0, background: "#B8833A", height: "1px", border: "none" }}
              />
            </div>

            <h2
              className="reveal font-display leading-tight mb-6"
              style={{
                fontSize: "clamp(32px, 5vw, 54px)",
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
              className="reveal font-body leading-relaxed mb-5"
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
