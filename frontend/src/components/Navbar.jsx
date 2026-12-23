import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/site.js";
import "./Navbar.css";

export default function Navbar() {
  // React "state": remembers whether the mobile menu drawer is open or closed.
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu when the user presses the Escape key.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-inner">
        {/* Left: brand identity */}
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">{SITE.name}</span>
          <span className="brand-role">{SITE.roleLabel}</span>
        </a>

        {/* Center: desktop navigation links */}
        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: contact shortcut (desktop) + menu button (mobile) */}
        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary nav-contact-btn">
            <span>Contact</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="btn btn-primary nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            {menuOpen ? (
              <X size={15} aria-hidden="true" />
            ) : (
              <Menu size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav-inner">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={closeMenu}
              >
                <span className="mobile-nav-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary mobile-nav-contact"
              onClick={closeMenu}
            >
              <span>Contact Me</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
