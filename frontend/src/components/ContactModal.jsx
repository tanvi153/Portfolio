import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Mail, X } from "lucide-react";
import "./ContactModal.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

// Reusable pop-up modal that receives props from its parent (App.jsx).
export default function ContactModal({ isOpen, onClose, recipientEmail }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Close with Escape key and lock background scrolling while modal is open.
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  // Don't draw anything in the DOM when closed.
  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subjectText = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const bodyText = [
      form.message.trim(),
      "",
      `— ${form.name.trim()} (${form.email.trim()})`,
    ].join("\n");

    const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if browser blocks clipboard access
    }
  }

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleClose}
    >
      {/* stopPropagation prevents clicks inside the card from closing the modal */}
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">Direct Message</span>
            <h2 id="contact-modal-title" className="modal-title display-heading">
              Let&apos;s talk<span className="editorial-italic">.</span>
            </h2>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close contact dialog"
            onClick={handleClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="modal-sub">
          Write your message below and it will open your email app pre-filled to send directly to{" "}
          <strong>{recipientEmail}</strong>.
        </p>

        <div className="modal-email-strip">
          <span className="modal-email-text">
            <Mail size={15} aria-hidden="true" />
            <span>{recipientEmail}</span>
          </span>
          <button type="button" className="modal-copy-btn" onClick={handleCopyEmail}>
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

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-form-row">
            <label className="modal-field">
              <span>Your Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>

            <label className="modal-field">
              <span>Your Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label className="modal-field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Internship / Collaboration / Hello"
              required
            />
          </label>

          <label className="modal-field">
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Hi Tanvi, I came across your portfolio..."
              required
            />
          </label>

          {submitted && (
            <p className="modal-feedback" role="status">
              Opening your email app with your message pre-filled. (In Phase 5, we&apos;ll upgrade
              this to send directly through FastAPI!)
            </p>
          )}

          <div className="modal-actions">
            <button type="submit" className="btn btn-primary modal-submit-btn">
              <span>Send Message</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-outline" onClick={handleClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
