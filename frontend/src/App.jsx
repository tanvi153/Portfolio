import Navbar from "./components/Navbar.jsx";

// Temporary placeholder sections so we can test Navbar scrolling on Day 9.
// We will replace each one with its real component day by day.
const PLACEHOLDERS = [
  { id: "about", index: "01", title: "About" },
  { id: "skills", index: "02", title: "Skills" },
  { id: "projects", index: "03", title: "Projects" },
  { id: "experience", index: "04", title: "Experience" },
  { id: "academics", index: "05", title: "Academics" },
  { id: "leetcode", index: "06", title: "LeetCode" },
  { id: "contact", index: "07", title: "Contact" },
];

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="container" style={{ paddingBlock: "4.5rem" }}>
          <span className="eyebrow">Day 09 // Navigation Header</span>
          <h1
            className="display-heading"
            style={{ fontSize: "clamp(2.6rem, 6vw, 4.4rem)", marginTop: "0.75rem" }}
          >
            Hey, I&apos;m <span className="editorial-italic">Tanvi</span> —
            <br />
            AI/ML &amp; Backend Developer
          </h1>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", marginTop: "1rem" }}>
            Try clicking links in the top bar (or resize narrower than 900px to
            test the Menu drawer and Escape key).
          </p>
        </section>

        {PLACEHOLDERS.map((item) => (
          <section key={item.id} id={item.id} className="section">
            <div className="container">
              <span className="eyebrow">{item.index} // Coming Next</span>
              <h2
                className="display-heading"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", marginTop: "0.4rem" }}
              >
                {item.title}
              </h2>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
