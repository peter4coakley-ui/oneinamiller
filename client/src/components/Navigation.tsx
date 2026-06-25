/**
 * Navigation Component — One in a Miller Events
 * Design: North Country Warmth
 * Transparent on hero, transitions to cream/white on scroll
 * Logo: ONE IN A MILLER Events with sunburst mark
 */

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(250, 246, 240, 0.96)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(184, 131, 58, 0.15)" : "none",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex items-center gap-3 flex-shrink-0"
            >
              {/* Logo image — shown on scroll (light bg), hidden on hero */}
              <img
                src="/manus-storage/logo_38cdfe12.jpg"
                alt="One in a Miller Events"
                className="w-auto object-contain transition-all duration-500"
                style={{
                  height: scrolled ? "48px" : "52px",
                  opacity: scrolled ? 1 : 0,
                  position: scrolled ? "relative" : "absolute",
                }}
              />
              {/* Text logo for hero (white) */}
              {!scrolled && (
                <div className="flex flex-col leading-none">
                  <span
                    className="font-display tracking-widest uppercase"
                    style={{ fontSize: "13px", color: "#FAF6F0", letterSpacing: "0.25em", fontWeight: 400 }}
                  >
                    One in a Miller
                  </span>
                  <span
                    className="font-script"
                    style={{ fontSize: "18px", color: "#D4A855", marginTop: "2px" }}
                  >
                    Events
                  </span>
                </div>
              )}
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                  style={{ color: scrolled ? "#2C2416" : "rgba(250, 246, 240, 0.9)" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleNavClick("#contact")}
                className="hidden md:inline-flex btn-gold text-xs"
                style={!scrolled ? { background: "rgba(184, 131, 58, 0.85)", backdropFilter: "blur(4px)" } : {}}
              >
                Let's Plan Together
              </button>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden p-2 rounded"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                style={{ color: scrolled ? "#2C2416" : "#FAF6F0" }}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-400"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          background: "rgba(250, 246, 240, 0.98)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <img
            src="/manus-storage/logo_38cdfe12.jpg"
            alt="One in a Miller Events"
            className="h-16 w-auto object-contain mb-4"
          />
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="font-display text-4xl font-light transition-all duration-200"
              style={{
                color: "#2C2416",
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
                transition: `all 0.4s cubic-bezier(0.23, 1, 0.32, 1) ${i * 60}ms`,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#B8833A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#2C2416"; }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="btn-gold mt-4"
            style={{
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
              transition: `all 0.4s cubic-bezier(0.23, 1, 0.32, 1) ${navLinks.length * 60}ms`,
            }}
          >
            Let's Plan Together
          </button>
        </div>
      </div>
    </>
  );
}
