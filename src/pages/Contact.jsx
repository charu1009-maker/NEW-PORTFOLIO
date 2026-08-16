import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { profile, socials, workshop } from "../data/portfolioData";
import "./Contact.css";

// ---------------------------------------------------------------------------
// This form has NO backend. On submit it builds a mailto: link so the
// message opens in the visitor's own email client addressed to you.
//
// To later connect a real form backend (no code changes to the rest of the
// site needed), replace the body of handleSubmit with a fetch() call to
// Formspree / Web3Forms / EmailJS — see the deployment notes you were
// given alongside this project.
// ---------------------------------------------------------------------------

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject || `Portfolio message from ${form.name || "a visitor"}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <div className="page">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Contact</span>
          <h1>Let's talk about work or a workshop.</h1>
          <span className="trace" />
        </Reveal>

        <div className="contact-grid">
          <Reveal className="card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your full name" />
              </div>

              <div className="contact-form__row">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>

              <div className="contact-form__row">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="Internship opportunity / Workshop request / etc." />
              </div>

              <div className="contact-form__row">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange} placeholder="Tell me a bit about what you have in mind." />
              </div>

              <button type="submit" className="btn btn-primary contact-form__submit">
                Send Message
              </button>
              <p className="contact-form__note">
                Opens your email app with this message pre-filled and addressed to me.
              </p>
            </form>
          </Reveal>

          <div className="contact-side">
            <Reveal delay={100} className="card contact-side__card">
              <span className="eyebrow">Direct</span>
              <a href={socials.email} className="contact-side__link">{profile.email}</a>
              <a href={`tel:${profile.phone}`} className="contact-side__link">{profile.phone}</a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="contact-side__link">LinkedIn</a>
              <a href={socials.github} target="_blank" rel="noreferrer" className="contact-side__link">GitHub</a>
              <p className="contact-side__location">{profile.location}</p>
            </Reveal>

            <Reveal delay={180} className="card contact-side__card contact-side__card--accent">
              <span className="eyebrow">Workshop inquiries · {workshop.brand}</span>
              <p className="contact-side__text">
                Inviting me to speak or run a session at your school or college? Mention your
                preferred topic, audience size and format, and I'll follow up with a plan.
              </p>
              <a href={`mailto:${workshop.contactEmail}?subject=Workshop Inquiry`} className="btn btn-outline contact-side__cta">
                Email About a Workshop
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
