import { Link } from "react-router-dom";
import "./ProjectCard.css";

export default function ProjectCard({ project, onOpen }) {
  const Wrapper = onOpen ? "button" : Link;
  const wrapperProps = onOpen
    ? { onClick: () => onOpen(project), type: "button" }
    : { to: `/projects#${project.id}` };

  return (
    <Wrapper className="pcard" {...wrapperProps}>
      <div className="pcard__top">
        <span className="chip">{project.category}</span>
      </div>
      <h3 className="pcard__title">{project.name}</h3>
      <p className="pcard__desc">{project.shortDescription}</p>
      <div className="pcard__tech">
        {project.technologies.slice(0, 4).map((t) => (
          <span key={t} className="pcard__tag">{t}</span>
        ))}
        {project.technologies.length > 4 && (
          <span className="pcard__tag pcard__tag--muted">+{project.technologies.length - 4}</span>
        )}
      </div>
      <span className="pcard__more">View details →</span>
    </Wrapper>
  );
}
