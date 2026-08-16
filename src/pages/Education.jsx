import Reveal from "../components/Reveal.jsx";
import { education } from "../data/portfolioData";
import "./Education.css";

export default function Education() {
  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Education</span>
          <h1>My academic journey.</h1>
          <span className="trace" />
        </Reveal>

        <ol className="timeline">
          {education.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 120} className="timeline__item">
              <div className="timeline__marker">
                <span className="timeline__dot" />
                {i !== education.length - 1 && <span className="timeline__line" />}
              </div>
              <div className="timeline__card card">
                <span className="chip">{item.duration}</span>
                <h2>{item.degree}</h2>
                <p className="timeline__institution">{item.institution}</p>
                <p className="timeline__location">{item.location}</p>
                {item.note && <p className="timeline__note">{item.note}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
