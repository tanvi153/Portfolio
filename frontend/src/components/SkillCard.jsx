// Reusable skill box receiving one group object via props.
export default function SkillCard({ group }) {
  return (
    <article className="skill-card">
      <div className="skill-card-head">
        <span className="skill-index">{group.index}</span>
        <h3 className="skill-title">{group.category}</h3>
      </div>

      <p className="skill-desc">{group.description}</p>

      <ul className="skill-tags" aria-label={`${group.category} technologies`}>
        {group.skills.map((skill) => (
          <li key={skill} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
