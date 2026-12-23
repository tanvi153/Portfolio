import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/site.js";
import { PROFILE } from "../data/profile.js";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand">
              <span className="brand-dot" aria-hidden="true" />
              <span>{SITE.name}</span>
            </a>
            <p className="footer-closing">
              Building practical AI/ML applications and reliable backend systems — one step at a
              time.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </nav>

          <div className="footer-socials">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} {SITE.name}. All rights reserved.</span>
          <span className="footer-stack">
            Portfolio Development Stack: React · Vite · Plain CSS · FastAPI
          </span>
        </div>
      </div>
    </footer>
  );
}
