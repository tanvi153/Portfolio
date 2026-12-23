import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./CertificateModal.css";

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate, onClose]);

  if (!certificate) return null;

  const isRotated = certificate.rotateDeg === -90;

  return (
    <div
      className="cm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div className="cm-card" onClick={(event) => event.stopPropagation()}>
        <div className="cm-scroll">
          <div className="cm-head">
            <div>
              <span className="eyebrow">Credential</span>
              <h2 id="certificate-modal-title" className="cm-title display-heading">
                {certificate.title}
              </h2>
              {certificate.issuer && (
                <p className="cm-issuer">{certificate.issuer}</p>
              )}
            </div>

            <button
              type="button"
              className="cm-close-btn"
              aria-label="Close certificate preview"
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="cm-stage">
            {isRotated ? (
              <div className="cm-rotated-frame">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="cm-img cm-img-rotated"
                />
              </div>
            ) : (
              <img
                src={certificate.image}
                alt={certificate.title}
                className="cm-img"
              />
            )}
          </div>

          <div className="cm-actions">
            <a
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <span>Open Full Image</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button type="button" className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
