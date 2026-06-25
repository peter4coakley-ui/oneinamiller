/**
 * Footer — One in a Miller Events
 * Design: Dark charcoal background, gold accents, transparent logo
 * Mobile: stacked single column, centered brand block
 */

import { Mail, Facebook, Heart } from "lucide-react";

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#2C2416" }}>
      {/* Top gold rule */}
      <div
        className="h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.5), transparent)" }}
      />

      <div className="container py-14 lg:py-16">
        {/* Mobile: stacked brand + links; Desktop: 3-col grid */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img
              src="/manus-storage/logo_transparent_17262514.png"
              alt="One in a Miller Events"
              className="mb-5 w-auto object-contain"
              style={{ height: "60px" }}
            />
            <p
              className="font-body leading-relaxed text-sm max-w-xs"
              style={{ color: "rgba(250, 246, 240, 0.55)", fontWeight: 300 }}
            >
              Certified Wedding Planning company serving the North Country.
              Crafting celebrations that are unmistakably, irreplaceably yours.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="font-body text-xs tracking-widest uppercase mb-5"
              style={{ color: "#B8833A" }}
            >
              Navigate
            </p>
            <ul className="space-y-3 text-center md:text-left">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Process", href: "#process" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm transition-colors duration-200"
                    style={{ color: "rgba(250, 246, 240, 0.55)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color = "#B8833A";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color = "rgba(250, 246, 240, 0.55)";
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="font-body text-xs tracking-widest uppercase mb-5"
              style={{ color: "#B8833A" }}
            >
              Connect
            </p>
            <div className="space-y-4 w-full">
              <a
                href="mailto:Chelsea@oneinamillerevents.com"
                className="flex items-center justify-center md:justify-start gap-3 group"
              >
                <Mail size={14} style={{ color: "#B8833A", flexShrink: 0 }} />
                <span
                  className="font-body text-sm transition-colors duration-200 break-all"
                  style={{ color: "rgba(250, 246, 240, 0.55)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.color = "#B8833A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.color = "rgba(250, 246, 240, 0.55)";
                  }}
                >
                  Chelsea@oneinamillerevents.com
                </span>
              </a>
              <a
                href="https://www.facebook.com/people/One-in-a-Miller-Events/100090509880860"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-3 group"
              >
                <Facebook size={14} style={{ color: "#B8833A", flexShrink: 0 }} />
                <span
                  className="font-body text-sm transition-colors duration-200"
                  style={{ color: "rgba(250, 246, 240, 0.55)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.color = "#B8833A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.color = "rgba(250, 246, 240, 0.55)";
                  }}
                >
                  One in a Miller Events
                </span>
              </a>
            </div>

            {/* CTA */}
            <div className="mt-8 w-full flex justify-center md:justify-start">
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-outline-gold text-xs"
                style={{ borderColor: "rgba(184, 131, 58, 0.5)", color: "#B8833A" }}
              >
                Start Planning
              </button>
            </div>
          </div>
        </div>

        {/* Bottom rule */}
        <div
          className="h-px mb-8"
          style={{ background: "rgba(250, 246, 240, 0.08)" }}
        />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="font-body text-xs text-center md:text-left"
            style={{ color: "rgba(250, 246, 240, 0.3)" }}
          >
            © {new Date().getFullYear()} One in a Miller Events. All rights reserved.
          </p>
          <p
            className="font-body text-xs flex items-center gap-1"
            style={{ color: "rgba(250, 246, 240, 0.3)" }}
          >
            Made with <Heart size={10} fill="rgba(184, 131, 58, 0.6)" stroke="none" className="mx-1" /> in the North Country
          </p>
        </div>
      </div>
    </footer>
  );
}
