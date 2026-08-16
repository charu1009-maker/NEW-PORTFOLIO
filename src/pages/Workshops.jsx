import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { workshop } from "../data/portfolioData";
import "./Workshops.css";

export default function Workshops() {
  return (
    <div className="page">
      <div className="container">
        <Reveal className="ws-hero">
          <span className="eyebrow">{workshop.brand} · {workshop.tagline}</span>
          <h1>{workshop.headline}</h1>
          <span className="trace" />
          <p className="ws-hero__lead">
            I run hands-on technology sessions for {workshop.audience.join(", ").toLowerCase()} —
            covering {workshop.topics.slice(0, 3).join(", ")} and more, with live demos and mini
            projects instead of slide-only lectures.
          </p>
          <div className="ws-hero__actions">
            <Link to="/contact" className="btn btn-primary">Invite Me for a Workshop</Link>
            <a href={`mailto:${workshop.contactEmail}`} className="btn btn-outline">Email Directly</a>
          </div>
        </Reveal>
      </div>

      {/* -------------------------------------------------------- OFFER */}
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What I offer</span>
          <h2>Topics I can conduct</h2>
          <span className="trace" />
        </Reveal>
        <div className="ws-topics">
          {workshop.topics.map((t, i) => (
            <Reveal as="span" key={t} delay={i * 40} className="chip ws-topic">{t}</Reveal>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------- EXPERIENCE */}
      <div className="container page-section">
        <Reveal className="section-head">
          <span className="eyebrow">Workshop experience</span>
          <h2>How a session actually runs</h2>
          <span className="trace" />
        </Reveal>
        <div className="ws-includes">
          {workshop.includes.map((item, i) => (
            <Reveal key={item} delay={i * 60} className="ws-includes__item">
              <span className="ws-includes__dot" />
              {item}
            </Reveal>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------- AUDIENCE + FORMAT */}
      <div className="container">
        <div className="two-col ws-info">
          <Reveal className="card ws-info__card">
            <span className="eyebrow">Who can attend</span>
            <ul className="ws-info__list">
              {workshop.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="card ws-info__card">
            <span className="eyebrow">Formats available</span>
            <ul className="ws-info__list">
              {workshop.formats.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* -------------------------------------------------------- WHY CHOOSE */}
      <div className="container page-section">
        <Reveal className="section-head">
          <span className="eyebrow">Why choose my workshop</span>
          <h2>Built for schools that want more than a lecture</h2>
          <span className="trace" />
        </Reveal>
        <div className="three-col">
          {workshop.whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90} className="card focus-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------- CTA */}
      <div className="container">
        <Reveal className="cta-band">
          <div>
            <span className="eyebrow">Ready to bring GROVEXA to your institution?</span>
            <h2>Let's plan a workshop your students will remember.</h2>
            <p>Reach out with your preferred topic, audience size and format, and I'll get back with a plan.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Invite Me for a Workshop</Link>
        </Reveal>
      </div>
    </div>
  );
}
