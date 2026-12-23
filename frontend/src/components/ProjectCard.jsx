import { ArrowUpRight } from "lucide-react";
import "./ProjectCard.css";

// Minimal custom monochrome editorial artwork until real screenshots are added.
function ProjectArt({ kind }) {
  switch (kind) {
    case "commerce":
      return (
        <svg className="project-art" viewBox="0 0 360 180" fill="none" aria-hidden="true">
          <rect x="44" y="106" width="38" height="54" rx="6" fill="currentColor" fillOpacity="0.16" />
          <rect x="98" y="76" width="38" height="84" rx="6" fill="currentColor" fillOpacity="0.26" />
          <rect x="152" y="92" width="38" height="68" rx="6" fill="currentColor" fillOpacity="0.18" />
          <rect x="206" y="44" width="38" height="116" rx="6" fill="#639a87" fillOpacity="0.48" />
          <rect x="260" y="66" width="38" height="94" rx="6" fill="currentColor" fillOpacity="0.24" />
          <path
            d="M52 92 L117 58 L171 76 L225 30 L282 48"
            stroke="#e6e5df"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="225" cy="30" r="4.5" fill="#e6e5df" />
        </svg>
      );

    case "diagnostics":
      return (
        <svg className="project-art" viewBox="0 0 360 180" fill="none" aria-hidden="true">
          <path d="M40 150 H320 M40 28 V150" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <path
            d="M40 150 L320 32"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <path
            d="M40 150 C78 144, 96 68, 168 50 C230 34, 276 32, 320 30"
            stroke="#e6e5df"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M40 150 C78 144, 96 68, 168 50 C230 34, 276 32, 320 30 L320 150 Z"
            fill="#639a87"
            fillOpacity="0.16"
          />
          <circle cx="168" cy="50" r="5" fill="#639a87" stroke="#e6e5df" strokeWidth="2" />
          <rect x="210" y="92" width="88" height="40" rx="8" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.25" />
          <path d="M226 108 H274 M226 119 H258" stroke="#e6e5df" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "clusters":
      return (
        <svg className="project-art" viewBox="0 0 360 180" fill="none" aria-hidden="true">
          <circle cx="96" cy="108" r="40" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="4 4" />
          <circle cx="192" cy="70" r="44" fill="#639a87" fillOpacity="0.14" stroke="#639a87" strokeOpacity="0.5" strokeDasharray="4 4" />
          <circle cx="272" cy="116" r="34" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="82" cy="98" r="4.2" fill="#e6e5df" />
          <circle cx="106" cy="116" r="3.6" fill="#e6e5df" fillOpacity="0.72" />
          <circle cx="94" cy="124" r="3.2" fill="#e6e5df" fillOpacity="0.55" />
          <circle cx="176" cy="60" r="4.6" fill="#e6e5df" />
          <circle cx="204" cy="66" r="3.8" fill="#639a87" />
          <circle cx="190" cy="84" r="3.5" fill="#e6e5df" fillOpacity="0.7" />
          <circle cx="262" cy="108" r="4" fill="#e6e5df" fillOpacity="0.82" />
          <circle cx="284" cy="122" r="3.4" fill="#e6e5df" fillOpacity="0.6" />
        </svg>
      );

    default:
      return (
        <svg className="project-art" viewBox="0 0 360 180" fill="none" aria-hidden="true">
          <rect x="44" y="48" width="76" height="82" rx="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="148" y="34" width="76" height="82" rx="10" fill="#639a87" fillOpacity="0.16" stroke="#639a87" strokeOpacity="0.48" />
          <rect x="242" y="64" width="74" height="80" rx="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.28" />
          <path d="M120 82 H148 M224 82 H242 M186 116 V134 H242" stroke="#e6e5df" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="148" cy="82" r="3.5" fill="#e6e5df" />
          <circle cx="242" cy="134" r="3.5" fill="#639a87" />
          <path d="M60 72 H102 M60 86 H90 M164 58 H206 M164 72 H194" stroke="#e6e5df" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ProjectCard({ project, onSelect }) {
  const statusClass = `project-status status-${project.statusKey}`;

  function handleOpen() {
    onSelect(project);
  }

  return (
    <article
      className="project-card project-card-clickable"
      onClick={handleOpen}
    >
      {/* Top dark editorial preview panel (mirrors Pinterest showcase contrast) */}
      <div className="project-preview">
        <div className="project-preview-top">
          <span className={statusClass}>
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>
        <ProjectArt kind={project.visual} />
      </div>

      {/* Bottom clean editorial summary & links (full stack lives inside the pop-up) */}
      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        <div className="project-footer" onClick={(event) => event.stopPropagation()}>
          <div className="project-footer-links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-link muted">Repo soon</span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link primary"
              >
                <span>Demo</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-link muted">Demo soon</span>
            )}
          </div>

          <button
            type="button"
            className="project-details-btn"
            onClick={handleOpen}
          >
            <span>Details →</span>
          </button>
        </div>
      </div>
    </article>
  );
}
