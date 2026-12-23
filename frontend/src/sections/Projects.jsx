import { useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import { PROJECTS } from "../data/projects.js";
import "./Projects.css";

export default function Projects() {
  // Local state: holds the currently clicked project object (or null when closed).
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="projects-head">
          <span className="eyebrow">03 Selected Work</span>
          <h2 className="display-heading projects-heading">
            Projects <span className="editorial-italic">&amp; builds</span>
          </h2>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
