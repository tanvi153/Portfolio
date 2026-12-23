import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "../data/profile.js";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard access is blocked
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-card">
          <div className="contact-left">
            <span className="eyebrow">Contact</span>
            <h2 className="display-heading contact-heading">
              Let&apos;s build something
              <br />
              <span className="editorial-italic">meaningful.</span>
            </h2>
            <p className="contact-sub">
              Open to AI/ML engineering and Python backend internships, collaborative projects, and
              thoughtful conversations. Reach out anytime via email or social links.
            </p>
          </div>

          <div className="contact-right">
            <div className="contact-row">
              <a href={`mailto:${PROFILE.email}`} className="contact-row-main">
                <Mail size={16} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-socials" aria-label="Social links">
              {PROFILE.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-pill"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
