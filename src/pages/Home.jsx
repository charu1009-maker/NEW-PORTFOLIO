import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpg";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { profile, socials, projects, focusAreas, education, experience, workshop } from "../data/portfolioData";
import "./Home.css";

const stats = [
  { label: "Projects built", value: String(projects.length).padStart(2, "0") },
  { label: "Internships completed", value: String(experience.length).padStart(2, "0") },
  { label: "Workshop topics", value: String(workshop.topics.length).padStart(2, "0") },
  { label: "Batch", value: education[0].duration },
];

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* ---------------------------------------------------------- HERO */}
      <section className="hero texture">
        <div className="container hero__grid">
          <Reveal className="hero__copy">
            <span className="eyebrow">
              <span className="eyebrow__dot" /> Available for internships &amp; workshops
            </span>
            <h1 className="hero__name">{profile.name}</h1>
            <p className="hero__title">{profile.title}</p>
            <p className="hero__tagline">{profile.tagline}</p>
            <p className="hero__intro">{profile.intro}</p>

            <div className="hero__actions">
              <Link to="/projects" className="btn btn-primary">View Projects</Link>
              <a href={profile.resumeUrl} className="btn btn-outline" download>
                Download Resume
              </a>
            </div>
            <div className="hero__actions hero__actions--secondary">
              <Link to="/workshops" className="btn btn-ghost">Invite Me for a Workshop →</Link>
              <Link to="/contact" className="btn btn-ghost">Let's Connect →</Link>
            </div>

            <div className="hero__social" aria-label="Social links">
              <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
              <a href={socials.email} aria-label="Email">Email</a>
            </div>
          </Reveal>

          <Reveal delay={150} className="hero__portrait">
            <div className="portrait">
              <img
                src={profileImg}
                alt={`Portrait of ${profile.name}`}
                width="480"
                height="600"
              />
              <span className="portrait__trace" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- STATS */}
      <section className="stats">
        <div className="container stats__row">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="stats__item">
              <p className="stats__value">{s.value}</p>
              <p className="stats__label">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- FOCUS */}
      <section className="page-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What I focus on</span>
            <h2>A student who learns by shipping working things.</h2>
            <span className="trace" />
          </Reveal>

          <div className="three-col">
            {focusAreas.slice(0, 6).map((area, i) => (
              <Reveal key={area.title} delay={(i % 3) * 90} className="card focus-card">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- WORK */}
      <section className="page-section">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2>A few things I've built recently.</h2>
              <span className="trace" />
            </div>
            <Link to="/projects" className="btn btn-outline">All Projects</Link>
          </Reveal>

          <div className="three-col">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- WORKSHOP CTA */}
      <section className="page-section">
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <span className="eyebrow">GROVEXA · {workshop.tagline}</span>
              <h2>Bringing hands-on tech workshops to schools &amp; colleges.</h2>
              <p>AI, Generative AI, Python, Web Development and IoT — taught with live demos and mini projects.</p>
            </div>
            <Link to="/workshops" className="btn btn-primary">Explore Workshops</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
