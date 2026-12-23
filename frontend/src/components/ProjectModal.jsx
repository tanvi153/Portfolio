import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  // Close on Escape key and lock background scrolling while modal is open.
  useEffect(() => {
    if (!project) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="pm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      {/* Outer rounded shell clips scrollbar cleanly so all 4 corners stay round */}
      <div className="pm-card" onClick={(event) => event.stopPropagation()}>
        <div className="pm-scroll">
          <div className="pm-head">
            <div>
              <div className="pm-meta-row">
                <span className="pm-index">
                  {project.index} {project.category}
                </span>
                <span className={`pm-status status-${project.statusKey}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {project.status}
                </span>
              </div>
              <h2 id="project-modal-title" className="pm-title display-heading">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              className="pm-close-btn"
              aria-label="Close project details"
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {project.metrics?.length > 0 && (
            <div className="pm-metrics" aria-label="Verified project metrics">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="pm-metric">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pm-sections">
            <div className="pm-block">
              <span className="eyebrow">01 Problem Statement</span>
              <p>{project.problem}</p>
            </div>

            <div className="pm-block">
              <span className="eyebrow">02 Proposed Solution</span>
              <p>{project.solution}</p>
            </div>

            <div className="pm-flow">
              <span className="pm-flow-label">System Flow</span>
              <p className="pm-flow-text">{project.flow}</p>
            </div>

            <div className="pm-block">
              <span className="eyebrow">03 Key Highlights</span>
              <ul className="pm-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pm-block">
              <span className="eyebrow">04 Technical Stack</span>
              <ul className="pm-tags" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li key={tech} className="pm-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pm-actions">
            <div className="pm-links">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-link muted">Repo soon</span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-link muted">Demo soon</span>
              )}
            </div>

            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
