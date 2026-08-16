import Reveal from "../components/Reveal.jsx";
import { skills } from "../data/portfolioData";
import "./Skills.css";

export default function Skills() {
  const groups = Object.entries(skills);

  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Skills</span>
          <h1>Technologies I work with.</h1>
          <span className="trace" />
        </Reveal>

        <div className="skills-grid">
          {groups.map(([group, items], i) => (
            <Reveal key={group} delay={(i % 3) * 90} className="card skills-card">
              <h2>{group}</h2>
              <div className="skills-card__badges">
                {items.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
