const Loader = ({ label = "Loading" }) => {
  return (
    <div className="loader" role="status" aria-live="polite">
      <svg
        className="loader__pulse"
        viewBox="0 0 300 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          className="loader__pulse-line"
          points="0,30 60,30 75,10 90,50 105,30 130,30 145,5 160,55 175,30 300,30"
          fill="none"
        />
      </svg>
      <span className="loader__label">{label}&hellip;</span>
    </div>
  );
};

export default Loader;
