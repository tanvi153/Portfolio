import { ArrowRight, ArrowUpRight } from "lucide-react";
import portraitImg from "../assets/tanvi-portrait.jpg";
import { PROFILE } from "../data/profile.js";
import "./Hero.css";

export default function Hero({ onOpenContact }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        {/* Column 1: Greeting, Headline, Intro, Buttons & Links */}
        <div className="hero-copy">
          <p className="hero-greeting editorial-italic">{PROFILE.greeting}</p>

          <h1 className="hero-title display-heading">
            Building <span className="editorial-italic">intelligent</span>
            <br />
            apps &amp; reliable
            <br />
            backend systems.
          </h1>

          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-actions">
            <button
              type="button"
              onClick={onOpenContact}
              className="btn btn-primary hero-btn-arrow"
            >
              <span>Contact Me</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Iconic Arch-Bottom Portrait Frame */}
        <div className="hero-portrait-col">
          <div className="hero-arch-backdrop">
            <div className="hero-arch-frame">
              <img
                src={portraitImg}
                alt="Portrait of Tanvi Singla"
                className="hero-portrait-img"
                width="1200"
                height="1600"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Column 3: Verified Highlights */}
        <aside className="hero-highlights" aria-label="Verified highlights">
          {PROFILE.highlights.map((item) => (
            <div key={item.label} className="hero-stat">
              <span className="hero-stat-value">{item.value}</span>
              <span className="hero-stat-label">{item.label}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
