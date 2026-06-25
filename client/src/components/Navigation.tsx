/**
 * Navigation Component — One in a Miller Events
 * Design: North Country Warmth
 * Transparent on hero, transitions to cream/white on scroll
 * Logo: Official transparent PNG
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

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(250, 246, 240, 0.97)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(184, 131, 58, 0.15)" : "none",
        }}
      >
        <div className="container">
          <div
            className="flex items-center justify-between"
            style={{ height: scrolled ? "68px" : "80px", transition: "height 0.4s ease" }}
          >
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex items-center flex-shrink-0"
            >
              <img
                src="/manus-storage/logo_transparent_17262514.png"
                alt="One in a Miller Events"
                className="w-auto object-contain transition-all duration-500"
                style={{
                  height: scrolled ? "44px" : "50px",
                  filter: scrolled
                    ? "none"
                    : "drop-shadow(0 1px 3px rgba(0,0,0,0.3)) brightness(1.05)",
                }}
              />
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
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavClick("#contact")}
                className="hidden md:inline-flex btn-gold text-xs"
                style={!scrolled ? { background: "rgba(184, 131, 58, 0.85)", backdropFilter: "blur(4px)" } : {}}
              >
                Let's Plan Together
              </button>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-sm transition-colors duration-200"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                style={{
                  color: scrolled ? "#2C2416" : "#FAF6F0",
                  background: menuOpen ? "rgba(184,131,58,0.1)" : "transparent",
                }}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay — full screen, elegant */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          background: "#FAF6F0",
          transition: "opacity 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {/* Top bar with logo + close */}
        <div
          className="flex items-center justify-between px-6 flex-shrink-0"
          style={{ height: "80px", borderBottom: "1px solid rgba(184,131,58,0.12)" }}
        >
          <img
            src="/manus-storage/logo_transparent_17262514.png"
            alt="One in a Miller Events"
            style={{ height: "42px", width: "auto", objectFit: "contain" }}
          />
          <button
            className="flex items-center justify-center w-10 h-10"
            onClick={() => setMenuOpen(false)}
            style={{ color: "#2C2416" }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links — large, staggered */}
        <div className="flex-1 flex flex-col justify-center px-8 gap-1">
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-left py-4 font-display transition-all duration-200 border-b"
              style={{
                fontSize: "clamp(28px, 8vw, 40px)",
                fontWeight: 300,
                color: "#2C2416",
                borderColor: "rgba(184,131,58,0.1)",
                transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
                opacity: menuOpen ? 1 : 0,
                transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${i * 55 + 80}ms`,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#B8833A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#2C2416"; }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Bottom CTA + contact */}
        <div
          className="px-8 pb-10 flex flex-col gap-4"
          style={{
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${navLinks.length * 55 + 100}ms`,
          }}
        >
          <button
            onClick={() => handleNavClick("#contact")}
            className="btn-gold w-full justify-center text-sm"
          >
            Let's Plan Together
          </button>
          <a
            href="mailto:Chelsea@oneinamillerevents.com"
            className="font-body text-sm text-center"
            style={{ color: "#B8833A", letterSpacing: "0.02em" }}
          >
            Chelsea@oneinamillerevents.com
          </a>
        </div>
      </div>
    </>
  );
}
