import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Mail, X } from "lucide-react";
import { submitContactMessage } from "../services/api.js";
import "./ContactModal.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function buildMailtoUrl(recipientEmail, form) {
  const subjectText = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
  const bodyText = [
    form.message.trim(),
    "",
    `— ${form.name.trim()} (${form.email.trim()})`,
  ].join("\n");

  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;
}

// Reusable pop-up modal wired to FastAPI POST /api/v1/contact with mailto fallback.
export default function ContactModal({ isOpen, onClose, recipientEmail }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [feedback, setFeedback] = useState("");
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

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const data = await submitContactMessage({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      setStatus("success");
      setFeedback(data.message || "Message received successfully.");
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus("error");

      // Show FastAPI validation (422) or email delivery (502) detail if provided.
      const detail = error.response?.data?.detail;
      if (Array.isArray(detail) && detail[0]?.msg) {
        setFeedback(detail[0].msg.replace(/^Value error,\s*/i, ""));
      } else if (typeof detail === "string" && detail.trim()) {
        setFeedback(detail);
      } else {
        setFeedback(
          "Could not reach the backend API right now. You can open your email app instead with your message pre-filled."
        );
      }
    }
  }

  function handleMailtoFallback() {
    window.location.href = buildMailtoUrl(recipientEmail, form);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if browser blocks clipboard access
    }
  }

  function handleClose() {
    setStatus("idle");
    setFeedback("");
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
          Write your message below to send it directly to <strong>Tanvi Singla</strong>.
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
                minLength={2}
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
              minLength={2}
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
              minLength={10}
              required
            />
          </label>

          {status === "success" && (
            <p className="modal-feedback" role="status">
              {feedback}
            </p>
          )}

          {status === "error" && (
            <div className="modal-feedback modal-feedback-error" role="alert">
              <p>{feedback}</p>
              <button
                type="button"
                className="modal-fallback-btn"
                onClick={handleMailtoFallback}
              >
                Open Email App Instead →
              </button>
            </div>
          )}

          <div className="modal-actions">
            <button
              type="submit"
              className="btn btn-primary modal-submit-btn"
              disabled={status === "sending"}
            >
              <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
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
