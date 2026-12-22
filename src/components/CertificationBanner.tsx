/**
 * Certification Banner — One in a Miller Events
 * Elegant trust strip between Hero and About sections
 * Showcases the Wedding Planner Society certification
 */

import { useEffect, useRef } from "react";
import { Award } from "lucide-react";

export default function CertificationBanner() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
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
      className="relative py-10 overflow-hidden"
      style={{ background: "#F2EBE0" }}
    >
      {/* Top and bottom gold accent lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.4), transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.4), transparent)",
        }}
      />

      <div className="container">
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
          {/* Certification Seal */}
          <img
            src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/ccc0e998-9f5a-4293-9635-504c3a4fac11_compressed_f5b18fef-e56e-4c2c-83c4-7ef4dfc289f7-removebg-preview.webp"
            alt="Certified Wedding Planner Society Seal"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain flex-shrink-0"
          />

          {/* Divider */}
          <div
            className="hidden sm:block w-px h-10"
            style={{ background: "rgba(184, 131, 58, 0.3)" }}
          />

          {/* Text Content */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Award size={14} style={{ color: "#B8833A" }} />
              <p
                className="font-body text-xs tracking-widest uppercase"
                style={{ color: "#B8833A" }}
              >
                Certified Member
              </p>
            </div>
            <p
              className="font-display text-lg sm:text-xl font-medium"
              style={{ color: "#2C2416" }}
            >
              Wedding Planner Society
            </p>
            <p
              className="font-body text-xs mt-0.5"
              style={{ color: "#7A6A55" }}
            >
              World's largest certified membership of professional wedding planners
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}