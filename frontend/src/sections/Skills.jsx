import SkillCard from "../components/SkillCard.jsx";
import { SKILL_GROUPS } from "../data/skills.js";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills-head">
          <span className="eyebrow">02 // Technical Skills</span>
          <h2 className="display-heading skills-heading">
            Tools I build <span className="editorial-italic">with</span>
          </h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <SkillCard key={group.index} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
