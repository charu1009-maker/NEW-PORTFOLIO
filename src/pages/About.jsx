import profileImg from "../assets/profile.jpg";
import Reveal from "../components/Reveal.jsx";
import { about, focusAreas, profile } from "../data/portfolioData";
import "./About.css";

export default function About() {
  return (
    <div className="page">
      <div className="container about__intro">
        <Reveal className="about__text">
          <span className="eyebrow">About</span>
          <h1>Hi, I'm {profile.name.split(" ").slice(1).join(" ") || profile.name}.</h1>
          <span className="trace" />
          <p className="about__lead">{about.background}</p>
        </Reveal>

        <Reveal delay={120} className="about__photo">
          <img src={profileImg} alt={`${profile.name} smiling, headshot`} width="320" height="400" />
        </Reveal>
      </div>

      <div className="container about__grid">
        <Reveal className="about__block">
          <h2>What I'm interested in</h2>
          <p>{about.interests}</p>
        </Reveal>
        <Reveal delay={80} className="about__block">
          <h2>Where I'm headed</h2>
          <p>{about.goal}</p>
        </Reveal>
        <Reveal delay={160} className="about__block">
          <h2>What I enjoy building</h2>
          <p>{about.enjoys}</p>
        </Reveal>
        <Reveal delay={240} className="about__block">
          <h2>Why technology</h2>
          <p>{about.whyTech}</p>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="about__longterm card">
          <span className="eyebrow">Long-term goal</span>
          <p>{about.longTermGoal}</p>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Strengths</span>
          <h2>What I bring to a team</h2>
          <span className="trace" />
        </Reveal>
        <div className="about__strengths">
          {about.strengths.map((s, i) => (
            <Reveal as="span" key={s} delay={i * 40} className="chip">
              {s}
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Focus areas</span>
          <h2>Where I spend my time</h2>
          <span className="trace" />
        </Reveal>
        <div className="three-col">
          {focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={(i % 3) * 90} className="card focus-card">
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
