import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import "./ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  const [copiedKey, setCopiedKey] = useState("");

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

  async function handleCopy(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      // Ignore if clipboard access is blocked
    }
  }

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
                <span className="pm-index">{project.category}</span>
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

          {project.demoCredentials?.length > 0 && (
            <div className="pm-demo-box">
              <span className="eyebrow">Live Demo Access</span>
              <div className="pm-cred-grid">
                {project.demoCredentials.map((cred) => (
                  <div key={cred.role} className="pm-cred-item">
                    <span className="pm-cred-role">{cred.role}</span>
                    <div className="pm-cred-line">
                      <code>{cred.username}</code>
                      <button
                        type="button"
                        className="pm-mini-copy"
                        onClick={() => handleCopy(`${cred.role}-u`, cred.username)}
                        aria-label={`Copy ${cred.role} username`}
                      >
                        {copiedKey === `${cred.role}-u` ? (
                          <Check size={12} aria-hidden="true" />
                        ) : (
                          <Copy size={12} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <div className="pm-cred-line">
                      <code>{cred.password}</code>
                      <button
                        type="button"
                        className="pm-mini-copy"
                        onClick={() => handleCopy(`${cred.role}-p`, cred.password)}
                        aria-label={`Copy ${cred.role} password`}
                      >
                        {copiedKey === `${cred.role}-p` ? (
                          <Check size={12} aria-hidden="true" />
                        ) : (
                          <Copy size={12} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {project.demoNote && <p className="pm-demo-note">{project.demoNote}</p>}
            </div>
          )}

          <div className="pm-sections">
            <div className="pm-block">
              <span className="eyebrow">Problem Statement</span>
              <p>{project.problem}</p>
            </div>

            <div className="pm-block">
              <span className="eyebrow">Proposed Solution</span>
              <p>{project.solution}</p>
            </div>

            <div className="pm-flow">
              <span className="pm-flow-label">System Flow</span>
              <p className="pm-flow-text">{project.flow}</p>
            </div>

            <div className="pm-block">
              <span className="eyebrow">Key Highlights</span>
              <ul className="pm-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pm-block">
              <span className="eyebrow">Technical Stack</span>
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
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-link muted">Demo soon</span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-link muted">Repo soon</span>
              )}

              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <span>API Docs</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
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
