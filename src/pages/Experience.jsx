import Reveal from "../components/Reveal.jsx";
import { experience } from "../data/portfolioData";
import "./Experience.css";

export default function Experience() {
  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Experience</span>
          <h1>Internships that taught me how real teams build.</h1>
          <span className="trace" />
        </Reveal>

        <div className="exp-list">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 120} className="exp-card card">
              <div className="exp-card__head">
                <div>
                  <h2>{job.role}</h2>
                  <p className="exp-card__company">{job.company}</p>
                </div>
                <div className="exp-card__meta">
                  <span className="chip">{job.duration}</span>
                  {job.location && <span className="chip">{job.location}</span>}
                </div>
              </div>

              <ul className="exp-card__list">
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>

              <div className="exp-card__tech">
                {job.technologies.map((t) => (
                  <span key={t} className="pcard__tag">{t}</span>
                ))}
              </div>

              {job.certificateUrl ? (
                <a href={job.certificateUrl} target="_blank" rel="noreferrer" className="btn btn-outline exp-card__cert">
                  View Certificate
                </a>
              ) : (
                <p className="exp-card__cert-note">Certificate coming soon</p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
