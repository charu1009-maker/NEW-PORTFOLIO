import { Link } from "react-router-dom";
import { navLinks, profile, socials } from "../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div className="footer__brand">
          <span className="nav__mark">{profile.initials}</span>
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__tagline">{profile.tagline}</p>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="footer__contact">
          <a href={socials.email}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <div className="footer__social">
            <a href={socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="footer__trace" />
      <p className="footer__copy">© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</p>
    </footer>
  );
}
