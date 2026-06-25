/**
 * Footer — One in a Miller Events
 * Design: Dark charcoal background, gold accents, logo, links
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

      <div className="container py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            {/* Text-based logo for dark background */}
            <div className="mb-5">
              <p
                className="font-display tracking-widest uppercase"
                style={{ fontSize: "14px", color: "#D4A855", letterSpacing: "0.2em", fontWeight: 400 }}
              >
                One in a Miller
              </p>
              <p
                className="font-script"
                style={{ fontSize: "22px", color: "rgba(212, 168, 85, 0.8)", marginTop: "2px" }}
              >
                Events
              </p>
            </div>
            <p
              className="font-body leading-relaxed text-sm"
              style={{ color: "rgba(250, 246, 240, 0.55)", fontWeight: 300 }}
            >
              Certified Wedding Planning company serving the North Country.
              Crafting celebrations that are unmistakably, irreplaceably yours.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p
              className="font-body text-xs tracking-widest uppercase mb-6"
              style={{ color: "#B8833A" }}
            >
              Navigate
            </p>
            <ul className="space-y-3">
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
          <div>
            <p
              className="font-body text-xs tracking-widest uppercase mb-6"
              style={{ color: "#B8833A" }}
            >
              Connect
            </p>
            <div className="space-y-4">
              <a
                href="mailto:Chelsea@oneinamillerevents.com"
                className="flex items-center gap-3 group"
              >
                <Mail size={14} style={{ color: "#B8833A", flexShrink: 0 }} />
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
                  Chelsea@oneinamillerevents.com
                </span>
              </a>
              <a
                href="https://www.facebook.com/people/One-in-a-Miller-Events/100090509880860"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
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
            <div className="mt-8">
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
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="font-body text-xs"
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
