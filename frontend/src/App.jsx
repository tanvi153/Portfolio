import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ContactModal from "./components/ContactModal.jsx";
import TopographicBg from "./components/TopographicBg.jsx";
import Hero from "./sections/Hero.jsx";
import Currently from "./sections/Currently.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Academics from "./sections/Academics.jsx";
import LeetCode from "./sections/LeetCode.jsx";
import { PROFILE } from "./data/profile.js";

// Temporary placeholder for the Contact section coming next.
const PLACEHOLDERS = [
  { id: "contact", title: "Contact" },
];

export default function App() {
  // Lifted state: App owns whether the Contact pop-up modal is open,
  // so Hero (and any future button) can trigger it via props.
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <TopographicBg />
      <Navbar />

      <main className="page-content">
        <Hero onOpenContact={() => setContactOpen(true)} />
        <Currently />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Academics />
        <LeetCode />

        {PLACEHOLDERS.map((item) => (
          <section key={item.id} id={item.id} className="section">
            <div className="container">
              <span className="eyebrow">Coming Next</span>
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

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        recipientEmail={PROFILE.email}
      />
    </>
  );
}
