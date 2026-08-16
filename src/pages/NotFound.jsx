import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="page notfound">
      <div className="container notfound__inner">
        <span className="eyebrow">404</span>
        <h1>This page hasn't been built yet.</h1>
        <span className="trace trace--center" />
        <p>The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </div>
  );
}
