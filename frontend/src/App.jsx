import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ContactModal from "./components/ContactModal.jsx";
import TopographicBg from "./components/TopographicBg.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import Currently from "./sections/Currently.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Academics from "./sections/Academics.jsx";
import Contact from "./sections/Contact.jsx";
import { PROFILE } from "./data/profile.js";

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
        <Contact />
      </main>

      <Footer />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        recipientEmail={PROFILE.email}
      />
    </>
  );
}
