/**
 * Navigation Component — One in a Miller Events
 * Brighter, logo-forward nav with enhanced visibility
 * Section links use react-router so they work across pages (home + blog)
 */

import { Fragment, useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const sectionLinks = [
  { label: "About", id: "about" },
  { label: "Team", id: "team" },
  { label: "Services", id: "services" },
  { label: "Gallery", id: "gallery" },
  { label: "Process", id: "process" },
  { label: "Contact", id: "contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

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

  const closeMenu = () => setMenuOpen(false);

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navTextStyle = {
    color: "#2C2416",
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled || !isHome
            ? "rgba(250, 246, 240, 0.97)"
            : "transparent",
          backdropFilter: scrolled || !isHome ? "blur(16px)" : "none",
          boxShadow: scrolled || !isHome ? "0 1px 0 rgba(184, 131, 58, 0.15)" : "none",
        }}
      >
        <div className="container">
          <div
            className="flex items-center justify-between"
            style={{ height: scrolled || !isHome ? "72px" : "84px", transition: "height 0.4s ease" }}
          >
            {/* Logo — larger with bright backdrop pill on dark hero */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="flex items-center flex-shrink-0"
            >
              <div
                className="flex items-center justify-center transition-all duration-500"
                style={{
                  height: scrolled || !isHome ? "52px" : "60px",
                  width: scrolled || !isHome ? "auto" : "auto",
                  padding: scrolled || !isHome ? "0" : "6px 14px",
                  borderRadius: scrolled || !isHome ? "0" : "8px",
                  background: scrolled || !isHome ? "transparent" : "rgba(250, 246, 240, 0.75)",
                  backdropFilter: scrolled || !isHome ? "none" : "blur(8px)",
                }}
              >
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/dd92501e-af16-4796-8f18-64687fbf22e5_compressed_dd5455b3-444e-4e16-b666-8cc9b007f636-removebg-preview.webp"
                  alt="One in a Miller Events"
                  className="w-auto object-contain transition-all duration-500"
                  style={{
                    height: scrolled || !isHome ? "44px" : "52px",
                    filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1)) brightness(1.02)",
                  }}
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {sectionLinks.map((link) => (
                <Fragment key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    onClick={closeMenu}
                    className="nav-link font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                    style={navTextStyle}
                  >
                    {link.label}
                  </Link>
                  {link.id === "services" && (
                    <Link
                      to="/month-of-wedding-coordination"
                      onClick={closeMenu}
                      className="nav-link font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                      style={navTextStyle}
                    >
                      Month-of
                    </Link>
                  )}
                </Fragment>
              ))}
              <Link
                to="/blog"
                className="nav-link font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                style={{ color: "#B8833A" }}
              >
                Blog
              </Link>
              <Link
                to="/faq"
                className="nav-link font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                style={{ color: "#B8833A" }}
              >
                FAQ
              </Link>
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/#contact"
                className="hidden md:inline-flex btn-gold text-xs"
              >
                Let's Plan Together
              </Link>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-sm transition-colors duration-200"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                style={{
                  color: "#2C2416",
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
            src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/dd92501e-af16-4796-8f18-64687fbf22e5_compressed_dd5455b3-444e-4e16-b666-8cc9b007f636-removebg-preview.webp"
            alt="One in a Miller Events"
            style={{ height: "46px", width: "auto", objectFit: "contain" }}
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
          {sectionLinks.map((link, i) => (
            <Fragment key={link.id}>
              <Link
                to={`/#${link.id}`}
                onClick={closeMenu}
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
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2C2416"; }}
              >
                {link.label}
              </Link>
              {link.id === "services" && (
                <Link
                  to="/month-of-wedding-coordination"
                  onClick={closeMenu}
                  className="text-left py-4 font-display transition-all duration-200 border-b"
                  style={{
                    fontSize: "clamp(28px, 8vw, 40px)",
                    fontWeight: 300,
                    color: "#2C2416",
                    borderColor: "rgba(184,131,58,0.1)",
                    transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
                    opacity: menuOpen ? 1 : 0,
                    transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${i * 55 + 135}ms`,
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#B8833A"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2C2416"; }}
                >
                  Month-of
                </Link>
              )}
            </Fragment>
          ))}
          <Link
            to="/blog"
            onClick={closeMenu}
            className="text-left py-4 font-display transition-all duration-200 border-b"
            style={{
              fontSize: "clamp(28px, 8vw, 40px)",
              fontWeight: 300,
              color: "#B8833A",
              borderColor: "rgba(184,131,58,0.1)",
              transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
              opacity: menuOpen ? 1 : 0,
              transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${sectionLinks.length * 55 + 80}ms`,
            }}
          >
            Blog
          </Link>
          <Link
            to="/faq"
            onClick={closeMenu}
            className="text-left py-4 font-display transition-all duration-200 border-b"
            style={{
              fontSize: "clamp(28px, 8vw, 40px)",
              fontWeight: 300,
              color: "#B8833A",
              borderColor: "rgba(184,131,58,0.1)",
              transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
              opacity: menuOpen ? 1 : 0,
              transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${sectionLinks.length * 55 + 130}ms`,
            }}
          >
            FAQ
          </Link>
        </div>

        {/* Bottom CTA + contact */}
        <div
          className="px-8 pb-10 flex flex-col gap-4"
          style={{
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `all 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${(sectionLinks.length + 1) * 55 + 100}ms`,
          }}
        >
          <Link
            to="/#contact"
            onClick={closeMenu}
            className="btn-gold w-full justify-center text-sm"
          >
            Let's Plan Together
          </Link>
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