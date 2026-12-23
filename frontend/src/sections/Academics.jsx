import { GraduationCap } from "lucide-react";
import { ACADEMICS } from "../data/academics.js";
import "./Academics.css";

export default function Academics() {
  return (
    <section id="academics" className="section academics">
      <div className="container">
        <div className="acad-head">
          <span className="eyebrow">Academics</span>
          <h2 className="display-heading acad-heading">
            Academic <span className="editorial-italic">profile</span>
          </h2>
        </div>

        <article className="acad-card">
          <div className="acad-main">
            <div className="acad-meta">
              <span className="acad-icon-label">
                <GraduationCap size={16} aria-hidden="true" />
                <span>{ACADEMICS.period}</span>
              </span>
              <span className="acad-location">{ACADEMICS.location}</span>
            </div>

            <h3 className="acad-degree">{ACADEMICS.degree}</h3>
            <p className="acad-spec editorial-italic">
              Specialization in {ACADEMICS.specialization}
            </p>
            <p className="acad-institution">{ACADEMICS.institution}</p>

            <div className="acad-coursework">
              <span className="acad-cw-label">Relevant Coursework</span>
              <ul className="acad-tags" aria-label="Relevant coursework">
                {ACADEMICS.coursework.map((course) => (
                  <li key={course} className="acad-tag">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="acad-score" aria-label="Average SGPA">
            <span className="acad-score-label">{ACADEMICS.sgpaLabel}</span>
            <div className="acad-score-row">
              <strong className="acad-score-value">{ACADEMICS.sgpa}</strong>
              <span className="acad-score-scale">{ACADEMICS.sgpaScale}</span>
            </div>
          </aside>
        </article>
      </div>
    </section>
  );
}
