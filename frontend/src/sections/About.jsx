import { ABOUT } from "../data/about.js";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        {/* Left: Bold Editorial Statement */}
        <div className="about-heading-col">
          <span className="eyebrow">{ABOUT.eyebrow}</span>
          <h2 className="display-heading about-title">
            Turning <span className="editorial-italic">data &amp; models</span>
            <br />
            into reliable
            <br />
            systems.
          </h2>
        </div>

        {/* Right: Warm Personal Story & Verified Anchors */}
        <div className="about-body-col">
          <p className="about-lead">{ABOUT.lead}</p>

          {ABOUT.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-paragraph">
              {paragraph}
            </p>
          ))}

          <dl className="about-facts">
            {ABOUT.facts.map((fact) => (
              <div key={fact.label} className="about-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
