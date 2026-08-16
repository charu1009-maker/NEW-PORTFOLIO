import { useEffect, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects, projectCategories } from "../data/portfolioData";
import "./Projects.css";

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Projects</span>
          <h1>Things I've built across web, AI and IoT.</h1>
          <span className="trace" />
        </Reveal>

        <div className="filter-row" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`filter-chip ${active === cat ? "is-active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="three-col projects-grid">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <ProjectCard project={p} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="projects-empty">No projects in this category yet.</p>
        )}
      </div>

      {selected && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <div className="modal__panel card" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setSelected(null)} aria-label="Close project details">
              ×
            </button>

            <span className="chip">{selected.category}</span>
            <h2 className="modal__title">{selected.name}</h2>

            <div className="modal__section">
              <h3>Problem</h3>
              <p>{selected.problem}</p>
            </div>
            <div className="modal__section">
              <h3>Solution</h3>
              <p>{selected.solution}</p>
            </div>

            <div className="modal__section">
              <h3>Key features</h3>
              <ul className="modal__features">
                {selected.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="modal__section">
              <h3>Technologies</h3>
              <div className="pcard__tech">
                {selected.technologies.map((t) => (
                  <span key={t} className="pcard__tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="modal__actions">
              {selected.github && (
                <a href={selected.github} target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
              )}
              {selected.demo && (
                <a href={selected.demo} target="_blank" rel="noreferrer" className="btn btn-primary">Live Demo</a>
              )}
              {!selected.github && !selected.demo && (
                <p className="modal__note">Links coming soon.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
