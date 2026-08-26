import { Link, useParams } from "react-router-dom";
import events from "../data/events";

function EventDetails() {
  const { id } = useParams();

  const event = events.find((event) => event.id === id);

  if (!event) {
    return (
      <section className="not-found">
        <div className="not-found-icon">404</div>

        <h1>Event Not Found</h1>

        <p>
          Sorry, we couldn't find the event you're looking for.
        </p>

        <Link to="/events" className="button primary-button">
          Back to Events
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">
      <Link to="/events" className="back-link">
        ← Back to Events
      </Link>

      <div className="details-card">
        <div className="details-icon">🎉</div>

        <span className="section-label">EVENT DETAILS</span>

        <h1>{event.title}</h1>

        <p className="details-description">
          {event.description}
        </p>

        <div className="details-info">
          <div className="info-item">
            <span className="info-icon">📅</span>
            <div>
              <small>Date</small>
              <strong>{event.date}</strong>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <small>Location</small>
              <strong>{event.location}</strong>
            </div>
          </div>
        </div>

        <Link to="/register" className="button primary-button full-button">
          Register for This Event
        </Link>
      </div>
    </section>
  );
}

export default EventDetails;