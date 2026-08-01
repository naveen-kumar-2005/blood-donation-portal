import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="page page--center">
      <div className="not-found">
        <svg className="hero__pulse" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            className="hero__pulse-line"
            points="0,30 60,30 75,10 90,50 105,30 130,30 145,5 160,55 175,30 300,30"
            fill="none"
          />
        </svg>
        <h1 className="not-found__code">404</h1>
        <p className="not-found__text">
          This page flatlined. The route you're looking for doesn't exist.
        </p>
        <Link to="/" className="btn btn--primary">Back to safety</Link>
      </div>
    </div>
  );
};

export default NotFound;
