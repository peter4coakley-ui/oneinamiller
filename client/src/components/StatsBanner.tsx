/**
 * Stats Banner — One in a Miller Events
 * Design: Warm cream-dark strip with gold stats
 * Subtle, elegant social proof
 */

import { useEffect, useRef } from "react";

const stats = [
  { value: "100+", label: "Events Planned" },
  { value: "5★", label: "Client Rating" },
  { value: "Certified", label: "Wedding Planner" },
  { value: "North Country", label: "Based & Serving" },
];

export default function StatsBanner() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative py-12 overflow-hidden"
      style={{ background: "#2C2416" }}
    >
      {/* Subtle gold lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.4), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.4), transparent)" }}
      />

      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="reveal text-center"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <p
                className="font-display font-light mb-1"
                style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "#D4A855" }}
              >
                {stat.value}
              </p>
              <p
                className="font-body text-xs tracking-widest uppercase"
                style={{ color: "rgba(250, 246, 240, 0.5)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
