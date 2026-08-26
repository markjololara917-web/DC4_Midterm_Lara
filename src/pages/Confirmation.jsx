import { Link, useLocation } from "react-router-dom";

function Confirmation() {
  const location = useLocation();

  const name = location.state?.name;
  const event = location.state?.event;

  return (
    <section className="confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <span className="section-label">SUCCESS</span>

        <h1>Registration Complete!</h1>

        {name && event ? (
          <p>
            Thank you, <strong>{name}</strong>.
            <br />
            Your registration for{" "}
            <strong>{event}</strong> has been confirmed.
          </p>
        ) : (
          <p>
            Your registration has been successfully submitted.
          </p>
        )}

        <Link to="/events" className="button primary-button">
          Browse More Events
        </Link>

        <Link to="/" className="confirmation-home">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default Confirmation;