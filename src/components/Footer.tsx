/**
 * Footer — One in a Miller Events
 * Design: Dark charcoal background, gold accents, transparent logo
 * Mobile: stacked single column, centered brand block
 */

import { Mail, Facebook, Heart } from "lucide-react";
import { Link } from "react-router-dom";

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
              src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/dd92501e-af16-4796-8f18-64687fbf22e5_compressed_dd5455b3-444e-4e16-b666-8cc9b007f636-removebg-preview.webp"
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

            {/* Certification Seal */}
            <div className="mt-5 flex items-center gap-3">
              <img
                src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/ccc0e998-9f5a-4293-9635-504c3a4fac11_compressed_f5b18fef-e56e-4c2c-83c4-7ef4dfc289f7-removebg-preview.webp"
                alt="Certified Wedding Planner Society"
                className="w-12 h-12 object-contain"
              />
              <div>
                <p className="font-body text-[10px] tracking-widest uppercase" style={{ color: "#B8833A" }}>
                  Certified Member
                </p>
                <p className="font-body text-xs" style={{ color: "rgba(250, 246, 240, 0.45)" }}>
                  Wedding Planner Society
                </p>
              </div>
            </div>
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
              <li>
                <Link
                  to="/full-service-wedding-planning"
                  className="font-body text-sm transition-colors duration-200 whitespace-nowrap"
                  style={{ color: "rgba(250, 246, 240, 0.55)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250, 246, 240, 0.55)";
                  }}
                >
                  Full-Service Wedding Planning
                </Link>
              </li>
              <li>
                <Link
                  to="/month-of-wedding-coordination"
                  className="font-body text-sm transition-colors duration-200 whitespace-nowrap"
                  style={{ color: "rgba(250, 246, 240, 0.55)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250, 246, 240, 0.55)";
                  }}
                >
                  Month-of Wedding Coordination
                </Link>
              </li>
              <li>
                <a
                  href="https://app.nocoos.com/signin?redirect=/project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm transition-colors duration-200"
                  style={{ color: "rgba(250, 246, 240, 0.55)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250, 246, 240, 0.55)";
                  }}
                >
                  Admin Log In
                </a>
              </li>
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
          <div className="flex items-center gap-4">
            <p
              className="font-body text-xs flex items-center gap-1"
              style={{ color: "rgba(250, 246, 240, 0.3)" }}
            >
              Made with <Heart size={10} fill="rgba(184, 131, 58, 0.6)" stroke="none" className="mx-1" /> in the North Country
            </p>
            <a
              href="https://nocoos.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs transition-colors duration-200 whitespace-nowrap"
              style={{ color: "rgba(250, 246, 240, 0.3)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250, 246, 240, 0.3)";
              }}
            >
              Built by NOCO OS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
