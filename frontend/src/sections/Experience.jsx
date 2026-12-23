import { Award } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCES } from "../data/experience.js";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="exp-section-head">
          <span className="eyebrow">04 Experience</span>
          <h2 className="display-heading exp-heading">
            Training <span className="editorial-italic">&amp; certifications</span>
          </h2>
        </div>

        {/* Hairline Editorial Ledger */}
        <div className="exp-ledger">
          {EXPERIENCES.map((item) => (
            <article key={item.id} className="exp-row">
              <div className="exp-meta">
                <span className="exp-period">{item.period}</span>
                <span className="exp-type">{item.type}</span>
              </div>

              <div className="exp-body">
                <div className="exp-title-row">
                  <span className="exp-index">{item.index}</span>
                  <div>
                    <h3 className="exp-role">{item.role}</h3>
                    <p className="exp-org">{item.organization}</p>
                  </div>
                </div>

                <p className="exp-summary">{item.summary}</p>

                <ul className="exp-list">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Certifications */}
        <div className="cert-group">
          <div className="cert-head">
            <Award size={16} aria-hidden="true" />
            <span className="eyebrow">Certifications</span>
          </div>

          <div className="cert-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="cert-card">
                <div className="cert-meta">
                  <span className="exp-period">{cert.period}</span>
                  <span className="exp-type">{cert.type}</span>
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="exp-org">{cert.issuer}</p>
                <p className="exp-summary">{cert.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
