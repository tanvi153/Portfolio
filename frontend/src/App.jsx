// Temporary Day 8 preview to verify our editorial colors, fonts, and buttons.
export default function App() {
  return (
    <main className="container" style={{ paddingBlock: "5rem" }}>
      <span className="eyebrow">Day 08 // Editorial Design System</span>

      <h1
        className="display-heading"
        style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", marginTop: "0.75rem" }}
      >
        Hey, I&apos;m <span className="editorial-italic">Tanvi</span> —
        <br />
        AI/ML &amp; Backend Developer
      </h1>

      <p
        style={{
          maxWidth: "56ch",
          color: "var(--color-text-secondary)",
          marginTop: "1.25rem",
        }}
      >
        Warm stone canvas, deep charcoal ink, hairline rules, and deep forest
        green accents. Next up in Phase 3: we replace this preview with our real
        Navbar, Hero, and sections.
      </p>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "2rem" }}>
        <a href="#preview" className="btn btn-primary">
          Contact Me →
        </a>
        <a href="#preview" className="btn btn-outline">
          View Projects
        </a>
      </div>
    </main>
  );
}
