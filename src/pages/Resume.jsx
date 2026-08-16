import Reveal from "../components/Reveal.jsx";
import { profile } from "../data/portfolioData";
import "./Resume.css";

export default function Resume() {
  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">Resume</span>
            <h1>My resume, always up to date.</h1>
            <span className="trace" />
          </div>
          <a href={profile.resumeUrl} className="btn btn-primary" download>
            Download PDF
          </a>
        </Reveal>

        <Reveal delay={100} className="resume-frame card">
          <iframe
            src={profile.resumeUrl}
            title={`${profile.name} resume`}
            className="resume-frame__iframe"
          />
        </Reveal>

        <Reveal delay={150} className="resume-fallback">
          Having trouble viewing it here?{" "}
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Open the resume in a new tab
          </a>
          .
        </Reveal>
      </div>
    </div>
  );
}
