import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { certifications } from "../data/portfolioData";
import "./Certifications.css";

export default function Certifications() {
  const [open, setOpen] = useState(null);

  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Certifications</span>
          <h1>Courses and certifications I've completed.</h1>
          <span className="trace" />
        </Reveal>

        <div className="three-col">
          {certifications.map((cert, i) => (
            <Reveal
              key={cert.id}
              delay={(i % 3) * 90}
              as={cert.fileUrl ? "button" : "div"}
              className={`card cert-card ${cert.fileUrl ? "cert-card--clickable" : ""}`}
              {...(cert.fileUrl ? { onClick: () => setOpen(cert) } : {})}
            >
              <span className="cert-card__icon">✓</span>
              <h2>{cert.name}</h2>
              <p>{cert.organization}</p>
              {cert.fileUrl && <span className="cert-card__view">View certificate →</span>}
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)}>
          <div className="modal__panel card" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <h2 className="modal__title">{open.name}</h2>
            <p style={{ marginTop: 10, color: "var(--ink-dim)" }}>{open.organization}</p>
            <img src={open.fileUrl} alt={`${open.name} certificate`} style={{ marginTop: 20, borderRadius: 12 }} />
          </div>
        </div>
      )}
    </div>
  );
}
